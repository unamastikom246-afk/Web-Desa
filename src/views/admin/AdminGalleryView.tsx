import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Folder, 
  Eye, 
  EyeOff, 
  Search, 
  Plus, 
  Download, 
  Edit3, 
  Trash2, 
  X,
  Check,
  Grid,
  List
} from 'lucide-react';
import { AdminGalleryItem } from '../../types/admin';
import { ImageUploader } from '../../components/ImageUploader';

interface AdminGalleryViewProps {
  gallery: AdminGalleryItem[];
  onAddGallery: (item: Omit<AdminGalleryItem, 'id'>) => void;
  onUpdateGallery: (id: string, updated: Partial<AdminGalleryItem>) => void;
  onDeleteGallery: (id: string) => void;
}

const ALBUM_LIST = [
  { name: 'Pemerintahan', count: 16, color: 'bg-teal-500' },
  { name: 'Pembangunan', count: 20, color: 'bg-blue-500' },
  { name: 'Ekonomi', count: 14, color: 'bg-emerald-500' },
  { name: 'Pendidikan', count: 12, color: 'bg-purple-500' },
  { name: 'Kesehatan', count: 10, color: 'bg-rose-500' },
  { name: 'Sosial & Budaya', count: 10, color: 'bg-amber-500' },
];

