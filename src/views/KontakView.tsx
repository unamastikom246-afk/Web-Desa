import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle, 
  Building2, 
  CheckCircle2, 
  Navigation, 
  Globe, 
  Share2 
} from 'lucide-react';
import { VILLAGE_INFO as STATIC_VILLAGE_INFO } from '../data/villageData';
import { useVillageDb } from '../hooks/useVillageDb';

export const KontakView: React.FC = () => {
  const { villageInfo: VILLAGE_INFO } = useVillageDb();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSentSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setTimeout(() => setSentSuccess(false), 4000);
    }, 1000);
  };

  const handleOpenMap = () => {
    alert(`Membuka arah petunjuk jalan menuju Balai ${VILLAGE_INFO.name}. Lokasi: ${VILLAGE_INFO.address}`);
  };

  return (
    <div className="pt-4 sm:pt-6 pb-16 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Halaman */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-300 text-xs font-bold tracking-wide uppercase">
          <Phone className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Hubungi Pemerintah Desa</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Kontak & Lokasi Balai Desa
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Kami siap melayani kebutuhan informasi dan administrasi Anda. Silakan hubungi nomor kontak di bawah ini atau berkunjung langsung ke Balai {VILLAGE_INFO.name}.
        </p>
      </div>

      {/* Grid 4 Kartu Informasi Kontak */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Kartu 1: WhatsApp */}
        <motion.div
          whileHover={{ scale: 1.03, translateY: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl flex flex-col justify-between space-y-4 group hover:border-emerald-500/50"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Layanan WhatsApp</span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{VILLAGE_INFO.whatsapp}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">Respon cepat konsultasi berkas & layanan administrasi.</p>
          </div>
          <a
            href={`https://wa.me/${VILLAGE_INFO.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80"
          >
            <span>Chat Sekarang</span>
            <span>→</span>
          </a>
        </motion.div>

        {/* Kartu 2: Email */}
        <motion.div
          whileHover={{ scale: 1.03, translateY: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl flex flex-col justify-between space-y-4 group hover:border-teal-500/50"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-4 group-hover:bg-teal-500 group-hover:text-white transition-all">
              <Mail className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Surat Elektronik</span>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1 break-all">{VILLAGE_INFO.email}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">Pengiriman naskah dinas, undangan, dan kemitraan.</p>
          </div>
          <button
            onClick={() => alert(`Mengirim email ke ${VILLAGE_INFO.email}`)}
            className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-left"
          >
            <span>Kirim Email</span>
            <span>→</span>
          </button>
        </motion.div>

        {/* Kartu 3: Alamat */}
        <motion.div
          whileHover={{ scale: 1.03, translateY: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl flex flex-col justify-between space-y-4 group hover:border-blue-500/50"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:bg-blue-500 group-hover:text-white transition-all">
              <MapPin className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Alamat Balai Desa</span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 line-clamp-2">{VILLAGE_INFO.address}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">Kodepos {VILLAGE_INFO.postalCode}, {VILLAGE_INFO.province}.</p>
          </div>
          <button
            onClick={handleOpenMap}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 flex items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-left"
          >
            <span>Petunjuk Arah</span>
            <span>→</span>
          </button>
        </motion.div>

        {/* Kartu 4: Jam Operasional */}
        <motion.div
          whileHover={{ scale: 1.03, translateY: -4 }}
          className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl flex flex-col justify-between space-y-4 group hover:border-amber-500/50"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-white transition-all">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Jam Pelayanan</span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{VILLAGE_INFO.operatingHours.days}</h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-bold mt-1">{VILLAGE_INFO.operatingHours.hours}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Istirahat: {VILLAGE_INFO.operatingHours.breakTime}</p>
          </div>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400 pt-2 border-t border-slate-100 dark:border-slate-800/80">
            • Pelayanan Tatap Muka
          </span>
        </motion.div>

      </div>

      {/* Grid: Formulir Masukan + Tampilan Peta */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Formulir Kiri (7 Kolom) */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-md dark:shadow-2xl space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Kirim Pesan atau Saran kepada Desa</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Aspirasi dan saran membangun sangat berharga untuk perbaikan pelayanan kami.</p>
            </div>

            {sentSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-bold flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Terima kasih! Pesan dan saran Anda telah diterima oleh sekretariat kantor desa.</span>
              </motion.div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Email / No. WhatsApp
                </label>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="0812xxxx / email@xxxx"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Subjek / Topik Saran
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Contoh: Saran Peningkatan Fasilitas Internet Desa"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all shadow-inner"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Isi Pesan / Saran
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan pesan Anda secara jelas dan sopan..."
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-all resize-none shadow-inner"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-teal-500/20 dark:shadow-teal-900/40 flex items-center justify-center gap-2 transition-all"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan Sekarang</span>
                </>
              )}
            </motion.button>
          </form>
        </div>

        {/* Tampilan Peta Kanan (5 Kolom) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md dark:shadow-2xl flex flex-col h-full justify-between p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                  Peta Lokasi Desa
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1 font-semibold">
                  <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  Kecamatan Makmur
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Denah Kawasan Balai Desa</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Balai Desa terletak di poros utama Dusun Suka Maju, mudah diakses menggunakan kendaraan roda dua maupun roda empat dengan area parkir yang luas.
              </p>
            </div>

            {/* Sematan Google Maps */}
            <div className="my-6 relative h-64 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-inner">
              <iframe
                title="Peta Lokasi Kantor Balai Desa"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347862248!2d106.822717!3d-6.208763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full object-cover"
              />
            </div>

            <button
              onClick={handleOpenMap}
              className="w-full py-3.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-950 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Navigation className="w-4 h-4" />
              <span>Buka di Google Maps / Navigasi GPS</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
