import React from 'react';
import { motion, Variants } from 'motion/react';
import { 
  ArrowRight, 
  FileText, 
  Users, 
  Building2, 
  TrendingUp, 
  ShieldCheck, 
  Calendar, 
  Bell, 
  Sparkles, 
  CheckCircle2, 
  MapPin,
  ChevronRight,
  Share2,
  Briefcase,
  Heart,
  Landmark,
  Headphones,
  Phone,
  Mail,
  GraduationCap,
  HeartPulse,
  Building,
  MoreHorizontal,
  IdCard,
  Truck
} from 'lucide-react';
import { NavPage, NewsItem } from '../types/village';
import { 
  VILLAGE_INFO as STATIC_VILLAGE_INFO, 
  SERVICES_LIST, 
  NEWS_LIST as STATIC_NEWS_LIST, 
  ANNOUNCEMENTS_LIST, 
  GALLERY_LIST as STATIC_GALLERY_LIST,
  POTENSI_DESA_LIST
} from '../data/villageData';
import { useVillageDb } from '../hooks/useVillageDb';

const getServiceIcon = (id: string) => {
  switch (id) {
    case 'surat-keterangan':
      return <FileText className="w-6 h-6" />;
    case 'surat-pengantar':
      return <IdCard className="w-6 h-6" />;
    case 'surat-usaha':
      return <Users className="w-6 h-6" />;
    case 'surat-pindah':
      return <Truck className="w-6 h-6" />;
    case 'surat-tidak-mampu':
      return <GraduationCap className="w-6 h-6" />;
    case 'surat-sehat':
      return <HeartPulse className="w-6 h-6" />;
    case 'surat-domisili':
      return <Calendar className="w-6 h-6" />;
    case 'layanan-lainnya':
    default:
      return <MoreHorizontal className="w-6 h-6" />;
  }
};

interface BerandaViewProps {
  onNavigate: (page: NavPage, subTab?: string) => void;
  onSelectNews?: (news: NewsItem) => void;
}

