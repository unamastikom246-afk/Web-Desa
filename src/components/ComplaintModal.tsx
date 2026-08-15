import React from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  MapPin, 
  Calendar, 
  Tag, 
  MessageSquare,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { ComplaintTicket } from '../types/village';

interface ComplaintModalProps {
  ticket: ComplaintTicket | null;
  onClose: () => void;
}

export const ComplaintModal: React.FC<ComplaintModalProps> = ({ ticket, onClose }) => {
  if (!ticket) return null;

  const getStatusBadge = (status: ComplaintTicket['status']) => {
    switch (status) {
      case 'Selesai':
        return { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30', icon: CheckCircle2 };
      case 'Ditindaklanjuti':
        return { bg: 'bg-blue-500/15', text: 'text-blue-400', border: 'border-blue-500/30', icon: Clock };
      case 'Diproses':
        return { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30', icon: Clock };
      default:
        return { bg: 'bg-slate-500/15', text: 'text-slate-400', border: 'border-slate-500/30', icon: AlertCircle };
    }
  };

  const badge = getStatusBadge(ticket.status);
  const StatusIcon = badge.icon;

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

      {/* Kartu Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10"
      >
        {/* Bagian Atas / Header */}
        <div className="bg-gradient-to-r from-slate-100 via-teal-100/50 to-slate-100 dark:from-slate-900 dark:via-teal-950 dark:to-slate-900 p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                {ticket.ticketNumber}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {ticket.date}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              {ticket.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors border border-slate-300 dark:border-slate-700 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Isi Modal */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Baris Status & Kategori */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Kategori:</span>
              <span className="text-xs font-bold text-slate-900 dark:text-white px-2.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                {ticket.category}
              </span>
            </div>

            <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold ${badge.bg} ${badge.text} ${badge.border}`}>
              <StatusIcon className="w-4 h-4" />
              <span>Status: {ticket.status}</span>
            </div>
          </div>

          {/* Lokasi */}
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0 mt-0.5 border border-slate-200 dark:border-slate-700">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Lokasi Kejadian</p>
              <p className="text-sm text-slate-900 dark:text-white font-medium mt-0.5">{ticket.location}</p>
            </div>
          </div>

          {/* Deskripsi */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Detail Laporan Warga</span>
            </p>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed shadow-inner">
              "{ticket.description}"
            </div>
          </div>

          {/* Tanggapan Resmi */}
          {ticket.response && (
            <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-50 dark:from-teal-950/60 via-white dark:via-slate-900 to-emerald-50 dark:to-emerald-950/40 border border-teal-500/30 space-y-2 shadow-inner">
              <div className="flex items-center gap-2 text-teal-700 dark:text-teal-300 font-bold text-xs uppercase tracking-wider">
                <UserCheck className="w-4 h-4" />
                <span>Tanggapan Resmi Pemerintah Desa</span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {ticket.response}
              </p>
            </div>
          )}

        </div>

        {/* Footer / Bagian Bawah */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-teal-500" />
            Terverifikasi Sistem Pengaduan Desa
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-colors shadow-md shadow-teal-900/30"
          >
            Tutup Detail
          </button>
        </div>

      </motion.div>
    </div>
  );
};
