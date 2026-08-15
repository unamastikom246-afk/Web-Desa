import React, { useState } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Search, 
  Plus, 
  Download, 
  Eye, 
  Edit3, 
  Trash2, 
  X, 
  AlertCircle,
  MapPin,
  User,
  Phone,
  MessageSquare
} from 'lucide-react';
import { AdminComplaintItem } from '../../types/admin';

interface AdminComplaintsViewProps {
  complaints: AdminComplaintItem[];
  onAddComplaint: (item: Omit<AdminComplaintItem, 'id' | 'ticketNo'>) => void;
  onUpdateComplaint: (id: string, updated: Partial<AdminComplaintItem>) => void;
  onDeleteComplaint: (id: string) => void;
}

export const AdminComplaintsView: React.FC<AdminComplaintsViewProps> = ({
  complaints,
  onAddComplaint,
  onUpdateComplaint,
  onDeleteComplaint
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<AdminComplaintItem | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // Form states for Add
  const [newTitle, setNewTitle] = useState('');
  const [newReporterName, setNewReporterName] = useState('');
  const [newReporterPhone, setNewReporterPhone] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newPriority, setNewPriority] = useState<'Rendah' | 'Sedang' | 'Tinggi'>('Sedang');
  const [newContent, setNewContent] = useState('');

  // Form states for Edit
  const [editStatus, setEditStatus] = useState<'Baru' | 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak'>('Baru');
  const [editPriority, setEditPriority] = useState<'Rendah' | 'Sedang' | 'Tinggi'>('Sedang');

  // Filtered complaints
  const filteredList = complaints.filter(item => {
    const matchesStatus = filterStatus === 'Semua' || 
      (filterStatus === 'Menunggu' && (item.status === 'Baru' || item.status === 'Menunggu')) ||
      item.status === filterStatus;
    const matchesSearch = item.ticketNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reporterName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newReporterName) return;
    onAddComplaint({
      title: newTitle,
      reporterName: newReporterName,
      reporterPhone: newReporterPhone || '0812-0000-0000',
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
      location: newLocation || 'Wilayah Desa',
      status: 'Baru',
      priority: newPriority,
      content: newContent
    });
    // Reset
    setNewTitle('');
    setNewReporterName('');
    setNewReporterPhone('');
    setNewLocation('');
    setNewContent('');
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    onUpdateComplaint(selectedItem.id, {
      status: editStatus,
      priority: editPriority
    });
    setSelectedItem(null);
    setIsEditMode(false);
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "No Tiket,Judul,Pelapor,Telp,Tanggal,Lokasi,Status,Prioritas\n"
      + complaints.map(c => `"${c.ticketNo}","${c.title}","${c.reporterName}","${c.reporterPhone}","${c.date}","${c.location}","${c.status}","${c.priority}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Laporan_Pengaduan_Desa_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Dasbor Pengaduan</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Kelola semua pengaduan yang masuk dari masyarakat.</p>
      </div>

      {/* 5 Kartu Pemantauan Status */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Total Pengaduan</span>
            <FileText className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">32</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Semua pengaduan</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Menunggu</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">8</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Belum diproses</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Diproses</span>
            <MessageSquare className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">12</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Sedang ditangani</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Selesai</span>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">10</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Selesai ditangani</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Ditolak</span>
            <XCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">2</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Pengaduan ditolak</div>
        </div>

      </div>

      {/* Toolbar Filter & Aksi */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none focus:border-teal-500"
          >
            <option value="Semua">Semua Status</option>
            <option value="Menunggu">Menunggu / Baru</option>
            <option value="Diproses">Diproses</option>
            <option value="Selesai">Selesai</option>
            <option value="Ditolak">Ditolak</option>
          </select>

          <button className="px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Pilih Tanggal Awal - Akhir</span>
          </button>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor tiket, judul, pelapor..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500"
            />
          </div>

          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold shadow-md shadow-teal-600/30 flex items-center gap-1.5 shrink-0 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Pengaduan Baru</span>
          </button>

          <button 
            onClick={handleExport}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all border border-slate-200 dark:border-slate-700"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Tabel Pengaduan */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-4">No. Tiket</th>
                <th className="py-3.5 px-4">Judul Pengaduan</th>
                <th className="py-3.5 px-4">Pelapor</th>
                <th className="py-3.5 px-4">Tanggal</th>
                <th className="py-3.5 px-4">Lokasi</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Prioritas</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400 font-medium">
                    Tidak ada data pengaduan yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredList.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-950/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-teal-600 dark:text-teal-400 whitespace-nowrap">{item.ticketNo}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white max-w-xs truncate">{item.title}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-bold text-slate-800 dark:text-slate-200">{item.reporterName}</div>
                      <div className="text-[10px] text-slate-400">{item.reporterPhone}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">{item.date.split(',')[0]}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-[140px] truncate">{item.location}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-block ${
                        item.status === 'Baru' || item.status === 'Menunggu'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800' 
                          : item.status === 'Diproses'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          : item.status === 'Selesai'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                      }`}>
                        {item.status === 'Baru' ? 'Menunggu' : item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.priority === 'Tinggi' ? 'bg-rose-500/10 text-rose-600' : item.priority === 'Sedang' ? 'bg-amber-500/10 text-amber-600' : 'bg-slate-500/10 text-slate-600'
                      }`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button 
                          onClick={() => { setSelectedItem(item); setIsEditMode(false); }}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-teal-600 transition-colors"
                          title="Lihat Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => { setSelectedItem(item); setEditStatus(item.status); setEditPriority(item.priority); setIsEditMode(true); }}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-600 transition-colors"
                          title="Edit Status"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => { if (confirm(`Hapus pengaduan ${item.ticketNo}?`)) onDeleteComplaint(item.id); }}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-rose-600 transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL TAMBAH PENGADUAN BARU */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Tambah Pengaduan Baru</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">Masukan laporan atau keluhan warga secara manual ke dalam sistem.</p>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Laporan *</label>
                <input 
                  type="text" required value={newTitle} onChange={e => setNewTitle(e.target.value)}
                  placeholder="Contoh: Lampu penerangan jalan rusak"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Pelapor *</label>
                  <input 
                    type="text" required value={newReporterName} onChange={e => setNewReporterName(e.target.value)}
                    placeholder="Nama warga"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">No. WhatsApp/Telp</label>
                  <input 
                    type="text" value={newReporterPhone} onChange={e => setNewReporterPhone(e.target.value)}
                    placeholder="0812..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Lokasi Kejadian</label>
                  <input 
                    type="text" value={newLocation} onChange={e => setNewLocation(e.target.value)}
                    placeholder="Contoh: Dusun Suka Maju RT 01"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Prioritas</label>
                  <select 
                    value={newPriority} onChange={e => setNewPriority(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="Rendah">Rendah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Tinggi">Tinggi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Isi / Detail Pengaduan</label>
                <textarea 
                  rows={3} value={newContent} onChange={e => setNewContent(e.target.value)}
                  placeholder="Jelaskan detail permasalahan yang dilaporkan..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button 
                  type="button" onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/30"
                >
                  Simpan Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DETAIL & EDIT STATUS */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-block px-3 py-1 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold text-xs mb-2">
              {selectedItem.ticketNo}
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-4">{selectedItem.title}</h3>

            <div className="space-y-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs mb-5">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <User className="w-4 h-4 text-teal-500" />
                <span className="font-bold">{selectedItem.reporterName}</span>
                <span className="text-slate-400">({selectedItem.reporterPhone})</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>{selectedItem.location}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>{selectedItem.date}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 text-slate-700 dark:text-slate-200 leading-relaxed">
                {selectedItem.content || 'Tidak ada keterangan tambahan.'}
              </div>
            </div>

            {isEditMode ? (
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Ubah Status</label>
                    <select 
                      value={editStatus} onChange={e => setEditStatus(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                    >
                      <option value="Baru">Menunggu / Baru</option>
                      <option value="Diproses">Diproses</option>
                      <option value="Selesai">Selesai</option>
                      <option value="Ditolak">Ditolak</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Prioritas</label>
                    <select 
                      value={editPriority} onChange={e => setEditPriority(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                    >
                      <option value="Rendah">Rendah</option>
                      <option value="Sedang">Sedang</option>
                      <option value="Tinggi">Tinggi</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button 
                    type="button" onClick={() => setIsEditMode(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/30"
                  >
                    Simpan Status
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-center justify-end gap-3 pt-2">
                <button 
                  onClick={() => { setEditStatus(selectedItem.status); setEditPriority(selectedItem.priority); setIsEditMode(true); }}
                  className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/30 flex items-center gap-1.5"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Update Status / Aksi</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
