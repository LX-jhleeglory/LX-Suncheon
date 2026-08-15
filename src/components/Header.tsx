import React, { useState } from 'react';
import { PageRoute } from '../types';
import { BRANCH_INFO } from '../data/surveyData';
import { Phone, ExternalLink, Menu, X, Compass, ShieldCheck, FileSpreadsheet, MapPin } from 'lucide-react';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenReceptionModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenReceptionModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { route: PageRoute; label: string; icon: React.ReactNode }[] = [
    { route: 'home', label: '홈', icon: <Compass className="w-4 h-4" /> },
    { route: 'boundary-restoration', label: '경계복원측량', icon: <ShieldCheck className="w-4 h-4" /> },
    { route: 'cadastral-status', label: '지적현황측량', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { route: 'cadastral-subdivision', label: '지적분할측량', icon: <Compass className="w-4 h-4" /> },
    { route: 'reception-contact', label: '측량 접수 및 오시는 길', icon: <MapPin className="w-4 h-4" /> },
  ];

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-xs border-b border-gray-200">
      {/* Top Utility Bar */}
      <div className="bg-[#002d54] text-white text-xs py-1.5 px-4 sm:px-8 border-b border-[#003d73]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-3 text-slate-200">
            <span className="font-semibold text-white flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-[#00a5d2]"></span>
              국가공공기관
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">LX 한국국토정보공사 광주전남지역본부 순천지사</span>
          </div>

          <div className="flex items-center space-x-4 text-slate-200">
            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              className="flex items-center gap-1.5 hover:text-[#00a5d2] transition-colors font-semibold text-white"
              id="top-call-link"
            >
              <Phone className="w-3.5 h-3.5 text-[#00a5d2]" />
              <span>지사 직통 상담: {BRANCH_INFO.phone}</span>
            </a>
            <span className="text-slate-400 hidden sm:inline">|</span>
            <a
              href={BRANCH_INFO.onlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 hover:text-[#00a5d2] transition-colors text-slate-200"
            >
              <span>지적측량바로처리센터</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header / Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          {/* Logo Branding */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left focus:outline-none group cursor-pointer"
            id="logo-home-button"
          >
            <div className="w-10 h-10 bg-[#004b87] rounded flex items-center justify-center text-white font-bold text-xl shadow-xs group-hover:bg-[#003366] transition-colors">
              LX
            </div>
            <div className="flex flex-col">
              <span className="text-[#004b87] font-bold text-lg leading-tight tracking-tight">
                한국국토정보공사
              </span>
              <span className="text-gray-500 text-xs tracking-widest uppercase font-semibold">
                순천지사
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-gray-600" aria-label="메인 메뉴">
            {navItems.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  id={`nav-link-${item.route}`}
                  className={`pb-1 border-b-2 transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#004b87] border-[#004b87] font-bold'
                      : 'border-transparent text-gray-600 hover:text-[#004b87] hover:border-[#004b87]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTA Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              className="px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:text-[#004b87] hover:border-[#004b87] hover:bg-gray-50 font-bold text-xs sm:text-sm transition-colors flex items-center gap-2"
              id="header-phone-button"
            >
              <Phone className="w-3.5 h-3.5 text-[#004b87]" />
              <span>전화 상담</span>
            </a>
            <button
              onClick={onOpenReceptionModal}
              className="px-5 py-2.5 rounded-lg bg-[#004b87] hover:bg-[#003366] text-white font-bold text-xs sm:text-sm transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              id="header-reception-button"
            >
              <span>온라인 측량 접수</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#00a5d2]" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenReceptionModal}
              className="px-3 py-1.5 rounded bg-[#004b87] text-white text-xs font-semibold"
            >
              접수안내
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-[#004b87] hover:bg-slate-100 rounded-lg"
              aria-label="메뉴 열기"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#004b87] font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {isActive && <span className="text-xs text-[#004b87] font-bold">●</span>}
                </button>
              );
            })}
          </div>

          <div className="pt-4 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              className="w-full py-3 rounded-lg border border-[#004b87] text-[#004b87] font-semibold text-xs text-center flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>전화 상담</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReceptionModal();
              }}
              className="w-full py-3 rounded-lg bg-[#004b87] text-white font-semibold text-xs text-center flex items-center justify-center gap-1.5"
            >
              <span>온라인 측량 접수</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
