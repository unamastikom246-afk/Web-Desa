import { 
  AdminComplaintItem, 
  AdminNewsItem, 
  AdminAnnouncementItem,
  AdminAgendaItem, 
  AdminGalleryItem, 
  AdminLetterRequest, 
  AdminAPBDesData,
  AdminVillageConfig
} from '../types/admin';
import { VILLAGE_INFO } from './villageData';

export const INITIAL_ANNOUNCEMENTS: AdminAnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Pemberitahuan Libur Pelayanan Hari Raya Idul Fitri 1446 H',
    date: '08 April 2025',
    category: 'Pengumuman',
    content: 'Sehubungan dengan Hari Raya Idul Fitri 1446 H, pelayanan kantor desa akan libur pada tanggal 10 - 15 April 2025. Pelayanan online tetap dapat diakses namun pemrosesan berkas akan dimulai kembali pada tanggal 16 April 2025.',
    isImportant: true,
    status: 'Terpublikasi'
  },
  {
    id: 'ann-2',
    title: 'Pembagian Bantuan Langsung Tunai (BLT) Dana Desa Tahap 1 Tahun 2025',
    date: '05 April 2025',
    category: 'Kesejahteraan',
    content: 'Diberitahukan kepada Keluarga Penerima Manfaat (KPM) bahwa pembagian BLT Dana Desa Tahap 1 akan dilaksanakan pada hari Jumat, 11 April 2025 di Balai Desa mulai pukul 08.00 WIB. Wajib membawa KTP asli dan undangan resmi.',
    isImportant: true,
    status: 'Terpublikasi'
  },
  {
    id: 'ann-3',
    title: 'Undangan Musyawarah Desa Penyusunan RKPDES 2026',
    date: '02 April 2025',
    category: 'Agenda',
    content: 'Kepada seluruh warga desa, tokoh masyarakat, ketua RT/RW, dan pengurus BPD diharapkan kehadirannya dalam Musyawarah Desa untuk penyusunan RKPDES tahun 2026 yang akan digelar di Aula Utama Kantor Desa.',
    isImportant: false,
    status: 'Terpublikasi'
  },
  {
    id: 'ann-4',
    title: 'Jadwal Pembayaran Pajak Bumi dan Bangunan (PBB) Tahun 2025',
    date: '30 Maret 2025',
    category: 'Keuangan',
    content: 'Mari segera lunasi PBB Anda sebelum jatuh tempo tanggal 31 Agustus 2025. Pembayaran dapat dilakukan langsung di loket pelayanan kantor desa setiap jam kerja atau melalui transfer bank daerah yang bekerja sama.',
    isImportant: false,
    status: 'Terpublikasi'
  }
];

export const INITIAL_COMPLAINTS: AdminComplaintItem[] = [
  {
    id: '1',
    ticketNo: '#PGD-2025-0032',
    title: 'Jalan berlubang di Dusun Suka Maju',
    reporterName: 'Budi Santoso',
    reporterPhone: '0812-3456-7890',
    date: '20 Mei 2025, 09:15 WIB',
    location: 'Dusun Suka Maju RT 02',
    status: 'Baru',
    priority: 'Sedang',
    content: 'Jalan utama di RT 02 berlubang cukup dalam dan membahayakan pengendara motor saat malam hari.'
  },
  {
    id: '2',
    ticketNo: '#PGD-2025-0031',
    title: 'Lampu jalan mati di RT 02',
    reporterName: 'Siti Aminah',
    reporterPhone: '0813-4567-8901',
    date: '19 Mei 2025, 20:47 WIB',
    location: 'Dusun Suka Maju RT 02',
    status: 'Diproses',
    priority: 'Tinggi',
    content: 'Sudah 3 hari lampu penerangan jalan umum mati total, lingkungan menjadi gelap dan rawan.'
  },
  {
    id: '3',
    ticketNo: '#PGD-2025-0030',
    title: 'Saluran air tersumbat',
    reporterName: 'Ahmad Fauzi',
    reporterPhone: '0812-9987-6655',
    date: '19 Mei 2025, 16:30 WIB',
    location: 'Dusun Sejahtera RT 01',
    status: 'Diproses',
    priority: 'Sedang',
    content: 'Saluran drainase depan rumah warga tersumbat tumpukan sampah sehingga meluap saat hujan deras.'
  },
  {
    id: '4',
    ticketNo: '#PGD-2025-0029',
    title: 'Pengajuan bantuan untuk UMKM',
    reporterName: 'Rina Kartika',
    reporterPhone: '0821-3344-5566',
    date: '18 Mei 2025, 11:05 WIB',
    location: 'Dusun Makmur RT 03',
    status: 'Selesai',
    priority: 'Rendah',
    content: 'Mohon informasi dan fasilitas sosialisasi untuk program bantuan alat produksi UMKM desa.'
  },
  {
    id: '5',
    ticketNo: '#PGD-2025-0028',
    title: 'Kebersihan lingkungan desa',
    reporterName: 'Dedi Kurniawan',
    reporterPhone: '0812-7788-9900',
    date: '17 Mei 2025, 08:50 WIB',
    location: 'Dusun Makmur RT 01',
    status: 'Selesai',
    priority: 'Rendah',
    content: 'Apresiasi untuk petugas kebersihan desa, mohon ditambahkan tempat sampah organik di balai desa.'
  },
  {
    id: '6',
    ticketNo: '#PGD-2025-0027',
    title: 'Permintaan perbaikan jembatan kecil',
    reporterName: 'Lilis Suryani',
    reporterPhone: '0813-6677-2233',
    date: '16 Mei 2025, 14:20 WIB',
    location: 'Dusun Sejahtera RT 03',
    status: 'Ditolak',
    priority: 'Sedang',
    content: 'Permohonan pengecoran jembatan pribadi menuju sawah (ditolak karena bukan fasilitas umum/jalan desa).'
  }
];

