import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Newspaper, 
  Megaphone,
  Calendar, 
  Image as ImageIcon, 
  FileText, 
  Settings as SettingsIcon, 
  User, 
  Key, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  ChevronDown, 
  ExternalLink, 
  Home, 
  ShieldCheck, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import { 
  AdminMenuTab, 
  AdminUserSession, 
  AdminComplaintItem, 
  AdminNewsItem, 
  AdminAnnouncementItem,
  AdminAgendaItem, 
  AdminGalleryItem, 
  AdminLetterRequest, 
  AdminVillageConfig,
  AdminAPBDesData
} from '../types/admin';
import { villageDb } from '../services/villageDb';

import { AdminDashboardView } from './admin/AdminDashboardView';
import { AdminComplaintsView } from './admin/AdminComplaintsView';
import { AdminNewsView } from './admin/AdminNewsView';
import { AdminAnnouncementsView } from './admin/AdminAnnouncementsView';
import { AdminAgendaView } from './admin/AdminAgendaView';
import { AdminGalleryView } from './admin/AdminGalleryView';
import { AdminAPBDesView } from './admin/AdminAPBDesView';
import { AdminLettersView } from './admin/AdminLettersView';
import { AdminSettingsView } from './admin/AdminSettingsView';
import { AdminProfileView } from './admin/AdminProfileView';

