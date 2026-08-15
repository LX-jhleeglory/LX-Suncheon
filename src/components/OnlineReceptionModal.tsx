import React, { useState } from 'react';
import { BRANCH_INFO } from '../data/surveyData';
import { X, ExternalLink, Phone, CheckCircle2, FileText, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

interface OnlineReceptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSurveyType?: string;
}

export const OnlineReceptionModal: React.FC<OnlineReceptionModalProps> = ({
  isOpen,
  onClose,
  initialSurveyType = '경계복원측량'
}) => {
  const [selectedSurvey, setSelectedSurvey] = useState(initialSurveyType);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryAddress, setInquiryAddress] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) return;
    setInquirySubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-200 relative"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="lx-gradient text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#00a5d2] mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>LX 한국국토정보공사 순천지사 측량 접수</span>
          </div>
          <h3 className="text-xl font-bold tracking-tight text-white">
            원스톱 지적측량 신청 & 접수
          </h3>
          <p className="text-xs text-blue-100 mt-1">
            인터넷으로 3분 만에 간편 접수하거나, 순천지사 전담 창구 전화 상담을 이용하세요.
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Method 1: Official Baro Center */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-lg p-5 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-block px-2 py-0.5 bg-[#004b87] text-white text-[11px] font-bold rounded mb-1.5">
                  추천 1순위 (가장 빠름)
                </span>
                <h4 className="text-sm font-bold text-[#004b87]">
                  LX 지적측량바로처리센터 (공식 온라인 접수)
                </h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  회원가입 없이 간편인증으로 즉시 신청 가능하며, 실시간 측량 수수료 계산 및 일정 조회가 가능합니다.
                </p>
              </div>
              <a
                href={BRANCH_INFO.onlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#004b87] hover:bg-[#003366] text-white font-bold text-xs rounded shrink-0 transition-colors shadow-xs"
              >
                <span>바로처리센터 이동</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#00a5d2]" />
              </a>
            </div>

            {/* Quick 3-Step Guide */}
            <div className="mt-3.5 pt-3 border-t border-blue-200/80 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-white p-2 rounded border border-blue-100">
                <span className="font-bold text-[#004b87] block text-[11px]">1단계</span>
                <span className="text-gray-600 text-[11px]">토지 지번 입력</span>
              </div>
              <div className="bg-white p-2 rounded border border-blue-100">
                <span className="font-bold text-[#004b87] block text-[11px]">2단계</span>
                <span className="text-gray-600 text-[11px]">측량 종목 선택</span>
              </div>
              <div className="bg-white p-2 rounded border border-blue-100">
                <span className="font-bold text-[#004b87] block text-[11px]">3단계</span>
                <span className="text-gray-600 text-[11px]">수수료 결제</span>
              </div>
            </div>
          </div>

          {/* Method 2: Phone Direct Consultation */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-block px-2 py-0.5 bg-gray-700 text-white text-[11px] font-bold rounded mb-1.5">
                  전문가 상담
                </span>
                <h4 className="text-sm font-bold text-gray-900">
                  순천지사 전화 상담 접수
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  어떤 측량을 해야 할지 애매하시거나, 서류 준비가 궁금하시다면 순천지사 직통 상담을 이용하세요.
                </p>
              </div>
              <a
                href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-[#004b87] text-[#004b87] hover:bg-blue-50 font-bold text-xs rounded shrink-0 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BRANCH_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Method 3: Quick Consultation Request Form */}
          <div className="border border-gray-200 rounded-lg p-5 bg-white">
            <h4 className="text-xs font-bold text-gray-900 mb-1 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#004b87]" />
              <span>순천지사 상담 예약 (담당자 확인 후 유선 안내)</span>
            </h4>
            <p className="text-[11px] text-gray-500 mb-3">
              성함과 연락처를 남겨주시면 순천지사 지적측량 담당자가 빠른 시간 내에 연락드립니다.
            </p>

            {inquirySubmitted ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-center text-emerald-800">
                <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-600 mb-1" />
                <p className="font-bold text-xs">상담 요청이 정상적으로 접수되었습니다.</p>
                <p className="text-[11px] text-emerald-700 mt-0.5">
                  기재해주신 연락처 ({inquiryPhone})로 순천지사 담당자가 신속히 연락드리겠습니다.
                </p>
                <button
                  onClick={() => setInquirySubmitted(false)}
                  className="mt-2 text-xs font-semibold text-emerald-800 underline cursor-pointer"
                >
                  새로 문의하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                      신청인 성함 *
                    </label>
                    <input
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="홍길동"
                      className="w-full text-xs px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#004b87] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                      연락처 *
                    </label>
                    <input
                      type="tel"
                      required
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      placeholder="010-1234-5678"
                      className="w-full text-xs px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#004b87] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                      측량 희망 종목
                    </label>
                    <select
                      value={selectedSurvey}
                      onChange={(e) => setSelectedSurvey(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#004b87] focus:outline-none bg-white"
                    >
                      <option value="경계복원측량">경계복원측량 (이웃 간 경계 확인)</option>
                      <option value="지적현황측량">지적현황측량 (건축물 준공/점유 확인)</option>
                      <option value="지적분할측량">지적분할측량 (토지 매매/필지 분할)</option>
                      <option value="기타/상담필요">기타 측량 상담</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                      측량 대상지 주소 (순천시 관내)
                    </label>
                    <input
                      type="text"
                      value={inquiryAddress}
                      onChange={(e) => setInquiryAddress(e.target.value)}
                      placeholder="예: 순천시 조례동 산 12-3"
                      className="w-full text-xs px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#004b87] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-[#004b87] hover:bg-[#003366] text-white font-bold text-xs rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span>상담 요청 등록</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-gray-100 px-6 py-3 border-t border-gray-200 flex justify-between items-center text-xs text-gray-600">
          <span className="flex items-center gap-1 text-[11px]">
            <MapPin className="w-3 h-3 text-gray-400" />
            {BRANCH_INFO.address}
          </span>
          <button
            onClick={onClose}
            className="font-bold text-gray-700 hover:text-gray-900 cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
