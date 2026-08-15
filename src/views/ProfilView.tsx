import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  MapPin, 
  Clock, 
  Target, 
  TrendingUp, 
  Sparkles, 
  Building2, 
  Landmark, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Award,
  ShieldCheck,
  Calendar,
  MessageSquare,
  ArrowRight,
  Handshake,
  Briefcase,
  Eye,
  BookOpen,
  Leaf,
  Map,
  Mountain,
  Thermometer,
  CloudRain,
  Layers,
  Sun,
  Compass,
  Info,
  Home,
  ExternalLink
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { ProfilTab, NavPage } from '../types/village';
import { 
  VILLAGE_INFO as STATIC_VILLAGE_INFO, 
  VILLAGE_TIMELINE, 
  CORE_VALUES, 
  VILLAGE_OFFICIALS, 
  POTENSI_DESA_LIST, 
  DEMOGRAPHIC_DATA 
} from '../data/villageData';
import { useVillageDb } from '../hooks/useVillageDb';

const CustomDonutChart: React.FC<{
  data: { name: string; count: number | string; percentage: string; color: string; val: number }[];
}> = ({ data }) => {
  const size = 110;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col items-center justify-between gap-3 my-auto pt-2 w-full">
      {/* Diagram Lingkaran Centered */}
      <div className="relative shrink-0 mx-auto my-1" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
          {data.map((slice, i) => {
            const strokeDasharray = `${(slice.val / 100) * circumference} ${circumference}`;
            const strokeDashoffset = -(accumulatedPercent / 100) * circumference;
            accumulatedPercent += slice.val;
            return (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 shadow-inner" />
        </div>
      </div>

      {/* Legenda Data Rapi & Teratur (Tidak Saling Menumpuk) */}
      <div className="space-y-2 w-full text-xs border-t border-slate-100 dark:border-slate-800/80 pt-3 mt-1">
        {data.map((slice, i) => (
          <div key={i} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm" style={{ backgroundColor: slice.color }} />
              <span className="text-slate-700 dark:text-slate-200 font-semibold text-[11px] sm:text-xs truncate" title={slice.name}>
                {slice.name}
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="text-slate-900 dark:text-white font-bold text-[11px] sm:text-xs">{slice.count}</span>
              <span className="text-slate-500 dark:text-slate-400 text-[10px] sm:text-[11px] font-medium ml-1">({slice.percentage})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface ProfilViewProps {
  activeTab: ProfilTab;
  onTabChange: (tab: ProfilTab) => void;
  onNavigate: (page: NavPage, subTab?: string) => void;
}

export const ProfilView: React.FC<ProfilViewProps> = ({ activeTab, onTabChange, onNavigate }) => {
  const { villageInfo: VILLAGE_INFO } = useVillageDb();
  const tabs: { id: ProfilTab; label: string; icon: any }[] = [
    { id: 'sekilas', label: 'Sekilas Desa', icon: Sparkles },
    { id: 'sejarah', label: 'Sejarah Desa', icon: Clock },
    { id: 'visimisi', label: 'Visi & Misi', icon: Target },
    { id: 'pemerintahan', label: 'Pemerintahan Desa', icon: Users },
    { id: 'wilayah', label: 'Wilayah & Demografi', icon: MapPin },
    { id: 'potensi', label: 'Potensi Desa', icon: TrendingUp },
  ];

  return (
    <div className="pt-4 sm:pt-6 pb-16 space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Halaman */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-300 text-xs font-bold tracking-wide uppercase">
          <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Profil & Kelembagaan</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Profil {VILLAGE_INFO.name}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Mengenal lebih dekat sejarah, pemerintahan, demografi, hingga potensi unggulan yang menjadi kekuatan pembangun {VILLAGE_INFO.name}.
        </p>
      </div>

      {/* Sub-Tab Navigasi */}
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 border-b border-slate-200 dark:border-slate-800 no-scrollbar gap-2 sm:gap-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onTabChange(t.id)}
              className={`px-4 py-3 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2.5 relative ${
                isActive
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}`} />
              <span>{t.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicatorProfil"
                  className="absolute -bottom-[13px] left-0 right-0 h-1 bg-emerald-600 dark:bg-emerald-500 rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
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
          
          {/* TAB 1: SEKILAS DESA */}
          {activeTab === 'sekilas' && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Selamat Datang di {VILLAGE_INFO.name}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {VILLAGE_INFO.name} adalah salah satu desa percontohan yang terletak di wilayah administrasi {VILLAGE_INFO.subdistrict}, {VILLAGE_INFO.district}, {VILLAGE_INFO.province}. Berdiri sejak tahun {VILLAGE_INFO.stats.foundedYear}, desa kami terus mengalami pesatnya perkembangan kemajuan dengan memadukan kearifan lokal budaya gotong royong dan pemanfaatan teknologi digital masa kini.
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    Dengan luas wilayah mencapai <span className="text-emerald-600 dark:text-teal-400 font-bold">{VILLAGE_INFO.stats.areaSize}</span> dan total penduduk sebanyak <span className="text-emerald-600 dark:text-teal-400 font-bold">{VILLAGE_INFO.stats.totalPopulation.toLocaleString('id-ID')} jiwa</span>, masyarakat hidup rukun, damai, dan produktif dalam sektor pertanian organik, peternakan, serta wirausaha UMKM BUMDes.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Kode Desa</span>
                      <p className="text-lg font-black text-slate-900 dark:text-white mt-1">{VILLAGE_INFO.stats.code}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Total Kepala Keluarga</span>
                      <p className="text-lg font-black text-slate-900 dark:text-white mt-1">{VILLAGE_INFO.stats.totalFamilies} KK</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm col-span-2 sm:col-span-1">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Kodepos</span>
                      <p className="text-lg font-black text-slate-900 dark:text-white mt-1">{VILLAGE_INFO.postalCode}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 shadow-md relative">
                    <img 
                      src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80" 
                      alt={`Balai ${VILLAGE_INFO.name}`} 
                      className="w-full h-80 object-cover rounded-2xl" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white shadow-lg">
                      <p className="text-xs font-bold text-teal-400 uppercase">Pusat Pelayanan & Pemerintahan</p>
                      <h4 className="font-bold text-sm mt-0.5">Balai {VILLAGE_INFO.name}</h4>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Jam Operasional */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50/60 to-emerald-50 dark:from-slate-900 dark:via-teal-950/50 dark:to-slate-900 border border-emerald-200 dark:border-teal-500/30 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600/15 dark:bg-teal-500/20 text-emerald-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Jam Operasional Pelayanan Warga</h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {VILLAGE_INFO.operatingHours.days} • Pukul {VILLAGE_INFO.operatingHours.hours} (Istirahat {VILLAGE_INFO.operatingHours.breakTime})
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('layanan')}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md shrink-0 flex items-center gap-2"
                >
                  <span>Ajukan Layanan Online</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: SEJARAH DESA */}
          {activeTab === 'sejarah' && (
            <div className="space-y-10 max-w-4xl mx-auto">
              <div className="text-center space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Jejak Sejarah & Perkembangan Desa</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Perjalanan panjang {VILLAGE_INFO.name} dari masa pemukiman awal hingga menjadi desa digital berprestasi.
                </p>
              </div>

              {/* Lini Masa (Timeline) */}
              <div className="relative border-l-2 border-emerald-600/40 dark:border-teal-600/40 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
                {VILLAGE_TIMELINE.map((ev, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                    className="relative bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm group hover:border-emerald-500/50 dark:hover:border-teal-500/50 transition-all"
                  >
                    {/* Titik Lingkaran */}
                    <div className="absolute -left-[35px] sm:-left-[51px] top-6 w-8 h-8 rounded-full bg-white dark:bg-slate-950 border-4 border-emerald-600 dark:border-teal-500 flex items-center justify-center text-emerald-600 dark:text-teal-400 shadow-md">
                      <div className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-teal-400 animate-ping" />
                    </div>

                    <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/15 dark:bg-teal-500/20 text-emerald-700 dark:text-teal-300 border border-emerald-500/30 dark:border-teal-500/30 mb-2">
                      {ev.year}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-teal-300 transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {ev.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: VISI & MISI */}
          {activeTab === 'visimisi' && (
            <div className="space-y-12 py-4">
              
              {/* Header: Visi Desa */}
              <div className="flex items-center justify-center gap-4">
                <div className="h-[2px] w-12 sm:w-24 bg-emerald-600 dark:bg-emerald-500 rounded-full" />
                <h2 className="text-lg sm:text-2xl font-black text-emerald-900 dark:text-emerald-400 tracking-wide uppercase">
                  Visi Desa
                </h2>
                <div className="h-[2px] w-12 sm:w-24 bg-emerald-600 dark:bg-emerald-500 rounded-full" />
              </div>

              {/* Kartu Visi */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-700 dark:bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Eye className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                
                <div className="flex-1 text-center sm:text-left relative">
                  <p className="text-lg sm:text-2xl font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                    <span className="text-3xl sm:text-5xl font-serif font-black text-emerald-700 dark:text-emerald-400 leading-none inline-block mr-2 align-top">“</span>
                    Terwujudnya {VILLAGE_INFO.name} yang mandiri, sejahtera, dan berdaya saing melalui pelayanan yang transparan, partisipatif, dan berkelanjutan.
                    <span className="text-3xl sm:text-5xl font-serif font-black text-emerald-700 dark:text-emerald-400 leading-none inline-block ml-2 align-bottom">”</span>
                  </p>
                </div>
              </div>

              {/* Header: Misi Desa */}
              <div className="flex items-center justify-center gap-4 pt-4">
                <div className="h-[2px] w-12 sm:w-24 bg-emerald-600 dark:bg-emerald-500 rounded-full" />
                <h2 className="text-lg sm:text-2xl font-black text-emerald-900 dark:text-emerald-400 tracking-wide uppercase">
                  Misi Desa
                </h2>
                <div className="h-[2px] w-12 sm:w-24 bg-emerald-600 dark:bg-emerald-500 rounded-full" />
              </div>

              {/* Grid 5 Kartu Misi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
                {[
                  {
                    num: 1,
                    icon: Users,
                    title: 'Meningkatkan kualitas pelayanan publik',
                    desc: 'Mewujudkan pelayanan yang cepat, transparan, akuntabel, dan mudah diakses oleh seluruh masyarakat.'
                  },
                  {
                    num: 2,
                    icon: TrendingUp,
                    title: 'Meningkatkan perekonomian masyarakat',
                    desc: 'Mengembangkan potensi lokal dan usaha masyarakat guna menciptakan ekonomi desa yang mandiri dan berkelanjutan.'
                  },
                  {
                    num: 3,
                    icon: BookOpen,
                    title: 'Meningkatkan kualitas sumber daya manusia',
                    desc: 'Mendorong pendidikan, pelatihan, dan pemberdayaan masyarakat untuk meningkatkan keterampilan dan pengetahuan.'
                  },
                  {
                    num: 4,
                    icon: Leaf,
                    title: 'Menjaga kelestarian lingkungan',
                    desc: 'Melestarikan lingkungan hidup dan mengelola sumber daya alam secara bijak untuk keberlanjutan desa.'
                  },
                  {
                    num: 5,
                    icon: Handshake,
                    title: 'Meningkatkan partisipasi masyarakat',
                    desc: 'Membangun semangat gotong royong dan partisipasi aktif masyarakat dalam pembangunan desa.'
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.num}
                      whileHover={{ y: -5 }}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center group hover:border-emerald-500 dark:hover:border-emerald-500 transition-all relative"
                    >
                      {/* Ikon di dalam kotak lingkaran */}
                      <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all shadow-sm">
                        <Icon className="w-8 h-8" />
                      </div>

                      {/* Lencana lingkaran angka kecil di bawah ikon */}
                      <div className="w-6 h-6 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center -mt-6 mb-4 relative z-10 shadow-sm border-2 border-white dark:border-slate-900 group-hover:scale-110 transition-transform">
                        {item.num}
                      </div>

                      {/* Judul dengan lencana atau teks tebal */}
                      <div className="flex items-center justify-center gap-1.5 mb-2.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-700 text-white font-bold text-[11px] flex items-center justify-center shrink-0 sm:hidden">
                          {item.num}
                        </span>
                        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      {/* Deskripsi */}
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Banner Kutipan Hijau Bagian Bawah dengan Ilustrasi Pemandangan */}
              <div className="bg-gradient-to-r from-emerald-50/90 via-teal-50/60 to-emerald-50/90 dark:from-emerald-950/40 dark:via-slate-900 dark:to-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="flex items-start gap-4 max-w-3xl z-10">
                  <span className="text-4xl sm:text-6xl font-serif font-black text-emerald-700 dark:text-emerald-400 leading-none shrink-0 -mt-2">“</span>
                  <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                    Dengan semangat kebersamaan dan gotong royong, kita wujudkan {VILLAGE_INFO.name} yang lebih baik untuk generasi sekarang dan yang akan datang.
                  </p>
                </div>

                {/* Ilustrasi Pemandangan Desa */}
                <div className="relative w-56 sm:w-64 h-20 flex items-end justify-end shrink-0 opacity-80 dark:opacity-60">
                  <div className="w-full flex items-end justify-between text-emerald-700 dark:text-emerald-400">
                    <svg viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                      {/* Perbukitan di latar belakang */}
                      <path d="M0 60 L40 35 Q60 25 80 40 L120 60 Z" fill="currentColor" fillOpacity="0.15" />
                      <path d="M60 60 L110 20 Q140 10 170 30 L220 60 Z" fill="currentColor" fillOpacity="0.2" />
                      <path d="M150 60 L190 25 Q210 15 240 45 L240 60 Z" fill="currentColor" fillOpacity="0.15" />
                      {/* Rumah-rumah */}
                      <path d="M20 60 L20 45 L30 38 L40 45 L40 60 Z" fill="currentColor" fillOpacity="0.7" />
                      <path d="M26 60 L26 50 L34 50 L34 60 Z" fill="white" />
                      <path d="M50 60 L50 42 L65 32 L80 42 L80 60 Z" fill="currentColor" />
                      <path d="M58 60 L58 48 L72 48 L72 60 Z" fill="white" />
                      <path d="M180 60 L180 44 L195 34 L210 44 L210 60 Z" fill="currentColor" fillOpacity="0.8" />
                      <path d="M188 60 L188 48 L202 48 L202 60 Z" fill="white" />
                      {/* Pepohonan */}
                      <circle cx="95" cy="48" r="8" fill="currentColor" fillOpacity="0.6" />
                      <rect x="94" y="48" width="2" height="12" fill="currentColor" />
                      <circle cx="160" cy="45" r="10" fill="currentColor" fillOpacity="0.5" />
                      <rect x="159" y="45" width="2" height="15" fill="currentColor" />
                      <circle cx="225" cy="50" r="7" fill="currentColor" fillOpacity="0.6" />
                      <rect x="224" y="50" width="2" height="10" fill="currentColor" />
                      {/* Garis tanah */}
                      <line x1="0" y1="59" x2="240" y2="59" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: PEMERINTAHAN DESA */}
          {activeTab === 'pemerintahan' && (
            <div className="space-y-10">
              
              {/* Grid Atas 2 Kolom: Info Kiri & Struktur Bagan Organisasi Kanan */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Kolom Kiri (4 Kolom): Tentang & Tugas */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Kartu 1: Tentang Pemerintahan Desa */}
                  <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                        <Landmark className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg text-emerald-700 dark:text-emerald-400">
                        Tentang Pemerintahan Desa
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Pemerintahan {VILLAGE_INFO.name} dipimpin oleh Kepala Desa yang dipilih secara langsung oleh masyarakat. Dalam menjalankan tugasnya, Kepala Desa dibantu oleh perangkat desa yang professional dan bertanggung jawab sesuai dengan bidang masing-masing.
                    </p>

                    <div className="pt-2 divide-y divide-slate-100 dark:divide-slate-800/80 text-xs sm:text-sm">
                      <div className="py-2.5 flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Nama Desa
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">{VILLAGE_INFO.name}</span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Kecamatan
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">Makmur</span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                          <Landmark className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Kabupaten
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">Sejahtera</span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Provinsi
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">Provinsi Sejahtera</span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                          <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Jabatan Kepala Desa
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">Kepala Desa</span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Periode
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">2023 - 2029</span>
                      </div>
                    </div>
                  </div>

                  {/* Kartu 2: Tugas Pemerintahan Desa */}
                  <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg text-emerald-700 dark:text-emerald-400">
                        Tugas Pemerintahan Desa
                      </h3>
                    </div>

                    <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {[
                        'Melaksanakan penyelenggaraan pemerintahan desa.',
                        'Melaksanakan pembangunan desa.',
                        'Pembinaan kemasyarakatan desa.',
                        'Pemberdayaan masyarakat desa.',
                        'Menjaga ketenteraman dan ketertiban masyarakat desa.',
                      ].map((tugas, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{tugas}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Kolom Kanan (8 Kolom): Struktur Pemerintahan Desa */}
                <div className="lg:col-span-8 space-y-6">
                  
                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                      Struktur Pemerintahan Desa
                    </h3>
                    <div className="w-20 h-1 bg-emerald-600 dark:bg-emerald-500 rounded-full" />
                  </div>

                  {/* Bagan Hierarki Struktur Organisasi */}
                  <div className="overflow-x-auto pb-4 pt-2 no-scrollbar">
                    <div className="min-w-[760px] flex flex-col items-center">
                      
                      {/* TINGKAT 1: KEPALA DESA */}
                      <div className="flex flex-col items-center">
                        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 w-72 hover:border-emerald-500/50 transition-all group">
                          <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-emerald-500/40 group-hover:border-emerald-400 transition-colors">
                            <img src={VILLAGE_OFFICIALS[0].image} alt={VILLAGE_OFFICIALS[0].name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div className="text-left">
                            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Kepala Desa</p>
                            <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">Budi Santoso</h4>
                          </div>
                        </div>
                        {/* Garis vertikal turun dari Kades ke bar horizontal Tingkat 2 */}
                        <div className="w-0.5 h-8 bg-emerald-500/60" />
                      </div>

                      {/* TINGKAT 2: SEKDES & KAUR */}
                      <div className="w-full relative pt-6">
                        {/* Bar penghubung horizontal untuk Tingkat 2 */}
                        <div className="absolute top-0 left-[12.5%] right-[12.5%] h-0.5 bg-emerald-500/60" />

                        {/* Garis Utama dari bar horizontal Tingkat 2 ke bar horizontal Tingkat 3 */}
                        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-emerald-500/60 -z-0" />

                        {/* 4 Kolom untuk Tingkat 2 */}
                        <div className="grid grid-cols-4 w-full relative z-10 pb-10">
                          {[
                            { title: 'Sekretaris Desa', name: 'Siti Aisyah', img: VILLAGE_OFFICIALS[1].image },
                            { title: 'Kaur Pemerintahan', name: 'Ahmad Fauzi', img: VILLAGE_OFFICIALS[2].image },
                            { title: 'Kaur Keuangan', name: 'Dewi Lestari', img: VILLAGE_OFFICIALS[3].image },
                            { title: 'Kaur Perencanaan', name: 'Rudi Hermawan', img: VILLAGE_OFFICIALS[4].image },
                          ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center px-1.5">
                              {/* Batang vertikal dari bar horizontal turun ke kartu */}
                              <div className="w-0.5 h-6 bg-emerald-500/60 -mt-6 mb-0" />
                              <div className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2.5 hover:border-emerald-500/50 transition-all group">
                                <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 group-hover:border-emerald-500/50 transition-colors">
                                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                                <div className="text-left min-w-0 flex-1">
                                  <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 truncate">{item.title}</p>
                                  <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white mt-0.5 truncate">{item.name}</h5>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* TINGKAT 3: KASI & KEPALA DUSUN */}
                      <div className="w-full relative pt-6">
                        {/* Bar penghubung horizontal untuk Tingkat 3 */}
                        <div className="absolute top-0 left-[12.5%] right-[12.5%] h-0.5 bg-emerald-500/60" />

                        {/* 4 Kolom untuk Tingkat 3 */}
                        <div className="grid grid-cols-4 w-full relative z-10">
                          {[
                            { title: 'Kasi Pemerintahan', name: 'Joko Prasetyo', img: VILLAGE_OFFICIALS[5].image, isDusun: false },
                            { title: 'Kasi Kesejahteraan', name: 'Nurul Hidayah', img: VILLAGE_OFFICIALS[6].image, isDusun: false },
                            { title: 'Kasi Pelayanan', name: 'Andi Saputra', img: VILLAGE_OFFICIALS[7].image, isDusun: false },
                            { title: 'Kepala Dusun', name: '(3 Dusun)', isDusun: true },
                          ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center px-1.5">
                              {/* Batang vertikal dari bar horizontal turun ke kartu */}
                              <div className="w-0.5 h-6 bg-emerald-500/60 -mt-6 mb-0" />
                              <div className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2.5 hover:border-emerald-500/50 transition-all group">
                                {item.isDusun ? (
                                  <div className="w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                    <Users className="w-5 h-5" />
                                  </div>
                                ) : (
                                  <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 group-hover:border-emerald-500/50 transition-colors">
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                  </div>
                                )}
                                <div className="text-left min-w-0 flex-1">
                                  <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 truncate">{item.title}</p>
                                  <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white mt-0.5 truncate">{item.name}</h5>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

              </div>

              {/* Kartu Banner 4 Kolom Bagian Bawah */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800">
                  
                  <div className="flex items-start gap-4 pt-4 sm:pt-0 first:pt-0">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white">Pemerintahan yang Melayani</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Kami siap melayani masyarakat dengan sepenuh hati untuk kemajuan {VILLAGE_INFO.name}.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pt-4 sm:pt-0 lg:pl-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                      <Handshake className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white">Transparan</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Setiap kebijakan dan informasi disampaikan secara terbuka.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pt-4 sm:pt-0 lg:pl-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white">Akuntabel</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Bertanggung jawab atas setiap tugas dan keputusan.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pt-4 sm:pt-0 lg:pl-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white">Profesional</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Bekerja dengan kompeten dan berorientasi pada pelayanan.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* TAB 5: WILAYAH & DEMOGRAFI */}
          {activeTab === 'wilayah' && (
            <div className="space-y-8 py-2">
              
              {/* BARIS ATAS: Grid 3 Kartu */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Kartu 1: Wilayah Administrasi */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg text-emerald-800 dark:text-emerald-400">
                        Wilayah Administrasi
                      </h3>
                    </div>
                    
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {VILLAGE_INFO.name} berada di Kecamatan {VILLAGE_INFO.subdistrict}, Kabupaten {VILLAGE_INFO.district}, Provinsi {VILLAGE_INFO.province}.
                    </p>

                    <div className="space-y-2.5 pt-1 text-xs sm:text-sm">
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/60">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Luas Wilayah
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">1.250 Ha</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/60">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Jumlah Dusun
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">3 Dusun</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/60">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Home className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> RT
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">18 RT</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> RW
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">6 RW</span>
                      </div>
                    </div>
                  </div>

                  {/* Batas Wilayah */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">
                      <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Batas Wilayah</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span className="text-slate-500">Utara</span>
                        <span className="font-bold ml-auto">: Desa Makmur</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span className="text-slate-500">Selatan</span>
                        <span className="font-bold ml-auto">: Desa Bersama</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span className="text-slate-500">Timur</span>
                        <span className="font-bold ml-auto">: Desa Sejahtera</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span className="text-slate-500">Barat</span>
                        <span className="font-bold ml-auto">: Desa Harapan</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kartu 2: Peta Wilayah Desa (Google Maps) */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                        <Map className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg text-emerald-800 dark:text-emerald-400">
                        Peta Wilayah Desa
                      </h3>
                    </div>
                    <a
                      href="https://maps.google.com/maps?q=Desa+Wisata+Pujon+Kidul,+Malang,+Jawa+Timur"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800/60 transition-all shrink-0"
                    >
                      <span>Buka Peta</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Iframe Google Maps Nyata */}
                  <div className="bg-slate-100 dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 relative flex-1 min-h-[260px] shadow-inner">
                    <iframe
                      title={`Peta Wilayah ${VILLAGE_INFO.name} (Google Maps)`}
                      src="https://maps.google.com/maps?q=Desa+Wisata+Pujon+Kidul,+Malang,+Jawa+Timur&hl=id&z=15&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0, minHeight: '260px' }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full absolute inset-0"
                    />
                  </div>

                  {/* Keterangan Alamat Bagian Bawah */}
                  <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 pt-1">
                    <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{VILLAGE_INFO.name} (Representasi Lokasi Google Maps Desa Wisata di Indonesia)</span>
                  </div>
                </div>

                {/* Kartu 3: Kondisi Geografis */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                        <Mountain className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-lg text-emerald-800 dark:text-emerald-400">
                        Kondisi Geografis
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {VILLAGE_INFO.name} memiliki kondisi geografis yang mendukung berbagai aktivitas masyarakat, terutama di sektor pertanian.
                    </p>

                    <div className="space-y-2.5 pt-1 text-xs sm:text-sm divide-y divide-slate-100 dark:divide-slate-800/60">
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Mountain className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Ketinggian
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">250 mdpl</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Map className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Topografi
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">Dataran dan Perbukitan</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Sun className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Iklim
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">Tropis</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <CloudRain className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Curah Hujan
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">2.100 mm/tahun</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Thermometer className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Suhu Rata-rata
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">26°C - 32°C</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Jenis Tanah
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">Latosol</span>
                      </div>
                      <div className="flex items-center justify-between py-1.5">
                        <span className="text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                          <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Penggunaan Lahan
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white text-right">Pertanian, Permukiman, Perkebunan</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* BARIS TENGAH: Grid Demografi Penduduk */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                
                {/* Kolom 1: Pengantar Data Demografi */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white">
                      <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>Data Demografi</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Berikut adalah data statistik penduduk {VILLAGE_INFO.name} berdasarkan pembaruan data kependudukan terbaru.
                    </p>
                  </div>

                  {/* Kotak Sorotan Total Penduduk */}
                  <div className="mt-auto p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-600 dark:text-slate-300 font-medium block">Total Penduduk</span>
                      <span className="text-xl font-black text-emerald-700 dark:text-emerald-400">1.250 Jiwa</span>
                    </div>
                  </div>
                </div>

                {/* Kolom 2: Berdasarkan Jenis Kelamin */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2">
                    Penduduk Berdasarkan Jenis Kelamin
                  </h4>
                  <CustomDonutChart 
                    data={[
                      { name: 'Laki-laki', count: '620', percentage: '49,6%', color: '#3b82f6', val: 49.6 },
                      { name: 'Perempuan', count: '630', percentage: '50,4%', color: '#ec4899', val: 50.4 },
                    ]} 
                  />
                </div>

                {/* Kolom 3: Berdasarkan Kelompok Usia */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-3">
                    Penduduk Berdasarkan Kelompok Usia
                  </h4>
                  <div className="space-y-3 my-auto pt-1 text-xs">
                    {[
                      { label: '0 - 14 Tahun', count: '210 (16,8%)', val: 16.8, color: '#10b981' },
                      { label: '15 - 24 Tahun', count: '220 (17,6%)', val: 17.6, color: '#3b82f6' },
                      { label: '25 - 44 Tahun', count: '410 (32,8%)', val: 32.8, color: '#f59e0b' },
                      { label: '45 - 59 Tahun', count: '270 (21,6%)', val: 21.6, color: '#8b5cf6' },
                      { label: '60+ Tahun', count: '140 (11,2%)', val: 11.2, color: '#f97316' },
                    ].map((age, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200">
                          <span>{age.label}</span>
                          <span className="font-bold text-slate-900 dark:text-white">{age.count}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${age.val * 2.5}%`, backgroundColor: age.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Kolom 4: Berdasarkan Pendidikan */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2">
                    Penduduk Berdasarkan Pendidikan
                  </h4>
                  <CustomDonutChart 
                    data={[
                      { name: 'SD / Sederajat', count: '320', percentage: '25,6%', color: '#10b981', val: 25.6 },
                      { name: 'SMP / Sederajat', count: '280', percentage: '22,4%', color: '#3b82f6', val: 22.4 },
                      { name: 'SMA / SMK', count: '450', percentage: '36,0%', color: '#f59e0b', val: 36.0 },
                      { name: 'Diploma / S1+', count: '200', percentage: '16,0%', color: '#6366f1', val: 16.0 },
                    ]} 
                  />
                </div>

                {/* Kolom 5: Berdasarkan Pekerjaan */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white mb-2">
                    Penduduk Berdasarkan Pekerjaan
                  </h4>
                  <CustomDonutChart 
                    data={[
                      { name: 'Petani / Pekebun', count: '520', percentage: '41,6%', color: '#10b981', val: 41.6 },
                      { name: 'Wiraswasta', count: '250', percentage: '20,0%', color: '#3b82f6', val: 20.0 },
                      { name: 'PNS / TNI / Polri', count: '80', percentage: '6,4%', color: '#8b5cf6', val: 6.4 },
                      { name: 'Lainnya', count: '400', percentage: '32,0%', color: '#f97316', val: 32.0 },
                    ]} 
                  />
                </div>

              </div>

              {/* BARIS BAWAH: Banner Info dengan Ilustrasi Pemandangan Desa */}
              <div className="bg-gradient-to-r from-emerald-50/90 via-teal-50/60 to-emerald-50/90 dark:from-emerald-950/40 dark:via-slate-900 dark:to-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="flex items-start gap-4 max-w-3xl z-10">
                  <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <Info className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <p>Data demografi bersumber dari data kependudukan {VILLAGE_INFO.name} tahun 2024.</p>
                    <p>Data dapat berubah sewaktu-waktu sesuai dengan perkembangan dan pembaruan data desa.</p>
                  </div>
                </div>

                {/* Ilustrasi Pemandangan Desa */}
                <div className="relative w-56 sm:w-64 h-20 flex items-end justify-end shrink-0 opacity-80 dark:opacity-60">
                  <div className="w-full flex items-end justify-between text-emerald-700 dark:text-emerald-400">
                    <svg viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                      <path d="M0 60 L40 35 Q60 25 80 40 L120 60 Z" fill="currentColor" fillOpacity="0.15" />
                      <path d="M60 60 L110 20 Q140 10 170 30 L220 60 Z" fill="currentColor" fillOpacity="0.2" />
                      <path d="M150 60 L190 25 Q210 15 240 45 L240 60 Z" fill="currentColor" fillOpacity="0.15" />
                      <path d="M20 60 L20 45 L30 38 L40 45 L40 60 Z" fill="currentColor" fillOpacity="0.7" />
                      <path d="M26 60 L26 50 L34 50 L34 60 Z" fill="white" />
                      <path d="M50 60 L50 42 L65 32 L80 42 L80 60 Z" fill="currentColor" />
                      <path d="M58 60 L58 48 L72 48 L72 60 Z" fill="white" />
                      <path d="M180 60 L180 44 L195 34 L210 44 L210 60 Z" fill="currentColor" fillOpacity="0.8" />
                      <path d="M188 60 L188 48 L202 48 L202 60 Z" fill="white" />
                      <circle cx="95" cy="48" r="8" fill="currentColor" fillOpacity="0.6" />
                      <rect x="94" y="48" width="2" height="12" fill="currentColor" />
                      <circle cx="160" cy="45" r="10" fill="currentColor" fillOpacity="0.5" />
                      <rect x="159" y="45" width="2" height="15" fill="currentColor" />
                      <circle cx="225" cy="50" r="7" fill="currentColor" fillOpacity="0.6" />
                      <rect x="224" y="50" width="2" height="10" fill="currentColor" />
                      <line x1="0" y1="59" x2="240" y2="59" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 6: POTENSI DESA */}
          {activeTab === 'potensi' && (
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Potensi Unggulan & Kemandirian</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  6 sektor utama yang menjadi penopang kesejahteraan ekonomi dan kelestarian {VILLAGE_INFO.name}.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {POTENSI_DESA_LIST.map((pot) => (
                  <motion.div
                    key={pot.id}
                    whileHover={{ scale: 1.02, translateY: -4 }}
                    className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:border-emerald-500 dark:hover:border-teal-500/50 flex flex-col justify-between group transition-all"
                  >
                    <div>
                      <div className="relative h-48 bg-slate-950 overflow-hidden">
                        <img src={pot.image} alt={pot.title} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500" referrerPolicy="no-referrer" />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-slate-900/90 text-teal-300 border border-slate-700 backdrop-blur-md">
                          {pot.category}
                        </span>
                      </div>
                      
                      <div className="p-6 space-y-3">
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-teal-300 transition-colors">
                          {pot.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {pot.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800/60 mt-2 space-y-1.5">
                      {pot.highlights.map((hl, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400 shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </div>
  );
};