export const AdminGalleryView: React.FC<AdminGalleryViewProps> = ({
  gallery,
  onAddGallery,
  onUpdateGallery,
  onDeleteGallery
}) => {
  const [filterAlbum, setFilterAlbum] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminGalleryItem | null>(null);
  const [viewingItem, setViewingItem] = useState<AdminGalleryItem | null>(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [album, setAlbum] = useState('Pemerintahan');
  const [imageUrl, setImageUrl] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  const filteredList = gallery.filter(item => {
    const matchesAlbum = filterAlbum === 'Semua' || item.album === filterAlbum;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.album.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAlbum && matchesSearch;
  });

  const openAddModal = () => {
    setEditingItem(null);
    setTitle('');
    setAlbum('Pemerintahan');
    setImageUrl('https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80');
    setIsVisible(true);
    setIsModalOpen(true);
  };

  const openEditModal = (item: AdminGalleryItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setAlbum(item.album);
    setImageUrl(item.imageUrl);
    setIsVisible(item.isVisible);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    if (editingItem) {
      onUpdateGallery(editingItem.id, {
        title,
        album,
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80',
        isVisible
      });
    } else {
      onAddGallery({
        title,
        album,
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80',
        isVisible
      });
    }
    setIsModalOpen(false);
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "No,Judul Foto,Album,Tanggal,Ditampilkan\n"
      + gallery.map((g, i) => `${i+1},"${g.title}","${g.album}","${g.date}","${g.isVisible ? 'Ya' : 'Tidak'}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Galeri_Desa_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Galeri Kegiatan</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Kelola foto kegiatan desa untuk dokumentasi dan informasi publik.</p>
      </div>

      {/* 4 Kartu Statistik */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Foto</div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">82</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Semua dokumentasi</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <ImageIcon className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Album</div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">12</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Kategori album</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Folder className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Foto Ditampilkan</div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">76</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Aktif di web publik</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Foto Diarsipkan</div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">6</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Disembunyikan / Arsip</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <EyeOff className="w-6 h-6" />
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* PANEL ALBUM KEGIATAN (Kiri / Kanan) */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">Album Kegiatan</h3>
              <button 
                onClick={() => alert('Fitur kelola album memungkinkan penambahan atau perubahan nama kategori album desa.')}
                className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline"
              >
                + Kelola
              </button>
            </div>
            <div className="space-y-2">
              <button
                onClick={() => setFilterAlbum('Semua')}
                className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
                  filterAlbum === 'Semua' ? 'bg-teal-600 text-white shadow-sm' : 'hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>Semua Album</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${filterAlbum === 'Semua' ? 'bg-teal-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>82</span>
              </button>
              {ALBUM_LIST.map((alb) => (
                <button
                  key={alb.name}
                  onClick={() => setFilterAlbum(alb.name)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
                    filterAlbum === alb.name ? 'bg-teal-600 text-white shadow-sm' : 'hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${alb.color}`} />
                    <span>{alb.name}</span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${filterAlbum === alb.name ? 'bg-teal-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>{alb.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 p-3 bg-teal-50 dark:bg-teal-950/40 rounded-2xl border border-teal-100 dark:border-teal-900/60 text-[11px] text-teal-800 dark:text-teal-300">
            <strong>Tips:</strong> Gunakan toggle switch pada daftar foto untuk mengaktifkan atau menonaktifkan tampilan foto di halaman galeri web warga.
          </div>
        </div>

        {/* AREA UTAMA FOTO */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Toolbar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-60">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul foto..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-teal-500"
                />
              </div>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button 
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded-lg text-xs font-bold ${viewMode === 'table' ? 'bg-white dark:bg-slate-900 text-teal-600 shadow-sm' : 'text-slate-500'}`}
                  title="Tampilan Tabel"
                >
                  <List className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg text-xs font-bold ${viewMode === 'grid' ? 'bg-white dark:bg-slate-900 text-teal-600 shadow-sm' : 'text-slate-500'}`}
                  title="Tampilan Grid"
                >
                  <Grid className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button 
                onClick={openAddModal}
                className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold shadow-md shadow-teal-600/30 flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Foto Baru</span>
              </button>
              <button 
                onClick={handleExport}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1 border border-slate-200 dark:border-slate-700"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Tabel / Grid Foto */}
          {viewMode === 'table' ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      <th className="py-3.5 px-4">Foto & Judul</th>
                      <th className="py-3.5 px-4">Album</th>
                      <th className="py-3.5 px-4">Tanggal</th>
                      <th className="py-3.5 px-4 text-center">Ditampilkan</th>
                      <th className="py-3.5 px-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
                    {filteredList.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-slate-400 font-medium">
                          Tidak ada foto galeri yang ditemukan.
                        </td>
                      </tr>
                    ) : (
                      filteredList.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-950/40 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img src={item.imageUrl} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-800" />
                              <div>
                                <div className="font-bold text-slate-900 dark:text-white line-clamp-1">{item.title}</div>
                                <div className="text-[10px] text-slate-400 mt-0.5">ID: #GLR-{item.id}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span className="px-2.5 py-1 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 font-semibold text-[11px]">
                              {item.album}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">{item.date}</td>
                          <td className="py-3 px-4 text-center whitespace-nowrap">
                            <button
                              onClick={() => onUpdateGallery(item.id, { isVisible: !item.isVisible })}
                              className={`w-11 h-6 rounded-full p-1 transition-colors inline-flex items-center ${
                                item.isVisible ? 'bg-teal-600 justify-end' : 'bg-slate-200 dark:bg-slate-700 justify-start'
                              }`}
                              title={item.isVisible ? 'Ditampilkan di Web Warga' : 'Disembunyikan dari Web Warga'}
                            >
                              <span className="w-4 h-4 rounded-full bg-white shadow-sm block" />
                            </button>
                          </td>
                          <td className="py-3 px-4 text-center whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button 
                                onClick={() => setViewingItem(item)}
                                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-teal-600 transition-colors"
                                title="Lihat Foto"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => openEditModal(item)}
                                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-blue-600 transition-colors"
                                title="Edit Info Foto"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => { if (confirm(`Hapus foto "${item.title}"?`)) onDeleteGallery(item.id); }}
                                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-rose-600 transition-colors"
                                title="Hapus Foto"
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
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredList.map((item) => (
                <div key={item.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-3 shadow-sm overflow-hidden flex flex-col justify-between group">
                  <div className="relative h-44 rounded-2xl overflow-hidden mb-3">
                    <img src={item.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-slate-950/70 text-white font-bold text-[10px] backdrop-blur-sm">
                      {item.album}
                    </span>
                    <button
                      onClick={() => onUpdateGallery(item.id, { isVisible: !item.isVisible })}
                      className={`absolute top-2 right-2 px-2 py-1 rounded-lg text-[10px] font-bold backdrop-blur-sm flex items-center gap-1 ${
                        item.isVisible ? 'bg-teal-600 text-white' : 'bg-slate-900/80 text-slate-300'
                      }`}
                    >
                      {item.isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      <span>{item.isVisible ? 'Publik' : 'Arsip'}</span>
                    </button>
                  </div>

                  <div className="px-1 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{item.title}</h4>
                    <div className="text-[10px] text-slate-400 mt-0.5">{item.date}</div>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <button 
                      onClick={() => setViewingItem(item)}
                      className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Lihat Detail</span>
                    </button>
                    <div className="flex items-center gap-1">
                      <button onClick={() => openEditModal(item)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-500">
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => onDeleteGallery(item.id)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-rose-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* MODAL TAMBAH / EDIT FOTO */}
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
              {editingItem ? 'Edit Foto Galeri' : 'Tambah Foto Baru'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">Unggah foto dokumentasi kegiatan desa untuk dipublikasikan ke warga.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul / Keterangan Foto *</label>
                <input 
                  type="text" required value={title} onChange={e => setTitle(e.target.value)}
                  placeholder="Contoh: Gotong Royong Kerja Bakti Warga"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Kategori Album</label>
                  <select 
                    value={album} onChange={e => setAlbum(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none font-bold"
                  >
                    <option value="Pemerintahan">Pemerintahan</option>
                    <option value="Pembangunan">Pembangunan</option>
                    <option value="Ekonomi">Ekonomi</option>
                    <option value="Pendidikan">Pendidikan</option>
                    <option value="Kesehatan">Kesehatan</option>
                    <option value="Sosial & Budaya">Sosial & Budaya</option>
                    <option value="Lingkungan">Lingkungan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Status Tampil</label>
                  <select 
                    value={isVisible ? 'ya' : 'tidak'} onChange={e => setIsVisible(e.target.value === 'ya')}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="ya">🟢 Ditampilkan (Publik)</option>
                    <option value="tidak">⚪ Disembunyikan (Arsip)</option>
                  </select>
                </div>
              </div>

              <ImageUploader
                label="Foto Kegiatan Desa *"
                value={imageUrl}
                onChange={(newUrl) => setImageUrl(newUrl)}
              />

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
                  {editingItem ? 'Simpan Perubahan' : 'Simpan Foto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL VIEW FOTO */}
      {viewingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg p-6 shadow-2xl relative space-y-3">
            <button 
              onClick={() => setViewingItem(null)}
              className="absolute top-5 right-5 text-white bg-slate-900/80 p-1 rounded-full z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={viewingItem.imageUrl} alt="" className="w-full h-72 rounded-2xl object-cover" />
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold text-xs">
                {viewingItem.album}
              </span>
              <span className="text-xs text-slate-400">{viewingItem.date}</span>
            </div>
            <h3 className="text-base font-black text-slate-900 dark:text-white">{viewingItem.title}</h3>
          </div>
        </div>
      )}

    </div>
  );
};
