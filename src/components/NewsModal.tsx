import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  Calendar, 
  User, 
  Tag, 
  Share2, 
  Check, 
  Clock, 
  Newspaper,
  ArrowLeft
} from 'lucide-react';
import { NewsItem } from '../types/village';
import { useVillageDb } from '../hooks/useVillageDb';

interface NewsModalProps {
  news: NewsItem | null;
  onClose: () => void;
}

export const NewsModal: React.FC<NewsModalProps> = ({ news, onClose }) => {
  const [copied, setCopied] = useState(false);
  const { villageInfo: VILLAGE_INFO } = useVillageDb();

  if (!news) return null;

  const handleShare = () => {
    // Simulasi salin tautan berita
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Latar Belakang (Backdrop) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
      />

      {/* Kartu Modal Berita */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 my-8 flex flex-col max-h-[90vh]"
      >
        {/* Bagian Header dengan Gambar */}
        <div className="relative h-64 sm:h-80 w-full shrink-0 bg-slate-950 overflow-hidden">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-90" />

          {/* Tombol Tutup di Atas Kanan */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-slate-200 hover:text-white border border-slate-700/80 backdrop-blur-md transition-all shadow-lg z-20"
            title="Tutup Berita"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Kategori Badge di Atas Kiri */}
          <div className="absolute top-4 left-4 z-20">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-teal-500 text-white shadow-lg shadow-teal-950/50 flex items-center gap-1.5 border border-teal-400/30">
              <Tag className="w-3.5 h-3.5" />
              {news.category}
            </span>
          </div>

          {/* Info Judul & Meta di atas gambar */}
          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col justify-end">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-3 font-medium">
              <span className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg backdrop-blur-sm border border-slate-800">
                <Calendar className="w-3.5 h-3.5 text-teal-400" />
                {news.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-1 rounded-lg backdrop-blur-sm border border-slate-800">
                <User className="w-3.5 h-3.5 text-teal-400" />
                Oleh: {news.author}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight tracking-tight drop-shadow-md">
              {news.title}
            </h2>
          </div>
        </div>

        {/* Isi Berita yang Dapat Di-scroll */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-slate-700 dark:text-slate-300">
          {/* Ringkasan (Highlight Box) */}
          <div className="p-5 rounded-2xl bg-teal-50/80 dark:bg-teal-950/30 border-l-4 border-teal-500 text-slate-800 dark:text-slate-200 font-medium text-sm sm:text-base leading-relaxed italic shadow-inner">
            "{news.summary}"
          </div>

          {/* Konten Lengkap */}
          <div className="space-y-4 text-base leading-relaxed text-slate-800 dark:text-slate-200 font-normal">
            {news.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="leading-8">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Info Tambahan / Tag */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Portal Berita Resmi Pemerintah {VILLAGE_INFO.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Waktu Baca: ~3 Menit</span>
            </div>
          </div>
        </div>

        {/* Footer Modal */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={handleShare}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all border shadow-sm ${
              copied
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span>Tautan Disalin!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>Bagikan Berita</span>
              </>
            )}
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-colors shadow-md shadow-teal-900/30 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
