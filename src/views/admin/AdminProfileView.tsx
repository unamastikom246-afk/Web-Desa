import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  LogOut, 
  Save, 
  Check, 
  Shield, 
  Mail, 
  Phone, 
  Key, 
  AlertCircle
} from 'lucide-react';
import { AdminUserSession } from '../../types/admin';

interface AdminProfileViewProps {
  user: AdminUserSession;
  activeSubTab: 'profil-admin' | 'ubah-password';
  onUpdateUser: (updated: Partial<AdminUserSession>) => void;
  onLogout: () => void;
}

export const AdminProfileView: React.FC<AdminProfileViewProps> = ({
  user,
  activeSubTab,
  onUpdateUser,
  onLogout
}) => {
  const [tab, setTab] = useState<'profil-admin' | 'ubah-password'>(activeSubTab);

  // Profile form
  const [fullName, setFullName] = useState(user.fullName || 'Administrator Utama');
  const [username, setUsername] = useState(user.username || 'admin');
  const [email, setEmail] = useState(user.email || 'admin@desamajusejahtera.id');
  const [phone, setPhone] = useState(user.phone || '0812-3456-7890');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setTimeout(() => {
      onUpdateUser({
        fullName,
        username,
        email,
        phone,
      });
      setIsSavingProfile(false);
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    }, 600);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess(false);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Harap isi semua kolom kata sandi.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('Kata sandi baru minimal harus 6 karakter.');
      return;
    }

    setIsSavingPassword(true);
    setTimeout(() => {
      setIsSavingPassword(false);
      setPasswordSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPasswordSuccess(false), 3500);
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {tab === 'profil-admin' ? 'Profil Administrator' : 'Ubah Kata Sandi'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {tab === 'profil-admin' ? 'Kelola informasi identitas akun pengelola sistem.' : 'Perbarui kata sandi untuk mengamankan akses akun Anda.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setTab('profil-admin')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              tab === 'profil-admin' ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profil Admin</span>
          </button>
          <button 
            onClick={() => setTab('ubah-password')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              tab === 'ubah-password' ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Ubah Password</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PROFIL ADMIN */}
      {tab === 'profil-admin' && (
        <form onSubmit={handleProfileSubmit} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          {profileSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-500" />
              <span>Profil administrator berhasil diperbarui!</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800">
            <div className="w-20 h-20 rounded-3xl bg-teal-500/10 dark:bg-teal-500/20 border-2 border-teal-500/40 text-teal-600 dark:text-teal-400 flex items-center justify-center shadow-md shrink-0">
              <User className="w-10 h-10" />
            </div>
            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold text-xs">
                <Shield className="w-3.5 h-3.5" />
                <span>{user.role || 'Super Administrator'}</span>
              </div>
              <h4 className="text-base font-black text-slate-900 dark:text-white">{fullName}</h4>
              <p className="text-xs text-slate-400">Akun ini memiliki hak akses penuh ke seluruh fitur dan pengaturan sistem desa.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Nama Lengkap *</label>
              <input 
                type="text" required value={fullName} onChange={e => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Username *</label>
              <input 
                type="text" required value={username} onChange={e => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Alamat Email Resmi</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">No. Telepon / WhatsApp</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" value={phone} onChange={e => setPhone(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button 
              type="submit" disabled={isSavingProfile}
              className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isSavingProfile ? 'Menyimpan Profile...' : 'Simpan Perubahan Profil'}</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: UBAH PASSWORD */}
      {tab === 'ubah-password' && (
        <form onSubmit={handlePasswordSubmit} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          {passwordError && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{passwordError}</span>
            </div>
          )}

          {passwordSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Kata sandi berhasil diperbarui! Silakan gunakan kata sandi baru pada sesi login berikutnya.</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Kata Sandi Saat Ini *</label>
            <input 
              type="password" required value={currentPassword} onChange={e => setCurrentPassword(e.target.value)}
              placeholder="Masukkan kata sandi lama Anda..."
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Kata Sandi Baru *</label>
              <input 
                type="password" required value={newPassword} onChange={e => setNewPassword(e.target.value)}
                placeholder="Minimal 6 karakter..."
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Konfirmasi Kata Sandi Baru *</label>
              <input 
                type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Ulangi kata sandi baru..."
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            <strong>Tips Keamanan:</strong> Gunakan kombinasi huruf besar, huruf kecil, angka, dan simbol untuk membuat kata sandi yang lebih kuat dan sulit ditebak.
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button 
              type="submit" disabled={isSavingPassword}
              className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition-all"
            >
              <Lock className="w-4 h-4" />
              <span>{isSavingPassword ? 'Memproses...' : 'Simpan Kata Sandi Baru'}</span>
            </button>
          </div>
        </form>
      )}

      {/* CARD LOGOUT */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-rose-200 dark:border-rose-900/50 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black text-rose-600 dark:text-rose-400">Akhiri Sesi Administrator (Logout)</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Anda akan keluar dari portal admin dan dikembalikan ke halaman beranda publik desa.
          </p>
        </div>
        <button 
          onClick={() => {
            if (confirm('Apakah Anda yakin ingin keluar dari Portal Admin?')) {
              onLogout();
            }
          }}
          className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 flex items-center gap-2 shrink-0 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar (Logout)</span>
        </button>
      </div>

    </div>
  );
};
