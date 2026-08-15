import dotenv from "dotenv";
import bcryptjs from "bcryptjs";
import mongoose from "mongoose";
import dns from "dns";

// Load environment variables
dotenv.config();

// Fix for Windows/local ISP DNS SRV resolution issues (ECONNREFUSED on mongodb+srv)
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (dnsErr) {
  // Safe fallback
}

const userSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  email: { type: String, unique: true },
  passwordHash: String,
  role: String,
  name: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);

async function run() {
  console.log("🌱 Starting Database Admin Seeding...");

  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";

  // 1. Validations
  if (!email) {
    console.error("❌ ERROR: ADMIN_EMAIL is not set in environment variables.");
    process.exit(1);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    console.error(`❌ ERROR: ADMIN_EMAIL "${email}" is not a valid email address.`);
    process.exit(1);
  }

  if (!password) {
    console.error("❌ ERROR: ADMIN_PASSWORD is not set in environment variables.");
    process.exit(1);
  }

  if (password.length < 12) {
    console.error("❌ ERROR: ADMIN_PASSWORD must be at least 12 characters long for security.");
    process.exit(1);
  }

  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    console.error("❌ ERROR: MONGODB_URI is not set in .env.");
    process.exit(1);
  }

  // 2. Initialize MongoDB
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("🔥 [MongoDB] Connected successfully");
  } catch (err: any) {
    console.error("❌ ERROR: Failed to connect to MongoDB:", err.message);
    process.exit(1);
  }

  // 3. Check if user already exists
  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("ℹ️ Admin sudah dibuat sebelumnya. (Admin with this email already exists in users collection)");
      process.exit(0);
    }

    // 4. Hash password with bcryptjs (cost factor 12)
    console.log("🔑 Hashing password with bcrypt (cost factor 12)...");
    const salt = await bcryptjs.genSalt(12);
    const passwordHash = await bcryptjs.hash(password, salt);

    // 5. Save admin user
    await User.create({
      _id: `admin-${Date.now()}`,
      email: email,
      passwordHash: passwordHash,
      role: "admin",
      name: "Administrator",
      createdAt: new Date()
    });

    console.log(`✅ SUCCESS: Admin user "${email}" created successfully!`);
    process.exit(0);
  } catch (err: any) {
    console.error("❌ ERROR: Failed to seed admin user:", err.message);
    process.exit(1);
  }
}

run();
