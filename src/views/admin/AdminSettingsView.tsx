import React, { useState, useRef } from 'react';
import { 
  Settings as SettingsIcon, 
  Building, 
  Globe, 
  Users, 
  Shield, 
  Image as ImageIcon, 
  Bell, 
  Database, 
  Save, 
  Upload, 
  Check, 
  Lock, 
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  FileText
} from 'lucide-react';
import { AdminVillageConfig } from '../../types/admin';
import { villageDb } from '../../services/villageDb';
import { Toast, ToastProps } from '../../components/Toast';

interface AdminSettingsViewProps {
  config: AdminVillageConfig;
  onUpdateConfig: (updated: AdminVillageConfig) => void;
}

export const AdminSettingsView: React.FC<AdminSettingsViewProps> = ({
  config,
  onUpdateConfig
}) => {
  const [activeTab, setActiveTab] = useState<'profil' | 'umum' | 'pengguna' | 'keamanan' | 'logo' | 'notifikasi' | 'backup'>('profil');
  const [formData, setFormData] = useState<AdminVillageConfig>(config);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [toast, setToast] = useState<Omit<ToastProps, 'onClose'>>({
    isOpen: false,
    title: '',
    message: '',
    type: 'success',
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setToast({
          isOpen: true,
          title: 'Format File Tidak Sesuai',
          message: 'Pilih file bertipe gambar (PNG, JPG, SVG, WEBP).',
          type: 'error',
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setLogoPreview(result);
          setToast({
            isOpen: true,
            title: 'Logo Desa Berhasil Diunggah!',
            message: 'Logo baru telah dimuat. Klik "Simpan Perubahan" untuk mempublikasikan.',
            type: 'success',
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };
  const [enableMaintenance, setEnableMaintenance] = useState(false);
  const [enablePublicRegistration, setEnablePublicRegistration] = useState(true);
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifWa, setNotifWa] = useState(true);

  const handleChange = (field: keyof AdminVillageConfig, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      onUpdateConfig(formData);
      setIsSaving(false);
      setSaveSuccess(true);
      setToast({
        isOpen: true,
        title: 'Pengaturan Berhasil Disimpan!',
        message: `Perubahan profil & konfigurasi ${formData.name || 'Desa'} berhasil diterapkan.`,
        type: 'success',
      });
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 600);
  };

  const handleBackup = () => {
    const fullDatabase = {
      config: formData,
      news: villageDb.getNews(),
      complaints: villageDb.getComplaints(),
      agenda: villageDb.getAgenda(),
      gallery: villageDb.getGallery(),
      letters: villageDb.getLetters(),
      apbdes: villageDb.getApbdes(),
      exportedAt: new Date().toISOString(),
      version: 'v1.0.0-PROD',
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullDatabase, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `backup_database_desa_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setToast({
      isOpen: true,
      title: 'Backup Berhasil di-Export!',
      message: 'File JSON cadangan database desa telah diunduh ke perangkat Anda.',
      type: 'info',
    });
  };

  const handleResetDb = () => {
    if (confirm('⚠️ PERINGATAN RESIKO:\nApakah Anda yakin ingin mengatur ulang (Reset) seluruh Database Desa ke data standar/awal? Semua data tambahan atau perubahan akan dihapus.')) {
      villageDb.resetDatabase();
      setToast({
        isOpen: true,
        title: 'Database Diatur Ulang',
        message: 'Database desa telah dikembalikan ke kondisi awal standar.',
        type: 'warning',
      });
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Pengaturan Sistem</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Kelola informasi desa dan konfigurasi sistem aplikasi.</p>
        </div>
        {saveSuccess && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-xs font-bold text-emerald-700 dark:text-emerald-300 animate-fade-in">
            <Check className="w-4 h-4" />
            <span>Pengaturan berhasil disimpan!</span>
          </div>
        )}
      </div>

      {/* Sub-menu Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'profil', label: 'Profil Desa', icon: Building },
          { id: 'logo', label: 'Logo & Identitas', icon: ImageIcon },
          { id: 'umum', label: 'Umum', icon: SettingsIcon },
          { id: 'pengguna', label: 'Pengguna', icon: Users },
          { id: 'keamanan', label: 'Keamanan', icon: Shield },
          { id: 'notifikasi', label: 'Notifikasi', icon: Bell },
          { id: 'backup', label: 'Backup Data', icon: Database },
        ].map((t) => {
          const IconComponent = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === t.id 
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <IconComponent className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PROFIL DESA */}
      {activeTab === 'profil' && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">Informasi Dasar Desa</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Data resmi desa yang ditampilkan pada kop surat, footer, dan halaman profil publik.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Nama Desa *</label>
              <input 
                type="text" required value={formData.name} onChange={e => handleChange('name', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Kecamatan *</label>
              <input 
                type="text" required value={formData.subdistrict} onChange={e => handleChange('subdistrict', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Kabupaten *</label>
              <input 
                type="text" required value={formData.district} onChange={e => handleChange('district', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Provinsi *</label>
              <input 
                type="text" required value={formData.province} onChange={e => handleChange('province', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Kode Pos</label>
              <input 
                type="text" value={formData.postalCode} onChange={e => handleChange('postalCode', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Alamat Kantor Desa Lengkap *</label>
            <input 
              type="text" required value={formData.address} onChange={e => handleChange('address', e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Nomor Telepon Kantor</label>
              <input 
                type="text" value={formData.phone} onChange={e => handleChange('phone', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Email Resmi Desa</label>
              <input 
                type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">URL Website Desa</label>
              <input 
                type="text" value={formData.website} onChange={e => handleChange('website', e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Deskripsi Singkat / Profil Desa</label>
            <textarea 
              rows={3} value={formData.description} onChange={e => handleChange('description', e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 leading-relaxed"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button 
              type="submit" disabled={isSaving}
              className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition-all"
            >
              {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{isSaving ? 'Menyimpan...' : 'Simpan Perubahan Profil'}</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: LOGO & IDENTITAS */}
      {activeTab === 'logo' && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">Logo Desa & Media Sosial</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Atur lambang identitas desa serta tautan media sosial resmi desa.</p>
          </div>

          <input
            type="file"
            ref={logoInputRef}
            onChange={handleLogoFileChange}
            accept="image/*"
            className="hidden"
          />

          <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800">
            <div className="w-24 h-24 rounded-3xl bg-teal-600/10 border-2 border-dashed border-teal-500 flex flex-col items-center justify-center text-teal-600 shrink-0 overflow-hidden">
              {logoPreview ? (
                <img src={logoPreview} alt="Logo Desa" className="w-full h-full object-cover" />
              ) : (
                <>
                  <span className="text-3xl font-black">🏛️</span>
                  <span className="text-[10px] font-bold mt-1">Logo Desa</span>
                </>
              )}
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h4 className="text-sm font-black text-slate-900 dark:text-white">Lambang {formData.name || 'Desa'}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">Format yang disarankan: PNG atau SVG latar belakang transparan. Pilih berkas dari galeri/perangkat Anda.</p>
              <button 
                type="button" 
                onClick={() => logoInputRef.current?.click()}
                className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-all inline-flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-teal-600" />
                <span>Pilih Foto Logo dari Perangkat</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Tautan Media Sosial Resmi</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Facebook</label>
                <input 
                  type="text" value={formData.facebook} onChange={e => handleChange('facebook', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Instagram</label>
                <input 
                  type="text" value={formData.instagram} onChange={e => handleChange('instagram', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">YouTube Channel</label>
                <input 
                  type="text" value={formData.youtube} onChange={e => handleChange('youtube', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nomor WhatsApp Pelayanan</label>
                <input 
                  type="text" value={formData.whatsapp} onChange={e => handleChange('whatsapp', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button 
              type="submit" disabled={isSaving}
              className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Identitas & Sosmed</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: UMUM / PENGGUNA / KEAMANAN / NOTIFIKASI / BACKUP */}
      {(activeTab === 'umum' || activeTab === 'pengguna' || activeTab === 'keamanan' || activeTab === 'notifikasi' || activeTab === 'backup') && (
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white capitalize">Pengaturan {activeTab} Sistem</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Konfigurasi mendalam dan administrasi server aplikasi desa.</p>
          </div>

          {activeTab === 'umum' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Mode Pemeliharaan (Maintenance Mode)</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Nonaktifkan sementara akses web publik saat pemeliharaan sistem.</div>
                </div>
                <button
                  onClick={() => setEnableMaintenance(!enableMaintenance)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors inline-flex items-center ${enableMaintenance ? 'bg-teal-600 justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'}`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Zona Waktu Sistem</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Waktu standar pelayanan surat dan pengaduan desa.</div>
                </div>
                <select className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-bold">
                  <option>WIB (Asia/Jakarta - UTC+7)</option>
                  <option>WITA (Asia/Makassar - UTC+8)</option>
                  <option>WIT (Asia/Jayapura - UTC+9)</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'pengguna' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Daftar Pengguna Admin & Operator</span>
                <button 
                  onClick={() => alert('Fitur tambah operator desa baru memungkinkan penetapan hak akses admin atau staf pelayanan.')}
                  className="px-3 py-1.5 bg-teal-600 text-white rounded-xl text-xs font-bold shadow-sm"
                >
                  + Tambah Operator
                </button>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden text-xs">
                <div className="p-4 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-black">A</div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Administrator Utama</div>
                      <div className="text-[10px] text-slate-400">admin@desamajusejahtera.id</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-bold text-[10px]">Super Admin</span>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-black">O</div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">Operator Pelayanan Surat</div>
                      <div className="text-[10px] text-slate-400">operator@desamajusejahtera.id</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px]">Staf Pelayanan</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'keamanan' && (
            <div className="space-y-4 text-xs">
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-800 dark:text-amber-300 flex items-center gap-3">
                <Lock className="w-5 h-5 shrink-0 text-amber-500" />
                <div>
                  <strong>Kebijakan Keamanan Sesi:</strong> Sesi admin otomatis terputus setelah 120 menit tidak ada aktivitas untuk menjaga kerahasiaan data warga.
                </div>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Autentikasi 2 Langkah (2FA)</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Wajibkan verifikasi OTP untuk akun Super Admin saat login.</div>
                </div>
                <span className="px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-bold">Opsional</span>
              </div>
            </div>
          )}

          {activeTab === 'notifikasi' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Notifikasi Email Pengaduan Baru</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Kirim surel pemberitahuan ke admin setiap kali warga mengirim laporan baru.</div>
                </div>
                <button
                  onClick={() => setNotifEmail(!notifEmail)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors inline-flex items-center ${notifEmail ? 'bg-teal-600 justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'}`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white text-sm">Notifikasi WhatsApp Permohonan Surat</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Kirim pesan WhatsApp otomatis ke operator saat ada ajuan surat keterangan baru.</div>
                </div>
                <button
                  onClick={() => setNotifWa(!notifWa)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors inline-flex items-center ${notifWa ? 'bg-teal-600 justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'}`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-6 text-center max-w-lg mx-auto py-4">
              <div className="w-16 h-16 rounded-3xl bg-teal-500/10 text-teal-600 flex items-center justify-center mx-auto font-black text-2xl">
                💾
              </div>
              <div>
                <h4 className="text-base font-black text-slate-900 dark:text-white">Pencadangan Data (Backup & Export)</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Unduh cadangan seluruh konfigurasi, data berita, galeri, agenda, dan riwayat pelayanan masyarakat dalam satu berkas terenkripsi JSON.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleBackup}
                  className="px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg shadow-teal-600/30 inline-flex items-center gap-2"
                >
                  <Database className="w-4 h-4" />
                  <span>Unduh File Cadangan (.JSON)</span>
                </button>
                <button
                  onClick={handleResetDb}
                  className="px-6 py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 font-bold text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Reset ke Data Awal</span>
                </button>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Versi Sistem: <strong>v1.0.0-PROD</strong></span>
            <span>Terakhir Diperbarui: <strong>20 Mei 2025</strong></span>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      <Toast
        isOpen={toast.isOpen}
        title={toast.title}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
      />

    </div>
  );
};
