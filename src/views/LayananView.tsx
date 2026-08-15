import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Toast, ToastProps } from '../components/Toast';
import { 
  FileText, 
  Share2, 
  Briefcase, 
  MapPin, 
  Heart, 
  CheckCircle2, 
  Building, 
  Sparkles, 
  Clock, 
  DollarSign, 
  Calendar, 
  ArrowRight, 
  AlertCircle,
  Send,
  Headphones,
  FileCheck,
  Settings,
  UserCheck,
  Printer,
  Volume2,
  ShieldCheck,
  Info,
  Activity
} from 'lucide-react';
import { LayananCategory } from '../types/village';
import { SERVICES_LIST, VILLAGE_INFO as STATIC_VILLAGE_INFO } from '../data/villageData';
import { useVillageDb } from '../hooks/useVillageDb';
import { villageDb } from '../services/villageDb';

interface LayananViewProps {
  selectedServiceId?: string;
  onSelectService: (id: LayananCategory) => void;
}

export const LayananView: React.FC<LayananViewProps> = ({ selectedServiceId, onSelectService }) => {
  const { villageInfo: VILLAGE_INFO } = useVillageDb();
  const activeId = (selectedServiceId as LayananCategory) || 'surat-keterangan';
  const activeService = SERVICES_LIST.find((s) => s.id === activeId) || SERVICES_LIST[0];

  const [simulating, setSimulating] = useState(false);
  const [simSuccess, setSimSuccess] = useState(false);
  const [toast, setToast] = useState<Omit<ToastProps, 'onClose'>>({
    isOpen: false,
    title: '',
    message: '',
    type: 'success',
  });

  const handleSimulate = () => {
    setSimulating(true);
    setTimeout(() => {
      const added = villageDb.addPublicLetter({
        letterType: activeService.title,
        applicantName: 'Warga Pemohon (Online)',
        applicantPhone: '0812-3456-7890',
        applicantNik: '3301xxxxxxxxxxxx',
        applicantAddress: VILLAGE_INFO.name,
        purpose: `Pengajuan ${activeService.title} via Web Warga`,
      });
      setSimulating(false);
      setSimSuccess(true);
      setTimeout(() => {
        setSimSuccess(false);
        setToast({
          isOpen: true,
          title: 'Pengajuan Surat Berhasil!',
          message: `Pengajuan "${activeService.title}" sukses disimpan ke Database Desa.\n\nNomor Surat: ${added.letterNo}\nStatus: ${added.status}`,
          type: 'success',
        });
      }, 1200);
    }, 1000);
  };

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'surat-keterangan': return FileText;
      case 'surat-pengantar': return Share2;
      case 'surat-usaha': return Briefcase;
      case 'surat-pindah': return MapPin;
      case 'surat-tidak-mampu': return Heart;
      case 'surat-sehat': return CheckCircle2;
      case 'surat-domisili': return Building;
      default: return Sparkles;
    }
  };

  const getStepIcon = (stepNum: number) => {
    switch (stepNum) {
      case 1: return FileText;
      case 2: return FileCheck;
      case 3: return Settings;
      case 4: return UserCheck;
      case 5: return Printer;
      default: return CheckCircle2;
    }
  };

  const renderChecklistIllustration = () => (
    <div className="relative w-full h-full min-h-[240px] flex items-center justify-center p-4 bg-emerald-50/50 dark:bg-slate-950/40 rounded-2xl border border-emerald-100 dark:border-slate-800">
      <div className="absolute w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="relative w-52 bg-white dark:bg-slate-900 border-2 border-emerald-600 dark:border-emerald-500 rounded-2xl shadow-xl p-5 pt-7 flex flex-col gap-3">
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-16 h-6 bg-emerald-700 rounded-t-lg flex items-center justify-center border border-emerald-800 shadow-sm">
          <div className="w-5 h-2 bg-white/40 rounded-full" />
        </div>
        
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="w-5 h-5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full" />
          </div>
        ))}
        
        <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-3 text-white shadow-lg flex items-center justify-center border-2 border-white dark:border-slate-800">
          {activeService.id === 'surat-sehat' ? (
            <div className="font-black text-3xl leading-none">+</div>
          ) : (
            <ShieldCheck className="w-9 h-9" />
          )}
        </div>
      </div>
    </div>
  );

  const renderKantorDesaGraphic = () => (
    <div className="relative w-64 h-32 flex items-end justify-center shrink-0">
      <div className="absolute left-2 bottom-0 w-10 h-16 bg-emerald-600 rounded-t-full border-b-4 border-amber-800 opacity-90 shadow-sm" />
      <div className="absolute right-2 bottom-0 w-12 h-20 bg-emerald-700 rounded-t-full border-b-4 border-amber-800 opacity-90 shadow-sm" />
      <div className="absolute right-10 bottom-0 w-8 h-14 bg-teal-600 rounded-t-full border-b-4 border-amber-800 opacity-80 shadow-sm" />
      
      <div className="absolute left-16 bottom-0 w-1 h-28 bg-slate-400 flex flex-col items-start">
        <div className="w-7 h-2.5 bg-red-600 shadow-sm" />
        <div className="w-7 h-2.5 bg-white border border-slate-200 shadow-sm" />
      </div>
      
      <div className="relative z-10 w-44 bg-amber-50 dark:bg-slate-800 border-2 border-amber-800 dark:border-slate-600 rounded-t-lg p-2.5 flex flex-col items-center shadow-md">
        <div className="absolute -top-6 w-52 h-6 bg-gradient-to-t from-amber-800 to-amber-700 rounded-t-md shadow-sm flex items-center justify-center text-[9px] font-black tracking-widest text-white uppercase">
          Kantor Desa
        </div>
        <div className="flex items-end justify-between w-full mt-2 px-2">
          <div className="w-6 h-8 bg-sky-200 dark:bg-sky-900 border border-amber-800 dark:border-slate-500 rounded-sm grid grid-cols-2 gap-0.5 p-0.5" />
          <div className="w-10 h-12 bg-amber-800 dark:bg-amber-950 rounded-t-md border-2 border-amber-900 dark:border-slate-500 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-300 ml-6" />
          </div>
          <div className="w-6 h-8 bg-sky-200 dark:bg-sky-900 border border-amber-800 dark:border-slate-500 rounded-sm grid grid-cols-2 gap-0.5 p-0.5" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-4 sm:pt-6 pb-16 space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Halaman */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-300 text-xs font-bold tracking-wide uppercase">
          <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Layanan Administrasi Publik</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Layanan Surat & Administrasi
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Pilih jenis surat atau layanan yang Anda butuhkan di bawah ini untuk melihat persyaratan lengkap dan alur pengajuan online maupun tatap muka.
        </p>
      </div>

      {/* Grid Tata Letak Utama: Sidebar Kiri (Menu) + Panel Kanan (Detail) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        
        {/* Menu Sidebar Kiri (4 Kolom) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-extrabold text-base px-1">
            <Building className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Menu Layanan</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-2 sm:gap-2.5">
            {SERVICES_LIST.map((srv) => {
              const Icon = getServiceIcon(srv.id);
              const isSelected = activeService.id === srv.id;
              return (
                <button
                  key={srv.id}
                  onClick={() => onSelectService(srv.id)}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-2xl font-semibold text-xs sm:text-sm transition-all flex items-center justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-900/20 border border-emerald-500'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-teal-400 group-hover:bg-emerald-500/20'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="truncate pr-2 font-bold">{srv.title}</span>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform shrink-0 ${
                    isSelected ? 'text-white translate-x-1' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Kotak Butuh Bantuan */}
          <div className="hidden lg:block p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mt-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400 font-extrabold text-base">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Headphones className="w-5 h-5" />
              </div>
              <span>Butuh Bantuan?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Kami siap membantu Anda jika ada pertanyaan terkait layanan maupun kelengkapan berkas administrasi ini.
            </p>
            <a
              href={`https://wa.me/${VILLAGE_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all block text-center"
            >
              <span>Hubungi Kami</span>
            </a>
          </div>
        </div>

        {/* Panel Detail Kanan (8 Kolom) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              
              {/* Kartu 1: Tentang Layanan */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200 dark:border-emerald-800/40 shadow-sm">
                    {activeService.id === 'surat-sehat' ? (
                      <Activity className="w-7 h-7" />
                    ) : (
                      <FileText className="w-7 h-7" />
                    )}
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 inline-block mb-1.5">
                      Layanan Administrasi Resmi
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                      Tentang Layanan
                    </h2>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {activeService.fullDesc}
                </p>
              </div>

              {/* Kartu 2: Bar 3 Statistik Utama */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 shadow-sm flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">Waktu Pelayanan</span>
                    <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-1 leading-snug">{activeService.waktuPelayanan}</p>
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 shadow-sm flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">Biaya</span>
                    <p className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1 leading-snug">{activeService.biaya}</p>
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 shadow-sm flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">Jangka Waktu</span>
                    <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-1 leading-snug">{activeService.jangkaWaktu}</p>
                  </div>
                </div>
              </div>

              {/* Kartu 3: Persyaratan */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Persyaratan
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  {/* Daftar Persyaratan (7 Kolom) */}
                  <div className="md:col-span-7 space-y-3.5">
                    {activeService.requirements.map((req, idx) => (
                      <div key={idx} className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <span className="w-6 h-6 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                          {req}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Ilustrasi (5 Kolom) */}
                  <div className="md:col-span-5 flex justify-center">
                    {renderChecklistIllustration()}
                  </div>
                </div>

                {/* Banner Catatan */}
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-start gap-3">
                  <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    <span className="font-bold text-emerald-800 dark:text-emerald-300">Catatan:</span>{' '}
                    {activeService.catatan || 'Persyaratan dapat menyesuaikan dengan kebutuhan dan keperluan spesifik.'}
                  </p>
                </div>
              </div>

              {/* Kartu 4: Alur Pengajuan */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="border-b-2 border-emerald-600 dark:border-emerald-500 pb-2 inline-block">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Alur Pengajuan
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-4 relative">
                  {activeService.steps.map((step, index) => {
                    const StepIcon = getStepIcon(step.stepNumber);
                    return (
                      <div key={step.stepNumber} className="relative flex flex-col items-center text-center group">
                        {/* Garis Penghubung antar kartu di Desktop */}
                        {index < activeService.steps.length - 1 && (
                          <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] z-0 border-t-2 border-dashed border-emerald-300 dark:border-emerald-800 pointer-events-none" />
                        )}

                        {/* Lencana Angka */}
                        <div className="w-7 h-7 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center mb-3 shadow-md z-10 group-hover:scale-110 transition-transform">
                          {step.stepNumber}
                        </div>

                        {/* Kotak Ikon */}
                        <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm z-10 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all">
                          <StepIcon className="w-7 h-7" />
                        </div>

                        {/* Judul & Deskripsi */}
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {step.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1.5 max-w-[180px]">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Kartu 5: Banner Informasi Penting */}
              <div className="bg-gradient-to-r from-emerald-50/90 via-teal-50/60 to-emerald-50/90 dark:from-emerald-950/40 dark:via-slate-900 dark:to-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300 font-extrabold text-base sm:text-lg">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <span>Informasi Penting</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 font-medium">
                    <li>Pastikan semua berkas persyaratan lengkap dan sesuai ketentuan.</li>
                    <li>Pelayanan kami gratis, tanpa dipungut biaya apapun.</li>
                    <li>Untuk informasi lebih lanjut, silakan hubungi kantor desa atau melalui kontak yang tersedia.</li>
                  </ul>
                </div>

                <div className="flex justify-center">
                  {renderKantorDesaGraphic()}
                </div>
              </div>

              {/* Kartu 6: CTA Simulasi Pengajuan Online */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">Siap mengajukan {activeService.title}?</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Berkas dapat diserahkan langsung di loket balai desa atau coba simulasi pengajuan online.
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSimulate}
                  disabled={simulating}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center gap-2 shrink-0 transition-all"
                >
                  {simulating ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : simSuccess ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-white" />
                      <span>Simulasi Sukses!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Simulasi Pengajuan Online</span>
                    </>
                  )}
                </motion.button>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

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

