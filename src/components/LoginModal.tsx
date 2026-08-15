import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2,
  AlertCircle,
  Database,
  RefreshCw
} from 'lucide-react';
import { VILLAGE_INFO } from '../data/villageData';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: (user: any) => void;
}

interface DbStatus {
  mode: 'mongodb' | 'memory';
  isConnected: boolean;
  message: string;
  totalUsers: number;
  error?: string;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  // State untuk form login
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Status sistem & feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loginSuccessUser, setLoginSuccessUser] = useState<any | null>(null);
  
  // Data dari API MongoDB
  const [dbStatus, setDbStatus] = useState<DbStatus | null>(null);

  // Ambil status MongoDB saat modal dibuka
  useEffect(() => {
    if (isOpen) {
      fetchDbStatus();
      setFeedback(null);
      setLoginSuccessUser(null);
    }
  }, [isOpen]);

  const fetchDbStatus = async () => {
    try {
      const res = await fetch('/api/auth/status');
      const data = await res.json();
      if (data.success) {
        setDbStatus(data);
      }
    } catch (err) {
      setDbStatus({
        mode: 'memory',
        isConnected: false,
        totalUsers: 1,
        message: 'Server API belum merespons. Pastikan server dev (tsx server.ts) berjalan.'
      });
    }
  };

  if (!isOpen) return null;

  // Handle Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setLoginSuccessUser(data.user);
        if (rememberMe) {
          localStorage.setItem('adminSession', JSON.stringify(data.user));
        }
        setTimeout(() => {
          onClose();
          if (onLoginSuccess) {
            onLoginSuccess(data.user);
          } else {
            alert(`🎉 ${data.message}\n\nLogin sebagai: ${data.user.fullName} (${data.user.role})`);
          }
        }, 1500);
      } else {
        setFeedback({ type: 'error', text: data.message || 'Username atau password salah!' });
      }
    } catch (err: any) {
      setFeedback({ type: 'error', text: 'Gagal terhubung ke server autentikasi MongoDB!' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      
      {/* Latar belakang dengan blur gelap */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
      />

      {/* Kartu Modal Utama */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 my-4 flex flex-col max-h-[92vh]"
      >
        {/* Banner Header Atas */}
        <div className="relative bg-gradient-to-r from-teal-700 via-emerald-800 to-slate-900 dark:from-teal-800 dark:via-emerald-900 dark:to-slate-900 p-6 sm:p-7 text-center border-b border-teal-700/40 shrink-0">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />
          
          <div className="inline-flex w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center mb-2.5 shadow-lg shadow-black/20">
            <ShieldCheck className="w-7 h-7 text-teal-300" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Panel Autentikasi Admin
          </h2>
          <p className="text-xs text-teal-200/90 font-medium mt-1 flex items-center justify-center gap-1.5">
            <span>{VILLAGE_INFO.name}</span>
          </p>

          {/* Status Badge MongoDB */}
          {dbStatus && (
            <div className="mt-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-slate-950/60 border border-white/10 text-slate-200 backdrop-blur-md">
              <Database className={`w-3.5 h-3.5 ${dbStatus.mode === 'mongodb' ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`} />
              <span>
                {dbStatus.mode === 'mongodb' 
                  ? `MongoDB Live (${dbStatus.totalUsers} Akun)` 
                  : `Mode Lokal / Fallback (${dbStatus.totalUsers} Akun)`}
              </span>
              <button 
                onClick={fetchDbStatus} 
                className="hover:text-white p-0.5" 
                title="Refresh Status DB"
              >
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {/* Isi Modal yang Dapat Di-scroll */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1">
          
          {/* Feedback Notifikasi */}
          {feedback && (
            <motion.div 
              initial={{ opacity: 0, y: -8 }} 
              animate={{ opacity: 1, y: 0 }} 
              className={`p-3.5 rounded-2xl text-xs font-semibold mb-5 flex items-start gap-2.5 border ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-800'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <span className="leading-relaxed">{feedback.text}</span>
            </motion.div>
          )}

          {/* TAMPILAN 1: LOGIN BERHASIL (ANIMASI SUKSES) */}
          {loginSuccessUser ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center space-y-3.5"
            >
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">Login Berhasil!</h4>
                <p className="text-xs font-semibold text-teal-600 dark:text-teal-400 mt-0.5">
                  {loginSuccessUser.fullName} ({loginSuccessUser.role})
                </p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Mengalihkan ke sistem informasi desa...
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="text-center mb-5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Masuk Akun Admin</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Gunakan username dan password yang tersimpan di database.
                </p>
              </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Username
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Masukkan username admin"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Masukkan password admin"
                        className="w-full pl-10 pr-11 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-teal-600 focus:ring-teal-500 w-4 h-4"
                      />
                      <span>Ingat sesi saya</span>
                    </label>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 via-emerald-600 to-teal-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold text-sm shadow-lg shadow-teal-500/20 dark:shadow-teal-900/40 flex items-center justify-center gap-2 transition-all mt-2"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Login Masuk</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
              </motion.button>
            </form>
          )}

          {/* Pemisah & Tombol Kembali */}
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center gap-2 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tutup / Kembali</span>
            </button>
          </div>

        </div>

        {/* Footer Informasi */}
        {/* <div className="px-6 py-3 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 text-center text-[11px] text-slate-500 dark:text-slate-400 shrink-0 flex items-center justify-center gap-1.5">
          <span>🔒 Keamanan BCrypt Password Hashing + MongoDB Storage Engine</span>
        </div> */}

      </motion.div>
    </div>
  );
};
