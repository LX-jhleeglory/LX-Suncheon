import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BoundaryRestorationPage } from './pages/BoundaryRestorationPage';
import { CadastralStatusPage } from './pages/CadastralStatusPage';
import { CadastralSubdivisionPage } from './pages/CadastralSubdivisionPage';
import { ReceptionContactPage } from './pages/ReceptionContactPage';
import { OnlineReceptionModal } from './components/OnlineReceptionModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sync route with URL pathname or hash for seamless navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace('/', '') || window.location.hash.replace('#/', '').replace('#', '');
      if (path === 'boundary-restoration') setCurrentPage('boundary-restoration');
      else if (path === 'cadastral-status') setCurrentPage('cadastral-status');
      else if (path === 'cadastral-subdivision') setCurrentPage('cadastral-subdivision');
      else if (path === 'reception-contact') setCurrentPage('reception-contact');
      else setCurrentPage('home');
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    const targetPath = page === 'home' ? '/' : `/${page}`;
    try {
      window.history.pushState({}, '', targetPath);
    } catch {
      // fallback for environments without pushState permissions
      window.location.hash = targetPath;
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'boundary-restoration':
        return (
          <BoundaryRestorationPage
            onNavigate={handleNavigate}
            onOpenReceptionModal={() => setIsModalOpen(true)}
          />
        );
      case 'cadastral-status':
        return (
          <CadastralStatusPage
            onNavigate={handleNavigate}
            onOpenReceptionModal={() => setIsModalOpen(true)}
          />
        );
      case 'cadastral-subdivision':
        return (
          <CadastralSubdivisionPage
            onNavigate={handleNavigate}
            onOpenReceptionModal={() => setIsModalOpen(true)}
          />
        );
      case 'reception-contact':
        return (
          <ReceptionContactPage
            onNavigate={handleNavigate}
            onOpenReceptionModal={() => setIsModalOpen(true)}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenReceptionModal={() => setIsModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 selection:bg-[#004b87] selection:text-white">
      {/* Top Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenReceptionModal={() => setIsModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Quick Reception Modal */}
      <OnlineReceptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialSurveyType={
          currentPage === 'boundary-restoration'
            ? '경계복원측량'
            : currentPage === 'cadastral-status'
            ? '지적현황측량'
            : currentPage === 'cadastral-subdivision'
            ? '지적분할측량'
            : '경계복원측량'
        }
      />
    </div>
  );
}
