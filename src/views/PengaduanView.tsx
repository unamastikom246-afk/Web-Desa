import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  Search, 
  Tag, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Upload, 
  ShieldCheck, 
  ArrowRight,
  Eye,
  FileCheck,
  User
} from 'lucide-react';
import { ComplaintTicket } from '../types/village';
import { COMPLAINTS_LIST as STATIC_COMPLAINTS, VILLAGE_INFO as STATIC_VILLAGE_INFO } from '../data/villageData';
import { useVillageDb } from '../hooks/useVillageDb';
import { villageDb } from '../services/villageDb';

interface PengaduanViewProps {
  onViewTicket: (ticket: ComplaintTicket) => void;
}

export const PengaduanView: React.FC<PengaduanViewProps> = ({ onViewTicket }) => {
  const { complaintsList: tickets, villageInfo: VILLAGE_INFO } = useVillageDb();
  const [activeTab, setActiveTab] = useState<'form' | 'tracking'>('form');
  const [searchQuery, setSearchQuery] = useState('');

  // State formulir
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<ComplaintTicket['category']>('Infrastruktur');
  const [location, setLocation] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successTicket, setSuccessTicket] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const added = villageDb.addPublicComplaint({
        title: title || 'Laporan Pengaduan Warga',
        reporterName: name,
        reporterPhone: phone,
        location: location || VILLAGE_INFO.name,
        content: description,
      });

      setIsSubmitting(false);
      setSuccessTicket(added.ticketNo);

      // Kosongkan input
      setTitle('');
      setDescription('');
      setLocation('');
    }, 1200);
  };

  const filteredTickets = tickets.filter(t => 
    t.ticketNumber.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: ComplaintTicket['status']) => {
    switch (status) {
      case 'Selesai':
        return { bg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30', icon: CheckCircle2 };
      case 'Ditindaklanjuti':
        return { bg: 'bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30', icon: Clock };
      case 'Diproses':
        return { bg: 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30', icon: Clock };
      default:
        return { bg: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30', icon: FileCheck };
    }
  };

  return (
    <div className="pt-4 sm:pt-6 pb-16 space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Halaman */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-300 text-xs font-bold tracking-wide uppercase">
          <MessageSquare className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Aspirasi & Keluhan Masyarakat</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Lapor & Pengaduan Warga
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Sampaikan keluhan terkait infrastruktur desa, lampu penerangan jalan, kebersihan lingkungan, atau pelayanan administrasi. Kami berkomitmen menindaklanjuti setiap laporan.
        </p>
      </div>

      {/* Bar 2 Tab */}
      <div className="flex items-center justify-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => { setActiveTab('form'); setSuccessTicket(null); }}
          className={`px-6 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
            activeTab === 'form'
              ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/20 dark:shadow-teal-900/30 border border-teal-400/30'
              : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>Buat Laporan Baru</span>
        </button>

        <button
          onClick={() => setActiveTab('tracking')}
          className={`px-6 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
            activeTab === 'tracking'
              ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/20 dark:shadow-teal-900/30 border border-teal-400/30'
              : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Riwayat & Lacak Status</span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-slate-200 text-teal-700 dark:bg-slate-800 dark:text-teal-400 font-mono">
            {tickets.length}
          </span>
        </button>
      </div>

      {/* TAB 1: FORMULIR BUAT LAPORAN */}
      {activeTab === 'form' && (
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {successTicket ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-50 via-teal-50/60 to-slate-50 dark:from-slate-900 dark:via-teal-950/60 dark:to-slate-900 border border-teal-500/40 text-center space-y-6 shadow-md dark:shadow-2xl"
              >
                <div className="w-20 h-20 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30 shadow-lg">
                  <CheckCircle2 className="w-12 h-12 animate-bounce" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">Pengaduan Diterima</span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Laporan Anda Telah Terkirim!</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
                    Terima kasih atas partisipasi Anda membangun {VILLAGE_INFO.name}. Laporan telah dicatat ke dalam sistem dengan nomor tiket:
                  </p>
                </div>

                <div className="inline-block px-6 py-3 rounded-2xl bg-white dark:bg-slate-950 border border-teal-500/50 text-teal-700 dark:text-teal-300 font-mono font-bold text-xl tracking-wider shadow-inner">
                  {successTicket}
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => setActiveTab('tracking')}
                    className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm transition-all shadow-md flex items-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    <span>Lacak Tiket Ini</span>
                  </button>
                  <button
                    onClick={() => setSuccessTicket(null)}
                    className="px-6 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-bold text-sm transition-all"
                  >
                    Buat Laporan Lainnya
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                onSubmit={handleSubmit}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-md dark:shadow-2xl space-y-6"
              >
                <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Formulir Pengaduan Warga</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Pastikan informasi lokasi dan keluhan ditulis dengan rinci agar cepat ditangani tim teknis.</p>
                </div>

                {/* Grid 2 kolom untuk Nama dan Telepon */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Nama Lengkap Pemohon
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      No. WhatsApp / HP (Aktif)
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
                    />
                  </div>
                </div>

                {/* Kategori & Lokasi */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Kategori Keluhan
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
                    >
                      <option value="Infrastruktur">Infrastruktur & Jalan Desa</option>
                      <option value="Penerangan">Lampu Penerangan Jalan (PJU)</option>
                      <option value="Lingkungan">Saluran Air & Lingkungan</option>
                      <option value="Kebersihan">Kebersihan & Pengelolaan Sampah</option>
                      <option value="Ekonomi">Usaha & BUMDes</option>
                      <option value="Pelayanan">Pelayanan Administrasi</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Lokasi / RT / RW Kejadian
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Contoh: Dusun Suka Maju RT 04 / RW 02"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
                    />
                  </div>
                </div>

                {/* Judul */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Judul Singkat Laporan
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: Lampu Penerangan Jalan Padam di Dekat Pos Kamling"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
                  />
                </div>

                {/* Deskripsi */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Detail Penjelasan Keluhan
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Jelaskan kondisi secara mendetail, berapa lama kejadian berlangsung, dan dampak terhadap warga sekitar..."
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all resize-none shadow-inner"
                  />
                </div>

                {/* Simulasi Unggah Foto */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Unggah Foto Bukti Lapangan (Opsional)
                  </label>
                  <div 
                    onClick={() => alert('Simulasi unggah foto: Fitur pilih berkas aktif. Pada tahap deployment, foto akan diunggah ke cloud storage desa.')}
                    className="w-full p-6 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-800 hover:border-teal-500/50 bg-slate-50 dark:bg-slate-950/60 text-center cursor-pointer transition-all group"
                  >
                    <Upload className="w-8 h-8 text-slate-400 dark:text-slate-500 group-hover:text-teal-500 dark:group-hover:text-teal-400 mx-auto mb-2 transition-colors" />
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-bold">Klik untuk memilih foto atau seret ke sini</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Format JPG, PNG, atau WEBP (Maksimal 5 MB)</p>
                  </div>
                </div>

                {/* Tombol Kirim */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-teal-500 via-emerald-600 to-teal-600 hover:from-teal-600 hover:to-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-teal-900/40 flex items-center justify-center gap-2 transition-all mt-4"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Kirim Laporan Pengaduan</span>
                    </>
                  )}
                </motion.button>

                <p className="text-[11px] text-slate-500 text-center">
                  🔒 Privasi Terjamin. Nomor WhatsApp Anda hanya digunakan oleh admin untuk verifikasi lapangan.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* TAB 2: RIWAYAT & LACAK STATUS PENGADUAN */}
      {activeTab === 'tracking' && (
        <div className="space-y-6">
          {/* Bilah pencarian */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nomor tiket (#PGD) atau judul laporan..."
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
              />
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold self-start sm:self-auto">
              Menampilkan {filteredTickets.length} laporan masuk
            </span>
          </div>

          {filteredTickets.length === 0 ? (
            <div className="py-16 text-center text-slate-500 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800">
              Tiket pengaduan dengan kata kunci <span className="text-slate-900 dark:text-white font-bold">"{searchQuery}"</span> tidak ditemukan.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredTickets.map((t) => {
                const badge = getStatusBadge(t.status);
                const StatusIcon = badge.icon;
                return (
                  <motion.div
                    key={t.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => onViewTicket(t)}
                    className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 shadow-md dark:shadow-xl cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 group transition-all"
                  >
                    <div className="space-y-2.5 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                          {t.ticketNumber}
                        </span>
                        <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {t.category}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {t.date}
                        </span>
                      </div>

                      <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                        {t.title}
                      </h3>

                      <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                        <span className="truncate">{t.location}</span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between md:flex-col md:items-end gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800 shrink-0">
                      <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-extrabold ${badge.bg}`}>
                        <StatusIcon className="w-4 h-4" />
                        <span>{t.status}</span>
                      </div>

                      <button
                        onClick={(e) => { e.stopPropagation(); onViewTicket(t); }}
                        className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-teal-600 dark:bg-slate-800 dark:hover:bg-teal-600 text-slate-700 hover:text-white dark:text-slate-200 dark:hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Lihat Detail Tanggapan</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
