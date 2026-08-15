import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';

export interface ToastProps {
  isOpen: boolean;
  title?: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
  onClose: () => void;
  autoCloseMs?: number;
}

export const Toast: React.FC<ToastProps> = ({
  isOpen,
  title = 'Pemberitahuan',
  message,
  type = 'success',
  onClose,
  autoCloseMs = 4500,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      onClose();
    }, autoCloseMs);
    return () => clearTimeout(timer);
  }, [isOpen, autoCloseMs, onClose]);

  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />;
      case 'warning':
        return <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />;
      case 'error':
        return <XCircle className="w-6 h-6 text-rose-500 shrink-0" />;
      default:
        return <Info className="w-6 h-6 text-blue-500 shrink-0" />;
    }
  };

  const getBorderBg = () => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/80 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100';
      case 'warning':
        return 'border-amber-500/80 bg-amber-500/10 text-amber-900 dark:text-amber-100';
      case 'error':
        return 'border-rose-500/80 bg-rose-500/10 text-rose-900 dark:text-rose-100';
      default:
        return 'border-blue-500/80 bg-blue-500/10 text-blue-900 dark:text-blue-100';
    }
  };

  return (
    <div className="fixed top-5 right-5 z-[100] max-w-md w-[calc(100vw-2.5rem)] animate-slide-down">
      <div className={`p-4 rounded-2xl border bg-white dark:bg-slate-900 shadow-2xl backdrop-blur-md flex items-start gap-3.5 transition-all ${getBorderBg()}`}>
        <div className="pt-0.5">{getIcon()}</div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{title}</h4>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed whitespace-pre-line font-medium">
            {message}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors"
          title="Tutup Notifikasi"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
