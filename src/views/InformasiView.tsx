import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Newspaper, 
  Calendar, 
  Scale, 
  DollarSign, 
  Image as ImageIcon, 
  Download, 
  HelpCircle, 
  ArrowRight, 
  FileText, 
  ChevronDown, 
  Search, 
  CheckCircle2,
  Share2,
  Clock,
  MapPin,
  Tag
} from 'lucide-react';
import { InformasiTab, NewsItem } from '../types/village';
import { 
  ANNOUNCEMENTS_LIST, 
  NEWS_LIST as STATIC_NEWS_LIST, 
  AGENDAS_LIST as STATIC_AGENDAS_LIST, 
  REGULATIONS_LIST, 
  APBDES_REPORT_2024 as STATIC_APBDES_REPORT, 
  GALLERY_LIST as STATIC_GALLERY_LIST, 
  DOWNLOADS_LIST, 
  FAQ_LIST 
} from '../data/villageData';
import { useVillageDb } from '../hooks/useVillageDb';

interface InformasiViewProps {
  activeTab: InformasiTab;
  onTabChange: (tab: InformasiTab) => void;
  onSelectNews?: (news: NewsItem) => void;
}

export const InformasiView: React.FC<InformasiViewProps> = ({ activeTab, onTabChange, onSelectNews }) => {
  const { 
    villageInfo: VILLAGE_INFO,
    newsList: NEWS_LIST, 
    announcementsList,
    agendasList: AGENDAS_LIST, 
    galleryList: GALLERY_LIST, 
    apbdesReport: APBDES_REPORT_2024 
  } = useVillageDb();
  const tabs: { id: InformasiTab; label: string; icon: any }[] = [
    { id: 'pengumuman', label: 'Pengumuman', icon: Bell },
    { id: 'berita', label: 'Berita Desa', icon: Newspaper },
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'peraturan', label: 'Peraturan Desa', icon: Scale },
    { id: 'apbdes', label: 'Transparansi APBDes', icon: DollarSign },
    { id: 'galeri', label: 'Galeri', icon: ImageIcon },
    { id: 'unduhan', label: 'Unduhan', icon: Download },
    { id: 'faq', label: 'FAQ / Tanya Jawab', icon: HelpCircle },
  ];

  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_LIST[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = NEWS_LIST.filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.summary.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleDownloadSim = (title: string, format: string) => {
    alert(`Mengunduh dokumen [${format}]: "${title}". (File digital disimulasikan dari server arsip ${VILLAGE_INFO.name})`);
  };

  return (
    <div className="pt-4 sm:pt-6 pb-16 space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Halaman */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-300 text-xs font-bold tracking-wide uppercase">
          <Newspaper className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Informasi & Transparansi Publik</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Pusat Informasi Desa
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Akses berita terkini, agenda kegiatan, pengumuman penting, hingga transparansi anggaran APBDes dan regulasi desa secara terbuka.
        </p>
      </div>

      {/* Bilah Tab */}
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 no-scrollbar gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onTabChange(t.id)}
              className={`px-4 py-3 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-teal-500/20 dark:shadow-teal-900/30 border border-teal-400/30'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-teal-600 dark:text-teal-400'}`} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bagian Konten Tab */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="min-h-[450px]"
        >
          
          {/* TAB 1: PENGUMUMAN */}
          {activeTab === 'pengumuman' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="text-center space-y-1 mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Pengumuman & Pemberitahuan Warga</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Informasi resmi dari Balai Desa terkait jadwal pelayanan dan kegiatan masyarakat.</p>
              </div>

              <div className="space-y-4">
                {announcementsList.length === 0 ? (
                  <div className="p-8 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500">
                    Belum ada pengumuman resmi yang dipublikasikan.
                  </div>
                ) : (
                  announcementsList.map((ann) => (
                    <motion.div
                      key={ann.id}
                      whileHover={{ scale: 1.01 }}
                      className={`p-6 rounded-3xl border transition-all ${
                        ann.isImportant 
                          ? 'bg-gradient-to-r from-amber-50/90 via-amber-100/50 to-white dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900 border-amber-300 dark:border-amber-500/40 shadow-sm dark:shadow-lg' 
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm dark:shadow-none'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            ann.isImportant ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/30' : 'bg-teal-500/15 text-teal-800 dark:text-teal-300'
                          }`}>
                            {ann.category}
                          </span>
                          {ann.isImportant && (
                            <span className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                              <Bell className="w-3.5 h-3.5 animate-bounce" /> Penting
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{ann.date}</span>
                      </div>

                      <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{ann.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{ann.content}</p>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 2: BERITA DESA */}
          {activeTab === 'berita' && (
            <div className="space-y-8">
              {/* Filter pencarian */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400 dark:text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari berita atau judul..."
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 shadow-inner"
                  />
                </div>
                <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold self-start sm:self-auto">
                  Menampilkan {filteredNews.length} dari {NEWS_LIST.length} berita
                </span>
              </div>

              {filteredNews.length === 0 ? (
                <div className="py-16 text-center text-slate-500">
                  Berita dengan kata kunci <span className="text-slate-900 dark:text-white font-bold">"{searchQuery}"</span> tidak ditemukan.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredNews.map((news) => (
                    <motion.div
                      key={news.id}
                      whileHover={{ scale: 1.02, translateY: -4 }}
                      onClick={() => onSelectNews && onSelectNews(news)}
                      className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md dark:shadow-xl hover:border-teal-500/50 flex flex-col justify-between group transition-all cursor-pointer"
                    >
                      <div className="relative h-48 bg-slate-100 dark:bg-slate-950 overflow-hidden">
                        <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500" referrerPolicy="no-referrer" />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/90 text-teal-300 border border-slate-700 shadow-sm">
                          {news.category}
                        </span>
                      </div>

                      <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2">
                            <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                            {news.date} • {news.author}
                          </p>
                          <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors line-clamp-2">
                            {news.title}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-3">
                            {news.summary}
                          </p>
                        </div>
                        
                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:text-teal-500 dark:group-hover:text-teal-300">
                          <span>Selengkapnya</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: AGENDA KEGIATAN */}
          {activeTab === 'agenda' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="text-center space-y-1 mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Jadwal Agenda Kegiatan Desa</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Ikuti berbagai kegiatan posyandu, gotong royong, pelatihan, hingga musyawarah warga.</p>
              </div>

              <div className="space-y-4">
                {AGENDAS_LIST.map((ag) => (
                  <motion.div
                    key={ag.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 shadow-md dark:shadow-xl flex flex-col sm:flex-row items-start gap-6 transition-all"
                  >
                    <div className="w-full sm:w-40 h-32 sm:h-36 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 shrink-0 relative">
                      <img src={ag.image} alt={ag.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900/90 text-teal-300 border border-slate-700 shadow-sm">
                        {ag.category}
                      </span>
                    </div>

                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-teal-600 dark:text-teal-400 font-bold">
                        <span className="flex items-center gap-1.5 bg-teal-500/10 px-3 py-1 rounded-lg border border-teal-500/20">
                          <Calendar className="w-3.5 h-3.5" />
                          {ag.date}
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                          <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          {ag.time}
                        </span>
                      </div>

                      <h3 className="font-bold text-lg text-slate-900 dark:text-white">{ag.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="font-semibold text-slate-800 dark:text-slate-300">{ag.location}</span>
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-800/80">
                        {ag.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PERATURAN DESA */}
          {activeTab === 'peraturan' && (
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="text-center space-y-1 mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Arsip Peraturan Desa (PERDES)</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Daftar regulasi resmi yang telah ditetapkan oleh Pemerintah Desa bersama BPD.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {REGULATIONS_LIST.map((reg) => (
                  <div key={reg.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/40 shadow-sm dark:shadow-none flex flex-col justify-between space-y-4 group">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2.5 py-1 rounded-md font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                          {reg.category}
                        </span>
                        <span className="text-slate-500 font-mono">No. {reg.number} Th. {reg.year}</span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors leading-snug">
                        {reg.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">Ditetapkan: {reg.date}</p>
                    </div>

                    <button
                      onClick={() => handleDownloadSim(reg.title, 'PDF')}
                      className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-teal-50 dark:bg-slate-950 dark:hover:bg-teal-600/20 border border-slate-200 hover:border-teal-300 dark:border-slate-800 dark:hover:border-teal-500/50 text-xs font-bold text-slate-700 hover:text-teal-700 dark:text-slate-300 dark:hover:text-white flex items-center justify-center gap-2 transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>Unduh Dokumen ({reg.fileSize})</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: TRANSPARANSI APBDES */}
          {activeTab === 'apbdes' && (
            <div className="space-y-10 max-w-5xl mx-auto">
              <div className="text-center space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 uppercase tracking-wide">
                  Transparansi Keuangan Publik
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
                  Realisasi APBDes Tahun Anggaran {APBDES_REPORT_2024.year}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Update Terakhir: {APBDES_REPORT_2024.lastUpdated} • SiLPA: Rp 0 (Serapan Anggaran 100%)
                </p>
              </div>

              {/* Kartu Ringkasan */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-md dark:shadow-xl">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Total Pendapatan Desa</span>
                  <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    Rp {(APBDES_REPORT_2024.pendapatan.total / 1000000000).toFixed(3)} M
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Dana Desa, ADD, PBH, & PADes</p>
                </div>

                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-md dark:shadow-xl">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Total Belanja & Program</span>
                  <p className="text-2xl font-black text-amber-600 dark:text-amber-400">
                    Rp {(APBDES_REPORT_2024.belanja.total / 1000000000).toFixed(3)} M
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">5 Bidang Penyelenggaraan Desa</p>
                </div>

                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-md dark:shadow-xl">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Pembiayaan Bersih</span>
                  <p className="text-2xl font-black text-teal-600 dark:text-teal-400">
                    Rp {(APBDES_REPORT_2024.pembiayaan.total / 1000000).toFixed(1)} Juta
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Penerimaan SiLPA Tahun Sebelumnya</p>
                </div>
              </div>

              {/* Rincian Detail dengan Progress Bar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Rincian Pendapatan */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm dark:shadow-none">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white border-l-4 border-emerald-500 pl-3">
                    Rincian Sumber Pendapatan
                  </h3>
                  
                  <div className="space-y-4">
                    {[
                      { label: 'Transfer Dana Desa & ADD', val: APBDES_REPORT_2024.pendapatan.transfer, pct: 81.6, col: 'bg-emerald-500' },
                      { label: 'Pendapatan Asli Desa (PADes)', val: APBDES_REPORT_2024.pendapatan.asliDesa, pct: 13.6, col: 'bg-teal-500' },
                      { label: 'Lain-lain Pendapatan Sah', val: APBDES_REPORT_2024.pendapatan.lainLain, pct: 4.8, col: 'bg-amber-500' },
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                          <span className="text-slate-900 dark:text-white">Rp {(item.val / 1000000).toLocaleString('id-ID')} Juta ({item.pct}%)</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
                          <div className={`h-full ${item.col}`} style={{ width: `${item.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rincian Belanja */}
                <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm dark:shadow-none">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white border-l-4 border-amber-500 pl-3">
                    Rincian Alokasi Belanja
                  </h3>
                  
                  <div className="space-y-4">
                    {[
                      { label: 'Pelaksanaan Pembangunan Desa', val: APBDES_REPORT_2024.belanja.pembangunan, pct: 41.3, col: 'bg-amber-500' },
                      { label: 'Penyelenggaraan Pemerintahan', val: APBDES_REPORT_2024.belanja.pemerintahan, pct: 35.0, col: 'bg-teal-500' },
                      { label: 'Pembinaan Kemasyarakatan', val: APBDES_REPORT_2024.belanja.pembinaan, pct: 9.5, col: 'bg-blue-500' },
                      { label: 'Pemberdayaan Masyarakat', val: APBDES_REPORT_2024.belanja.pemberdayaan, pct: 7.6, col: 'bg-emerald-500' },
                      { label: 'Penanggulangan & Bencana', val: APBDES_REPORT_2024.belanja.penanggulangan, pct: 6.6, col: 'bg-red-500' },
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                          <span className="text-slate-900 dark:text-white">Rp {(item.val / 1000000).toLocaleString('id-ID')} Jt ({item.pct}%)</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
                          <div className={`h-full ${item.col}`} style={{ width: `${item.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 6: GALERI KEGIATAN */}
          {activeTab === 'galeri' && (
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-1">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Galeri Foto Kegiatan & Pembangunan</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Arsip dokumentasi kegiatan kemasyarakatan, olahraga, posyandu, dan gotong royong.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {GALLERY_LIST.map((gal) => (
                  <motion.div
                    key={gal.id}
                    whileHover={{ scale: 1.03, translateY: -4 }}
                    className="group relative rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl"
                  >
                    <div className="h-56 overflow-hidden bg-slate-100 dark:bg-slate-950">
                      <img src={gal.image} alt={gal.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90" />
                    
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                        {gal.category}
                      </span>
                      <h3 className="font-bold text-sm mt-1.5 leading-snug">{gal.title}</h3>
                      <p className="text-[11px] text-slate-300 mt-0.5">{gal.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: UNDUHAN DOKUMEN */}
          {activeTab === 'unduhan' && (
            <div className="space-y-6 max-w-4xl mx-auto">
              <div className="text-center space-y-1 mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Pusat Unduhan Dokumen Warga</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Unduh formulir permohonan surat, laporan tahunan, dan panduan layanan dengan cepat.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DOWNLOADS_LIST.map((dl) => (
                  <div key={dl.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/40 shadow-sm dark:shadow-none flex items-center justify-between gap-4 group transition-all">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 font-mono font-bold text-xs border border-teal-500/20 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                        {dl.format}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">{dl.category}</span>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors line-clamp-1">{dl.title}</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{dl.date} • {dl.fileSize}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDownloadSim(dl.title, dl.format)}
                      className="p-2.5 rounded-xl bg-slate-50 hover:bg-teal-50 dark:bg-slate-950 dark:hover:bg-teal-600 text-slate-700 hover:text-teal-700 dark:text-slate-300 dark:hover:text-white transition-colors border border-slate-200 dark:border-slate-800 shrink-0"
                      title="Unduh file"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: FAQ / TANYA JAWAB */}
          {activeTab === 'faq' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="text-center space-y-1 mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Pertanyaan yang Sering Diajukan (FAQ)</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Temukan jawaban cepat atas kendala seputar pengurusan surat dan layanan desa.</p>
              </div>

              <div className="space-y-3">
                {FAQ_LIST.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div 
                      key={faq.id}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        isOpen ? 'bg-white dark:bg-slate-900 border-teal-500/50 shadow-md dark:shadow-lg' : 'bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm dark:shadow-none'
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full text-left p-5 font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center justify-between gap-4"
                      >
                        <span className="flex items-center gap-3">
                          <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'}`} />
                          <span>{faq.question}</span>
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-teal-600 dark:text-teal-400' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="px-5 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                              <p className="pl-8 border-l-2 border-teal-500/50">
                                {faq.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </div>
  );
};
