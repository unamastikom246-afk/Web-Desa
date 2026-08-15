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
import { 
  NewsItem, 
  AnnouncementItem,
  AgendaItem, 
  GalleryItem, 
  ComplaintTicket, 
  VillageInfo, 
  APBDesReport 
} from '../types/village';
import { 
  INITIAL_COMPLAINTS, 
  INITIAL_NEWS, 
  INITIAL_ANNOUNCEMENTS,
  INITIAL_AGENDA, 
  INITIAL_GALLERY, 
  INITIAL_LETTERS, 
  INITIAL_APBDE_DATA, 
  INITIAL_VILLAGE_CONFIG 
} from '../data/adminMockData';
import { VILLAGE_INFO as DEFAULT_VILLAGE_INFO } from '../data/villageData';

const STORAGE_KEYS = {
  COMPLAINTS: 'desa_db_complaints_v1',
  NEWS: 'desa_db_news_v1',
  ANNOUNCEMENTS: 'desa_db_announcements_v1',
  AGENDA: 'desa_db_agenda_v1',
  GALLERY: 'desa_db_gallery_v1',
  LETTERS: 'desa_db_letters_v1',
  APBDES: 'desa_db_apbdes_v1',
  CONFIG: 'desa_db_config_v1',
};

// Internal storage reader
function getStorage<T>(key: string, defaultData: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      localStorage.setItem(key, JSON.stringify(defaultData));
      return defaultData;
    }
    return JSON.parse(item);
  } catch (err) {
    console.error(`Gagal membaca ${key} dari database lokal:`, err);
    return defaultData;
  }
}

// Internal storage writer with real-time event sync
function setStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('village_db_update', { detail: { key } }));
  } catch (err) {
    console.error(`Gagal menyimpan ${key} ke database lokal:`, err);
  }
}

