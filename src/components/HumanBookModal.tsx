import { useState, type FormEvent } from 'react';
import { X, MessageSquare, Star, User, Calendar, CheckCircle2, UserCheck } from 'lucide-react';
import { HumanBook } from '../types';

interface HumanBookModalProps {
  book: HumanBook | null;
  mode: 'book' | 'register';
  onClose: () => void;
}

export default function HumanBookModal({ book, mode, onClose }: HumanBookModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(book?.availableTopics[0] || '');
  const [format, setFormat] = useState('1:1 대화');
  const [success, setSuccess] = useState(false);

  // For Registration Mode
  const [registerField, setRegisterField] = useState('');
  const [registerTitle, setRegisterTitle] = useState('');
  const [registerBio, setRegisterBio] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert('성명과 연락처를 입력해주세요.');
      return;
    }
    setSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-700 to-teal-700 text-white rounded-t-3xl relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-emerald-100 hover:text-white rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="text-xs font-bold text-emerald-200 uppercase mb-1">
            {mode === 'book' ? '의왕 인생도서관 사람책 대출' : '사람책 신규 등록 신청'}
          </div>
          <h3 className="text-xl font-bold">
            {mode === 'book' ? (book ? `${book.authorName} 사람책과의 대화` : '사람책 대출') : '의왕시 사람책으로 참여하기'}
          </h3>
        </div>

        {/* Content */}
        <div className="p-6">
          {success ? (
            <div className="text-center py-6 space-y-4 animate-in fade-in duration-200">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">
                {mode === 'book' ? '사람책 대화 신청이 접수되었습니다!' : '사람책 등록 신청이 접수되었습니다!'}
              </h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                평생학습관 담당 코디네이터가 <strong>{phone}</strong> 번호로 연락드려 일정과 대화 장소를 매칭해 드립니다. (이용료 전액 무료)
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs"
              >
                확인
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {mode === 'book' && book && (
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 space-y-2 text-xs">
                  <div className="font-bold text-slate-900 text-sm">"{book.bookTitle}"</div>
                  <div className="text-slate-600">사람책: {book.authorName} ({book.field})</div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    신청자 성명 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="홍길동"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    연락처 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="010-0000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {mode === 'book' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      희망 대화 주제
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                    >
                      {book?.availableTopics.map((t, idx) => (
                        <option key={idx} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      희망 대화 형태
                    </label>
                    <div className="flex gap-2">
                      {['1:1 대화', '소그룹(3~5인)', '온라인(Zoom)'].map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setFormat(fmt)}
                          className={`flex-1 py-2 text-xs font-bold rounded-xl border transition ${
                            format === fmt
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      나눔 전문 분야 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="예: 생애설계, 창업, 도시농업, 사진, 공예 등"
                      value={registerField}
                      onChange={(e) => setRegisterField(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      사람책 제목 (삶의 테마)
                    </label>
                    <input
                      type="text"
                      placeholder="예: 30년 은퇴 후 제2의 인생 창직 노하우"
                      value={registerTitle}
                      onChange={(e) => setRegisterTitle(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition mt-2"
              >
                {mode === 'book' ? '사람책 대화 신청 완료하기' : '사람책 등록 신청서 제출하기'}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
