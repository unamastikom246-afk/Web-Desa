import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import dns from 'dns';
import { createServer as createViteServer } from 'vite';
import { authRouter } from './src/server/authRoutes.js';
import { connectToMongoDB } from './src/server/db.js';

dotenv.config();

// Fix for Windows/local ISP DNS SRV resolution issues (ECONNREFUSED on mongodb+srv)
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (dnsErr) {
  // Safe fallback
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware untuk memparsing body JSON & urlencoded
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Inisialisasi koneksi awal MongoDB di background (non-blocking)
  connectToMongoDB().then(res => {
    if (res.connected) {
      console.log('🚀 Server beroperasi dengan koneksi langsung ke MongoDB');
    } else {
      console.log('⚠️ Server beroperasi dengan mode penyimpanan fallback:', res.error);
    }
  }).catch(err => {
    console.error('MongoDB init catch:', err);
  });

  // API routes untuk autentikasi admin desa (MongoDB)
  app.use('/api/auth', authRouter);

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
  });

  // Vite middleware untuk pengembangan (development)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Mode produksi (production) - melayani file statis dari folder dist
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server berjalan pada http://0.0.0.0:${PORT}`);
  });
}

startServer();
