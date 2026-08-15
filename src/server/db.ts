import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dns from 'dns';

// Fix for Windows/local ISP DNS SRV resolution issues (ECONNREFUSED on mongodb+srv)
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (dnsErr) {
  // Safe fallback
}

// Schema untuk Akun Admin di MongoDB
const adminUserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  fullName: { type: String, default: 'Administrator Desa' },
  role: { type: String, default: 'Super Admin' },
  createdAt: { type: Date, default: Date.now }
});

// Middleware untuk hash password sebelum disimpan jika diverifikasi ada perubahan
adminUserSchema.pre('save', async function(this: any) {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method untuk verifikasi password
adminUserSchema.methods.comparePassword = async function(this: any, candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export interface IAdminUser extends mongoose.Document {
  username: string;
  password?: string;
  fullName: string;
  role: string;
  createdAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

// Gunakan model yang sudah ada jika re-compiling di dev
export const AdminUser = (mongoose.models.AdminUser as mongoose.Model<IAdminUser>) || 
                         mongoose.model<IAdminUser>('AdminUser', adminUserSchema);

// Schema untuk User Admin dari seed-admin.ts (Collection: users)
const userSchema = new mongoose.Schema({
  _id: { type: String },
  email: { type: String, unique: true },
  passwordHash: String,
  role: String,
  name: String,
  createdAt: { type: Date, default: Date.now }
});

export interface IUser extends mongoose.Document {
  email: string;
  passwordHash?: string;
  role?: string;
  name?: string;
  createdAt?: Date;
}

export const User = (mongoose.models.User as mongoose.Model<IUser>) || 
                    mongoose.model<IUser>('User', userSchema);

// State koneksi MongoDB
let isConnected = false;
let connectionError: string | null = null;

// Fallback in-memory storage jika MONGODB_URI belum dikonfigurasi di Settings
const memoryAdmins: Map<string, any> = new Map();
// Inisialisasi admin bawaan untuk fallback
const defaultSalt = bcrypt.genSaltSync(10);
const defaultHash = bcrypt.hashSync('admin123', defaultSalt);
memoryAdmins.set('admin', {
  username: 'admin',
  password: defaultHash,
  fullName: 'Administrator Desa',
  role: 'Super Admin',
  createdAt: new Date(),
  comparePassword: async (pass: string) => bcrypt.compare(pass, defaultHash)
});

// Inisialisasi admin dari .env untuk fallback memori jika dikonfigurasi
const envEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const envPass = process.env.ADMIN_PASSWORD || "";
if (envEmail && envPass) {
  const envSalt = bcrypt.genSaltSync(12);
  const envHash = bcrypt.hashSync(envPass, envSalt);
  memoryAdmins.set(envEmail, {
    username: envEmail,
    password: envHash,
    fullName: 'Administrator (.env)',
    role: 'admin',
    createdAt: new Date(),
    comparePassword: async (pass: string) => bcrypt.compare(pass, envHash)
  });
}

export async function connectToMongoDB(): Promise<{ connected: boolean; mode: 'mongodb' | 'memory'; error?: string | null }> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    connectionError = 'MONGODB_URI belum diatur di Secrets/Environment variables. Menggunakan mode penyimpanan fallback sementara agar aplikasi tetap berfungsi.';
    return { connected: false, mode: 'memory', error: connectionError || undefined };
  }

  if (isConnected && mongoose.connection.readyState === 1) {
    return { connected: true, mode: 'mongodb' };
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    connectionError = null;
    console.log('✅ Terhubung ke MongoDB berhasil!');

    // Auto-seed admin dari .env (ADMIN_EMAIL & ADMIN_PASSWORD) jika belum ada di collection 'users'
    const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
    const adminPass = process.env.ADMIN_PASSWORD || "";
    if (adminEmail && adminPass && adminPass.length >= 12) {
      const existing = await User.findOne({ email: adminEmail } as any);
      if (!existing) {
        const salt = await bcrypt.genSalt(12);
        const passwordHash = await bcrypt.hash(adminPass, salt);
        await User.create({
          _id: `admin-${Date.now()}`,
          email: adminEmail,
          passwordHash: passwordHash,
          role: "admin",
          name: "Administrator Desa (.env)",
          createdAt: new Date()
        });
        console.log(`🌱 [Auto-Seed] Admin "${adminEmail}" berhasil ditambahkan ke MongoDB dari .env!`);
      }
    }

    return { connected: true, mode: 'mongodb' };
  } catch (error: any) {
    isConnected = false;
    connectionError = error.message || 'Gagal menghubungkan ke server MongoDB';
    console.error('❌ Gagal koneksi MongoDB:', connectionError);
    return { connected: false, mode: 'memory', error: connectionError || undefined };
  }
}

export function getDbStatus() {
  return {
    isConnected: isConnected && mongoose.connection.readyState === 1,
    mode: (isConnected && mongoose.connection.readyState === 1) ? 'mongodb' : 'memory',
    error: connectionError || null,
    memoryCount: memoryAdmins.size
  };
}

export { memoryAdmins };