export const INITIAL_NEWS: AdminNewsItem[] = [
  {
    id: '1',
    title: 'Musyawarah Desa Bahas RKPDes 2025',
    category: 'Pemerintahan',
    author: 'Administrator',
    date: '20 Mei 2025, 10:30 WIB',
    status: 'Terpublikasi',
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80',
    summary: 'Pemerintah Desa menggelar musyawarah desa untuk membahas Rencana Kerja Pemerintah Desa...',
    content: 'Musyawarah Desa (Musdes) pembahasan Rencana Kerja Pemerintah Desa (RKPDes) Tahun Anggaran 2025 telah sukses diselenggarakan di Balai Desa.'
  },
  {
    id: '2',
    title: 'Pembangunan Jalan Usaha Tani Dusun Suka Maju',
    category: 'Pembangunan',
    author: 'Administrator',
    date: '18 Mei 2025, 14:15 WIB',
    status: 'Terpublikasi',
    imageUrl: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?auto=format&fit=crop&w=600&q=80',
    summary: 'Pembangunan jalan usaha tani di Dusun Suka Maju sudah memasuki tahap pengerjaan dan berjalan lancar.',
    content: 'Dalam rangka meningkatkan konektivitas dan mempermudah akses distribusi hasil panen petani, Pemerintah Desa memulai pengecoran jalan usaha tani sepanjang 500 meter.'
  },
  {
    id: '3',
    title: 'Posyandu Balita Rutin Dilaksanakan',
    category: 'Kesehatan',
    author: 'Administrator',
    date: '15 Mei 2025, 09:20 WIB',
    status: 'Terpublikasi',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    summary: 'Kegiatan posyandu balita rutin dilaksanakan setiap bulan untuk memantau kesehatan balita di desa.',
    content: 'Kader Posyandu Melati bersama bidan desa secara aktif melakukan penimbangan, pengukuran tinggi badan, dan pemberian nutrisi tambahan bagi balita.'
  },
  {
    id: '4',
    title: 'Pelatihan UMKM Desa untuk Peningkatan Ekonomi',
    category: 'Ekonomi',
    author: 'Administrator',
    date: '12 Mei 2025, 11:00 WIB',
    status: 'Draft',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80',
    summary: 'Pelatihan peningkatan kapasitas UMKM desa untuk mendorong ekonomi masyarakat lokal agar mampu bersaing.',
    content: 'Workshop digital marketing dan kemasan produk digelar untuk 30 pelaku UMKM lokal desa dengan mengundang pemateri dari dinas koperasi.'
  },
  {
    id: '5',
    title: 'Upacara Peringatan Hari Pendidikan Nasional',
    category: 'Pendidikan',
    author: 'Administrator',
    date: '10 Mei 2025, 08:00 WIB',
    status: 'Terpublikasi',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80',
    summary: 'Pemerintah Desa Maju Sejahtera melaksanakan upacara peringatan Hari Pendidikan Nasional tahun 2025.',
    content: 'Upacara bendera berlangsung khidmat di lapangan desa dihadiri oleh jajaran perangkat desa, guru, pelajar, dan tokoh masyarakat.'
  }
];

