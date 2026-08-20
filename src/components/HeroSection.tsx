import { useState } from 'react';
import { Sparkles, MapPin, Train, Sprout, ArrowRight, BookOpen, Users, Compass, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onOpenApply: () => void;
  onOpenSmartGuide: () => void;
  onScrollToRail: () => void;
}

export default function HeroSection({ onOpenApply, onOpenSmartGuide, onScrollToRail }: HeroSectionProps) {
  const [activeCardModal, setActiveCardModal] = useState<string | null>(null);

  const visualCards = [
    {
      id: 'map',
      title: '의왕시 맵 & 팝업 배움터',
      subtitle: '내 집 앞 5분 거리, 동네 카페와 도서관의 변신',
      icon: MapPin,
      color: 'from-blue-500 to-indigo-600',
      badge: '30+ 개소',
      detail: '오전동, 내손동, 부곡동, 청계동, 고천동 전역의 민간 카페 및 공공시설과 협약하여 걸어서 5분 거리의 공유 배움터를 지원합니다.'
    },
    {
      id: 'rail',
      title: '달리는 의왕학습레일',
      subtitle: '시민과 시민을 잇는 지속 가능한 배움 선로',
      icon: Train,
      color: 'from-emerald-500 to-teal-600',
      badge: '시즌 2',
      detail: '철도 특구 의왕의 정체성을 담아 배움의 기차가 골목골목 멈추지 않고 달려 시민의 역량을 강화하는 평생학습 혁신 사업입니다.'
    },
    {
      id: 'tree',
      title: '성장과 나눔의 나무',
      subtitle: '배움을 지역 사회에 되돌려주는 따뜻한 선순환',
      icon: Sprout,
      color: 'from-amber-500 to-orange-600',
      badge: '재능기부',
      detail: '학습을 마친 시민들이 배달강사, 사람책, 마을 축제 재능기부 동아리로 활동하며 지역사회의 따뜻한 배움 선순환을 만듭니다.'
    }
  ];

  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
      {/* Background Decorative Rings & Gradients */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Pill Announcement */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-200 font-medium text-xs sm:text-sm mb-6 backdrop-blur-sm shadow-inner">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
              <span>배움과 나눔으로 연결되는 2026 의왕시 평생학습</span>
            </div>

            {/* Main Hero Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2] mb-6">
              배움으로 피어나고<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-300 to-emerald-300">
                나눔으로 연결되는 곳
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 font-light mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              내 집 앞 5분 학습공간 <strong className="text-white font-semibold">‘의왕학습레일’</strong>부터 전문 역량을 키우는 <strong className="text-white font-semibold">‘의왕시민대학’</strong>까지.
              오늘의 배움이 내일의 나눔으로 이어지는 기분 좋은 변화에 함께하세요.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3.5 mb-10">
              <button
                type="button"
                onClick={onOpenApply}
                className="px-7 py-3.5 sm:py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-blue-600/30 active:scale-98 transition flex items-center justify-center gap-2"
              >
                <span>모집 중인 강좌 신청하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onScrollToRail}
                className="px-6 py-3.5 sm:py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base rounded-xl backdrop-blur-sm border border-white/15 active:scale-98 transition flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-teal-300" />
                <span>의왕학습레일 알아보기</span>
              </button>

              <button
                type="button"
                onClick={onOpenSmartGuide}
                className="sm:hidden px-6 py-3 bg-indigo-600/60 hover:bg-indigo-600 text-indigo-100 font-semibold text-sm rounded-xl border border-indigo-400/30 transition flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>맞춤 강좌 3초 추천</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-800 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-white">30+</div>
                <div className="text-xs text-slate-400 font-medium">동네 학습포인트</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-teal-400">100%</div>
                <div className="text-xs text-slate-400 font-medium">배달강사비 지원</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-amber-400">50+</div>
                <div className="text-xs text-slate-400 font-medium">인생도서관 사람책</div>
              </div>
            </div>
          </div>

          {/* Right Conceptual Visual Interactive Cards */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md bg-white/5 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-white/10 shadow-2xl space-y-3.5">
              
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  의왕학습레일 3대 핵심 철학
                </span>
                <span className="text-[11px] text-slate-400">카드를 눌러 상세 확인</span>
              </div>

              {visualCards.map((card) => {
                const IconComponent = card.icon;
                const isExpanded = activeCardModal === card.id;

                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveCardModal(isExpanded ? null : card.id)}
                    className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 hover:border-blue-400/40 transition cursor-pointer group select-none"
                  >
                    <div className="flex items-start space-x-3.5">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${card.color} flex items-center justify-center text-white text-lg font-bold shadow-md shrink-0 group-hover:scale-105 transition`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-white text-sm sm:text-base group-hover:text-blue-300 transition">
                            {card.title}
                          </h4>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/20 text-slate-200">
                            {card.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                          {card.subtitle}
                        </p>

                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-white/10 text-xs text-slate-200 bg-black/20 p-2.5 rounded-lg animate-in fade-in duration-200">
                            <p className="leading-relaxed">{card.detail}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Bottom Mini Badge */}
              <div className="bg-gradient-to-r from-blue-900/60 to-indigo-900/60 p-3 rounded-xl border border-blue-400/20 flex items-center justify-between text-xs">
                <span className="text-blue-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  누구나 클릭 한 번으로 배움 신청
                </span>
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="text-amber-300 font-bold hover:underline"
                >
                  바로가기 →
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
