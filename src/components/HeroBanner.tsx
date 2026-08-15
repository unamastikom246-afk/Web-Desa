import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Shield, 
  Users, 
  Award, 
  MessageSquare,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { NavPage } from '../types/village';
import { useVillageDb } from '../hooks/useVillageDb';

interface HeroBannerProps {
  onNavigate: (page: NavPage, subTab?: string) => void;
}

const HERO_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80",
    title: "Pemandangan Perkebunan & Alam Desa"
  },
  {
    url: "/1.jpg",
    title: "Kawasan Pemukiman & Balai Desa"
  },
  {
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80",
    title: "Lansekap Pegunungan Asri Desa"
  },
  {
    url: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?auto=format&fit=crop&w=2000&q=80",
    title: "Danau & Hutan Perhutani Desa"
  }
];

// Komponen Komponen Animasi Typewriting
const TypewriterText: React.FC<{ phrases: string[] }> = ({ phrases }) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;
    const currentPhrase = phrases[phraseIndex % phrases.length];
    
    let timer: NodeJS.Timeout;

    if (!isDeleting && currentText === currentPhrase) {
      // Tahan teks sejenak saat selesai diketik
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 3000);
    } else if (isDeleting && currentText === '') {
      // Pindah ke kalimat berikutnya saat selesai dihapus
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      // Kecepatan mengetik & menghapus
      const speed = isDeleting ? 25 : 45;
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? currentPhrase.substring(0, currentText.length - 1)
            : currentPhrase.substring(0, currentText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex, phrases]);

  return (
    <p className="text-sm sm:text-base lg:text-lg text-emerald-50 max-w-2xl font-medium leading-relaxed drop-shadow-md min-h-[3.2rem] sm:min-h-[2.8rem] flex items-center">
      <span>{currentText}</span>
      <span className="inline-block w-0.5 h-5 sm:h-6 ml-1 bg-emerald-400 animate-pulse font-bold rounded-full"></span>
    </p>
  );
};

export const HeroBanner: React.FC<HeroBannerProps> = ({ onNavigate }) => {
  const { villageInfo: VILLAGE_INFO } = useVillageDb();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto transition slideshow setiap 6 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  };

  const typewriterPhrases = [
    `${VILLAGE_INFO.tagline} melalui pelayanan yang transparan dan partisipatif.`,
    "Mewujudkan tata kelola pemerintahan desa yang bersih, modern, dan akuntabel.",
    "Pelayanan publik digital yang cepat, tepat, dan mudah dijangkau seluruh warga."
  ];

  return (
    <div className="relative w-full">
      {/* Bagian Gambar Latar Belakang Hero */}
      <section className="relative h-[480px] sm:h-[540px] lg:h-[600px] w-full overflow-hidden bg-slate-950">
        {/* Gambar Latar Belakang - Stacked Seamless Crossfade Transition (Bebas Layar Hitam) */}
        <div className="absolute inset-0 w-full h-full">
          {HERO_IMAGES.map((img, idx) => {
            const isActive = idx === currentImageIndex;
            return (
              <motion.img 
                key={idx}
                src={img.url} 
                alt={img.title}
                initial={false}
                animate={{ 
                  opacity: isActive ? 1 : 0, 
                  scale: isActive ? 1.05 : 1,
                  zIndex: isActive ? 10 : 0
                }}
                transition={{ 
                  opacity: { duration: 1.6, ease: [0.4, 0, 0.2, 1] },
                  scale: { duration: 8, ease: "linear" }
                }}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                referrerPolicy="no-referrer"
              />
            );
          })}
        </div>
        
        {/* Gradien dan Overlay untuk Keterbacaan Sempurna */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40 z-10" />
        <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply z-10" />

        {/* Tombol Navigasi Manual Slider Gambar */}
        <div className="absolute right-4 sm:right-8 bottom-20 sm:bottom-24 z-20 flex items-center gap-2">
          <button
            onClick={handlePrevImage}
            className="p-2 sm:p-2.5 rounded-full bg-slate-900/60 hover:bg-emerald-600 text-white/80 hover:text-white backdrop-blur-md border border-white/10 transition-all shadow-lg hover:scale-105"
            title="Foto Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          
          {/* Indikator Titik (Dots) */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/10">
            {HERO_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentImageIndex 
                    ? 'w-6 bg-emerald-400' 
                    : 'w-2 bg-white/40 hover:bg-white/80'
                }`}
                title={`Lihat Foto ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNextImage}
            className="p-2 sm:p-2.5 rounded-full bg-slate-900/60 hover:bg-emerald-600 text-white/80 hover:text-white backdrop-blur-md border border-white/10 transition-all shadow-lg hover:scale-105"
            title="Foto Selanjutnya"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Konten Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center relative z-10 pb-16 sm:pb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl space-y-4 text-left"
          >
            <div className="inline-block px-3.5 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-bold tracking-wide uppercase shadow-md border border-emerald-400/30">
              Selamat Datang
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight drop-shadow-lg">
              {VILLAGE_INFO.name}
            </h1>

            {/* Subtitle / Tagline dengan Animasi Typewriting */}
            <TypewriterText phrases={typewriterPhrases} />

            <div className="pt-3">
              <motion.button
                whileHover={{ scale: 1.04, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('profil', 'sekilas')}
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-emerald-900/30 flex items-center gap-2.5 transition-all group"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Kartu Fitur 4 Kolom Melayang */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-30 pb-6 sm:pb-8">
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-slate-800 transition-colors duration-300"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800">
            
            {/* Fitur 1: Transparan */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 first:pt-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-800/50 shadow-sm">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Transparan</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Informasi desa terbuka dan dapat diakses semua warga
                </p>
              </div>
            </div>

            {/* Fitur 2: Partisipatif */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 lg:pl-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-800/50 shadow-sm">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Partisipatif</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Warga berperan aktif dalam pembangunan desa
                </p>
              </div>
            </div>

            {/* Fitur 3: Pelayanan Prima */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 lg:pl-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-800/50 shadow-sm">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Pelayanan Prima</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Kami hadir untuk memberikan layanan terbaik
                </p>
              </div>
            </div>

            {/* Fitur 4: Pengaduan Mudah */}
            <div className="flex items-start gap-4 pt-4 sm:pt-0 lg:pl-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-800/50 shadow-sm">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Pengaduan Mudah</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Sampaikan keluhan atau aspirasi anda dengan mudah
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
};

