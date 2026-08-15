import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  ChevronDown, 
  Menu, 
  X, 
  LogIn, 
  Home, 
  UserCheck, 
  FileText, 
  Info, 
  MessageSquare, 
  PhoneCall,
  Sparkles,
  MapPin,
  Sun,
  Moon
} from 'lucide-react';
import { NavPage, ProfilTab, LayananCategory, InformasiTab } from '../types/village';
import { VILLAGE_INFO as STATIC_VILLAGE_INFO, SERVICES_LIST } from '../data/villageData';
import { useTheme } from '../context/ThemeContext';
import { useVillageDb } from '../hooks/useVillageDb';


interface NavbarProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage, subTab?: string) => void;
  onOpenLogin: () => void;
  adminUser?: any;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenLogin, adminUser }) => {
  const { villageInfo: VILLAGE_INFO } = useVillageDb();
  const { isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownClick = (page: NavPage, subTab?: string) => {
    onNavigate(page, subTab);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const profilMenu: { label: string; tab: ProfilTab; icon: string }[] = [
    { label: 'Sekilas Desa', tab: 'sekilas', icon: 'Sparkles' },
    { label: 'Sejarah Desa', tab: 'sejarah', icon: 'Clock' },
    { label: 'Visi & Misi', tab: 'visimisi', icon: 'Target' },
    { label: 'Pemerintahan Desa', tab: 'pemerintahan', icon: 'Users' },
    { label: 'Wilayah & Demografi', tab: 'wilayah', icon: 'MapPin' },
    { label: 'Potensi Desa', tab: 'potensi', icon: 'TrendingUp' },
  ];

  const infoMenu: { label: string; tab: InformasiTab }[] = [
    { label: 'Pengumuman', tab: 'pengumuman' },
    { label: 'Berita Desa', tab: 'berita' },
    { label: 'Agenda Kegiatan', tab: 'agenda' },
    { label: 'Peraturan Desa', tab: 'peraturan' },
    { label: 'Laporan Realisasi APBDes', tab: 'apbdes' },
    { label: 'Galeri Kegiatan', tab: 'galeri' },
    { label: 'Unduhan Dokumen', tab: 'unduhan' },
    { label: 'FAQ / Tanya Jawab', tab: 'faq' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 text-slate-800 dark:bg-slate-900/95 dark:text-white backdrop-blur-md shadow-lg border-b border-slate-200 dark:border-slate-800 py-2.5' 
          : 'bg-white/90 text-slate-900 dark:bg-gradient-to-r dark:from-slate-900 dark:via-teal-950 dark:to-slate-900 dark:text-white py-3 border-b border-slate-200 dark:border-teal-800/40 shadow-md backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Merek */}
          <div 
            onClick={() => handleDropdownClick('beranda')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-md shadow-teal-600/30 group-hover:scale-105 transition-transform">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight leading-none group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                {VILLAGE_INFO.name}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-300 font-medium mt-0.5">
                {VILLAGE_INFO.subdistrict}, {VILLAGE_INFO.district}
              </p>
            </div>
          </div>

          {/* Tautan Navigasi Desktop */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* Beranda */}
            <button
              onClick={() => handleDropdownClick('beranda')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                currentPage === 'beranda'
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/30'
                  : 'text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </button>

            {/* Dropdown Profil Desa */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('profil')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleDropdownClick('profil', 'sekilas')}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  currentPage === 'profil'
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/30'
                    : 'text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Profil Desa</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'profil' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'profil' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-1 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl shadow-xl dark:shadow-2xl py-2 z-50 backdrop-blur-xl"
                  >
                    {profilMenu.map((item) => (
                      <button
                        key={item.tab}
                        onClick={() => handleDropdownClick('profil', item.tab)}
                        className="w-full text-left px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-white hover:bg-teal-50 dark:hover:bg-teal-600/30 hover:pl-5 transition-all flex items-center justify-between group"
                      >
                        <span>{item.label}</span>
                        <span className="text-teal-600 dark:text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dropdown Layanan */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('layanan')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleDropdownClick('layanan')}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  currentPage === 'layanan'
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/30'
                    : 'text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Layanan</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'layanan' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'layanan' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-1 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl shadow-xl dark:shadow-2xl py-2 z-50 backdrop-blur-xl max-h-80 overflow-y-auto"
                  >
                    <div className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 mb-1">
                      Administrasi Desa
                    </div>
                    {SERVICES_LIST.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => handleDropdownClick('layanan', srv.id)}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-white hover:bg-teal-50 dark:hover:bg-teal-600/30 hover:pl-5 transition-all flex items-center justify-between group"
                      >
                        <span className="truncate pr-2">{srv.title}</span>
                        <span className="text-teal-600 dark:text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dropdown Informasi */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('informasi')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleDropdownClick('informasi', 'berita')}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  currentPage === 'informasi'
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/30'
                    : 'text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <Info className="w-4 h-4" />
                <span>Informasi</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'informasi' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'informasi' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-1 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl shadow-xl dark:shadow-2xl py-2 z-50 backdrop-blur-xl"
                  >
                    {infoMenu.map((item) => (
                      <button
                        key={item.tab}
                        onClick={() => handleDropdownClick('informasi', item.tab)}
                        className="w-full text-left px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-white hover:bg-teal-50 dark:hover:bg-teal-600/30 hover:pl-5 transition-all flex items-center justify-between group"
                      >
                        <span>{item.label}</span>
                        <span className="text-teal-600 dark:text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pengaduan */}
            <button
              onClick={() => handleDropdownClick('pengaduan')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                currentPage === 'pengaduan'
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/30'
                  : 'text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Pengaduan</span>
            </button>

            {/* Kontak */}
            <button
              onClick={() => handleDropdownClick('kontak')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                currentPage === 'kontak'
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/30'
                  : 'text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80'
              }`}
            >
              <PhoneCall className="w-4 h-4" />
              <span>Kontak</span>
            </button>

          </nav>

          {/* Aksi Kanan: Tombol Login Admin & Toggle Mobile */}
          <div className="flex items-center gap-2">
            
            {/* Tombol Ganti Tema */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-400 transition-colors border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm"
              aria-label="Toggle Dark/Light Mode"
              title={isDark ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap"}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenLogin}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white text-sm font-bold shadow-md shadow-teal-900/40 flex items-center gap-2 border border-teal-400/30 transition-all"
            >
              {adminUser ? <UserCheck className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              <span className="hidden sm:inline">{adminUser ? 'Portal Admin' : 'Login Admin'}</span>
              <span className="sm:hidden">Admin</span>
            </motion.button>

            {/* Tombol menu hamburger mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors border border-slate-200 dark:border-slate-700"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Menu Laci Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-slate-900/98 backdrop-blur-2xl px-4 pt-3 pb-6 max-h-[85vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              
              <button
                onClick={() => handleDropdownClick('beranda')}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 ${
                  currentPage === 'beranda' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Home className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <span>Beranda</span>
              </button>

              {/* Akordeon Profil Desa */}
              <div>
                <button
                  onClick={() => setMobileAccordion(mobileAccordion === 'profil' ? null : 'profil')}
                  className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-between ${
                    currentPage === 'profil' ? 'bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-teal-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <UserCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                    <span>Profil Desa</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'profil' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'profil' && (
                  <div className="pl-11 pr-3 py-1 flex flex-col gap-1 border-l-2 border-teal-600/50 ml-6 my-1">
                    {profilMenu.map((item) => (
                      <button
                        key={item.tab}
                        onClick={() => handleDropdownClick('profil', item.tab)}
                        className="w-full text-left py-2 px-3 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Akordeon Layanan */}
              <div>
                <button
                  onClick={() => setMobileAccordion(mobileAccordion === 'layanan' ? null : 'layanan')}
                  className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-between ${
                    currentPage === 'layanan' ? 'bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-teal-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                    <span>Layanan</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'layanan' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'layanan' && (
                  <div className="pl-11 pr-3 py-1 flex flex-col gap-1 border-l-2 border-teal-600/50 ml-6 my-1 max-h-56 overflow-y-auto">
                    {SERVICES_LIST.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => handleDropdownClick('layanan', srv.id)}
                        className="w-full text-left py-2 px-3 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                      >
                        {srv.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Akordeon Informasi */}
              <div>
                <button
                  onClick={() => setMobileAccordion(mobileAccordion === 'informasi' ? null : 'informasi')}
                  className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-between ${
                    currentPage === 'informasi' ? 'bg-slate-100 dark:bg-slate-800 text-teal-600 dark:text-teal-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Info className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                    <span>Informasi</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileAccordion === 'informasi' ? 'rotate-180' : ''}`} />
                </button>
                {mobileAccordion === 'informasi' && (
                  <div className="pl-11 pr-3 py-1 flex flex-col gap-1 border-l-2 border-teal-600/50 ml-6 my-1">
                    {infoMenu.map((item) => (
                      <button
                        key={item.tab}
                        onClick={() => handleDropdownClick('informasi', item.tab)}
                        className="w-full text-left py-2 px-3 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleDropdownClick('pengaduan')}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 ${
                  currentPage === 'pengaduan' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <MessageSquare className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <span>Pengaduan Masyarakat</span>
              </button>

              <button
                onClick={() => handleDropdownClick('kontak')}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 ${
                  currentPage === 'kontak' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <PhoneCall className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <span>Hubungi Kontak</span>
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
