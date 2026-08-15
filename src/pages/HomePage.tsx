import React, { useState } from 'react';
import { PageRoute } from '../types';
import { BRANCH_INFO, SURVEY_SERVICES, REVIEWS, STATS_DATA, FAQS } from '../data/surveyData';
import {
  Phone,
  ExternalLink,
  ShieldCheck,
  Building2,
  FileText,
  Home,
  CheckCircle2,
  AlertCircle,
  MapPin,
  ArrowRight,
  Sparkles,
  Award,
  Compass,
  Star
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReceptionModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenReceptionModal
}) => {
  // Self-diagnosis question state
  const [selectedCase, setSelectedCase] = useState<string | null>(null);

  const diagnosisOptions = [
    {
      id: 'boundary',
      title: '이웃과 담장/경계가 모호하거나 신축 전 경계 확인이 필요해요',
      targetRoute: 'boundary-restoration' as PageRoute,
      serviceName: '경계복원측량',
      desc: '도면상의 경계점을 실제 현장 땅 위에 붉은색 말뚝으로 정확히 표시합니다.'
    },
    {
      id: 'status',
      title: '건물을 다 지어서 준공검사(사용승인)를 받거나 점유 현황을 제출해야 해요',
      targetRoute: 'cadastral-status' as PageRoute,
      serviceName: '지적현황측량',
      desc: '지상 건축물 및 구조물이 점유하고 있는 위치와 면적을 지적도와 대비하여 성과도를 발급합니다.'
    },
    {
      id: 'subdivision',
      title: '하나의 땅을 2개 이상으로 나누어 매매·증여하거나 개발행위를 하고 싶어요',
      targetRoute: 'cadastral-subdivision' as PageRoute,
      serviceName: '지적분할측량',
      desc: '지적공부에 등록된 1필지를 2필지 이상으로 나누어 독립된 지번을 부여합니다.'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Section - Professional Polish Style */}
      <section className="lx-gradient text-white px-6 sm:px-12 py-12 lg:py-16 relative overflow-hidden flex flex-col justify-center min-h-[380px] shadow-sm">
        {/* Geometric Watermark Accent */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none hidden md:block">
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="currentColor">
            <path d="M0 0 L100 0 L100 100 Z" />
            <path d="M0 50 L50 0 L100 50 L50 100 Z" opacity="0.5" />
          </svg>
        </div>

        <div className="max-w-4xl relative z-10 space-y-5">
          <div className="inline-block px-3 py-1 bg-[#00a5d2] text-xs font-bold rounded-full uppercase tracking-wider text-white shadow-xs">
            Land & Geospatial Solutions
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white">
            내 땅의 정확한 기준,
            <br />
            완벽한 재산권 보호의 시작입니다.
          </h1>

          <p className="text-blue-100 text-base sm:text-lg leading-relaxed opacity-95 max-w-2xl">
            LX 한국국토정보공사 순천지사가 최첨단 기술력으로 이웃 간의 분쟁을 예방하고, 안전한 토지 관리를 지원합니다.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onOpenReceptionModal}
              id="hero-cta-online"
              className="bg-white text-[#004b87] font-bold px-8 py-3.5 rounded shadow-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              <span>온라인 측량 접수</span>
              <ExternalLink className="w-4 h-4 text-[#00a5d2]" />
            </button>

            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              id="hero-cta-phone"
              className="border-2 border-white text-white font-bold px-8 py-3.5 rounded hover:bg-white hover:text-[#004b87] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>순천지사 전화 상담 ({BRANCH_INFO.phone})</span>
            </a>
          </div>

          {/* Micro badges */}
          <div className="pt-4 flex flex-wrap gap-6 text-xs text-blue-100 border-t border-white/15">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00a5d2]" />
              <span>국가 공인 지적기준점</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#00a5d2]" />
              <span>순천시 관내 5,000+건 처리</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#00a5d2]" />
              <span>전국 표준 수수료 공시 기준</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Features (3 Survey Cards in Professional Polish Design) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#004b87] bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase tracking-wide">
            Key Services
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
            순천시민을 위한 주요 지적측량 서비스
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            필요한 측량 서비스를 확인하시고 간편하게 온라인으로 신청하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: 경계복원측량 */}
          <div className="p-6 sm:p-7 rounded-xl border border-gray-200 bg-gray-50 flex flex-col hover:bg-white hover:border-[#004b87]/40 transition-all card-shadow group">
            <div className="text-3xl mb-3">🏡</div>
            <h3 className="font-bold text-lg text-[#004b87] mb-1">
              {SURVEY_SERVICES['boundary-restoration'].title}
            </h3>
            <span className="text-xs font-semibold text-gray-500 mb-2">
              {SURVEY_SERVICES['boundary-restoration'].tagline}
            </span>
            <p className="text-sm text-gray-600 mb-4 flex-1 leading-relaxed">
              도면상 경계를 실제 땅 위에 복원하여 이웃과의 경계 분쟁을 예방하고 붉은색 경계점 표지를 현장에 설치합니다.
            </p>
            <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
              <button
                onClick={() => {
                  onNavigate('boundary-restoration');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#00a5d2] hover:text-[#004b87] text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>상세보기</span>
                <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
              </button>
              <button
                onClick={onOpenReceptionModal}
                className="text-xs font-semibold px-2.5 py-1 rounded bg-[#004b87] text-white hover:bg-[#003366] transition-colors cursor-pointer"
              >
                접수
              </button>
            </div>
          </div>

          {/* Card 2: 지적현황측량 */}
          <div className="p-6 sm:p-7 rounded-xl border border-gray-200 bg-gray-50 flex flex-col hover:bg-white hover:border-[#004b87]/40 transition-all card-shadow group">
            <div className="text-3xl mb-3">🏗️</div>
            <h3 className="font-bold text-lg text-[#004b87] mb-1">
              {SURVEY_SERVICES['cadastral-status'].title}
            </h3>
            <span className="text-xs font-semibold text-gray-500 mb-2">
              {SURVEY_SERVICES['cadastral-status'].tagline}
            </span>
            <p className="text-sm text-gray-600 mb-4 flex-1 leading-relaxed">
              건축물과 지형지물이 점유하는 위치와 면적을 도면과 대비하여 정확히 산출하고 준공 검사 제출용 성과도를 발급합니다.
            </p>
            <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
              <button
                onClick={() => {
                  onNavigate('cadastral-status');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#00a5d2] hover:text-[#004b87] text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>상세보기</span>
                <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
              </button>
              <button
                onClick={onOpenReceptionModal}
                className="text-xs font-semibold px-2.5 py-1 rounded bg-[#004b87] text-white hover:bg-[#003366] transition-colors cursor-pointer"
              >
                접수
              </button>
            </div>
          </div>

          {/* Card 3: 지적분할측량 */}
          <div className="p-6 sm:p-7 rounded-xl border border-gray-200 bg-gray-50 flex flex-col hover:bg-white hover:border-[#004b87]/40 transition-all card-shadow group">
            <div className="text-3xl mb-3">📄</div>
            <h3 className="font-bold text-lg text-[#004b87] mb-1">
              {SURVEY_SERVICES['cadastral-subdivision'].title}
            </h3>
            <span className="text-xs font-semibold text-gray-500 mb-2">
              {SURVEY_SERVICES['cadastral-subdivision'].tagline}
            </span>
            <p className="text-sm text-gray-600 mb-4 flex-1 leading-relaxed">
              하나의 필지를 2개 이상으로 나누어 토지 활용 가치를 높이고 소유권 이전 및 분할 등기를 지원합니다.
            </p>
            <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
              <button
                onClick={() => {
                  onNavigate('cadastral-subdivision');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[#00a5d2] hover:text-[#004b87] text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>상세보기</span>
                <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
              </button>
              <button
                onClick={onOpenReceptionModal}
                className="text-xs font-semibold px-2.5 py-1 rounded bg-[#004b87] text-white hover:bg-[#003366] transition-colors cursor-pointer"
              >
                접수
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problem & Solution Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Pain Point Card */}
          <div className="bg-white border border-red-200 rounded-xl p-8 card-shadow space-y-4 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wide mb-2">
                <AlertCircle className="w-4 h-4" />
                <span>Pain Point (토지 경계 문제와 분쟁)</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 leading-snug">
                "인접 토지와의 모호한 경계, 혹은 건축 전 불안감으로 고민하고 계신가요?"
              </h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                오래된 담장이나 눈대중에 의존한 경계 확인은 이웃 간의 갈등, 건축물 철거 명령, 법적 소송 등 돌이킬 수 없는 재산상의 손실을 야기합니다.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>신축 공사 후 이웃 토지 침범으로 인한 철거 분쟁</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>토지 매매·상속 시 불분명한 경계로 계약 파기 위험</span>
                </li>
              </ul>
            </div>
            <div className="p-3 bg-red-50 rounded-lg text-xs text-red-700 font-medium">
              모호한 경계는 방치할수록 법적 분쟁과 비용이 가중됩니다.
            </div>
          </div>

          {/* Solution Card */}
          <div className="bg-white border border-blue-200 rounded-xl p-8 card-shadow space-y-4 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004b87] uppercase tracking-wide mb-2">
                <ShieldCheck className="w-4 h-4 text-[#00a5d2]" />
                <span>Solution (LX 순천지사의 국가공인 측량)</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 leading-snug">
                "단 한 번의 정확한 지적측량이 수많은 법적 분쟁과 재산권 침해를 막아줍니다."
              </h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                LX 순천지사의 공신력 있는 국가 지적기준점과 첨단 GNSS 장비로 오차 없이 경계를 복원하여 소중한 자산을 지켜드립니다.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#004b87]" />
                  <span>현장에 직접 붉은색 국가공인 경계점 표지 설치</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#004b87]" />
                  <span>순천시청 및 법원에서 100% 공인하는 성과도 발급</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onOpenReceptionModal}
              className="w-full py-2.5 bg-[#004b87] text-white hover:bg-[#003366] font-bold text-xs rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>온라인 측량 접수 바로가기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Interactive Survey Self-Diagnosis Tool */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-white rounded-xl border border-gray-200 p-8 card-shadow space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00a5d2] bg-blue-50 px-3 py-0.5 rounded-full uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>30초 맞춤 자가진단</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
              "어떤 측량을 신청해야 할지 잘 모르시겠나요?"
            </h3>
            <p className="text-xs text-gray-500">
              현재 상황을 클릭하시면 가장 적합한 측량 종목과 신청 방법을 안내해 드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {diagnosisOptions.map((opt) => {
              const isSelected = selectedCase === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedCase(opt.id)}
                  className={`text-left p-5 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/70 border-[#004b87] ring-1 ring-[#004b87] shadow-xs'
                      : 'bg-gray-50 border-gray-200 hover:bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#004b87] text-white">
                      {opt.serviceName}
                    </span>
                    <span className="text-xs font-semibold text-gray-400">
                      {isSelected ? '✓ 선택됨' : '선택'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 font-medium leading-relaxed">
                    {opt.title}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedCase && (
            <div className="p-5 bg-blue-50/50 rounded-lg border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in duration-200">
              {(() => {
                const item = diagnosisOptions.find((d) => d.id === selectedCase);
                if (!item) return null;
                return (
                  <>
                    <div>
                      <span className="text-xs font-bold text-[#004b87]">추천 측량 종목</span>
                      <h4 className="text-base font-bold text-gray-900">{item.serviceName}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{item.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          onNavigate(item.targetRoute);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-4 py-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-bold text-xs rounded transition-colors cursor-pointer"
                      >
                        상세 안내
                      </button>
                      <button
                        onClick={onOpenReceptionModal}
                        className="px-4 py-2 bg-[#004b87] hover:bg-[#003366] text-white font-bold text-xs rounded transition-colors cursor-pointer"
                      >
                        접수하기
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </section>

      {/* 5. Social Proof & Statistics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS_DATA.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 border border-gray-200 text-center card-shadow"
            >
              <div className="text-3xl font-black text-[#004b87] tracking-tight">
                {stat.number}
              </div>
              <p className="font-bold text-gray-800 text-sm mt-1">{stat.label}</p>
              <p className="text-[11px] text-gray-500">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Customer Reviews */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 card-shadow space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 pb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">순천시민 이용 후기</h3>
              <p className="text-xs text-gray-500">실제 순천지사 지적측량을 이용하신 분들의 평가입니다.</p>
            </div>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-gray-700 ml-1">만족도 4.9 / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="p-5 rounded-lg border border-gray-100 bg-gray-50 flex flex-col justify-between text-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-gray-900">{review.author} ({review.location})</span>
                    <span className="text-[11px] font-semibold text-[#004b87] bg-blue-50 px-2 py-0.5 rounded">
                      {review.surveyType}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed italic">
                    "{review.content}"
                  </p>
                </div>
                <p className="text-[10px] text-gray-400 mt-3 pt-2 border-t border-gray-200">
                  측량 완료일: {review.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-[#004b87] bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase">
            FAQ
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 mt-2">
            자주 묻는 질문
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-lg p-5 border border-gray-200 card-shadow text-xs sm:text-sm"
            >
              <h3 className="font-bold text-gray-900 flex items-start gap-2">
                <span className="text-[#004b87] font-black">Q.</span>
                <span>{faq.question}</span>
              </h3>
              <p className="mt-2 text-gray-600 pl-5 leading-relaxed text-xs">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Bottom Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="lx-gradient text-white rounded-xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">
              순천지사 전문 지적측량 서비스 안내
            </h3>
            <p className="text-xs sm:text-sm text-blue-100">
              인터넷 3분 온라인 접수 및 전담 상담원 유선 접수를 모두 지원합니다.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenReceptionModal}
              className="bg-white text-[#004b87] font-bold px-6 py-3 rounded text-xs sm:text-sm hover:bg-gray-100 transition-colors shadow-sm cursor-pointer"
            >
              온라인 측량 접수
            </button>
            <a
              href={`tel:${BRANCH_INFO.phone.replace(/-/g, '')}`}
              className="border border-white text-white font-bold px-6 py-3 rounded text-xs sm:text-sm hover:bg-white/10 transition-colors cursor-pointer"
            >
              전화 상담 ({BRANCH_INFO.phone})
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
