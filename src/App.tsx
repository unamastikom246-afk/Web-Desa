/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { ComplaintModal } from './components/ComplaintModal';
import { NewsModal } from './components/NewsModal';
import { BerandaView } from './views/BerandaView';
import { ProfilView } from './views/ProfilView';
import { LayananView } from './views/LayananView';
import { InformasiView } from './views/InformasiView';
import { PengaduanView } from './views/PengaduanView';
import { KontakView } from './views/KontakView';
import { AdminPortalView } from './views/AdminPortalView';
import { NavPage, ProfilTab, LayananCategory, InformasiTab, ComplaintTicket, NewsItem } from './types/village';
import { AdminUserSession } from './types/admin';
import { ThemeProvider } from './context/ThemeContext';
import { HeroBanner } from './components/HeroBanner';

export default function App() {
  const [currentPage, setCurrentPage] = useState<NavPage>('beranda');
  const [profilTab, setProfilTab] = useState<ProfilTab>('sekilas');
  const [layananCategory, setLayananCategory] = useState<LayananCategory>('surat-keterangan');
  const [informasiTab, setInformasiTab] = useState<InformasiTab>('berita');

  const [adminUser, setAdminUser] = useState<AdminUserSession | null>(() => {
    const saved = localStorage.getItem('adminSession');
    return saved ? JSON.parse(saved) : null;
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<ComplaintTicket | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const handleNavigate = (page: NavPage, subTab?: string) => {
    setCurrentPage(page);
    if (page === 'profil' && subTab) {
      setProfilTab(subTab as ProfilTab);
    } else if (page === 'layanan' && subTab) {
      setLayananCategory(subTab as LayananCategory);
    } else if (page === 'informasi' && subTab) {
      setInformasiTab(subTab as InformasiTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 font-sans selection:bg-teal-500 selection:text-white flex flex-col justify-between overflow-x-hidden transition-colors duration-300">
        
        {/* Bilah Navigasi */}
        {currentPage !== 'admin' && (
          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            onOpenLogin={() => {
              if (adminUser || localStorage.getItem('adminSession')) {
                handleNavigate('admin');
              } else {
                setIsLoginModalOpen(true);
              }
            }}
            adminUser={adminUser}
          />
        )}

        {/* Banner Hero Tetap di semua halaman publik */}
        {currentPage !== 'admin' && (
          <div className="pt-16 sm:pt-20">
            <HeroBanner onNavigate={handleNavigate} />
          </div>
        )}

        {/* Area Konten Utama dengan Transisi Halaman yang Halus */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {currentPage === 'beranda' && (
                <BerandaView onNavigate={handleNavigate} onSelectNews={(news) => setSelectedNews(news)} />
              )}

              {currentPage === 'profil' && (
                <ProfilView
                  activeTab={profilTab}
                  onTabChange={(tab) => setProfilTab(tab)}
                  onNavigate={handleNavigate}
                />
              )}

              {currentPage === 'layanan' && (
                <LayananView
                  selectedServiceId={layananCategory}
                  onSelectService={(cat) => setLayananCategory(cat)}
                />
              )}

              {currentPage === 'informasi' && (
                <InformasiView
                  activeTab={informasiTab}
                  onTabChange={(tab) => setInformasiTab(tab)}
                  onSelectNews={(news) => setSelectedNews(news)}
                />
              )}

              {currentPage === 'pengaduan' && (
                <PengaduanView
                  onViewTicket={(ticket) => setSelectedTicket(ticket)}
                />
              )}

              {currentPage === 'kontak' && (
                <KontakView />
              )}

              {currentPage === 'admin' && (
                <AdminPortalView
                  user={adminUser || {
                    id: 'admin-1',
                    username: 'admin',
                    fullName: 'Administrator Utama',
                    role: 'Super Admin',
                    email: 'admin@desamajusejahtera.id',
                    phone: '0812-3456-7890',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'
                  }}
                  onLogout={() => {
                    localStorage.removeItem('adminSession');
                    setAdminUser(null);
                    handleNavigate('beranda');
                  }}
                  onNavigateToPublic={() => handleNavigate('beranda')}
                  onUpdateUser={(updated) => {
                    setAdminUser(prev => {
                      const next = prev ? { ...prev, ...updated } : {
                        id: 'admin-1',
                        username: 'admin',
                        fullName: 'Administrator Utama',
                        role: 'Super Admin',
                        ...updated
                      } as AdminUserSession;
                      localStorage.setItem('adminSession', JSON.stringify(next));
                      return next;
                    });
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer / Bagian Bawah */}
        {currentPage !== 'admin' && (
          <Footer onNavigate={handleNavigate} />
        )}

        {/* Modal / Jendela Pop-up */}
        <AnimatePresence>
          {isLoginModalOpen && (
            <LoginModal
              isOpen={isLoginModalOpen}
              onClose={() => setIsLoginModalOpen(false)}
              onLoginSuccess={(user) => {
                setAdminUser(user);
                handleNavigate('admin');
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedTicket && (
            <ComplaintModal
              ticket={selectedTicket}
              onClose={() => setSelectedTicket(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedNews && (
            <NewsModal
              news={selectedNews}
              onClose={() => setSelectedNews(null)}
            />
          )}
        </AnimatePresence>

        {/* Vercel Speed Insights */}
        <SpeedInsights />

      </div>
    </ThemeProvider>
  );
}