interface AdminPortalViewProps {
  user: AdminUserSession;
  onLogout: () => void;
  onNavigateToPublic: () => void;
  onUpdateUser: (updated: Partial<AdminUserSession>) => void;
}

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  user,
  onLogout,
  onNavigateToPublic,
  onUpdateUser
}) => {
  const [activeTab, setActiveTab] = useState<AdminMenuTab>('dasbor');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  // States for all admin modules (connected to persistent local database engine)
  const [complaints, setComplaints] = useState<AdminComplaintItem[]>(() => villageDb.getComplaints());
  const [news, setNews] = useState<AdminNewsItem[]>(() => villageDb.getNews());
  const [announcements, setAnnouncements] = useState<AdminAnnouncementItem[]>(() => villageDb.getAnnouncements());
  const [agenda, setAgenda] = useState<AdminAgendaItem[]>(() => villageDb.getAgenda());
  const [gallery, setGallery] = useState<AdminGalleryItem[]>(() => villageDb.getGallery());
  const [letters, setLetters] = useState<AdminLetterRequest[]>(() => villageDb.getLetters());
  const [apbdes, setApbdes] = useState<AdminAPBDesData>(() => villageDb.getApbdes());
  const [config, setConfig] = useState<AdminVillageConfig>(() => villageDb.getConfig());

  // Auto-save to database engine whenever admin modifies data
  useEffect(() => { villageDb.saveComplaints(complaints); }, [complaints]);
  useEffect(() => { villageDb.saveNews(news); }, [news]);
  useEffect(() => { villageDb.saveAnnouncements(announcements); }, [announcements]);
  useEffect(() => { villageDb.saveAgenda(agenda); }, [agenda]);
  useEffect(() => { villageDb.saveGallery(gallery); }, [gallery]);
  useEffect(() => { villageDb.saveLetters(letters); }, [letters]);
  useEffect(() => { villageDb.saveApbdes(apbdes); }, [apbdes]);
  useEffect(() => { villageDb.saveConfig(config); }, [config]);

  // Handlers for Complaints
  const handleAddComplaint = (item: Omit<AdminComplaintItem, 'id' | 'ticketNo'>) => {
    const nextNo = Math.floor(100 + Math.random() * 899);
    const newItem: AdminComplaintItem = {
      ...item,
      id: Date.now().toString(),
      ticketNo: `#PGD-2025-${nextNo}`
    };
    setComplaints(prev => [newItem, ...prev]);
  };

  const handleUpdateComplaint = (id: string, updated: Partial<AdminComplaintItem>) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
  };

  const handleDeleteComplaint = (id: string) => {
    setComplaints(prev => prev.filter(c => c.id !== id));
  };

  // Handlers for News
  const handleAddNews = (item: Omit<AdminNewsItem, 'id'>) => {
    const newItem: AdminNewsItem = { ...item, id: Date.now().toString() };
    setNews(prev => [newItem, ...prev]);
  };

  const handleUpdateNews = (id: string, updated: Partial<AdminNewsItem>) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, ...updated } : n));
  };

  const handleDeleteNews = (id: string) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  // Handlers for Announcements
  const handleAddAnnouncement = (item: Omit<AdminAnnouncementItem, 'id'>) => {
    const newItem: AdminAnnouncementItem = { ...item, id: Date.now().toString() };
    setAnnouncements(prev => [newItem, ...prev]);
  };

  const handleUpdateAnnouncement = (id: string, updated: Partial<AdminAnnouncementItem>) => {
    setAnnouncements(prev => prev.map(a => a.id === id ? { ...a, ...updated } : a));
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };

  // Handlers for Agenda
  const handleAddAgenda = (item: Omit<AdminAgendaItem, 'id'>) => {
    const newItem: AdminAgendaItem = { ...item, id: Date.now().toString() };
    setAgenda(prev => [newItem, ...prev]);
  };

  const handleUpdateAgenda = (id: string, updated: Partial<AdminAgendaItem>) => {
    setAgenda(prev => prev.map(a => a.id === id ? { ...a, ...updated } : a));
  };

  const handleDeleteAgenda = (id: string) => {
    setAgenda(prev => prev.filter(a => a.id !== id));
  };

  // Handlers for Gallery
  const handleAddGallery = (item: Omit<AdminGalleryItem, 'id'>) => {
    const newItem: AdminGalleryItem = { ...item, id: Date.now().toString() };
    setGallery(prev => [newItem, ...prev]);
  };

  const handleUpdateGallery = (id: string, updated: Partial<AdminGalleryItem>) => {
    setGallery(prev => prev.map(g => g.id === id ? { ...g, ...updated } : g));
  };

  const handleDeleteGallery = (id: string) => {
    setGallery(prev => prev.filter(g => g.id !== id));
  };

  // Handlers for Letters
  const handleAddLetter = (item: Omit<AdminLetterRequest, 'id'>) => {
    const newItem: AdminLetterRequest = { ...item, id: Date.now().toString() };
    setLetters(prev => [newItem, ...prev]);
  };

  const handleUpdateLetter = (id: string, updated: Partial<AdminLetterRequest>) => {
    setLetters(prev => prev.map(l => l.id === id ? { ...l, ...updated } : l));
  };

  const handleDeleteLetter = (id: string) => {
    setLetters(prev => prev.filter(l => l.id !== id));
  };

  const handleTabChange = (tab: AdminMenuTab) => {
    setActiveTab(tab);
    setIsSidebarOpen(false);
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dasbor': return 'Dasbor Admin';
      case 'pengaduan': return 'Layanan Pengaduan';
      case 'pengumuman': return 'Pengumuman Desa';
      case 'berita': return 'Berita Desa';
      case 'agenda': return 'Agenda Kegiatan';
      case 'galeri': return 'Galeri Kegiatan';
      case 'apbdes': return 'Laporan APBDes';
      case 'surat': return 'Surat Keterangan';
      case 'pengaturan': return 'Pengaturan Sistem';
      case 'profil-admin': return 'Profil Administrator';
      case 'ubah-password': return 'Ubah Kata Sandi';
      default: return 'Portal Admin';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex text-slate-800 dark:text-slate-100 font-sans">
      
      {/* OVERLAY MOBILE SIDEBAR */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR - DEEP FOREST GREEN (#0a362c) */}
      <aside className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-72 bg-gradient-to-b from-[#072a22] via-[#0a3a2f] to-[#051c16] text-white border-r border-[#134d3f] flex flex-col justify-between shadow-2xl transition-transform duration-300 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        
        {/* TOP BRAND LOGO & PROFILE BADGE */}
        <div>
          <div className="p-6 border-b border-[#134d3f]/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-500 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-teal-500/30 shrink-0">
                🏛️
              </div>
              <div>
                <h1 className="font-black text-base leading-tight tracking-tight text-white">{config.name}</h1>
                <p className="text-[10px] text-teal-300/80">Kec. {config.subdistrict}, Kab. {config.district}</p>
              </div>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-[#134d3f] text-teal-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* USER PROFILE BADGE IN SIDEBAR */}
          <div className="p-4 mx-4 my-4 rounded-2xl bg-[#0e483b]/60 border border-[#175c4c] flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-teal-400/20 border-2 border-teal-400 text-teal-300 flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#0e483b] rounded-full" title="Online" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-bold text-xs text-white truncate">{user.fullName || 'Administrator'}</div>
              <div className="text-[10px] font-semibold text-teal-300/80 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-teal-400" />
                <span>{user.role || 'Super Admin'}</span>
              </div>
            </div>
          </div>

          {/* MENU UTAMA NAVIGASI */}
          <div className="px-4 py-2 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-teal-300/60 px-3 mb-2">Menu Utama</div>

            <button
              onClick={() => handleTabChange('dasbor')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'dasbor' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-4 h-4" />
                <span>Dasbor</span>
              </div>
            </button>

            <button
              onClick={() => handleTabChange('pengaduan')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'pengaduan' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4" />
                <span>Pengaduan</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-slate-950 font-black">
                {complaints.filter(c => c.status === 'Baru' || c.status === 'Menunggu').length || 8}
              </span>
            </button>

            <button
              onClick={() => handleTabChange('pengumuman')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'pengumuman' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <Megaphone className="w-4 h-4" />
                <span>Pengumuman</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-slate-950 font-black">
                {announcements.filter(a => a.status === 'Terpublikasi').length}
              </span>
            </button>

            <button
              onClick={() => handleTabChange('berita')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'berita' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <Newspaper className="w-4 h-4" />
                <span>Berita Desa</span>
              </div>
              <span className="text-teal-300/70 text-sm font-light">›</span>
            </button>

            <button
              onClick={() => handleTabChange('agenda')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'agenda' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4" />
                <span>Agenda Kegiatan</span>
              </div>
              <span className="text-teal-300/70 text-sm font-light">›</span>
            </button>

            <button
              onClick={() => handleTabChange('galeri')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'galeri' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <ImageIcon className="w-4 h-4" />
                <span>Galeri Kegiatan</span>
              </div>
              <span className="text-teal-300/70 text-sm font-light">›</span>
            </button>

            <button
              onClick={() => handleTabChange('apbdes')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'apbdes' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <DollarSign className="w-4 h-4" />
                <span>Laporan APBDes</span>
              </div>
              <span className="text-teal-300/70 text-sm font-light">›</span>
            </button>

            <button
              onClick={() => handleTabChange('surat')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'surat' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4" />
                <span>Surat Keterangan</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500 text-white font-black">
                {letters.filter(l => l.status === 'Menunggu').length || 6}
              </span>
            </button>

            <button
              onClick={() => handleTabChange('pengaturan')}
              className={`w-full text-left px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                activeTab === 'pengaturan' ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' : 'hover:bg-[#0e483b] text-teal-100/90'
              }`}
            >
              <div className="flex items-center gap-3">
                <SettingsIcon className="w-4 h-4" />
                <span>Pengaturan</span>
              </div>
              <span className="text-teal-300/70 text-sm font-light">›</span>
            </button>
          </div>
        </div>

        {/* BOTTOM LAINNYA & KEMBALI KE WEB WARGA */}
        <div className="p-4 border-t border-[#134d3f]/80 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-teal-300/60 px-3 mb-1">Lainnya</div>

          <button
            onClick={() => handleTabChange('profil-admin')}
            className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-3 transition-all ${
              activeTab === 'profil-admin' ? 'bg-[#0e483b] text-white' : 'hover:bg-[#0e483b] text-teal-200/80'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profil Admin</span>
          </button>

          <button
            onClick={() => handleTabChange('ubah-password')}
            className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-3 transition-all ${
              activeTab === 'ubah-password' ? 'bg-[#0e483b] text-white' : 'hover:bg-[#0e483b] text-teal-200/80'
            }`}
          >
            <Key className="w-4 h-4" />
            <span>Ubah Password</span>
          </button>

          <button
            onClick={() => {
              if (confirm('Keluar dari sesi Administrator?')) {
                onLogout();
              }
            }}
            className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-3 text-rose-300 hover:bg-rose-500/20 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>

          <div className="pt-2">
            <button
              onClick={onNavigateToPublic}
              className="w-full py-2.5 px-3 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all border border-teal-400/30"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Kembali ke Web Warga</span>
            </button>
          </div>
        </div>

      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* TOP HEADER BAR */}
        <header className="h-18 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-500" />
              <h1 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">{getPageTitle()}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            
            {/* BUTTON KEMBALI KE WEB PUBLIK DI HEADER */}
            <button 
              onClick={onNavigateToPublic}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/50 text-slate-700 dark:text-slate-300 hover:text-teal-600 font-bold text-xs transition-all border border-slate-200 dark:border-slate-700"
              title="Lihat tampilan publik website desa"
            >
              <Home className="w-3.5 h-3.5 text-teal-600" />
              <span>Web Warga</span>
            </button>

            {/* NOTIFICATION BELL */}
            <div className="relative">
              <button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 relative transition-all"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white dark:border-slate-800">3</span>
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-4 z-50 space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Notifikasi Baru (3)</span>
                    <button onClick={() => setIsNotifOpen(false)} className="text-[10px] font-bold text-teal-600 hover:underline">Tandai Dibaca</button>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div onClick={() => { setIsNotifOpen(false); handleTabChange('pengaduan'); }} className="p-2.5 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900 cursor-pointer hover:bg-teal-100/50">
                      <div className="font-bold text-teal-800 dark:text-teal-300">Pengaduan Baru #PGD-2025-0032</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Jalan berlubang di Dusun Suka Maju...</div>
                    </div>
                    <div onClick={() => { setIsNotifOpen(false); handleTabChange('surat'); }} className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 cursor-pointer hover:bg-blue-100/50">
                      <div className="font-bold text-blue-800 dark:text-blue-300">Ajuan Surat Domisili Baru</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">Andi Pratama - 470/12/DMJ/V/2025</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* PROFILE DROPDOWN */}
            <div className="relative">
              <button 
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition-all border border-slate-200 dark:border-slate-700"
              >
                <div className="w-7 h-7 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 max-w-[100px] truncate">{user.fullName || 'Admin'}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isUserDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-2 z-50 text-xs animate-fade-in space-y-1">
                  <button 
                    onClick={() => { setIsUserDropdownOpen(false); handleTabChange('profil-admin'); }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2"
                  >
                    <User className="w-3.5 h-3.5 text-teal-600" />
                    <span>Profil Saya</span>
                  </button>
                  <button 
                    onClick={() => { setIsUserDropdownOpen(false); handleTabChange('ubah-password'); }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2"
                  >
                    <Key className="w-3.5 h-3.5 text-blue-600" />
                    <span>Ubah Password</span>
                  </button>
                  <div className="border-t border-slate-100 dark:border-slate-800 my-1" />
                  <button 
                    onClick={() => { setIsUserDropdownOpen(false); onLogout(); }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 font-bold text-rose-600 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar (Logout)</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* MAIN BODY CONTENT CONTAINER */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'dasbor' && (
            <AdminDashboardView 
              user={user}
              complaints={complaints}
              news={news}
              agenda={agenda}
              onNavigateTab={handleTabChange}
            />
          )}

          {activeTab === 'pengaduan' && (
            <AdminComplaintsView 
              complaints={complaints}
              onAddComplaint={handleAddComplaint}
              onUpdateComplaint={handleUpdateComplaint}
              onDeleteComplaint={handleDeleteComplaint}
            />
          )}

          {activeTab === 'pengumuman' && (
            <AdminAnnouncementsView 
              announcements={announcements}
              onAddAnnouncement={handleAddAnnouncement}
              onUpdateAnnouncement={handleUpdateAnnouncement}
              onDeleteAnnouncement={handleDeleteAnnouncement}
            />
          )}

          {activeTab === 'berita' && (
            <AdminNewsView 
              news={news}
              onAddNews={handleAddNews}
              onUpdateNews={handleUpdateNews}
              onDeleteNews={handleDeleteNews}
            />
          )}

          {activeTab === 'agenda' && (
            <AdminAgendaView 
              agenda={agenda}
              onAddAgenda={handleAddAgenda}
              onUpdateAgenda={handleUpdateAgenda}
              onDeleteAgenda={handleDeleteAgenda}
            />
          )}

          {activeTab === 'galeri' && (
            <AdminGalleryView 
              gallery={gallery}
              onAddGallery={handleAddGallery}
              onUpdateGallery={handleUpdateGallery}
              onDeleteGallery={handleDeleteGallery}
            />
          )}

          {activeTab === 'apbdes' && (
            <AdminAPBDesView 
              data={apbdes}
              onUpdateApbdes={(updated) => setApbdes(updated)}
            />
          )}

          {activeTab === 'surat' && (
            <AdminLettersView 
              letters={letters}
              onAddLetter={handleAddLetter}
              onUpdateLetter={handleUpdateLetter}
              onDeleteLetter={handleDeleteLetter}
            />
          )}

          {activeTab === 'pengaturan' && (
            <AdminSettingsView 
              config={config}
              onUpdateConfig={(updated) => setConfig(updated)}
            />
          )}

          {(activeTab === 'profil-admin' || activeTab === 'ubah-password') && (
            <AdminProfileView 
              user={user}
              activeSubTab={activeTab}
              onUpdateUser={onUpdateUser}
              onLogout={onLogout}
            />
          )}
        </main>

      </div>

    </div>
  );
};
