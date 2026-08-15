import React from 'react';
import { 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Instagram, 
  Youtube, 
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Heart
} from 'lucide-react';
import { NavPage } from '../types/village';
import { VILLAGE_INFO as STATIC_VILLAGE_INFO } from '../data/villageData';
import { useVillageDb } from '../hooks/useVillageDb';

interface FooterProps {
  onNavigate: (page: NavPage, subTab?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { villageInfo: VILLAGE_INFO } = useVillageDb();
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12 relative overflow-hidden">
      
      {/* Kilauan latar belakang gradien halus dekoratif */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid Footer Utama */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Kolom 1: Merek & Biodata (rentang 2 kolom di layar besar) */}
          <div className="lg:col-span-2 space-y-5 pr-0 lg:pr-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-white tracking-tight">
                  {VILLAGE_INFO.name}
                </h3>
                <p className="text-xs text-teal-400 font-semibold">
                  {VILLAGE_INFO.subdistrict}, {VILLAGE_INFO.district}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Mewujudkan desa yang mandiri, sejahtera, berdaya saing, dan berlandaskan semangat gotong royong melalui pelayanan administrasi digital yang cepat, transparan, dan partisipatif.
            </p>

            {/* Tautan Media Sosial */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3">
                Ikuti Media Sosial Kami
              </p>
              <div className="flex items-center gap-3">
                <a 
                  href="#facebook" 
                  aria-label="Facebook"
                  onClick={(e) => { e.preventDefault(); alert(`Membuka halaman Facebook resmi ${VILLAGE_INFO.name}`); }}
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-teal-600 hover:border-teal-500 transition-all shadow-sm"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="#instagram" 
                  aria-label="Instagram"
                  onClick={(e) => { e.preventDefault(); alert(`Membuka akun Instagram resmi ${VILLAGE_INFO.name}`); }}
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-pink-600 hover:border-pink-500 transition-all shadow-sm"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="#youtube" 
                  aria-label="YouTube"
                  onClick={(e) => { e.preventDefault(); alert(`Membuka channel YouTube resmi ${VILLAGE_INFO.name}`); }}
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-red-600 hover:border-red-500 transition-all shadow-sm"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="#whatsapp" 
                  aria-label="WhatsApp"
                  onClick={(e) => { e.preventDefault(); alert(`Menghubungi layanan WhatsApp resmi: ${VILLAGE_INFO.whatsapp}`); }}
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all shadow-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom 2: Tautan Cepat */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide border-l-4 border-teal-500 pl-3">
              Tautan Cepat
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Beranda', page: 'beranda' as NavPage },
                { label: 'Profil Desa', page: 'profil' as NavPage },
                { label: 'Layanan Desa', page: 'layanan' as NavPage },
                { label: 'Informasi Publik', page: 'informasi' as NavPage },
                { label: 'Pengaduan Warga', page: 'pengaduan' as NavPage },
                { label: 'Hubungi Kontak', page: 'kontak' as NavPage },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className="text-slate-400 hover:text-teal-400 transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover:translate-x-1 transition-transform" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Layanan Unggulan */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide border-l-4 border-emerald-500 pl-3">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Surat Keterangan', tab: 'surat-keterangan' },
                { label: 'Surat Pengantar', tab: 'surat-pengantar' },
                { label: 'Surat Usaha (SKU)', tab: 'surat-usaha' },
                { label: 'Surat Pindah', tab: 'surat-pindah' },
                { label: 'Surat Tidak Mampu', tab: 'surat-tidak-mampu' },
                { label: 'Surat Domisili', tab: 'surat-domisili' },
              ].map((srv) => (
                <li key={srv.tab}>
                  <button
                    onClick={() => onNavigate('layanan', srv.tab)}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group text-left"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600 group-hover:translate-x-1 transition-transform shrink-0" />
                    <span className="truncate">{srv.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 4: Hubungi Kami & Jam Operasional */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide border-l-4 border-amber-500 pl-3">
              Hubungi Kami
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">{VILLAGE_INFO.whatsapp}</p>
                  <p className="text-xs text-slate-400">(WhatsApp Aktif)</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="break-all text-slate-300">{VILLAGE_INFO.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-slate-400">{VILLAGE_INFO.address}</span>
              </li>
              <li className="pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2 text-amber-400 font-semibold mb-1 text-xs uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Jam Pelayanan</span>
                </div>
                <p className="text-xs text-white font-medium">{VILLAGE_INFO.operatingHours.days}</p>
                <p className="text-xs text-slate-400">{VILLAGE_INFO.operatingHours.hours} (Istirahat {VILLAGE_INFO.operatingHours.breakTime})</p>
              </li>
            </ul>
          </div>

        </div>

        {/* Bar Bawah / Hak Cipta */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="flex items-center gap-1.5 text-center sm:text-left">
            <span>© 2025 {VILLAGE_INFO.name}. All rights reserved.</span>
          </p>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('informasi', 'faq')} className="hover:text-slate-300 transition-colors">
              FAQ / Tanya Jawab
            </button>
            <button onClick={() => onNavigate('informasi', 'peraturan')} className="hover:text-slate-300 transition-colors">
              Peraturan Desa
            </button>
            <button onClick={() => onNavigate('pengaduan')} className="hover:text-slate-300 transition-colors">
              Lapor Keluhan
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