export const villageDb = {
  // === ADMIN RAW ACCESSORS ===
  getComplaints: (): AdminComplaintItem[] => getStorage(STORAGE_KEYS.COMPLAINTS, INITIAL_COMPLAINTS),
  saveComplaints: (list: AdminComplaintItem[]) => setStorage(STORAGE_KEYS.COMPLAINTS, list),

  getNews: (): AdminNewsItem[] => getStorage(STORAGE_KEYS.NEWS, INITIAL_NEWS),
  saveNews: (list: AdminNewsItem[]) => setStorage(STORAGE_KEYS.NEWS, list),

  getAnnouncements: (): AdminAnnouncementItem[] => getStorage(STORAGE_KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS),
  saveAnnouncements: (list: AdminAnnouncementItem[]) => setStorage(STORAGE_KEYS.ANNOUNCEMENTS, list),

  getAgenda: (): AdminAgendaItem[] => getStorage(STORAGE_KEYS.AGENDA, INITIAL_AGENDA),
  saveAgenda: (list: AdminAgendaItem[]) => setStorage(STORAGE_KEYS.AGENDA, list),

  getGallery: (): AdminGalleryItem[] => getStorage(STORAGE_KEYS.GALLERY, INITIAL_GALLERY),
  saveGallery: (list: AdminGalleryItem[]) => setStorage(STORAGE_KEYS.GALLERY, list),

  getLetters: (): AdminLetterRequest[] => getStorage(STORAGE_KEYS.LETTERS, INITIAL_LETTERS),
  saveLetters: (list: AdminLetterRequest[]) => setStorage(STORAGE_KEYS.LETTERS, list),

  getApbdes: (): AdminAPBDesData => getStorage(STORAGE_KEYS.APBDES, INITIAL_APBDE_DATA),
  saveApbdes: (data: AdminAPBDesData) => setStorage(STORAGE_KEYS.APBDES, data),

  getConfig: (): AdminVillageConfig => {
    const cfg = getStorage<AdminVillageConfig>(STORAGE_KEYS.CONFIG, INITIAL_VILLAGE_CONFIG);
    if (cfg.name === 'Desa Maju Sejahtera' && DEFAULT_VILLAGE_INFO.name !== 'Desa Maju Sejahtera') {
      cfg.name = DEFAULT_VILLAGE_INFO.name;
    }
    return cfg;
  },
  saveConfig: (config: AdminVillageConfig) => setStorage(STORAGE_KEYS.CONFIG, config),

  // === PUBLIC ADAPTERS (Web Warga / Citizen View) ===
  getPublicConfig: (): VillageInfo => {
    const adminCfg = villageDb.getConfig();
    const isCustomizedName = adminCfg.name && adminCfg.name !== 'Desa Maju Sejahtera' && DEFAULT_VILLAGE_INFO.name === 'Desa Maju Sejahtera';
    const effectiveName = isCustomizedName ? adminCfg.name : DEFAULT_VILLAGE_INFO.name;

    return {
      ...DEFAULT_VILLAGE_INFO,
      name: effectiveName,
      subdistrict: adminCfg.subdistrict ? (adminCfg.subdistrict.startsWith('Kecamatan') ? adminCfg.subdistrict : `Kecamatan ${adminCfg.subdistrict}`) : DEFAULT_VILLAGE_INFO.subdistrict,
      district: adminCfg.district ? (adminCfg.district.startsWith('Kabupaten') ? adminCfg.district : `Kabupaten ${adminCfg.district}`) : DEFAULT_VILLAGE_INFO.district,
      province: adminCfg.province ? (adminCfg.province.startsWith('Provinsi') ? adminCfg.province : `Provinsi ${adminCfg.province}`) : DEFAULT_VILLAGE_INFO.province,
      postalCode: adminCfg.postalCode || DEFAULT_VILLAGE_INFO.postalCode,
      address: adminCfg.address || DEFAULT_VILLAGE_INFO.address,
      phone: adminCfg.phone || DEFAULT_VILLAGE_INFO.phone,
      whatsapp: adminCfg.whatsapp || DEFAULT_VILLAGE_INFO.whatsapp,
      email: adminCfg.email || DEFAULT_VILLAGE_INFO.email,
      website: adminCfg.website || DEFAULT_VILLAGE_INFO.website,
    };
  },

  getPublicNews: (): NewsItem[] => {
    const adminNews = villageDb.getNews();
    return adminNews
      .filter((item) => item.status === 'Terpublikasi')
      .map((item) => ({
        id: item.id,
        title: item.title,
        slug: item.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
        date: item.date,
        author: item.author || 'Administrator Desa',
        category: (item.category as any) || 'Kegiatan',
        summary: item.summary,
        content: item.content,
        image: item.imageUrl || 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80',
        isPopular: true,
      }));
  },

  getPublicAnnouncements: (): AnnouncementItem[] => {
    const adminAnn = villageDb.getAnnouncements();
    return adminAnn
      .filter((item) => item.status === 'Terpublikasi')
      .map((item) => ({
        id: item.id,
        title: item.title,
        date: item.date,
        category: item.category || 'Pengumuman',
        content: item.content,
        isImportant: item.isImportant,
      }));
  },

  getPublicAgendas: (): AgendaItem[] => {
    const adminAgendas = villageDb.getAgenda();
    return adminAgendas
      .filter((item) => item.status !== 'Dibatalkan')
      .map((item) => ({
        id: item.id,
        title: item.title,
        date: item.dateStr,
        time: item.timeStr,
        location: item.location,
        category: (item.category as any) || 'Pemerintahan',
        description: item.description,
        image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=600&q=80',
      }));
  },

  getPublicGallery: (): GalleryItem[] => {
    const adminGallery = villageDb.getGallery();
    return adminGallery
      .filter((item) => item.isVisible !== false)
      .map((item) => ({
        id: item.id,
        title: item.title,
        date: item.date || '2025',
        category: (item.album as any) || 'Kegiatan',
        image: item.imageUrl,
      }));
  },

  getPublicComplaints: (): ComplaintTicket[] => {
    const adminComplaints = villageDb.getComplaints();
    return adminComplaints.map((item) => ({
      id: item.id,
      ticketNumber: item.ticketNo,
      title: item.title,
      date: item.date,
      category: 'Infrastruktur',
      status:
        item.status === 'Selesai'
          ? 'Selesai'
          : item.status === 'Diproses'
          ? 'Diproses'
          : item.status === 'Ditolak'
          ? 'Selesai'
          : 'Diterima',
      location: item.location,
      description: item.content || item.title,
      response:
        item.status === 'Selesai'
          ? 'Telah diselesaikan oleh tim teknis / perangkat desa terkait.'
          : item.status === 'Diproses'
          ? 'Sedang dalam penanganan dan koordinasi lapangan.'
          : item.status === 'Ditolak'
          ? 'Mohon maaf, pengaduan belum memenuhi syarat verifikasi atau di luar kewenangan desa.'
          : 'Laporan telah masuk ke sistem database desa dan menunggu verifikasi petugas.',
    }));
  },

  getPublicApbdes: (): APBDesReport => {
    const adminApbdes = villageDb.getApbdes();
    return {
      year: adminApbdes.year || '2025',
      pendapatan: {
        total: adminApbdes.totalPendapatan || 1985000000,
        asliDesa: adminApbdes.pendapatanList[0]?.realisasi || 250000000,
        transfer: adminApbdes.pendapatanList[1]?.realisasi || 1000000000,
        lainLain: adminApbdes.pendapatanList[5]?.realisasi || 100000000,
      },
      belanja: {
        total: adminApbdes.totalBelanja || 1785000000,
        pemerintahan: adminApbdes.belanjaList[0]?.realisasi || 624750000,
        pembangunan: adminApbdes.belanjaList[1]?.realisasi || 714000000,
        pembinaan: adminApbdes.belanjaList[2]?.realisasi || 178500000,
        pemberdayaan: adminApbdes.belanjaList[3]?.realisasi || 142800000,
        penanggulangan: adminApbdes.belanjaList[4]?.realisasi || 124950000,
      },
      pembiayaan: {
        total: adminApbdes.totalPembiayaan || 200000000,
        penerimaan: adminApbdes.totalPembiayaan || 200000000,
        pengeluaran: 0,
      },
      silpa: adminApbdes.sisaLebih || 200000000,
      lastUpdated: `Tahun Anggaran ${adminApbdes.year || '2025'}`,
    };
  },

  // === MUTATIONS FROM PUBLIC SIDE ===
  addPublicComplaint: (ticket: {
    title: string;
    reporterName: string;
    reporterPhone: string;
    location: string;
    content: string;
  }): AdminComplaintItem => {
    const current = villageDb.getComplaints();
    const nextNo = Math.floor(100 + Math.random() * 899);
    const newComplaint: AdminComplaintItem = {
      id: `comp-${Date.now()}`,
      ticketNo: `#PGD-2025-${nextNo}`,
      title: ticket.title,
      reporterName: ticket.reporterName || 'Warga Desa',
      reporterPhone: ticket.reporterPhone || '08xxxxxxxxxx',
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }) + ' WIB',
      location: ticket.location || `Wilayah ${villageDb.getPublicConfig().name}`,
      status: 'Baru',
      priority: 'Sedang',
      content: ticket.content,
    };
    villageDb.saveComplaints([newComplaint, ...current]);
    return newComplaint;
  },

  addPublicLetter: (request: {
    letterType: string;
    applicantName: string;
    applicantPhone: string;
    applicantNik: string;
    applicantAddress: string;
    purpose: string;
  }): AdminLetterRequest => {
    const current = villageDb.getLetters();
    const nextNo = Math.floor(10 + Math.random() * 89);
    const cfg = villageDb.getPublicConfig();
    const newLetter: AdminLetterRequest = {
      id: `ltr-${Date.now()}`,
      letterNo: `470/${nextNo}/DMJ/V/2025`,
      letterType: request.letterType,
      applicantName: request.applicantName || 'Warga Desa',
      applicantPhone: request.applicantPhone || '08xxxxxxxxxx',
      applicantNik: request.applicantNik || '3301xxxxxxxxxxxx',
      applicantAddress: request.applicantAddress || cfg.name,
      purpose: request.purpose || 'Keperluan administrasi',
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }) + ' WIB',
      status: 'Menunggu',
    };
    villageDb.saveLetters([newLetter, ...current]);
    return newLetter;
  },

  resetDatabase: () => {
    localStorage.removeItem(STORAGE_KEYS.COMPLAINTS);
    localStorage.removeItem(STORAGE_KEYS.NEWS);
    localStorage.removeItem(STORAGE_KEYS.ANNOUNCEMENTS);
    localStorage.removeItem(STORAGE_KEYS.AGENDA);
    localStorage.removeItem(STORAGE_KEYS.GALLERY);
    localStorage.removeItem(STORAGE_KEYS.LETTERS);
    localStorage.removeItem(STORAGE_KEYS.APBDES);
    localStorage.removeItem(STORAGE_KEYS.CONFIG);
    window.dispatchEvent(new CustomEvent('village_db_update', { detail: { key: 'all' } }));
  },
};
