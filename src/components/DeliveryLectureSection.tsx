import { useState, type FormEvent } from 'react';
import { Truck, Users, MapPin, Calendar, CheckCircle, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { DISTRICTS } from '../data/mockData';
import { DistrictType } from '../types';

interface DeliveryLectureSectionProps {
  onSubmitDeliveryApp: (data: any) => void;
}

export default function DeliveryLectureSection({ onSubmitDeliveryApp }: DeliveryLectureSectionProps) {
  const [topic, setTopic] = useState('스마트폰 활용 및 디지털 리터러시');
  const [district, setDistrict] = useState<DistrictType>('오전동');
  const [participantCount, setParticipantCount] = useState(5);
  const [placeType, setPlaceType] = useState('학습포인트 (동네 카페/작은도서관)');
  const [preferredTime, setPreferredTime] = useState('평일 오전 (10:00~12:00)');
  const [submitted, setSubmitted] = useState(false);

  const sampleTopics = [
    '스마트폰 활용 및 디지털 리터러시',
    '우리 동네 힐링 원예 및 분갈이 실습',
    '생활 속 스트레칭 & 바른 체형 자세교정',
    '신중년 재테크 및 부동산 상식',
    '그림책 테라피 및 힐링 독서토론',
    '천연 아로마 비누 & 캔들 공예'
  ];

  const handleSimulateSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (participantCount < 5) {
      alert('찾아가는 배달강좌는 최소 5명 이상의 의왕시민 모임이어야 신청 가능합니다.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="delivery-guide" className="py-20 sm:py-28 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full uppercase tracking-wider mb-2">
            Free Delivery Lecture
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            5명만 모이면 원하는 곳으로! <span className="text-blue-600">찾아가는 배달강좌</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            시간과 장소에 구애받지 않고, 우리 이웃 5명이 모여 배우고 싶은 분야를 신청하면 의왕시가 전문 강사를 무료로 파견해 드립니다.
          </p>
        </div>

        {/* 2 Column Layout: Guidelines on Left, Instant Application Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: 4 Step Guide */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-blue-400">
                <ShieldCheck className="w-5 h-5" />
                배달강좌 지원 핵심 요약
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-white">신청 자격</h4>
                    <p className="text-slate-300 text-xs mt-0.5">의왕시민 최소 5인 이상 모임 (학습대표 1인 지정)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-white">지원 한도</h4>
                    <p className="text-slate-300 text-xs mt-0.5">1개 모임당 연간 최대 20시간 강사료 100% 무료 지원</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-white">학습 장소</h4>
                    <p className="text-slate-300 text-xs mt-0.5">의왕 관내 학습포인트, 아파트 커뮤니티실, 동호회실 등 자율</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-white">비용 부담</h4>
                    <p className="text-slate-300 text-xs mt-0.5">강사비 전액 의왕시 지원 (교재 및 개인 실습재료비만 자부담)</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>문의: 031-345-3000</span>
                <span className="text-emerald-400 font-bold">상시 접수 진행 중</span>
              </div>
            </div>
          </div>

          {/* Right: Simulation & Application Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">찾아가는 배달강좌 신청이 접수되었습니다!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  담당 코디네이터가 2영업일 이내에 연락드려 <strong>[{topic}]</strong> 전문 강사 매칭 및 세부 일정을 조율해 드립니다.
                </p>
                <div className="bg-white p-4 rounded-2xl border border-slate-200 text-xs text-left max-w-md mx-auto space-y-1">
                  <div><strong>선택 분야:</strong> {topic}</div>
                  <div><strong>희망 지역:</strong> {district} ({placeType})</div>
                  <div><strong>참여 인원:</strong> {participantCount}명 (의왕시민)</div>
                  <div><strong>강사비 지원:</strong> <span className="text-emerald-600 font-bold">의왕시 100% 무료 지원</span></div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs"
                >
                  다른 강좌 추가 신청하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSimulateSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-blue-600" />
                    배달강좌 간편 모의 신청
                  </h3>
                  <span className="text-xs text-blue-600 font-bold">강사비 무료 지원</span>
                </div>

                {/* Topic Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    1. 희망 강좌 분야 선택
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                  >
                    {sampleTopics.map((t, idx) => (
                      <option key={idx} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* District & Place */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      2. 희망 지역 (의왕시 동)
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value as DistrictType)}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    >
                      {DISTRICTS.filter((d) => d.id !== 'all').map((d) => (
                        <option key={d.id} value={d.id}>{d.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      3. 학습 모임 인원 (최소 5명)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={5}
                        max={30}
                        value={participantCount}
                        onChange={(e) => setParticipantCount(parseInt(e.target.value) || 5)}
                        className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden text-center"
                      />
                      <span className="text-xs text-slate-500 font-bold shrink-0">명</span>
                    </div>
                  </div>
                </div>

                {/* Place Type & Preferred Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      4. 희망 장소 유형
                    </label>
                    <input
                      type="text"
                      value={placeType}
                      onChange={(e) => setPlaceType(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      5. 희망 요일 및 시간대
                    </label>
                    <input
                      type="text"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-600/20 active:scale-98 transition flex items-center justify-center gap-2 mt-4"
                >
                  <span>배달강좌 무료 파견 신청하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
