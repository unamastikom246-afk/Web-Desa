import { useState, useEffect } from 'react';
import { villageDb } from '../services/villageDb';
import { 
  NewsItem, 
  AnnouncementItem,
  AgendaItem, 
  GalleryItem, 
  ComplaintTicket, 
  VillageInfo, 
  APBDesReport 
} from '../types/village';

export interface VillageDbState {
  villageInfo: VillageInfo;
  newsList: NewsItem[];
  announcementsList: AnnouncementItem[];
  agendasList: AgendaItem[];
  galleryList: GalleryItem[];
  complaintsList: ComplaintTicket[];
  apbdesReport: APBDesReport;
}

export function useVillageDb(): VillageDbState {
  const [dbState, setDbState] = useState<VillageDbState>(() => ({
    villageInfo: villageDb.getPublicConfig(),
    newsList: villageDb.getPublicNews(),
    announcementsList: villageDb.getPublicAnnouncements(),
    agendasList: villageDb.getPublicAgendas(),
    galleryList: villageDb.getPublicGallery(),
    complaintsList: villageDb.getPublicComplaints(),
    apbdesReport: villageDb.getPublicApbdes(),
  }));

  useEffect(() => {
    const handleUpdate = () => {
      setDbState({
        villageInfo: villageDb.getPublicConfig(),
        newsList: villageDb.getPublicNews(),
        announcementsList: villageDb.getPublicAnnouncements(),
        agendasList: villageDb.getPublicAgendas(),
        galleryList: villageDb.getPublicGallery(),
        complaintsList: villageDb.getPublicComplaints(),
        apbdesReport: villageDb.getPublicApbdes(),
      });
    };

    window.addEventListener('village_db_update', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('village_db_update', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return dbState;
}
