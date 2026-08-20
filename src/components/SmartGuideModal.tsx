import { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, RotateCcw, BookOpen, Star, HelpCircle } from 'lucide-react';
import { COURSES_DATA } from '../data/mockData';
import { Course } from '../types';

interface SmartGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCourse: (course: Course) => void;
}

export default function SmartGuideModal({ isOpen, onClose, onSelectCourse }: SmartGuideModalProps) {
  const [step, setStep] = useState<number>(1);
  const [targetGroup, setTargetGroup] = useState<string>('adult');
  const [interest, setInterest] = useState<string>('digital');
  const [preferredTime, setPreferredTime] = useState<string>('morning');

  if (!isOpen) return null;

  const handleReset = () => {
    setStep(1);
    setTargetGroup('adult');
    setInterest('digital');
    setPreferredTime('morning');
  };

  // Matched recommendations
  const getRecommendations = (): Course[] => {
    if (interest === 'digital') {
      return COURSES_DATA.filter((c) => c.category === 'digital');
    }
    if (interest === 'career') {
      return COURSES_DATA.filter((c) => c.category === 'career');
    }
    if (interest === 'arts') {
      return COURSES_DATA.filter((c) => c.category === 'arts');
    }
    if (interest === 'senior') {
      return COURSES_DATA.filter((c) => c.category === 'senior');
    }
    return COURSES_DATA.slice(0, 3);
  };

  const recommendations = getRecommendations();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-indigo-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-900 to-blue-900 text-white p-6 rounded-t-3xl relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-indigo-200 hover:text-white rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/20 text-amber-300 font-bold text-xs rounded-full mb-2 border border-amber-300/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>스마트 AI 배움 길잡이</span>
          </div>

          <h3 className="text-xl font-bold">
            나에게 딱 맞는 평생학습 강좌 찾기
          </h3>
          <p className="text-xs text-indigo-200 mt-1">
            3가지 간단한 질문에 답하시면 가장 알맞은 의왕시 강좌를 추천해 드립니다.
          </p>
        </div>

        {/* Wizard Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>질문 1 / 3</span>
                <span>참여자 대상</span>
              </div>
              <h4 className="text-base font-bold text-slate-900">
                누가 배움에 참여하시나요?
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'senior', label: '신중년 & 어르신 (50~70대)', desc: '건강, 인생2막, 취미' },
                  { id: 'adult', label: '일반 성인 및 직장인', desc: '디지털, 인문학, 힐링' },
                  { id: 'young', label: '청년 & 취업/이직 준비생', desc: 'AI 활용, 실무역량, 자격증' },
                  { id: 'family', label: '아이와 함께하는 학부모/가족', desc: '문화체험, 인문학 기행' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTargetGroup(item.id)}
                    className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                      targetGroup === item.id
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <span className="font-bold text-xs sm:text-sm">{item.label}</span>
                    <span className="text-[11px] text-slate-500 mt-1">{item.desc}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-1.5 mt-4"
              >
                <span>다음 단계로</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>질문 2 / 3</span>
                <span>관심 분야</span>
              </div>
              <h4 className="text-base font-bold text-slate-900">
                가장 배우고 싶은 관심 분야는 무엇인가요?
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'digital', label: '🤖 AI & 스마트폰/디지털', desc: '챗GPT, 유튜브 영상편집' },
                  { id: 'career', label: '☕ 직업능력 & 바리스타 자격증', desc: '핸드드립, 창직/취업 연계' },
                  { id: 'arts', label: '🎨 힐링 미술 & 보태니컬 수채화', desc: '백운호수 생태스케치, 힐링' },
                  { id: 'senior', label: '💃 시니어 라인댄스 & 체형교정', desc: '신체 활력, 관절 건강' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setInterest(item.id)}
                    className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                      interest === item.id
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <span className="font-bold text-xs sm:text-sm">{item.label}</span>
                    <span className="text-[11px] text-slate-500 mt-1">{item.desc}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-3 px-4 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs"
                >
                  이전
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-1.5"
                >
                  <span>결과 확인하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-indigo-600">추천 결과 매칭 완료</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  다시 검사하기
                </button>
              </div>

              <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-100 text-xs text-indigo-900 leading-relaxed">
                🎉 시민님의 맞춤 선호도에 맞춰 가장 추천율이 높은 <strong>{recommendations.length}개</strong>의 강좌를 추천해 드립니다!
              </div>

              <div className="space-y-3">
                {recommendations.map((course) => (
                  <div
                    key={course.id}
                    className="p-4 rounded-2xl border border-slate-200 hover:border-indigo-400 bg-white transition shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="font-bold text-indigo-600">{course.categoryName} · {course.district}</span>
                        <span className="font-black text-slate-800">
                          {course.fee === 0 ? '무료' : `${course.fee.toLocaleString()}원`}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">{course.title}</h4>
                      <p className="text-xs text-slate-600 line-clamp-1 mb-2">{course.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-[11px] text-slate-500">일정: {course.schedule}</span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectCourse(course);
                        }}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition"
                      >
                        신청하기
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition"
              >
                닫기
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