export const INITIAL_AGENDA: AdminAgendaItem[] = [
  {
    id: '1',
    title: 'Gotong Royong Kebersihan Desa',
    dateStr: '22 Mei 2025',
    timeStr: '07:00 WIB - Selesai',
    location: 'Balai Desa Maju Sejahtera',
    category: 'Lingkungan',
    status: 'Mendatang',
    description: 'Kegiatan gotong royong membersihkan lingkungan balai desa dan saluran air bersama warga.'
  },
  {
    id: '2',
    title: 'Pelatihan UMKM Desa Digital',
    dateStr: '25 Mei 2025',
    timeStr: '09:00 WIB - Selesai',
    location: 'Balai Desa Maju Sejahtera',
    category: 'Ekonomi',
    status: 'Mendatang',
    description: 'Pelatihan pemasaran online dan fotografi produk untuk pelaku usaha kecil dan menengah desa.'
  },
  {
    id: '3',
    title: 'Pembagian BLT DD Tahap 2',
    dateStr: '28 Mei 2025',
    timeStr: '09:00 WIB - Selesai',
    location: 'Kantor Desa Maju Sejahtera',
    category: 'Sosial',
    status: 'Mendatang',
    description: 'Penyaluran Bantuan Langsung Tunai Dana Desa untuk keluarga penerima manfaat.'
  },
  {
    id: '4',
    title: 'Upacara Peringatan Hari Lahir Pancasila',
    dateStr: '1 Juni 2025',
    timeStr: '07:30 WIB - Selesai',
    location: 'Lapangan Desa Maju Sejahtera',
    category: 'Pemerintahan',
    status: 'Selesai',
    description: 'Upacara bendera bersama seluruh perangkat desa, lembaga desa, dan tokoh masyarakat.'
  },
  {
    id: '5',
    title: 'Posyandu Balita & Lansia Rutin',
    dateStr: '5 Juni 2025',
    timeStr: '08:30 WIB - Selesai',
    location: 'Posyandu Melati Dusun Suka Maju',
    category: 'Kesehatan',
    status: 'Mendatang',
    description: 'Pemeriksaan kesehatan rutin, imunisasi balita, dan cek tensi untuk lansia.'
  }
];

export const INITIAL_GALLERY: AdminGalleryItem[] = [
  {
    id: '1',
    title: 'Musyawarah Desa Bahas RKPDes 2025',
    album: 'Pemerintahan',
    date: '20 Mei 2025, 10:30 WIB',
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80',
    isVisible: true
  },
  {
    id: '2',
    title: 'Pembangunan Jalan Usaha Tani',
    album: 'Pembangunan',
    date: '18 Mei 2025, 14:15 WIB',
    imageUrl: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?auto=format&fit=crop&w=600&q=80',
    isVisible: true
  },
  {
    id: '3',
    title: 'Pelatihan UMKM Desa',
    album: 'Ekonomi',
    date: '12 Mei 2025, 11:00 WIB',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80',
    isVisible: true
  },
  {
    id: '4',
    title: 'Upacara Peringatan Hari Lahir Pancasila',
    album: 'Pendidikan',
    date: '1 Juni 2025, 07:30 WIB',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80',
    isVisible: true
  },
  {
    id: '5',
    title: 'Posyandu Balita Rutin',
    album: 'Kesehatan',
    date: '5 Juni 2025, 08:30 WIB',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    isVisible: true
  }
];

export const INITIAL_LETTERS: AdminLetterRequest[] = [
  {
    id: '1',
    letterNo: '470/12/DMJ/V/2025',
    letterType: 'Surat Keterangan Domisili',
    applicantName: 'Andi Pratama',
    applicantPhone: '0812-3456-7890',
    applicantNik: '3301012304950001',
    applicantAddress: 'Dusun Suka Maju RT 02/01',
    purpose: 'Persyaratan melamar pekerjaan',
    date: '20 Mei 2025, 09:15 WIB',
    status: 'Menunggu'
  },
  {
    id: '2',
    letterNo: '470/11/DMJ/V/2025',
    letterType: 'Surat Keterangan Usaha',
    applicantName: 'Siti Aminah',
    applicantPhone: '0813-4567-8901',
    applicantNik: '3301015508880002',
    applicantAddress: 'Dusun Makmur RT 01/02',
    purpose: 'Pengajuan modal usaha KUR Bank',
    date: '19 Mei 2025, 14:20 WIB',
    status: 'Diproses'
  },
  {
    id: '3',
    letterNo: '470/10/DMJ/V/2025',
    letterType: 'Surat Keterangan Tidak Mampu',
    applicantName: 'Ahmad Fauzi',
    applicantPhone: '0812-9987-6655',
    applicantNik: '3301011212750003',
    applicantAddress: 'Dusun Sejahtera RT 03/01',
    purpose: 'Persyaratan keringanan biaya sekolah anak (KIP)',
    date: '19 Mei 2025, 10:30 WIB',
    status: 'Selesai'
  },
  {
    id: '4',
    letterNo: '470/09/DMJ/V/2025',
    letterType: 'Surat Keterangan Kelahiran',
    applicantName: 'Rina Kartika',
    applicantPhone: '0821-3344-5566',
    applicantNik: '3301016604920004',
    applicantAddress: 'Dusun Suka Maju RT 01/01',
    purpose: 'Pembuatan Akta Kelahiran dan KK baru',
    date: '18 Mei 2025, 11:05 WIB',
    status: 'Selesai'
  },
  {
    id: '5',
    letterNo: '470/08/DMJ/V/2025',
    letterType: 'Surat Keterangan Belum Menikah',
    applicantName: 'Dedi Kurniawan',
    applicantPhone: '0812-7788-9900',
    applicantNik: '3301010101990005',
    applicantAddress: 'Dusun Makmur RT 02/02',
    purpose: 'Persyaratan pendaftaran kerja',
    date: '17 Mei 2025, 08:50 WIB',
    status: 'Selesai'
  },
  {
    id: '6',
    letterNo: '470/07/DMJ/V/2025',
    letterType: 'Surat Keterangan Ahli Waris',
    applicantName: 'Lilis Suryani',
    applicantPhone: '0813-6677-2233',
    applicantNik: '3301014405700006',
    applicantAddress: 'Dusun Sejahtera RT 02/01',
    purpose: 'Pengurusan balik nama sertifikat tanah keluarga',
    date: '16 Mei 2025, 14:20 WIB',
    status: 'Diproses'
  },
  {
    id: '7',
    letterNo: '470/06/DMJ/V/2025',
    letterType: 'Surat Keterangan Domisili',
    applicantName: 'Budi Santoso',
    applicantPhone: '0812-3456-7890',
    applicantNik: '3301011102850007',
    applicantAddress: 'Dusun Suka Maju RT 03/01',
    purpose: 'Kelengkapan berkas administrasi',
    date: '15 Mei 2025, 09:10 WIB',
    status: 'Ditolak'
  }
];

