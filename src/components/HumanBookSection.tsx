import { useState } from 'react';
import { BookOpen, Star, MessageSquare, UserCheck, Sparkles, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import { HUMAN_BOOKS_DATA } from '../data/mockData';
import { HumanBook } from '../types';

interface HumanBookSectionProps {
  onRequestBook: (book: HumanBook) => void;
  onRegisterAsBook: () => void;
}

export default function HumanBookSection({ onRequestBook, onRegisterAsBook }: HumanBookSectionProps) {
  const [selectedBook, setSelectedBook] = useState<HumanBook | null>(null);

  return (
    <section id="human-books" className="py-20 sm:py-28 bg-emerald-50/40 border-b border-emerald-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full uppercase tracking-wider mb-2">
              Human Library Project
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              책 대신 사람을 읽다, <span className="text-emerald-600">의왕 인생도서관</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              다양한 삶의 궤적과 전문 지혜를 가진 의왕시민이 '사람 책(Human Book)'이 되어 독자와 마주 앉아 생생한 경험을 나누는 따뜻한 지혜나눔 프로젝트입니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onRegisterAsBook}
              className="px-5 py-3 bg-white hover:bg-slate-50 text-emerald-700 font-bold text-xs sm:text-sm rounded-xl border border-emerald-200 shadow-xs transition flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>나도 사람책 등록하기</span>
            </button>
          </div>
        </div>

        {/* Human Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {HUMAN_BOOKS_DATA.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-3xl p-6 border border-emerald-100/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Author Info Top */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border-2 border-emerald-200 shadow-xs">
                    <img
                      src={book.image}
                      alt={book.authorName}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                        {book.field}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {book.district}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {book.authorName}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{book.rating}</span>
                      <span className="text-slate-400 font-normal">({book.reviewCount}회 대출)</span>
                    </div>
                  </div>
                </div>

                {/* Book Title (Life Theme) */}
                <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-100 mb-4">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase block mb-1">사람책 제목</span>
                  <p className="text-sm font-bold text-slate-900 leading-snug">
                    "{book.bookTitle}"
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {book.intro}
                </p>

                {/* Topics */}
                <div className="space-y-1.5 mb-4">
                  <span className="text-[11px] font-bold text-slate-500 block">주요 나눔 대화 주제</span>
                  {book.availableTopics.map((topic, i) => (
                    <div key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium">
                  형태: <strong>{book.format}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onRequestBook(book)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  사람책 대화 신청
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* How it works info strip */}
        <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">인생도서관 대출 진행 프로세스</h4>
              <p className="text-xs text-slate-600 mt-0.5">
                ① 원하는 사람책 선택 및 신청 → ② 평생학습관 코디네이터 일정 조율 → ③ 관내 학습포인트에서 1~2시간 편안한 대화 진행 (무료)
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-700 shrink-0 bg-emerald-50 px-3 py-1.5 rounded-lg">
            참가비 전액 무료
          </span>
        </div>

      </div>
    </section>
  );
}