export const BerandaView: React.FC<BerandaViewProps> = ({ onNavigate, onSelectNews }) => {
  const { villageInfo: VILLAGE_INFO, newsList: NEWS_LIST, galleryList: GALLERY_LIST, announcementsList } = useVillageDb();

  // Varian animasi bertahap untuk pemuatan awal halaman
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: 'easeOut' } 
    },
  };

  const importantAnnouncements = announcementsList.filter(a => a.isImportant);

  return (
    <div className="space-y-16 pb-12 pt-6">
      
      {/* 1. BAR PENGUMUMAN PENTING (jika ada) */}
      {importantAnnouncements.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50/90 via-amber-100/50 to-teal-50/50 dark:from-amber-500/15 dark:via-slate-900 dark:to-teal-500/10 border border-amber-300 dark:border-amber-500/40 shadow-sm dark:shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">Pengumuman Penting</span>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white line-clamp-1">{importantAnnouncements[0].title}</h4>
              </div>
            </div>
            <button
              onClick={() => onNavigate('informasi', 'pengumuman')}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition-all shrink-0 self-end sm:self-auto flex items-center gap-1.5 shadow-sm"
            >
              <span>Selengkapnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </section>
      )}

      {/* 3. SEKILAS DESA & STATISTIK UTAMA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { label: 'Total Penduduk', value: `${VILLAGE_INFO.stats.totalPopulation.toLocaleString('id-ID')} Jiwa`, desc: 'Terdiri dari 1.278 Laki-laki & 1.270 Perempuan', icon: Users, color: 'from-teal-500 to-emerald-600' },
            { label: 'Kepala Keluarga (KK)', value: `${VILLAGE_INFO.stats.totalFamilies.toLocaleString('id-ID')} KK`, desc: 'Tersebar di 3 Dusun Utama', icon: Building2, color: 'from-blue-500 to-teal-600' },
            { label: 'Luas Wilayah', value: VILLAGE_INFO.stats.areaSize, desc: 'Lahan pertanian subur & perkebunan', icon: MapPin, color: 'from-emerald-500 to-amber-600' },
            { label: 'Pertumbuhan UMKM', value: '120+ Unit', desc: 'Dukung kemandirian ekonomi warga', icon: TrendingUp, color: 'from-amber-500 to-orange-600' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.03, translateY: -4 }}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/80 shadow-xl relative overflow-hidden group transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">{stat.value}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-medium">{stat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. LAYANAN KAMI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Header Judul & Deskripsi */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3">
            <div className="h-0.5 w-12 sm:w-24 bg-emerald-600 dark:bg-emerald-500/80 rounded-full" />
            <div className="flex items-center gap-2 sm:gap-2.5 text-2xl sm:text-3xl font-black text-emerald-800 dark:text-emerald-400">
              <Landmark className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>Layanan Kami</span>
            </div>
            <div className="h-0.5 w-12 sm:w-24 bg-emerald-600 dark:bg-emerald-500/80 rounded-full" />
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">
            Berbagai layanan administrasi dan informasi yang dapat diakses oleh masyarakat {VILLAGE_INFO.name} secara mudah dan transparan.
          </p>
        </div>

        {/* Grid 4 Kolom x 2 Baris (Semua 8 Layanan) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {SERVICES_LIST.map((srv) => (
            <motion.div
              key={srv.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, translateY: -4 }}
              onClick={() => onNavigate('layanan', srv.id)}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/60 dark:hover:border-emerald-500/60 shadow-sm hover:shadow-lg hover:shadow-emerald-950/5 dark:hover:shadow-emerald-950/20 cursor-pointer flex items-start gap-3.5 sm:gap-4 group transition-all h-full"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-800/50 group-hover:bg-emerald-600 group-hover:text-white dark:group-hover:bg-emerald-500 transition-all shadow-sm">
                {getServiceIcon(srv.id)}
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors mb-1.5 leading-snug">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {srv.shortDesc}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-800 dark:group-hover:text-emerald-300 transition-colors">
                  <span>Lihat Detail</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Banner Butuh Bantuan? */}
        <div className="mt-8 sm:mt-10 p-6 sm:p-8 rounded-3xl bg-emerald-50/60 dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800 items-center">
            
            {/* Kolom 1: Butuh Bantuan? */}
            <div className="lg:col-span-4 flex items-start gap-4 pt-4 sm:pt-0 lg:pr-6 first:pt-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200/80 dark:border-emerald-800/60 shadow-sm">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm sm:text-base text-emerald-900 dark:text-white mb-1">
                  Butuh Bantuan?
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Jika Anda membutuhkan bantuan atau informasi lebih lanjut, silakan hubungi kami melalui kontak yang tersedia.
                </p>
              </div>
            </div>

            {/* Kolom 2: Telepon / WhatsApp */}
            <div className="lg:col-span-2 flex items-center gap-3.5 pt-4 sm:pt-0 lg:px-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">Telepon / WhatsApp</span>
                <a href={`https://wa.me/${VILLAGE_INFO.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="font-extrabold text-sm sm:text-base text-emerald-800 dark:text-emerald-400 mt-0.5 block hover:underline">
                  {VILLAGE_INFO.whatsapp}
                </a>
              </div>
            </div>

            {/* Kolom 3: Email */}
            <div className="lg:col-span-3 flex items-center gap-3.5 pt-4 sm:pt-0 lg:px-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">Email</span>
                <a href={`mailto:${VILLAGE_INFO.email}`} className="font-extrabold text-xs sm:text-sm text-emerald-800 dark:text-emerald-400 mt-0.5 block truncate hover:underline">
                  {VILLAGE_INFO.email}
                </a>
              </div>
            </div>

            {/* Kolom 4: Kantor Desa */}
            <div className="lg:col-span-3 flex items-center gap-3.5 pt-4 sm:pt-0 lg:pl-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">Kantor Desa</span>
                <span className="font-bold text-xs text-slate-800 dark:text-slate-300 mt-0.5 block line-clamp-2 leading-snug">
                  {VILLAGE_INFO.address}
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. POTENSI DESA UNGGULAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50/70 to-emerald-50 dark:from-teal-950/60 dark:via-slate-900 dark:to-emerald-950/40 border border-emerald-200 dark:border-teal-500/30 shadow-md dark:shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-4 text-center lg:text-left">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-800 dark:bg-teal-500/20 dark:text-teal-300 border border-emerald-500/30 dark:border-teal-500/30">
                Potensi & Kemandirian
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Mengenal Potensi Unggulan {VILLAGE_INFO.name}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Dari lahan pertanian organik seluas 850 Ha, wisata air terjun lestari, hingga sentra kerajinan UMKM. Kami berkomitmen mengolah potensi lokal demi kesejahteraan masyarakat.
              </p>
              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate('profil', 'potensi')}
                  className="px-6 py-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 font-extrabold text-sm shadow-lg flex items-center gap-2 mx-auto lg:mx-0 transition-all"
                >
                  <span>Jelajahi Potensi Desa</span>
                  <ArrowRight className="w-4 h-4 text-white dark:text-teal-600" />
                </motion.button>
              </div>
            </div>

            {/* Pratinjau cepat 2 kartu potensi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto">
              {POTENSI_DESA_LIST.slice(0, 2).map((pot) => (
                <div key={pot.id} className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 w-full sm:w-64 space-y-3 shadow-sm dark:shadow-none">
                  <div className="h-32 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 relative">
                    <img src={pot.image} alt={pot.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/90 dark:bg-slate-900/90 text-emerald-700 dark:text-teal-400 border border-slate-200 dark:border-slate-700 shadow-xs">
                      {pot.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">{pot.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">{pot.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. BERITA & KEGIATAN TERBARU */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 dark:text-teal-400">Kabar Desa</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
              Berita & Kegiatan Terbaru
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('informasi', 'berita')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-teal-600 dark:text-teal-400 text-xs font-bold border border-slate-200 dark:border-slate-700/80 flex items-center gap-2 transition-all self-start sm:self-auto shadow-sm"
          >
            <span>Semua Berita</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {NEWS_LIST.slice(0, 3).map((news) => (
            <motion.div
              key={news.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, translateY: -6 }}
              onClick={() => (onSelectNews ? onSelectNews(news) : onNavigate('informasi', 'berita'))}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl hover:border-teal-500/50 cursor-pointer flex flex-col group transition-all"
            >
              {/* Gambar Kartu */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950">
                <img 
                  src={news.image} 
                  alt={news.title} 
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/90 text-teal-300 border border-slate-700 backdrop-blur-md">
                  {news.category}
                </span>
              </div>

              {/* Konten Kartu */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      {news.date}
                    </span>
                    <span>•</span>
                    <span>Oleh: {news.author}</span>
                  </div>
                  
                  <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors line-clamp-2 leading-snug">
                    {news.title}
                  </h3>
                  
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {news.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:text-teal-500 dark:group-hover:text-teal-300">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 7. PRATINJAU GALERI KEGIATAN DESA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 dark:text-teal-400">Dokumentasi</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
              Galeri Kegiatan Desa
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('informasi', 'galeri')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-teal-600 dark:text-teal-400 text-xs font-bold border border-slate-200 dark:border-slate-700/80 flex items-center gap-2 transition-all self-start sm:self-auto shadow-sm"
          >
            <span>Lihat Galeri Lengkap</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_LIST.slice(0, 4).map((gal) => (
            <motion.div
              key={gal.id}
              whileHover={{ scale: 1.03 }}
              onClick={() => onNavigate('informasi', 'galeri')}
              className="relative h-44 sm:h-56 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 group cursor-pointer shadow-lg"
            >
              <img 
                src={gal.image} 
                alt={gal.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider bg-slate-900/80 px-2 py-0.5 rounded">
                  {gal.category}
                </span>
                <p className="text-xs font-bold mt-1 line-clamp-1">{gal.title}</p>
                <p className="text-[10px] text-slate-400">{gal.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};
