import React from 'react';
import { 
  FileText, 
  MessageSquare, 
  CheckCircle, 
  Newspaper, 
  Calendar, 
  MapPin, 
  ArrowUpRight, 
  Clock, 
  TrendingUp,
  PieChart as PieIcon,
  ChevronRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { AdminMenuTab, AdminUserSession, AdminComplaintItem, AdminNewsItem, AdminAgendaItem } from '../../types/admin';
import { useVillageDb } from '../../hooks/useVillageDb';

interface AdminDashboardViewProps {
  user: AdminUserSession;
  complaints: AdminComplaintItem[];
  news: AdminNewsItem[];
  agenda: AdminAgendaItem[];
  onNavigateTab: (tab: AdminMenuTab) => void;
}

const LINE_DATA = [
  { month: 'Des 2024', Masuk: 15, Diproses: 7, Selesai: 2 },
  { month: 'Jan 2025', Masuk: 23, Diproses: 14, Selesai: 6 },
  { month: 'Feb 2025', Masuk: 32, Diproses: 21, Selesai: 10 },
  { month: 'Mar 2025', Masuk: 26, Diproses: 16, Selesai: 6 },
  { month: 'Apr 2025', Masuk: 27, Diproses: 17, Selesai: 10 },
  { month: 'Mei 2025', Masuk: 22, Diproses: 12, Selesai: 6 },
];

const PIE_DATA = [
  { name: 'Berita Desa', value: 24, color: '#10b981', percentage: '19%' },
  { name: 'Agenda Kegiatan', value: 15, color: '#3b82f6', percentage: '12%' },
  { name: 'Galeri Kegiatan', value: 42, color: '#8b5cf6', percentage: '33%' },
  { name: 'Pengaduan', value: 32, color: '#f59e0b', percentage: '25%' },
  { name: 'Lainnya', value: 15, color: '#64748b', percentage: '11%' },
];

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  user,
  complaints,
  news,
  agenda,
  onNavigateTab
}) => {
  const { villageInfo: VILLAGE_INFO } = useVillageDb();
  const currentDateStr = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }) + ' - ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

  return (
    <div className="space-y-6">
      
      {/* Header Selamat Datang */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Selamat Datang, {user.fullName || 'Administrator'}!
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Berikut adalah ringkasan informasi dan aktivitas terbaru di website {VILLAGE_INFO.name}.
          </p>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-300 self-start lg:self-auto shrink-0 shadow-inner">
          <Calendar className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>{currentDateStr}</span>
        </div>
      </div>

      {/* 4 Kartu Statistik Cepat */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Pengaduan */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-teal-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Pengaduan</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">32</div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>15% dari bulan lalu</span>
            </div>
          </div>
        </div>

        {/* Pengaduan Diproses */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-blue-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Pengaduan Diproses</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">12</div>
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Sedang dalam proses</span>
            </div>
          </div>
        </div>

        {/* Pengaduan Selesai */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Pengaduan Selesai</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">18</div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>8% dari bulan lalu</span>
            </div>
          </div>
        </div>

        {/* Total Berita */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-purple-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Berita</span>
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Newspaper className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">24</div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>10% dari bulan lalu</span>
            </div>
          </div>
        </div>

      </div>

      {/* Baris Grafik & Pengaduan Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Grafik Pengaduan */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Grafik Pengaduan</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Tren pengaduan masuk, diproses, dan selesai.</p>
            </div>
            <select className="px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none">
              <option>6 Bulan Terakhir</option>
              <option>Tahun 2025</option>
            </select>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={LINE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" name="Masuk" dataKey="Masuk" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" name="Diproses" dataKey="Diproses" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" name="Selesai" dataKey="Selesai" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pengaduan Terbaru */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Pengaduan Terbaru</h3>
            <button 
              onClick={() => onNavigateTab('pengaduan')}
              className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline px-2.5 py-1 bg-teal-50 dark:bg-teal-950/50 rounded-lg"
            >
              Lihat Semua
            </button>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto max-h-72 pr-1">
            {complaints.slice(0, 5).map((item) => (
              <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/80 hover:border-teal-500/30 transition-all flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-teal-600 dark:text-teal-400">{item.ticketNo}</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{item.title}</div>
                  <div className="text-[10px] text-slate-400">{item.date}</div>
                </div>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                  item.status === 'Baru' 
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' 
                    : item.status === 'Diproses'
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    : item.status === 'Selesai'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Baris Bawah: Berita, Agenda, dan Statistik Konten */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Berita Terbaru */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Berita Terbaru</h3>
            <button 
              onClick={() => onNavigateTab('berita')}
              className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline px-2.5 py-1 bg-teal-50 dark:bg-teal-950/50 rounded-lg"
            >
              Lihat Semua
            </button>
          </div>
          <div className="space-y-3 flex-1">
            {news.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-2 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors">
                <img src={item.imageUrl} alt={item.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2">{item.title}</h4>
                  <p className="text-[11px] text-slate-400">{item.date.split(',')[0]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agenda Mendatang */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Agenda Mendatang</h3>
            <button 
              onClick={() => onNavigateTab('agenda')}
              className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline px-2.5 py-1 bg-teal-50 dark:bg-teal-950/50 rounded-lg"
            >
              Lihat Semua
            </button>
          </div>
          <div className="space-y-3 flex-1">
            {agenda.slice(0, 3).map((item) => {
              const parts = item.dateStr.split(' ');
              const day = parts[0];
              const month = parts[1] ? parts[1].slice(0, 3).toUpperCase() : 'MEI';
              return (
                <div key={item.id} className="flex items-start gap-3 p-2.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex flex-col items-center justify-center shrink-0 font-black">
                    <span className="text-sm leading-none">{day}</span>
                    <span className="text-[9px] uppercase tracking-wider leading-none mt-0.5">{month}</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{item.title}</h4>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-teal-500" />
                      <span>{item.timeStr.split(' - ')[0]}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 line-clamp-1">
                      <MapPin className="w-3 h-3 text-emerald-500" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Statistik Konten */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="mb-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Statistik Konten</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Rasio distribusi data di website desa.</p>
          </div>

          <div className="relative h-44 w-full flex items-center justify-center my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', border: 'none', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Konten</span>
              <span className="text-xl font-black text-slate-900 dark:text-white leading-none mt-0.5">128</span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            {PIE_DATA.map((item) => (
              <div key={item.name} className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800/60 last:border-0">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{item.name}</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                  <span>{item.value}</span>
                  <span className="text-slate-400 font-normal">({item.percentage})</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
