import React, { useState } from 'react';
import { 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  TrendingDown, 
  PieChart as PieIcon, 
  ShieldCheck, 
  Download, 
  Calendar,
  FileText,
  CheckCircle2,
  Edit3,
  Plus,
  Trash2,
  X,
  Save
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { AdminAPBDesData } from '../../types/admin';
import { Toast, ToastProps } from '../../components/Toast';

interface AdminAPBDesViewProps {
  data: AdminAPBDesData;
  onUpdateApbdes?: (updated: AdminAPBDesData) => void;
}

export const AdminAPBDesView: React.FC<AdminAPBDesViewProps> = ({ data, onUpdateApbdes }) => {
  const [selectedYear, setSelectedYear] = useState<string>('2025');
  const [activeTab, setActiveTab] = useState<'ringkasan' | 'pendapatan' | 'belanja' | 'pembiayaan' | 'kegiatan' | 'dokumen'>('ringkasan');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [toast, setToast] = useState<Omit<ToastProps, 'onClose'>>({
    isOpen: false,
    title: '',
    message: '',
    type: 'success',
  });

  // State untuk form edit
  const [editYear, setEditYear] = useState(data.year || '2025');
  const [editPendapatan, setEditPendapatan] = useState(data.pendapatanList || []);
  const [editBelanja, setEditBelanja] = useState(data.belanjaList || []);
  const [editPembiayaan, setEditPembiayaan] = useState(data.totalPembiayaan || 200000000);

  const formatIDR = (num: number) => {
    return 'Rp ' + (num || 0).toLocaleString('id-ID');
  };

  const handleOpenEdit = () => {
    setEditYear(data.year || '2025');
    setEditPendapatan(JSON.parse(JSON.stringify(data.pendapatanList || [])));
    setEditBelanja(JSON.parse(JSON.stringify(data.belanjaList || [])));
    setEditPembiayaan(data.totalPembiayaan || 200000000);
    setIsEditModalOpen(true);
  };

  const handleAddPendapatan = () => {
    setEditPendapatan([
      ...editPendapatan,
      {
        no: editPendapatan.length + 1,
        uraian: 'Pendapatan Lain-lain Baru',
        anggaran: 50000000,
        realisasi: 50000000,
        persentase: 100,
      },
    ]);
  };

  const handleDeletePendapatan = (index: number) => {
    const updated = editPendapatan.filter((_, i) => i !== index).map((item, i) => ({ ...item, no: i + 1 }));
    setEditPendapatan(updated);
  };

  const handleAddBelanja = () => {
    setEditBelanja([
      ...editBelanja,
      {
        no: editBelanja.length + 1,
        uraian: 'Program Belanja Baru',
        anggaran: 50000000,
        realisasi: 45000000,
        persentase: 90,
      },
    ]);
  };

  const handleDeleteBelanja = (index: number) => {
    const updated = editBelanja.filter((_, i) => i !== index).map((item, i) => ({ ...item, no: i + 1 }));
    setEditBelanja(updated);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();

    // Hitung persentase untuk setiap item
    const formattedPendapatan = editPendapatan.map((item, idx) => ({
      ...item,
      no: idx + 1,
      persentase: item.anggaran > 0 ? Math.round((item.realisasi / item.anggaran) * 100) : 100,
    }));

    const formattedBelanja = editBelanja.map((item, idx) => ({
      ...item,
      no: idx + 1,
      persentase: item.anggaran > 0 ? Math.round((item.realisasi / item.anggaran) * 100) : 100,
    }));

    const totalPendapatan = formattedPendapatan.reduce((acc, curr) => acc + (Number(curr.realisasi) || 0), 0);
    const totalBelanja = formattedBelanja.reduce((acc, curr) => acc + (Number(curr.realisasi) || 0), 0);
    const sisaLebih = totalPendapatan - totalBelanja + Number(editPembiayaan);

    const updatedData: AdminAPBDesData = {
      year: editYear,
      totalPendapatan,
      totalBelanja,
      totalPembiayaan: Number(editPembiayaan),
      sisaLebih,
      pendapatanList: formattedPendapatan,
      belanjaList: formattedBelanja,
    };

    if (onUpdateApbdes) {
      onUpdateApbdes(updatedData);
    }
    setIsEditModalOpen(false);
    setToast({
      isOpen: true,
      title: 'Data APBDes Berhasil Diperbarui!',
      message: 'Data Transparansi APBDes berhasil disimpan dan dipublikasikan ke Portal Warga.',
      type: 'success',
    });
  };

  // Bar Data untuk chart berdasarkan data aktual
  const chartBarData = [
    { name: 'Pendapatan', Anggaran: Math.round(data.pendapatanList.reduce((a, b) => a + b.anggaran, 0) / 1000000), Realisasi: Math.round(data.totalPendapatan / 1000000) },
    { name: 'Belanja', Anggaran: Math.round(data.belanjaList.reduce((a, b) => a + b.anggaran, 0) / 1000000), Realisasi: Math.round(data.totalBelanja / 1000000) },
    { name: 'Pembiayaan', Anggaran: Math.round(data.totalPembiayaan / 1000000), Realisasi: Math.round(data.totalPembiayaan / 1000000) },
  ];

  // Donut data untuk chart belanja
  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899', '#14b8a6'];
  const chartDonutData = data.belanjaList.map((item, idx) => ({
    name: item.uraian,
    value: data.totalBelanja > 0 ? Math.round((item.realisasi / data.totalBelanja) * 100) : 0,
    color: COLORS[idx % COLORS.length],
    amount: formatIDR(item.realisasi),
  }));

  const handleDownloadReport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + `LAPORAN APBDES DESA MAJU SEJAHTERA TAHUN ${selectedYear}\n\n`
      + "PENDAPATAN DESA\nNo,Uraian,Anggaran,Realisasi,Persentase (%)\n"
      + data.pendapatanList.map(p => `${p.no},"${p.uraian}",${p.anggaran},${p.realisasi},${p.persentase}%`).join("\n")
      + "\n\nBELANJA DESA\nNo,Uraian,Anggaran,Realisasi,Persentase (%)\n"
      + data.belanjaList.map(b => `${b.no},"${b.uraian}",${b.anggaran},${b.realisasi},${b.persentase}%`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Laporan_APBDes_${selectedYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Laporan APBDes</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Kelola data anggaran & realisasi APBDes desa secara transparan.</p>
        </div>
        <div className="flex items-center gap-2.5 self-start sm:self-auto flex-wrap">
          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none focus:border-teal-500 shadow-sm"
          >
            <option value="2025">Tahun Anggaran 2025</option>
            <option value="2024">Tahun Anggaran 2024</option>
            <option value="2023">Tahun Anggaran 2023</option>
          </select>

          <button 
            onClick={handleOpenEdit}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl text-xs font-bold shadow-md shadow-amber-500/20 flex items-center gap-1.5 shrink-0 transition-all"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Data APBDes</span>
          </button>

          <button 
            onClick={handleDownloadReport}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-2xl text-xs font-bold shadow-md shadow-teal-600/30 flex items-center gap-1.5 shrink-0 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Laporan</span>
          </button>
        </div>
      </div>

      {/* 4 Kartu Ringkasan Anggaran */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Pendapatan */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-emerald-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Pendapatan</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-1">{formatIDR(data.totalPendapatan)}</div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              100% dari anggaran
            </div>
          </div>
        </div>

        {/* Total Belanja */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-blue-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Belanja</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-1">{formatIDR(data.totalBelanja)}</div>
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              89,92% dari anggaran
            </div>
          </div>
        </div>

        {/* Total Pembiayaan */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Pembiayaan</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <PieIcon className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-1">{formatIDR(data.totalPembiayaan)}</div>
            <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              10,08% dari anggaran
            </div>
          </div>
        </div>

        {/* Sisa Lebih (SILPA) */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-teal-500/40 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sisa Lebih / (Kurang)</span>
            <div className="w-10 h-10 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-1">{formatIDR(data.sisaLebih)}</div>
            <div className="text-xs font-semibold text-teal-600 dark:text-teal-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Surplus Anggaran</span>
            </div>
          </div>
        </div>

      </div>

      {/* Tab Internal */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {(['ringkasan', 'pendapatan', 'belanja', 'pembiayaan', 'kegiatan', 'dokumen'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
              activeTab === tab 
                ? 'bg-teal-600 text-white shadow-md shadow-teal-600/20' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab === 'ringkasan' ? 'Ringkasan' : tab === 'kegiatan' ? 'Realisasi per Kegiatan' : tab === 'dokumen' ? 'Dokumen & SK' : tab}
          </button>
        ))}
      </div>

      {/* Konten Tab Ringkasan (Grafik + Tabel Realisasi) */}
      {(activeTab === 'ringkasan' || activeTab === 'pendapatan' || activeTab === 'belanja') && (
        <div className="space-y-6">
          
          {/* Baris Grafik */}
          {activeTab === 'ringkasan' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Bar Chart: Grafik Realisasi APBDes */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div className="mb-4">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Grafik Realisasi APBDes {data.year || selectedYear}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Perbandingan antara anggaran dan realisasi (dalam Juta Rupiah).</p>
                </div>
                
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartBarData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                      <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                      <Bar dataKey="Anggaran" name="Anggaran (Juta Rp)" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Realisasi" name="Realisasi (Juta Rp)" fill="#10b981" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Donut Chart: Komposisi Belanja */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div className="mb-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Komposisi Belanja</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Persentase alokasi pengeluaran desa.</p>
                </div>

                <div className="relative h-44 w-full flex items-center justify-center my-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartDonutData}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={65}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {chartDonutData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', border: 'none', fontSize: '11px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Belanja</span>
                    <span className="text-sm font-black text-slate-900 dark:text-white leading-none mt-0.5">100%</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs max-h-36 overflow-y-auto pr-1">
                  {chartDonutData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800/60 last:border-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200 shrink-0 ml-2">
                        <span>{item.value}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Tabel Realisasi Pendapatan */}
          {(activeTab === 'ringkasan' || activeTab === 'pendapatan') && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-emerald-500/5">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Realisasi Pendapatan Desa</h3>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-3 py-1 rounded-full">
                  Target: 100%
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <th className="py-3.5 px-4 w-12 text-center">No.</th>
                      <th className="py-3.5 px-4">Uraian Pendapatan</th>
                      <th className="py-3.5 px-4 text-right">Anggaran</th>
                      <th className="py-3.5 px-4 text-right">Realisasi</th>
                      <th className="py-3.5 px-4 text-center w-36">Capaian (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
                    {data.pendapatanList.map((item) => (
                      <tr key={item.no} className="hover:bg-slate-50/80 dark:hover:bg-slate-950/40 transition-colors">
                        <td className="py-3 px-4 text-center font-bold text-slate-400">{item.no}</td>
                        <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200">{item.uraian}</td>
                        <td className="py-3 px-4 text-right font-semibold text-slate-600 dark:text-slate-300">{formatIDR(item.anggaran)}</td>
                        <td className="py-3 px-4 text-right font-black text-emerald-600 dark:text-emerald-400">{formatIDR(item.realisasi)}</td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex items-center gap-2 justify-center">
                            <div className="w-16 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                              <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${item.persentase}%` }} />
                            </div>
                            <span className="font-bold text-slate-700 dark:text-slate-300 w-10 text-right">{item.persentase}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50 dark:bg-slate-950 font-black text-xs text-slate-900 dark:text-white border-t-2 border-slate-200 dark:border-slate-800">
                      <td colSpan={2} className="py-3.5 px-4">TOTAL PENDAPATAN</td>
                      <td className="py-3.5 px-4 text-right">{formatIDR(data.totalPendapatan)}</td>
                      <td className="py-3.5 px-4 text-right text-emerald-600 dark:text-emerald-400">{formatIDR(data.totalPendapatan)}</td>
                      <td className="py-3.5 px-4 text-center">100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tabel Realisasi Belanja */}
          {(activeTab === 'ringkasan' || activeTab === 'belanja') && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-blue-500/5">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Realisasi Belanja Desa</h3>
                </div>
                <span className="text-xs font-bold text-blue-600 bg-blue-100 dark:bg-blue-950 px-3 py-1 rounded-full">
                  Realisasi: 89.92%
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <th className="py-3.5 px-4 w-12 text-center">No.</th>
                      <th className="py-3.5 px-4">Uraian Belanja</th>
                      <th className="py-3.5 px-4 text-right">Anggaran</th>
                      <th className="py-3.5 px-4 text-right">Realisasi</th>
                      <th className="py-3.5 px-4 text-center w-36">Capaian (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
                    {data.belanjaList.map((item) => (
                      <tr key={item.no} className="hover:bg-slate-50/80 dark:hover:bg-slate-950/40 transition-colors">
                        <td className="py-3 px-4 text-center font-bold text-slate-400">{item.no}</td>
                        <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200">{item.uraian}</td>
                        <td className="py-3 px-4 text-right font-semibold text-slate-600 dark:text-slate-300">{formatIDR(item.anggaran)}</td>
                        <td className="py-3 px-4 text-right font-black text-blue-600 dark:text-blue-400">{formatIDR(item.realisasi)}</td>
                        <td className="py-3 px-4 text-center">
                          <div className="flex items-center gap-2 justify-center">
                            <div className="w-16 bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                              <div className="bg-blue-500 h-full rounded-full" style={{ width: `${item.persentase}%` }} />
                            </div>
                            <span className="font-bold text-slate-700 dark:text-slate-300 w-10 text-right">{item.persentase}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50 dark:bg-slate-950 font-black text-xs text-slate-900 dark:text-white border-t-2 border-slate-200 dark:border-slate-800">
                      <td colSpan={2} className="py-3.5 px-4">TOTAL BELANJA</td>
                      <td className="py-3.5 px-4 text-right">{formatIDR(data.totalBelanja + 200000000)}</td>
                      <td className="py-3.5 px-4 text-right text-blue-600 dark:text-blue-400">{formatIDR(data.totalBelanja)}</td>
                      <td className="py-3.5 px-4 text-center">89.92%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Konten Tab Lainnya (Pembiayaan / Kegiatan / Dokumen) */}
      {(activeTab === 'pembiayaan' || activeTab === 'kegiatan' || activeTab === 'dokumen') && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm text-center max-w-2xl mx-auto space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-teal-500/10 text-teal-600 flex items-center justify-center mx-auto mb-2 font-black text-xl">
            📊
          </div>
          <h3 className="text-lg font-black text-slate-900 dark:text-white capitalize">
            Tab {activeTab === 'kegiatan' ? 'Realisasi per Kegiatan' : activeTab === 'dokumen' ? 'Dokumen & SK' : activeTab} APBDes
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Semua rincian dokumen anggaran, surat keputusan (SK) Kepala Desa, dan mutasi pengeluaran per bidang kegiatan telah tersinkronisasi dan dapat diunduh melalui tombol <strong>Unduh Laporan</strong> di atas.
          </p>
          <div className="pt-2">
            <button 
              onClick={handleDownloadReport}
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs inline-flex items-center gap-2 shadow-md shadow-teal-600/30"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Berkas Lengkap {activeTab.toUpperCase()}</span>
            </button>
          </div>
        </div>
      )}

      {/* Modal Edit Transparansi APBDes */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl my-8 p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">Edit Data Transparansi APBDes</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Ubah rincian anggaran & realisasi pendapatan serta belanja desa.</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-6">
              
              {/* Tahun Anggaran */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Tahun Anggaran:</label>
                <input
                  type="text"
                  value={editYear}
                  onChange={(e) => setEditYear(e.target.value)}
                  className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 w-32 text-center"
                  required
                />
              </div>

              {/* Seksi 1: Pendapatan Desa */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>Rincian Pendapatan Desa</span>
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddPendapatan}
                    className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Pendapatan</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {editPendapatan.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
                      <div className="col-span-1 text-center font-bold text-slate-400">{idx + 1}.</div>
                      <div className="col-span-5">
                        <input
                          type="text"
                          value={item.uraian}
                          onChange={(e) => {
                            const updated = [...editPendapatan];
                            updated[idx].uraian = e.target.value;
                            setEditPendapatan(updated);
                          }}
                          placeholder="Uraian Pendapatan"
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                          required
                        />
                      </div>
                      <div className="col-span-3">
                        <label className="text-[10px] text-slate-400 block mb-0.5">Anggaran (Rp)</label>
                        <input
                          type="number"
                          value={item.anggaran}
                          onChange={(e) => {
                            const updated = [...editPendapatan];
                            updated[idx].anggaran = Number(e.target.value);
                            setEditPendapatan(updated);
                          }}
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                          required
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] text-slate-400 block mb-0.5">Realisasi (Rp)</label>
                        <input
                          type="number"
                          value={item.realisasi}
                          onChange={(e) => {
                            const updated = [...editPendapatan];
                            updated[idx].realisasi = Number(e.target.value);
                            setEditPendapatan(updated);
                          }}
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-bold text-emerald-600 dark:text-emerald-400 focus:outline-none focus:border-emerald-500"
                          required
                        />
                      </div>
                      <div className="col-span-1 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeletePendapatan(idx)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                          title="Hapus baris"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seksi 2: Belanja Desa */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    <span>Rincian Belanja Desa</span>
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddBelanja}
                    className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Pos Belanja</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {editBelanja.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
                      <div className="col-span-1 text-center font-bold text-slate-400">{idx + 1}.</div>
                      <div className="col-span-5">
                        <input
                          type="text"
                          value={item.uraian}
                          onChange={(e) => {
                            const updated = [...editBelanja];
                            updated[idx].uraian = e.target.value;
                            setEditBelanja(updated);
                          }}
                          placeholder="Uraian Pos Belanja"
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>
                      <div className="col-span-3">
                        <label className="text-[10px] text-slate-400 block mb-0.5">Anggaran (Rp)</label>
                        <input
                          type="number"
                          value={item.anggaran}
                          onChange={(e) => {
                            const updated = [...editBelanja];
                            updated[idx].anggaran = Number(e.target.value);
                            setEditBelanja(updated);
                          }}
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] text-slate-400 block mb-0.5">Realisasi (Rp)</label>
                        <input
                          type="number"
                          value={item.realisasi}
                          onChange={(e) => {
                            const updated = [...editBelanja];
                            updated[idx].realisasi = Number(e.target.value);
                            setEditBelanja(updated);
                          }}
                          className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-bold text-blue-600 dark:text-blue-400 focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>
                      <div className="col-span-1 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteBelanja(idx)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                          title="Hapus baris"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seksi 3: Pembiayaan */}
              <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-amber-700 dark:text-amber-400">Total Pembiayaan Netto (Penerimaan / SILPA Tahun Lalu)</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Nilai cadangan penerimaan pembiayaan desa.</p>
                </div>
                <input
                  type="number"
                  value={editPembiayaan}
                  onChange={(e) => setEditPembiayaan(Number(e.target.value))}
                  className="px-4 py-2 bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 w-48"
                  required
                />
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-5 py-2.5 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan & Publikasikan ke Website</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Toast Notification Custom */}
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
