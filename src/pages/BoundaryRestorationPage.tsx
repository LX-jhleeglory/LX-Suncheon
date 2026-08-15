import React from 'react';
import { PageRoute } from '../types';
import { SURVEY_SERVICES, BRANCH_INFO } from '../data/surveyData';
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  AlertTriangle,
  ArrowRight,
  Phone,
  ExternalLink,
  Clock
} from 'lucide-react';

interface BoundaryRestorationPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReceptionModal: () => void;
}

export const BoundaryRestorationPage: React.FC<BoundaryRestorationPageProps> = ({
  onOpenReceptionModal
}) => {
  const data = SURVEY_SERVICES['boundary-restoration'];

  return (
    <div className="space-y-12 pb-16">
      {/* Subpage Header Banner */}
      <section className="lx-gradient text-white py-12 lg:py-16 px-6 sm:px-12 relative overflow-hidden shadow-xs">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none hidden md:block">
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="currentColor">
            <path d="M0 0 L100 0 L100 100 Z" />
            <path d="M0 50 L50 0 L100 50 L50 100 Z" opacity="0.5" />
          </svg>
        </div>

        <div className="max-w-4xl relative z-10 space-y-4">
          <div className="inline-block px-3 py-1 bg-[#00a5d2] text-xs font-bold rounded-full uppercase tracking-wider text-white">
            Survey Service 01
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {data.title}
          </h1>

          <p className="text-base sm:text-lg text-blue-100 font-medium">
            "{data.subtitle}"
          </p>

          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            {data.summary}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenReceptionModal}
              id="sub1-hero-reception"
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

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section 1: 언제 필요한가요? & 기대 효과 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 언제 필요한가요? */}
          <div className="bg-white rounded-xl border border-gray-200 p-7 card-shadow space-y-4">
            <div className="flex items-center gap-2 text-[#004b87]">
              <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center font-bold text-sm">
                ?
              </div>
              <h2 className="text-lg font-bold text-gray-900">언제 필요한가요?</h2>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
              {data.whenNeeded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#004b87] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 기대 효과 */}
          <div className="bg-white rounded-xl border border-blue-200 p-7 card-shadow space-y-4">
            <div className="flex items-center gap-2 text-[#004b87]">
              <div className="w-8 h-8 rounded bg-[#004b87] text-white flex items-center justify-center font-bold text-sm">
                ★
              </div>
              <h2 className="text-lg font-bold text-gray-900">기대 효과 및 이점</h2>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
              {data.benefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#00a5d2] shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 2: 준비 사항 및 구비 서류 */}
        <section className="bg-white rounded-xl border border-gray-200 p-7 card-shadow space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#004b87] flex items-center justify-center">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">신청 시 준비 사항 (서류 안내)</h2>
              <p className="text-xs text-gray-500">순천지사 방문 또는 온라인 신청 시 준비해 주실 서류입니다.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {data.requiredDocs.map((doc, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-gray-50 border border-gray-200 flex items-start gap-2.5"
              >
                <span className="w-5 h-5 rounded bg-[#004b87] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-xs text-gray-800 font-medium leading-relaxed">
                  {doc}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Tip:</strong> 토지대장이나 지적도는 LX 순천지사 시스템에서 실시간 전산 조회가 가능하므로 별도로 발급받아 오시지 않아도 됩니다. 신분증과 도장만 준비하시면 간편하게 접수하실 수 있습니다.
            </span>
          </div>
        </section>

        {/* Section 3: 상세 처리 절차 (5단계) */}
        <section className="space-y-5">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold text-[#004b87] bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase">
              Process
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-2">
              경계복원측량 진행 절차
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              신청부터 현장 말뚝 설치 및 결과도 교부까지 투명하게 진행됩니다.
            </p>
          </div>

          <div className="space-y-3">
            {data.process.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-xl p-5 border border-gray-200 card-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-10 h-10 rounded bg-[#004b87] text-white font-black text-base flex items-center justify-center shrink-0">
                    0{step.step}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">{step.title}</h3>
                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center text-xs font-semibold text-gray-400 gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>STEP {step.step}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: 유의사항 */}
        {data.precautions && (
          <section className="bg-white rounded-xl border border-gray-200 p-6 card-shadow space-y-3">
            <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>경계복원측량 신청 시 꼭 알아두세요!</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-gray-600">
              {data.precautions.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#004b87] font-bold">·</span>
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Section 5: Bottom CTA Block */}
        <section className="lx-gradient text-white rounded-xl p-8 text-center space-y-4 shadow-md">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#00a5d2] text-white text-xs font-bold uppercase">
            안전한 재산권 보호
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold max-w-xl mx-auto leading-snug">
            "단 한 번의 측량으로 이웃 간 얼굴 붉히는 일을 막으세요."
          </h2>
          <p className="text-xs text-blue-100 max-w-lg mx-auto">
            국가 공공기관 LX 순천지사가 최첨단 GNSS 장비로 정확한 기준을 세워드립니다.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onOpenReceptionModal}
              id="bottom-sub1-cta"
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
