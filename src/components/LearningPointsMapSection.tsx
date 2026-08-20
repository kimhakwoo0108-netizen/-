import { useState } from 'react';
import { MapPin, Phone, Clock, Users, Wifi, Monitor, Car, Sparkles, Navigation, Check } from 'lucide-react';
import { LEARNING_POINTS_DATA, DISTRICTS } from '../data/mockData';
import { LearningPoint, DistrictType } from '../types';

interface LearningPointsMapSectionProps {
  onSelectSpaceBooking: (point: LearningPoint) => void;
}

export default function LearningPointsMapSection({ onSelectSpaceBooking }: LearningPointsMapSectionProps) {
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictType>('all');
  const [selectedPoint, setSelectedPoint] = useState<LearningPoint>(LEARNING_POINTS_DATA[0]);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const filteredPoints = LEARNING_POINTS_DATA.filter(
    (pt) => selectedDistrict === 'all' || pt.district === selectedDistrict
  );

  return (
    <section id="learning-points" className="py-20 sm:py-28 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-800 font-bold text-xs rounded-full uppercase tracking-wider mb-2">
            Shared Learning Spaces
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            우리 동네 <span className="text-amber-600">의왕학습포인트</span> 배움터
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            내 집 앞 5분 거리! 동네 카페, 공방, 작은도서관과 협약하여 시민 여러분의 학습동아리와 소모임을 위한 열린 공간을 무료 제공합니다.
          </p>
        </div>

        {/* Filter Controls & View Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          {/* District Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-bold text-slate-500 mr-1">지역 선택:</span>
            {DISTRICTS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDistrict(d.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedDistrict === d.id
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-200/80 p-1 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              카드 목록형
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === 'map' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              의왕시 지도형
            </button>
          </div>
        </div>

        {/* View Mode: Map / Split View */}
        {viewMode === 'map' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900 rounded-3xl p-6 text-white">
            {/* Interactive Schematic Map Representation of Uiwang City */}
            <div className="lg:col-span-7 bg-slate-800/80 rounded-2xl p-6 border border-slate-700 relative min-h-[380px] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-700">
                <span className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <Navigation className="w-4 h-4 animate-pulse" />
                  의왕시 전역 학습포인트 지도 (클릭하여 공간 선택)
                </span>
                <span>총 {filteredPoints.length}개소</span>
              </div>

              {/* Schematic Map Layout Representing Uiwang's Geographic Shape */}
              <div className="relative my-6 h-64 w-full flex items-center justify-center bg-radial from-slate-700/50 to-transparent rounded-xl border border-slate-700/50">
                <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
                  <span className="text-7xl font-black text-slate-500 tracking-widest">UIWANG</span>
                </div>

                {/* Map Node Pins */}
                {filteredPoints.map((point, index) => {
                  const isSelected = selectedPoint.id === point.id;
                  // Dynamic spread coordinates for pins
                  const positions = [
                    { top: '25%', left: '30%' }, // 오전동
                    { top: '15%', left: '75%' }, // 청계동/포일
                    { top: '75%', left: '25%' }, // 부곡동
                    { top: '40%', left: '60%' }, // 내손동
                    { top: '50%', left: '35%' }, // 고천동
                  ];
                  const pos = positions[index % positions.length];

                  return (
                    <button
                      key={point.id}
                      type="button"
                      onClick={() => setSelectedPoint(point)}
                      style={{ top: pos.top, left: pos.left }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-2xl border transition-all duration-300 flex items-center gap-2 group z-20 ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 font-black scale-110 shadow-lg shadow-amber-500/40 border-white ring-4 ring-amber-400/30'
                          : 'bg-slate-900/90 text-white hover:bg-slate-700 border-slate-600'
                      }`}
                    >
                      <MapPin className={`w-4 h-4 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
                      <span className="text-xs font-bold whitespace-nowrap">{point.name.split('(')[0]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="text-[11px] text-slate-400 bg-slate-900/70 p-2.5 rounded-lg border border-slate-700/60 flex items-center justify-between">
                <span>📍 북부(청계·내손) - 중부(오전·고천) - 남부(부곡) 생활권 밀착 연계</span>
                <span className="text-amber-400">포인트 핀을 눌러보세요</span>
              </div>
            </div>

            {/* Selected Point Detail Box */}
            <div className="lg:col-span-5 bg-white text-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 font-bold text-xs">
                    {selectedPoint.type} · {selectedPoint.district}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    수용규모: <strong>{selectedPoint.capacity}</strong>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {selectedPoint.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {selectedPoint.description}
                </p>

                <div className="space-y-2 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{selectedPoint.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{selectedPoint.operatingHours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <a href={`tel:${selectedPoint.contact}`} className="text-blue-600 font-bold hover:underline">
                      {selectedPoint.contact} (전화연결)
                    </a>
                  </div>
                </div>

                {/* Facilities Badges */}
                <div className="mb-4">
                  <span className="text-[11px] font-bold text-slate-400 block mb-1.5">제공 시설 & 편의</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPoint.facilities.map((fac, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[11px] rounded-md font-medium border border-slate-200">
                        ✓ {fac}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex gap-2">
                <a
                  href={`tel:${selectedPoint.contact}`}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-600" />
                  전화 문의
                </a>
                <button
                  type="button"
                  onClick={() => onSelectSpaceBooking(selectedPoint)}
                  className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs transition shadow-xs flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                  공간 무료 예약
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPoints.map((point) => (
              <div
                key={point.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="relative h-40 bg-slate-100 overflow-hidden">
                  <img
                    src={point.image}
                    alt={point.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-white/95 text-slate-900 shadow-xs">
                      {point.type}
                    </span>
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-amber-500 text-white shadow-xs">
                      {point.district}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition">
                      {point.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                      {point.description}
                    </p>

                    <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl mb-4">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{point.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>수용: {point.capacity}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{point.operatingHours}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {point.facilities.slice(0, 3).map((f, idx) => (
                        <span key={idx} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                          {f}
                        </span>
                      ))}
                      {point.facilities.length > 3 && (
                        <span className="text-[10px] bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded">
                          +{point.facilities.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex gap-2">
                    <a
                      href={`tel:${point.contact}`}
                      className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center justify-center gap-1 transition"
                    >
                      <Phone className="w-3 h-3" />
                      문의
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectSpaceBooking(point)}
                      className="flex-1 py-2 px-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs transition shadow-xs flex items-center justify-center gap-1"
                    >
                      공간 대관 신청
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