export const INITIAL_APBDE_DATA: AdminAPBDesData = {
  year: '2025',
  totalPendapatan: 1985000000,
  totalBelanja: 1785000000,
  totalPembiayaan: 200000000,
  sisaLebih: 200000000,
  pendapatanList: [
    { no: 1, uraian: 'Pendapatan Asli Desa (PAD)', anggaran: 250000000, realisasi: 250000000, persentase: 100 },
    { no: 2, uraian: 'Dana Desa (DD)', anggaran: 1000000000, realisasi: 1000000000, persentase: 100 },
    { no: 3, uraian: 'Alokasi Dana Desa (ADD)', anggaran: 450000000, realisasi: 450000000, persentase: 100 },
    { no: 4, uraian: 'Bagi Hasil Pajak & Retribusi', anggaran: 85000000, realisasi: 85000000, persentase: 100 },
    { no: 5, uraian: 'Bantuan Keuangan Provinsi', anggaran: 100000000, realisasi: 100000000, persentase: 100 },
    { no: 6, uraian: 'Pendapatan Lain-lain', anggaran: 100000000, realisasi: 100000000, persentase: 100 }
  ],
  belanjaList: [
    { no: 1, uraian: 'Penyelenggaraan Pemerintahan Desa', anggaran: 650000000, realisasi: 624750000, persentase: 96.12 },
    { no: 2, uraian: 'Pelaksanaan Pembangunan Desa', anggaran: 750000000, realisasi: 714000000, persentase: 95.20 },
    { no: 3, uraian: 'Pembinaan Kemasyarakatan', anggaran: 200000000, realisasi: 178500000, persentase: 89.25 },
    { no: 4, uraian: 'Pemberdayaan Masyarakat', anggaran: 150000000, realisasi: 142800000, persentase: 95.20 },
    { no: 5, uraian: 'Penanggulangan Bencana, Darurat & Mendesak Desa', anggaran: 135000000, realisasi: 124950000, persentase: 92.56 }
  ]
};

export const INITIAL_VILLAGE_CONFIG: AdminVillageConfig = {
  name: VILLAGE_INFO.name,
  subdistrict: VILLAGE_INFO.subdistrict.replace(/^Kecamatan\s+/i, ''),
  district: VILLAGE_INFO.district.replace(/^Kabupaten\s+/i, ''),
  province: VILLAGE_INFO.province.replace(/^Provinsi\s+/i, ''),
  postalCode: VILLAGE_INFO.postalCode,
  address: VILLAGE_INFO.address,
  phone: VILLAGE_INFO.phone,
  email: VILLAGE_INFO.email,
  website: VILLAGE_INFO.website,
  description: `${VILLAGE_INFO.name} adalah desa yang mandiri, sejahtera, dan berdaya saing dengan semangat gotong royong dan pelayanan terbaik untuk masyarakat.`,
  facebook: VILLAGE_INFO.name,
  instagram: `@${VILLAGE_INFO.name.toLowerCase().replace(/\s+/g, '')}`,
  youtube: VILLAGE_INFO.name,
  whatsapp: VILLAGE_INFO.whatsapp
};
