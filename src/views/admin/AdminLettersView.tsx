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
  Printer,
  User,
  Phone,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { AdminLetterRequest } from '../../types/admin';
import { Toast, ToastProps } from '../../components/Toast';

interface AdminLettersViewProps {
  letters: AdminLetterRequest[];
  onAddLetter: (item: Omit<AdminLetterRequest, 'id'>) => void;
  onUpdateLetter: (id: string, updated: Partial<AdminLetterRequest>) => void;
  onDeleteLetter: (id: string) => void;
}

const LETTER_TYPES = [
  'Surat Keterangan Domisili',
  'Surat Keterangan Usaha (SKU)',
  'Surat Keterangan Tidak Mampu (SKTM)',
  'Surat Keterangan Kelahiran',
  'Surat Keterangan Belum Menikah',
  'Surat Keterangan Ahli Waris',
  'Surat Pengantar SKCK',
  'Surat Keterangan Kematian',
  'Surat Keterangan Pindah Domisili'
];

export const AdminLettersView: React.FC<AdminLettersViewProps> = ({
  letters,
  onAddLetter,
  onUpdateLetter,
  onDeleteLetter
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminLetterRequest | null>(null);
  const [viewingItem, setViewingItem] = useState<AdminLetterRequest | null>(null);
  const [toast, setToast] = useState<Omit<ToastProps, 'onClose'>>({
    isOpen: false,
    title: '',
    message: '',
    type: 'success',
  });

  // Form fields
  const [letterType, setLetterType] = useState('Surat Keterangan Domisili');
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNik, setApplicantNik] = useState('');
  const [applicantAddress, setApplicantAddress] = useState('');
  const [purpose, setPurpose] = useState('');
  const [status, setStatus] = useState<'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak'>('Menunggu');

  const filteredList = letters.filter(item => {
    const matchesStatus = filterStatus === 'Semua' || item.status === filterStatus;
    const matchesSearch = item.letterNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.letterType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const openAddModal = () => {
    setEditingItem(null);
    setLetterType('Surat Keterangan Domisili');
    setApplicantName('');
    setApplicantPhone('');
    setApplicantNik('');
    setApplicantAddress('');
    setPurpose('');
    setStatus('Selesai');
    setIsModalOpen(true);
  };

  const openEditModal = (item: AdminLetterRequest) => {
    setEditingItem(item);
    setLetterType(item.letterType);
    setApplicantName(item.applicantName);
    setApplicantPhone(item.applicantPhone);
    setApplicantNik(item.applicantNik || '');
    setApplicantAddress(item.applicantAddress || '');
    setPurpose(item.purpose || '');
    setStatus(item.status);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName) return;

    if (editingItem) {
      onUpdateLetter(editingItem.id, {
        letterType,
        applicantName,
        applicantPhone: applicantPhone || '0812-0000-0000',
        applicantNik,
        applicantAddress,
        purpose,
        status
      });
    } else {
      const randomNum = Math.floor(10 + Math.random() * 89);
      onAddLetter({
        letterNo: `470/${randomNum}/DMJ/V/2025`,
        letterType,
        applicantName,
        applicantPhone: applicantPhone || '0812-0000-0000',
        applicantNik: applicantNik || '3301011122330001',
        applicantAddress: applicantAddress || 'Dusun Suka Maju RT 01/01',
        purpose: purpose || 'Keperluan administrasi resmi',
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        status
      });
    }
    setIsModalOpen(false);
    setToast({
      isOpen: true,
      title: editingItem ? 'Data Surat Diperbarui!' : 'Surat Baru Ditambahkan!',
      message: `Surat keterangan untuk ${applicantName} berhasil disimpan.`,
      type: 'success',
    });
  };

  const handlePrint = (item: AdminLetterRequest) => {
    setToast({
      isOpen: true,
      title: `Mencetak Surat ${item.letterNo}`,
      message: `Jenis: ${item.letterType}\nPemohon: ${item.applicantName}\nStatus: ${item.status}\n\nBerkas siap dikirim ke printer atau disimpan sebagai PDF.`,
      type: 'info',
    });
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "No,Nomor Surat,Jenis Surat,Pemohon,Telp,Tanggal,Status\n"
      + letters.map((l, i) => `${i+1},"${l.letterNo}","${l.letterType}","${l.applicantName}","${l.applicantPhone}","${l.date}","${l.status}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Surat_Keterangan_Desa_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Surat Keterangan</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Kelola permohonan dan penerbitan surat keterangan untuk masyarakat.</p>
      </div>

      {/* 5 Kartu Statistik */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Total Permohonan</span>
            <FileText className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">28</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Semua permohonan</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Menunggu</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">6</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Belum verifikasi</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Diproses</span>
            <Clock className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">5</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Proses tanda tangan</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Selesai</span>
            <CheckCircle className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">16</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Telah diterbitkan</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase">Ditolak</span>
            <XCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">1</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Berkas tidak lengkap</div>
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
            <option value="Menunggu">Menunggu</option>
            <option value="Diproses">Diproses</option>
            <option value="Selesai">Selesai (Diterbitkan)</option>
            <option value="Ditolak">Ditolak</option>
          </select>

          <button className="px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>Pilih Tanggal</span>
          </button>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pemohon, nomor, jenis surat..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500"
            />
          </div>

          <button 
            onClick={openAddModal}
            className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold shadow-md shadow-teal-600/30 flex items-center gap-1.5 shrink-0 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Surat Baru</span>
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

      {/* Tabel Permohonan Surat */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-4 w-12 text-center">No.</th>
                <th className="py-3.5 px-4">Nomor Surat</th>
                <th className="py-3.5 px-4">Jenis Surat</th>
                <th className="py-3.5 px-4">Pemohon</th>
                <th className="py-3.5 px-4">Tanggal Permohonan</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-400 font-medium">
                    Tidak ada permohonan surat yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredList.map((item, index) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-950/40 transition-colors">
                    <td className="py-3.5 px-4 text-center font-bold text-slate-400">{index + 1}</td>
                    <td className="py-3.5 px-4 font-bold text-teal-600 dark:text-teal-400 whitespace-nowrap">{item.letterNo}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white max-w-xs truncate">{item.letterType}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-bold text-slate-800 dark:text-slate-200">{item.applicantName}</div>
                      <div className="text-[10px] text-slate-400">{item.applicantPhone}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">{item.date.split(',')[0]}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-block ${
                        item.status === 'Menunggu' 
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800' 
                          : item.status === 'Diproses'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                          : item.status === 'Selesai'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                      }`}>
                        {item.status === 'Selesai' ? 'Telah Diterbitkan' : item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button 
                          onClick={() => setViewingItem(item)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-teal-600 transition-colors"
                          title="Lihat Detail & Cetak"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handlePrint(item)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-emerald-600 transition-colors"
                          title="Cetak Surat Langsung"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => openEditModal(item)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-600 transition-colors"
                          title="Edit Status / Data"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => { if (confirm(`Hapus permohonan surat atas nama ${item.applicantName}?`)) onDeleteLetter(item.id); }}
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

      {/* MODAL BUAT / EDIT SURAT */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
              {editingItem ? 'Edit Status Permohonan' : 'Buat Surat Keterangan Baru'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
              {editingItem ? 'Perbarui status penerbitan dokumen surat keterangan.' : 'Penerbitan surat keterangan langsung oleh operator atau admin desa.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Jenis Surat Keterangan *</label>
                <select 
                  value={letterType} onChange={e => setLetterType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                >
                  {LETTER_TYPES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Pemohon *</label>
                  <input 
                    type="text" required value={applicantName} onChange={e => setApplicantName(e.target.value)}
                    placeholder="Nama lengkap warga"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">No. WhatsApp/Telp</label>
                  <input 
                    type="text" value={applicantPhone} onChange={e => setApplicantPhone(e.target.value)}
                    placeholder="0812..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">NIK (Nomor Induk Kependudukan)</label>
                  <input 
                    type="text" value={applicantNik} onChange={e => setApplicantNik(e.target.value)}
                    placeholder="330101..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Status Dokumen</label>
                  <select 
                    value={status} onChange={e => setStatus(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="Menunggu">Menunggu</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai (Telah Diterbitkan)</option>
                    <option value="Ditolak">Ditolak</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Alamat Domisili</label>
                <input 
                  type="text" value={applicantAddress} onChange={e => setApplicantAddress(e.target.value)}
                  placeholder="Contoh: Dusun Suka Maju RT 01/01"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Keperluan / Tujuan Pembuatan Surat</label>
                <textarea 
                  rows={2} value={purpose} onChange={e => setPurpose(e.target.value)}
                  placeholder="Contoh: Persyaratan melamar pekerjaan / pendaftaran sekolah..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button 
                  type="button" onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/30"
                >
                  {editingItem ? 'Simpan Perubahan' : 'Terbitkan Surat Sekarang'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL VIEW / PREVIEW SURAT */}
      {viewingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-4">
            <button 
              onClick={() => setViewingItem(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">{viewingItem.letterNo}</span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">{viewingItem.letterType}</h3>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                viewingItem.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
              }`}>
                {viewingItem.status === 'Selesai' ? 'Telah Diterbitkan' : viewingItem.status}
              </span>
            </div>

            <div className="space-y-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <span className="text-slate-400 font-semibold">Nama Pemohon:</span>
                <span className="col-span-2 font-bold text-slate-800 dark:text-slate-200">{viewingItem.applicantName}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-slate-400 font-semibold">NIK / No. KTP:</span>
                <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-300">{viewingItem.applicantNik || '3301011122330001'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-slate-400 font-semibold">No. Telepon/HP:</span>
                <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-300">{viewingItem.applicantPhone}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-slate-400 font-semibold">Alamat Domisili:</span>
                <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-300">{viewingItem.applicantAddress || 'Dusun Suka Maju RT 01/01'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span className="text-slate-400 font-semibold">Keperluan Surat:</span>
                <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-300">{viewingItem.purpose || 'Persyaratan administrasi umum'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-slate-200 dark:border-slate-800 pt-2">
                <span className="text-slate-400 font-semibold">Tanggal Diajukan:</span>
                <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-300">{viewingItem.date}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button 
                onClick={() => { setViewingItem(null); openEditModal(viewingItem); }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
              >
                Edit Status
              </button>
              <button 
                onClick={() => handlePrint(viewingItem)}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/30 inline-flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Surat Keterangan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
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
