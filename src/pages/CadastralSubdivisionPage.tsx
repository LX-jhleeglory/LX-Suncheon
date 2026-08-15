import React from 'react';
import { PageRoute } from '../types';
import { SURVEY_SERVICES, BRANCH_INFO } from '../data/surveyData';
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  ExternalLink,
  ClipboardCheck,
  Sparkles
} from 'lucide-react';

interface CadastralSubdivisionPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReceptionModal: () => void;
}

export const CadastralSubdivisionPage: React.FC<CadastralSubdivisionPageProps> = ({
  onOpenReceptionModal
}) => {
  const data = SURVEY_SERVICES['cadastral-subdivision'];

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
            Survey Service 03
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {data.title}
          </h1>

          <p className="text-base sm:text-lg text-blue-100 font-medium">
            "{data.subtitle}"
          </p>

          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            성공적인 부동산 매매와 소유권 이전의 첫 단추, 정확한 분할측량부터 시작하세요.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenReceptionModal}
              id="sub3-hero-reception"
              className="bg-white text-[#004b87] font-bold px-6 py-3 rounded shadow-md hover:bg-gray-100 transition-colors text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>{data.ctaText}</span>
              <ExternalLink className="w-4 h-4 text-[#00a5d2]" />
            </button>

            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              className="border border-white text-white font-bold px-6 py-3 rounded hover:bg-white/10 transition-colors text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>전화 상담 ({BRANCH_INFO.phone})</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section 1: 분할측량이란? & 주요 대상 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 분할측량이란? */}
          <div className="bg-white rounded-xl border border-gray-200 p-7 card-shadow space-y-4">
            <div className="flex items-center gap-2 text-[#004b87]">
              <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center font-bold text-sm">
                <FileText className="w-4 h-4 text-[#004b87]" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">분할측량이란?</h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              지적공부(토지대장, 임야대장)에 등록된 1필지의 토지를 2필지 이상으로 나누어 등록하기 위한 지적측량입니다. 분할 완료 시 각각 독립된 지번과 토지대장이 생성됩니다.
            </p>
            <div className="p-3 bg-blue-50 rounded-lg text-xs text-[#004b87] font-semibold">
              토지의 가치 상승 및 원활한 부동산 매매·증여를 위한 필수 단계입니다.
            </div>
          </div>

          {/* 주요 대상 */}
          <div className="bg-white rounded-xl border border-blue-200 p-7 card-shadow space-y-4">
            <div className="flex items-center gap-2 text-[#004b87]">
              <div className="w-8 h-8 rounded bg-[#004b87] text-white flex items-center justify-center font-bold text-sm">
                ✓
              </div>
              <h2 className="text-lg font-bold text-gray-900">주요 대상 및 활용 사례</h2>
            </div>
            <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-gray-700">
              {data.whenNeeded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#004b87] shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 2: 핵심 유의사항 (순천시청 선확인 체크리스트) */}
        <section className="bg-white rounded-xl border border-amber-300 p-7 card-shadow space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wide">
                필수 확인 사항
              </span>
              <h2 className="text-lg font-bold text-amber-950">
                토지 분할 신청 전, 순천시청 인허가 가능 여부를 꼭 선확인하세요!
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            토지 분할은 국토계획법, 건축법, 순천시 도시계획조례 등에 따라 최소 분할 면적 제한, 진입도로 확보 기준 등이 엄격히 적용됩니다. 따라서 <strong>측량 접수 전 순천시청 관련 부서에서 분할 인허가 가능 여부를 반드시 먼저 확인</strong>하셔야 헛걸음과 수수료 손실을 방지할 수 있습니다.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="font-bold text-gray-900 block mb-0.5">순천시청 허가과/건축과</span>
              <span className="text-gray-600">개발행위허가 및 건축선 기준 확인</span>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="font-bold text-gray-900 block mb-0.5">순천시청 토지정보과</span>
              <span className="text-gray-600">지적분할 및 지번 부여 기준 확인</span>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <span className="font-bold text-[#004b87] block mb-0.5">LX 순천지사 ({BRANCH_INFO.phone})</span>
              <span className="text-gray-600">측량 접수 및 수수료·일정 안내</span>
            </div>
          </div>
        </section>

        {/* Section 3: 지적분할측량 진행 절차 */}
        <section className="space-y-5">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold text-[#004b87] bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase">
              Procedure
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-2">
              지적분할측량 4단계 절차
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              시청 인허가부터 측량 및 지적정리(새 지번 부여)까지의 과정입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.process.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-xl p-5 border border-gray-200 card-shadow flex flex-col justify-between hover:border-[#004b87] transition-colors"
              >
                <div>
                  <div className="w-9 h-9 rounded bg-blue-50 text-[#004b87] font-black text-xs flex items-center justify-center mb-3">
                    STEP {step.step}
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">{step.title}</h3>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: 기대 효과 & 준비 서류 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 card-shadow space-y-3">
            <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#004b87]" />
              <span>지적분할의 기대 효과</span>
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-700">
              {data.benefits.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#004b87] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 card-shadow space-y-3">
            <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-[#004b87]" />
              <span>접수 시 구비 서류</span>
            </h3>
            <ul className="space-y-2.5 text-xs text-gray-700">
              {data.requiredDocs.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#004b87] shrink-0 mt-1.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 5: Bottom CTA */}
        <section className="lx-gradient text-white rounded-xl p-8 text-center space-y-4 shadow-md">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#00a5d2] text-white text-xs font-bold uppercase">
            토지 활용 가치 극대화
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold max-w-xl mx-auto leading-snug">
            "안전한 거래와 권리 이전의 필수 요건, 지금 바로 상담하세요."
          </h2>
          <p className="text-xs text-blue-100 max-w-lg mx-auto">
            순천시청 허가 절차부터 지적정리까지, LX 순천지사 전문 상담원이 꼼꼼히 도와드립니다.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onOpenReceptionModal}
              id="bottom-sub3-cta"
              className="bg-white text-[#004b87] font-bold px-6 py-3 rounded text-xs sm:text-sm hover:bg-gray-100 transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{data.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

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
