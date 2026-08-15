export type NavPage = 'beranda' | 'profil' | 'layanan' | 'informasi' | 'pengaduan' | 'kontak' | 'login' | 'admin';

export type ProfilTab = 'sekilas' | 'sejarah' | 'visimisi' | 'pemerintahan' | 'wilayah' | 'potensi';

export type LayananCategory = 
  | 'surat-keterangan'
  | 'surat-pengantar'
  | 'surat-usaha'
  | 'surat-pindah'
  | 'surat-tidak-mampu'
  | 'surat-sehat'
  | 'surat-domisili'
  | 'layanan-lainnya';

export type InformasiTab = 
  | 'pengumuman'
  | 'berita'
  | 'agenda'
  | 'peraturan'
  | 'apbdes'
  | 'galeri'
  | 'unduhan'
  | 'faq';

export interface VillageInfo {
  name: string;
  tagline: string;
  subdistrict: string;
  district: string;
  province: string;
  postalCode: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  operatingHours: {
    days: string;
    hours: string;
    breakTime: string;
  };
  stats: {
    totalPopulation: number;
    totalFamilies: number;
    areaSize: string;
    apbdesTotal: string;
    maleCount: number;
    femaleCount: number;
    code: string;
    foundedYear: string;
  };
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface VillageOfficial {
  id: string;
  name: string;
  position: string;
  roleType: 'kepala' | 'sekretaris' | 'kaur' | 'kasi' | 'dusun';
  image: string;
  department?: string;
  period?: string;
}

export interface PotensiItem {
  id: string;
  title: string;
  category: 'Pertanian' | 'Usaha & Ekonomi' | 'Pariwisata' | 'Peternakan' | 'SDA' | 'SDM';
  description: string;
  image: string;
  highlights: string[];
}

export interface ServiceItem {
  id: LayananCategory;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  waktuPelayanan: string;
  biaya: string;
  jangkaWaktu: string;
  requirements: string[];
  steps: {
    stepNumber: number;
    title: string;
    desc: string;
  }[];
  catatan?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  author: string;
  category: 'Kegiatan' | 'Kesejahteraan' | 'Agenda' | 'Pertanian' | 'Pembangunan' | 'Pengumuman';
  summary: string;
  content: string;
  image: string;
  isPopular?: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  date: string;
  category: string;
  content: string;
  isImportant?: boolean;
}

export interface AgendaItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Kesehatan' | 'Olah raga' | 'Pertanian' | 'Lingkungan' | 'Pemerintahan' | 'Pendidikan';
  description: string;
  image?: string;
}

export interface RegulationItem {
  id: string;
  number: string;
  year: string;
  title: string;
  date: string;
  category: 'Perencanaan' | 'Keuangan' | 'Pemerintahan' | 'Ekonomi' | 'Ketertiban' | 'Sosial' | 'Lingkungan';
  fileSize: string;
}

export interface APBDesReport {
  year: string;
  pendapatan: {
    total: number;
    asliDesa: number;
    transfer: number;
    lainLain: number;
  };
  belanja: {
    total: number;
    pemerintahan: number;
    pembangunan: number;
    pembinaan: number;
    pemberdayaan: number;
    penanggulangan: number;
  };
  pembiayaan: {
    total: number;
    penerimaan: number;
    pengeluaran: number;
  };
  silpa: number;
  lastUpdated: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  date: string;
  category: 'Kegiatan' | 'Kesejahteraan' | 'Agenda' | 'Pertanian' | 'Olahraga' | 'Kesehatan' | 'Lingkungan' | 'Pemerintahan';
  image: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: 'Formulir' | 'Laporan' | 'Panduan' | 'Transparansi';
  date: string;
  fileSize: string;
  format: 'PDF' | 'DOCX' | 'XLSX';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Layanan Administrasi' | 'Kependudukan' | 'Bantuan Sosial' | 'Umum';
}

export interface ComplaintTicket {
  id: string;
  ticketNumber: string;
  title: string;
  date: string;
  category: 'Penerangan' | 'Infrastruktur' | 'Lingkungan' | 'Ekonomi' | 'Kebersihan' | 'Pelayanan' | 'Lainnya';
  status: 'Diterima' | 'Diproses' | 'Ditindaklanjuti' | 'Selesai';
  location: string;
  description: string;
  response?: string;
}

export interface DemographicData {
  byGender: { name: string; value: number; color: string }[];
  byAge: { range: string; count: number; percentage: string }[];
  byEducation: { level: string; count: number; percentage: string; color: string }[];
  byOccupation: { job: string; count: number; percentage: string; color: string }[];
}
