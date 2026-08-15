import express from 'express';
import bcrypt from 'bcryptjs';
import { connectToMongoDB, AdminUser, User, memoryAdmins, getDbStatus } from './db.js';

export const authRouter = express.Router();

// GET /api/auth/status - Cek status koneksi MongoDB
authRouter.get('/status', async (req, res) => {
  const dbResult = await connectToMongoDB();
  const status = getDbStatus();

  let totalUsers = 0;
  try {
    if (status.mode === 'mongodb') {
      const adminCount = await AdminUser.countDocuments();
      const userCount = await User.countDocuments();
      totalUsers = adminCount + userCount;
    } else {
      totalUsers = memoryAdmins.size;
    }
  } catch (err) {
    console.error('Error counting users:', err);
  }

  res.json({
    success: true,
    mode: status.mode,
    isConnected: status.isConnected,
    error: status.error,
    totalUsers,
    message: status.mode === 'mongodb' 
      ? 'Terhubung secara live ke database MongoDB!' 
      : 'Menggunakan mode memori lokal (Karena MONGODB_URI belum diatur atau offline).'
  });
});

// POST /api/auth/register - Simpan & Buat akun admin baru di MongoDB
authRouter.post('/register', async (req, res) => {
  const { username, password, fullName, role } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username dan password wajib diisi!' });
  }

  if (password.length < 4) {
    return res.status(400).json({ success: false, message: 'Password minimal 4 karakter!' });
  }

  const dbResult = await connectToMongoDB();

  try {
    if (dbResult.mode === 'mongodb') {
      // Cek apakah username sudah ada di MongoDB
      const existingUser = await AdminUser.findOne({ username: username.trim().toLowerCase() });
      if (existingUser) {
        return res.status(400).json({ success: false, message: `Username "${username}" sudah terdaftar di MongoDB!` });
      }

      // Buat dan simpan admin baru ke MongoDB
      const newUser = new AdminUser({
        username: username.trim().toLowerCase(),
        password, // Akan di-hash oleh middleware schema Mongoose
        fullName: fullName || 'Admin Desa',
        role: role || 'Perangkat Desa'
      });

      await newUser.save();

      console.log(`✅ Akun Admin baru "${username}" berhasil disimpan di MongoDB!`);
      return res.status(201).json({
        success: true,
        mode: 'mongodb',
        message: `Akun "${username}" berhasil dibuat dan disimpan permanen di MongoDB!`,
        user: {
          username: newUser.username,
          fullName: newUser.fullName,
          role: newUser.role,
          createdAt: newUser.createdAt
        }
      });
    } else {
      // Fallback in-memory storage
      const cleanUsername = username.trim().toLowerCase();
      if (memoryAdmins.has(cleanUsername)) {
        return res.status(400).json({ success: false, message: `Username "${username}" sudah ada!` });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const userObj = {
        username: cleanUsername,
        password: hashedPassword,
        fullName: fullName || 'Admin Desa',
        role: role || 'Perangkat Desa',
        createdAt: new Date(),
        comparePassword: async (pass: string) => bcrypt.compare(pass, hashedPassword)
      };

      memoryAdmins.set(cleanUsername, userObj);

      return res.status(201).json({
        success: true,
        mode: 'memory',
        message: `Akun "${username}" berhasil dibuat (Mode Penyimpanan Lokal - Atur MONGODB_URI di Secrets untuk MongoDB permanen)!`,
        user: {
          username: userObj.username,
          fullName: userObj.fullName,
          role: userObj.role,
          createdAt: userObj.createdAt
        }
      });
    }
  } catch (error: any) {
    console.error('Error saat register:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Terjadi kesalahan pada server saat membuat akun admin.'
    });
  }
});

// POST /api/auth/login - Autentikasi username & password
authRouter.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username dan password wajib diisi!' });
  }

  const dbResult = await connectToMongoDB();
  const cleanUsername = username.trim().toLowerCase();

  try {
    if (dbResult.mode === 'mongodb') {
      // Cek di collection AdminUser terlebih dahulu
      const user = await AdminUser.findOne({ username: cleanUsername });
      if (user) {
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
          return res.status(401).json({ success: false, message: 'Password salah!' });
        }
        return res.json({
          success: true,
          mode: 'mongodb',
          message: `Selamat datang kembali, ${user.fullName}! (Autentikasi via MongoDB berhasil)`,
          user: {
            username: user.username,
            fullName: user.fullName,
            role: user.role
          }
        });
      }

      // Cek di collection User (hasil seed-admin.ts atau auto-seed .env)
      const seedUser = await User.findOne({ $or: [{ email: cleanUsername }, { _id: cleanUsername }, { username: cleanUsername }] } as any);
      if (!seedUser) {
        return res.status(401).json({ success: false, message: `Username/Email "${username}" tidak ditemukan di database MongoDB!` });
      }

      const isMatchSeed = await bcrypt.compare(password, seedUser.passwordHash || '');
      if (!isMatchSeed) {
        return res.status(401).json({ success: false, message: 'Password salah!' });
      }

      return res.json({
        success: true,
        mode: 'mongodb',
        message: `Selamat datang kembali, ${seedUser.name || seedUser.email}! (Autentikasi via MongoDB Seed berhasil)`,
        user: {
          username: seedUser.email || seedUser._id,
          fullName: seedUser.name || 'Administrator',
          role: seedUser.role || 'admin'
        }
      });
    } else {
      const user = memoryAdmins.get(cleanUsername);
      if (!user) {
        return res.status(401).json({ success: false, message: `Username "${username}" tidak ditemukan!` });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Password salah!' });
      }

      return res.json({
        success: true,
        mode: 'memory',
        message: `Selamat datang kembali, ${user.fullName}! (Autentikasi berhasil via Memori Lokal)`,
        user: {
          username: user.username,
          fullName: user.fullName,
          role: user.role
        }
      });
    }
  } catch (error: any) {
    console.error('Error saat login:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Terjadi kesalahan saat memproses login.'
    });
  }
});

// GET /api/auth/users - Ambil daftar user admin yang terdaftar (tanpa password)
authRouter.get('/users', async (req, res) => {
  const dbResult = await connectToMongoDB();

  try {
    if (dbResult.mode === 'mongodb') {
      const users = await AdminUser.find().select('-password').sort({ createdAt: -1 });
      const seedUsers = await User.find().select('-passwordHash').sort({ createdAt: -1 });
      
      const formattedUsers = [
        ...users.map(u => ({
          username: u.username,
          fullName: u.fullName,
          role: u.role,
          createdAt: u.createdAt
        })),
        ...seedUsers.map(u => ({
          username: u.email || u._id,
          fullName: u.name || 'Administrator (.env / Seed)',
          role: u.role || 'admin',
          createdAt: u.createdAt
        }))
      ];
      return res.json({ success: true, mode: 'mongodb', users: formattedUsers });
    } else {
      const users = Array.from(memoryAdmins.values()).map(u => ({
        username: u.username,
        fullName: u.fullName,
        role: u.role,
        createdAt: u.createdAt
      }));
      return res.json({ success: true, mode: 'memory', users });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
});
