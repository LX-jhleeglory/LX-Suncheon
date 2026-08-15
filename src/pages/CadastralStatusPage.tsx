import React from 'react';
import { PageRoute } from '../types';
import { SURVEY_SERVICES, BRANCH_INFO } from '../data/surveyData';
import {
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Phone,
  ExternalLink,
  ClipboardList,
  Sparkles,
  FileText
} from 'lucide-react';

interface CadastralStatusPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReceptionModal: () => void;
}

export const CadastralStatusPage: React.FC<CadastralStatusPageProps> = ({
  onOpenReceptionModal
}) => {
  const data = SURVEY_SERVICES['cadastral-status'];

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
            Survey Service 02
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {data.title}
          </h1>

          <p className="text-base sm:text-lg text-cyan-100 font-medium">
            "{data.subtitle}"
          </p>

          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            지어진 건물이 내 땅을 벗어나지 않았는지, 정확한 수치로 현황을 확인해 드립니다.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenReceptionModal}
              id="sub2-hero-reception"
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
        {/* Section 1: 어떤 측량인가요? & 이럴 때 신청하세요 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 어떤 측량인가요? */}
          <div className="bg-white rounded-xl border border-gray-200 p-7 card-shadow space-y-4">
            <div className="flex items-center gap-2 text-[#004b87]">
              <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center font-bold text-sm">
                <FileText className="w-4 h-4 text-[#004b87]" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">어떤 측량인가요?</h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              지상 구조물(건축물, 담장, 옹벽, 도로 등)이나 지형지물이 점유하고 있는 실제 위치 현황을 지적도면과 정밀 대비하여 표시하는 측량입니다.
            </p>
            <div className="pt-2 border-t border-gray-100 space-y-2 text-xs text-gray-600">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00a5d2] mt-0.5 shrink-0" />
                <span>건축물 준공 후 순천시청 제출용 공인 성과도 발급</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00a5d2] mt-0.5 shrink-0" />
                <span>도면과 현장의 실제 점유 일치 여부 정밀 검증</span>
              </div>
            </div>
          </div>

          {/* 이럴 때 신청하세요 */}
          <div className="bg-white rounded-xl border border-cyan-200 p-7 card-shadow space-y-4">
            <div className="flex items-center gap-2 text-[#00a5d2]">
              <div className="w-8 h-8 rounded bg-[#00a5d2] text-white flex items-center justify-center font-bold text-sm">
                ✓
              </div>
              <h2 className="text-lg font-bold text-gray-900">이럴 때 신청하세요</h2>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
              {data.whenNeeded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00a5d2] shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 2: 기대 효과 & 혜택 */}
        <section className="bg-white rounded-xl border border-gray-200 p-7 card-shadow space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-50 text-[#00a5d2] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">지적현황측량의 핵심 기대 효과</h2>
              <p className="text-xs text-gray-500">순천시청 인허가 준공 승인 및 소유권 증빙의 강력한 법적 근거가 됩니다.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {data.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-gray-50 border border-gray-200 flex items-start gap-2.5"
              >
                <span className="w-5 h-5 rounded bg-[#00a5d2] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-xs text-gray-800 font-medium leading-relaxed">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: 처리 절차 (4단계) */}
        <section className="space-y-5">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold text-[#00a5d2] bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200 uppercase">
              Workflow
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-2">
              지적현황측량 처리 절차
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              신청 접수부터 성과도 교부 및 순천시청 제출까지 원스톱으로 지원합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.process.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-xl p-5 border border-gray-200 card-shadow flex flex-col justify-between hover:border-[#00a5d2] transition-colors"
              >
                <div>
                  <div className="w-9 h-9 rounded bg-cyan-50 text-[#00a5d2] font-bold text-xs flex items-center justify-center mb-3">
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

        {/* Section 4: 준비 서류 및 유의사항 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 card-shadow space-y-3">
            <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-[#004b87]" />
              <span>신청 시 준비 서류</span>
            </h3>
            <ul className="space-y-2 text-xs text-gray-700">
              {data.requiredDocs.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#004b87] shrink-0 mt-1.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50/70 rounded-xl border border-amber-200 p-6 space-y-3">
            <h3 className="font-bold text-sm text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>측량 신청 전 유의사항</span>
            </h3>
            <ul className="space-y-2 text-xs text-amber-800">
              {data.precautions?.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-amber-600">·</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 5: Bottom CTA */}
        <section className="lx-gradient text-white rounded-xl p-8 text-center space-y-4 shadow-md">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#00a5d2] text-white text-xs font-bold uppercase">
            신속한 준공 승인
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold max-w-xl mx-auto leading-snug">
            "복잡한 행정 절차의 든든한 기반, 순천지사가 빠르게 처리합니다."
          </h2>
          <p className="text-xs text-blue-100 max-w-lg mx-auto">
            순천시 관내 건축물 준공 및 점유 현황 확인, LX 순천지사의 공인 성과도로 안심하고 진행하세요.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onOpenReceptionModal}
              id="bottom-sub2-cta"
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
