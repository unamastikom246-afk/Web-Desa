export type AdminMenuTab = 
  | 'dasbor' 
  | 'pengaduan' 
  | 'pengumuman'
  | 'berita' 
  | 'agenda' 
  | 'galeri' 
  | 'apbdes' 
  | 'surat' 
  | 'pengaturan' 
  | 'profil-admin' 
  | 'ubah-password';

export interface AdminAnnouncementItem {
  id: string;
  title: string;
  category: string;
  date: string;
  content: string;
  isImportant: boolean;
  status: 'Terpublikasi' | 'Draft' | 'Diarsipkan';
}

export interface AdminUserSession {
  id?: string;
  _id?: string;
  username: string;
  fullName: string;
  role: string;
  email?: string;
  phone?: string;
  avatar?: string;
}

export interface AdminComplaintItem {
  id: string;
  ticketNo: string;
  title: string;
  reporterName: string;
  reporterPhone: string;
  date: string;
  location: string;
  status: 'Baru' | 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak';
  priority: 'Rendah' | 'Sedang' | 'Tinggi';
  content?: string;
}

export interface AdminNewsItem {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  status: 'Terpublikasi' | 'Draft' | 'Diarsipkan';
  imageUrl: string;
  summary: string;
  content: string;
}

export interface AdminAgendaItem {
  id: string;
  title: string;
  dateStr: string;
  timeStr: string;
  location: string;
  category: string;
  status: 'Mendatang' | 'Selesai' | 'Dibatalkan';
  description: string;
}

export interface AdminGalleryItem {
  id: string;
  title: string;
  album: string;
  date: string;
  imageUrl: string;
  isVisible: boolean;
}

export interface AdminLetterRequest {
  id: string;
  letterNo: string;
  letterType: string;
  applicantName: string;
  applicantPhone: string;
  applicantNik?: string;
  applicantAddress?: string;
  purpose?: string;
  date: string;
  status: 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak';
}

export interface AdminAPBDesData {
  year: string;
  totalPendapatan: number;
  totalBelanja: number;
  totalPembiayaan: number;
  sisaLebih: number;
  pendapatanList: { no: number; uraian: string; anggaran: number; realisasi: number; persentase: number }[];
  belanjaList: { no: number; uraian: string; anggaran: number; realisasi: number; persentase: number }[];
}

export interface AdminVillageConfig {
  name: string;
  subdistrict: string;
  district: string;
  province: string;
  postalCode: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  facebook: string;
  instagram: string;
  youtube: string;
  whatsapp: string;
}
