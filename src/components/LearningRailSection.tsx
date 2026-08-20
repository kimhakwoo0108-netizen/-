import { useState } from 'react';
import { Truck, BookOpen, Store, HeartHandshake, ArrowRight, CheckCircle, ChevronRight, Info } from 'lucide-react';
import { PILLARS_DATA } from '../data/mockData';
import { LearningRailPillar } from '../types';

interface LearningRailSectionProps {
  onSelectPillarAction: (targetSection: string) => void;
}

export default function LearningRailSection({ onSelectPillarAction }: LearningRailSectionProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('delivery');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck':
        return <Truck className="w-6 h-6" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6" />;
      case 'Store':
        return <Store className="w-6 h-6" />;
      case 'HeartHandshake':
      default:
        return <HeartHandshake className="w-6 h-6" />;
    }
  };

  const selectedPillar = PILLARS_DATA.find((p) => p.id === selectedPillarId) || PILLARS_DATA[0];

  return (
    <section id="rail" className="py-20 sm:py-28 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            Uiwang Learning Rail Season 2
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            배움과 나눔이 달리는 <span className="text-blue-600">의왕학습레일 시즌2</span>
          </h2>
          <p className="mt-3.5 text-slate-600 text-sm sm:text-base leading-relaxed">
            철도특구 의왕의 정체성을 담아, 시민 여러분의 일상과 골목으로 더 가까이 찾아가는 의왕시만의 맞춤형 평생학습 4대 프로젝트입니다.
          </p>
        </div>

        {/* 4 Pillars Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {PILLARS_DATA.map((pillar) => {
            const isSelected = pillar.id === selectedPillarId;

            return (
              <div
                key={pillar.id}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer group select-none relative ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xl ring-2 ring-blue-600 -translate-y-1'
                    : 'bg-white text-slate-800 border-slate-200/90 hover:border-blue-400 hover:shadow-lg hover:-translate-y-0.5'
                }`}
              >
                <div>
                  {/* Icon & Category Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold transition ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                      }`}
                    >
                      {getIcon(pillar.iconName)}
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        isSelected ? 'bg-slate-800 text-blue-300' : pillar.badgeColor
                      }`}
                    >
                      {pillar.categoryBadge}
                    </span>
                  </div>

                  <h3 className={`text-lg sm:text-xl font-bold mb-2.5 ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {pillar.title}
                  </h3>

                  <p className={`text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                    {pillar.description}
                  </p>
                </div>

                <div>
                  {/* Hashtags */}
                  <div className="pt-3 border-t border-slate-100/20 flex flex-wrap gap-1.5 mb-4">
                    {pillar.hashtags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-[11px] font-medium ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold pt-2">
                    <span className={isSelected ? 'text-blue-400' : 'text-blue-600'}>
                      자세히 보기
                    </span>
                    <ChevronRight className={`w-4 h-4 transition ${isSelected ? 'text-blue-400 translate-x-1' : 'text-slate-400'}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Pillar Interactive Detail Showcase Panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-bold text-xs">
                  {selectedPillar.categoryBadge} 핵심안내
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  {selectedPillar.title}
                </h3>
              </div>

              <p className="text-base text-slate-700 font-medium leading-relaxed">
                {selectedPillar.subtitle}
              </p>

              {/* Feature Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {selectedPillar.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm w-full max-w-sm text-center">
                <div className="text-xs text-slate-500 font-medium mb-1">바로 이용하기</div>
                <div className="text-sm font-bold text-slate-800 mb-4">
                  {selectedPillar.title} 서비스로 이동
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPillarAction(selectedPillar.targetSection)}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
                >
                  <span>{selectedPillar.actionText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
