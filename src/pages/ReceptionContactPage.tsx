import React, { useState } from 'react';
import { PageRoute } from '../types';
import { BRANCH_INFO } from '../data/surveyData';
import {
  MapPin,
  Phone,
  Clock,
  Car,
  Bus,
  ExternalLink,
  CheckCircle2,
  Copy,
  Building,
  ArrowUpRight
} from 'lucide-react';

interface ReceptionContactPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReceptionModal: () => void;
}

export const ReceptionContactPage: React.FC<ReceptionContactPageProps> = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BRANCH_INFO.roadAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  // Direct map navigation URLs
  const kakaoMapUrl = `https://map.kakao.com/link/search/${encodeURIComponent('LX한국국토정보공사 순천지사')}`;
  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent('LX한국국토정보공사 순천지사')}`;
  const tMapUrl = `https://tmap.co.kr/tmap2/mobile/route.jsp?name=${encodeURIComponent('LX한국국토정보공사 순천지사')}`;

  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="lx-gradient text-white py-12 lg:py-16 px-6 sm:px-12 relative overflow-hidden shadow-xs">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none hidden md:block">
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="currentColor">
            <path d="M0 0 L100 0 L100 100 Z" />
            <path d="M0 50 L50 0 L100 50 L50 100 Z" opacity="0.5" />
          </svg>
        </div>

        <div className="max-w-4xl relative z-10 space-y-4">
          <div className="inline-block px-3 py-1 bg-[#00a5d2] text-xs font-bold rounded-full uppercase tracking-wider text-white">
            Contact & Directions
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            측량 접수 및 오시는 길
          </h1>

          <p className="text-base sm:text-lg text-cyan-100 font-medium">
            "방문 없이 간편하게, 순천지사가 친절하게 안내합니다."
          </p>

          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            365일 언제나 편리한 온라인 접수와 전문 상담원의 신속한 전화 안내를 제공합니다.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={BRANCH_INFO.onlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="reception-top-baro-btn"
              className="bg-white text-[#004b87] font-bold px-6 py-3 rounded shadow-md hover:bg-gray-100 transition-colors text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>LX 지적측량바로처리센터 이동</span>
              <ExternalLink className="w-4 h-4 text-[#00a5d2]" />
            </a>

            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              className="border border-white text-white font-bold px-6 py-3 rounded hover:bg-white/10 transition-colors text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>순천지사 전화 상담 ({BRANCH_INFO.phone})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section 1: 3가지 접수 방법 안내 */}
        <section className="space-y-5">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold text-[#004b87] bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase">
              Methods
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-2">
              편리한 3가지 측량 접수 방법
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              상황에 맞춰 가장 편리한 채널을 통해 지적측량을 접수하실 수 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Online / Mobile */}
            <div className="bg-white rounded-xl border border-[#004b87]/40 p-6 card-shadow flex flex-col justify-between relative overflow-hidden">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded bg-[#004b87] text-white flex items-center justify-center font-bold text-xs">
                    01
                  </div>
                  <span className="text-[11px] font-bold text-[#004b87] bg-blue-50 px-2 py-0.5 rounded">
                    추천 1순위
                  </span>
                </div>
                <h3 className="text-base font-bold text-gray-900">온라인 / 모바일 접수</h3>
                <p className="text-xs font-semibold text-[#004b87]">LX 지적측량바로처리센터</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  회원가입 없이 간편인증으로 3분 만에 접수 가능. 실시간 측량 수수료 자동 계산 및 진행 상황 조회가 가능합니다.
                </p>
                <ul className="text-xs text-gray-600 space-y-1.5 pt-2 border-t border-gray-100">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#004b87]" />
                    <span>24시간 365일 비대면 신청</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#004b87]" />
                    <span>카드/가상계좌 즉시 결제</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 pt-3">
                <a
                  href={BRANCH_INFO.onlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded bg-[#004b87] hover:bg-[#003366] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span>바로처리센터 접수하기</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#00a5d2]" />
                </a>
              </div>
            </div>

            {/* 2. Phone Consultation */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 card-shadow flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-9 h-9 rounded bg-blue-50 text-[#004b87] flex items-center justify-center font-bold text-xs">
                  02
                </div>
                <h3 className="text-base font-bold text-gray-900">전화 상담 접수</h3>
                <p className="text-xs font-semibold text-[#004b87]">순천지사 직통 ({BRANCH_INFO.phone})</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  어떤 측량을 해야 할지 모르시겠다면? 순천지사 전담 상담원이 토지 상황에 맞는 최적의 측량 종목을 친절히 안내해 드립니다.
                </p>
                <ul className="text-xs text-gray-600 space-y-1.5 pt-2 border-t border-gray-100">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#004b87]" />
                    <span>평일 09:00 ~ 18:00 상시 상담</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#004b87]" />
                    <span>지번 확인 후 예상 수수료 즉시 안내</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 pt-3">
                <a
                  href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
                  className="w-full py-2.5 rounded border border-gray-300 text-gray-700 hover:text-[#004b87] hover:border-[#004b87] font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>전화 바로 걸기</span>
                </a>
              </div>
            </div>

            {/* 3. In-Person Branch */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 card-shadow flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-9 h-9 rounded bg-blue-50 text-[#004b87] flex items-center justify-center font-bold text-xs">
                  03
                </div>
                <h3 className="text-base font-bold text-gray-900">순천지사 방문 접수</h3>
                <p className="text-xs font-semibold text-[#004b87]">조례동 LX 순천지사 사옥</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  직접 방문하시어 지적도면을 보며 대면 상담을 받으실 수 있습니다. 민원인 전용 무료 주차장이 마련되어 있습니다.
                </p>
                <ul className="text-xs text-gray-600 space-y-1.5 pt-2 border-t border-gray-100">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#004b87]" />
                    <span>순천시 백강로 379 LX 순천지사</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#004b87]" />
                    <span>신분증 지참 시 즉시 접수 완료</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 pt-3">
                <button
                  onClick={() => {
                    const el = document.getElementById('location-map-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>오시는 길 지도 확인</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 순천지사 오시는 길 & 인터랙티브 지도 */}
        <section id="location-map-section" className="space-y-5 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold text-[#004b87] bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase">
              Location
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-2">
              LX 순천지사 오시는 길
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              전라남도 순천시 백강로 379 (조례동) LX 한국국토정보공사 순천지사
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden card-shadow">
            {/* Address Banner Header */}
            <div className="bg-[#002d54] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#00a5d2] text-white text-[11px] font-bold rounded">
                    도로명 주소
                  </span>
                  <span className="font-bold text-base sm:text-lg">
                    {BRANCH_INFO.roadAddress}
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  지번: {BRANCH_INFO.jibunAddress} (우편번호 {BRANCH_INFO.postalCode})
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleCopyAddress}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded transition-colors flex items-center gap-1.5 border border-white/20 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedAddress ? '주소 복사됨!' : '주소 복사'}</span>
                </button>
              </div>
            </div>

            {/* Interactive Map Visual Area */}
            <div className="relative bg-gray-50 h-80 sm:h-96 w-full flex items-center justify-center p-6 border-b border-gray-200">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Central Pin Box */}
              <div className="relative z-10 bg-white rounded-xl p-6 card-shadow border border-gray-200 max-w-md w-full text-center space-y-3">
                <div className="w-10 h-10 bg-[#004b87] text-white rounded flex items-center justify-center mx-auto shadow-xs">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-gray-900">
                    LX 한국국토정보공사 순천지사
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    {BRANCH_INFO.roadAddress}
                  </p>
                  <p className="text-xs text-[#004b87] font-semibold mt-0.5">
                    전화: {BRANCH_INFO.phone} | 팩스: {BRANCH_INFO.fax}
                  </p>
                </div>

                {/* Direct Map App Navigation Buttons */}
                <div className="pt-2 grid grid-cols-3 gap-2">
                  <a
                    href={naverMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#03C75A] hover:bg-[#02b350] text-white text-xs font-bold rounded transition-colors flex items-center justify-center gap-1 shadow-xs"
                  >
                    <span>네이버지도</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>

                  <a
                    href={kakaoMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#FEE500] hover:bg-[#ebd300] text-slate-900 text-xs font-bold rounded transition-colors flex items-center justify-center gap-1 shadow-xs"
                  >
                    <span>카카오맵</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>

                  <a
                    href={tMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded transition-colors flex items-center justify-center gap-1 shadow-xs"
                  >
                    <span>티맵 길안내</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Transportation Details */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50">
              {/* Bus */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#004b87] font-bold text-xs">
                  <Bus className="w-4 h-4 text-[#00a5d2]" />
                  <span>대중교통 (시내버스)</span>
                </div>
                <div className="text-xs text-gray-600 space-y-0.5">
                  {BRANCH_INFO.transportation.bus.map((b, idx) => (
                    <p key={idx}>{b}</p>
                  ))}
                </div>
              </div>

              {/* Car */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#004b87] font-bold text-xs">
                  <Car className="w-4 h-4 text-[#00a5d2]" />
                  <span>자가용 이용 시</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {BRANCH_INFO.transportation.car}
                </p>
              </div>

              {/* Parking & Hours */}
              <div className="bg-white p-4 rounded-lg border border-gray-200 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#004b87] font-bold text-xs">
                  <Clock className="w-4 h-4 text-[#00a5d2]" />
                  <span>주차 및 업무시간</span>
                </div>
                <div className="text-xs text-gray-600 space-y-0.5">
                  <p><strong>주차:</strong> {BRANCH_INFO.transportation.parking}</p>
                  <p><strong>업무:</strong> {BRANCH_INFO.hours} ({BRANCH_INFO.holidays})</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Bottom Callout */}
        <section className="lx-gradient text-white rounded-xl p-8 text-center space-y-4 shadow-md">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#00a5d2] text-white text-xs font-bold uppercase">
            국가공인 지적측량 전문기관
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold max-w-xl mx-auto leading-snug">
            "고객님의 소중한 토지, LX 순천지사에 믿고 맡겨주세요."
          </h2>
          <p className="text-xs text-blue-100 max-w-lg mx-auto">
            정확한 측량과 친절한 서비스로 순천시민 여러분의 재산권을 확실하게 지켜드리겠습니다.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={BRANCH_INFO.onlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="reception-bottom-baro-cta"
              className="bg-white text-[#004b87] font-bold px-6 py-3 rounded text-xs sm:text-sm hover:bg-gray-100 transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>LX 지적측량바로처리센터 이동 ↗</span>
            </a>

            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              className="border border-white text-white font-bold px-6 py-3 rounded text-xs sm:text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>전화 상담 ({BRANCH_INFO.phone})</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
