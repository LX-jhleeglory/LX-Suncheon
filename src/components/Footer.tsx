import React from 'react';
import { BRANCH_INFO } from '../data/surveyData';
import { PageRoute } from '../types';
import { Phone, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      {/* Design System Summary Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-200/80">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 w-full md:w-auto">
          <div className="flex flex-col">
            <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">
              Annual Service Cases
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#004b87]">
              5,000<span className="text-sm font-normal text-gray-600 ml-1">건 이상</span>
            </span>
          </div>

          <div className="max-w-md bg-white/70 p-3 rounded-lg border border-gray-200 text-xs">
            <p className="italic text-gray-600">
              "경계가 불분명해 이웃과 다툼이 있었는데, 순천지사의 정확한 측량 덕분에 마음 편히 건물을 올릴 수 있었습니다."
            </p>
            <p className="text-[10px] text-gray-400 mt-1 font-medium">
              — 순천시 조례동 토지주 김OO 님
            </p>
          </div>
        </div>

        <div className="text-left md:text-right w-full md:w-auto">
          <p className="text-xs font-bold text-gray-800">
            {BRANCH_INFO.roadAddress}
          </p>
          <p className="text-[11px] text-gray-600 uppercase tracking-wide mt-1 font-semibold">
            Counseling: {BRANCH_INFO.phone} | Mon-Fri 09:00 - 18:00
          </p>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs text-gray-600 pb-8 border-b border-gray-200">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-[#004b87] rounded flex items-center justify-center text-white font-bold text-sm">
                LX
              </div>
              <span className="font-bold text-gray-900 text-sm">한국국토정보공사 순천지사</span>
            </div>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              국민의 토지 재산권을 보호하는 국가 지적측량 전문 공공기관입니다.
            </p>
          </div>

          <div>
            <p className="font-bold text-gray-900 mb-2">지적측량 서비스</p>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button
                  onClick={() => {
                    onNavigate('boundary-restoration');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#004b87] cursor-pointer"
                >
                  · 경계복원측량
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('cadastral-status');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#004b87] cursor-pointer"
                >
                  · 지적현황측량
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('cadastral-subdivision');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#004b87] cursor-pointer"
                >
                  · 지적분할측량
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-gray-900 mb-2">지사 안내</p>
            <ul className="space-y-1 text-[11px] text-gray-500">
              <li>대표전화: {BRANCH_INFO.phone}</li>
              <li>팩스번호: {BRANCH_INFO.fax}</li>
              <li>운영시간: {BRANCH_INFO.hours}</li>
              <li>휴무일: {BRANCH_INFO.holidays}</li>
            </ul>
          </div>

          <div>
            <p className="font-bold text-gray-900 mb-2">공식 연계 누리집</p>
            <div className="space-y-1.5 text-[11px]">
              <a
                href={BRANCH_INFO.onlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-white hover:bg-blue-50 text-gray-700 hover:text-[#004b87] border border-gray-200 transition-colors"
              >
                <span>지적측량바로처리센터</span>
                <ExternalLink className="w-3 h-3 text-[#00a5d2]" />
              </a>
              <a
                href="https://www.suncheon.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2 rounded bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 transition-colors"
              >
                <span>순천시청 공식 누리집</span>
                <ExternalLink className="w-3 h-3 text-gray-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal notice */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-gray-500">
          <p>© LX 한국국토정보공사 순천지사. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-[#004b87] cursor-pointer">개인정보처리방침</span>
            <span>|</span>
            <span className="hover:text-[#004b87] cursor-pointer">이용약관</span>
            <span>|</span>
            <span className="hover:text-[#004b87] cursor-pointer">지적측량 수수료 공시</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
