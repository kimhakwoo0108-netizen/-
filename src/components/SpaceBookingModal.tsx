import { useState, type FormEvent } from 'react';
import { X, MapPin, Clock, Users, Calendar, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { LearningPoint } from '../types';

interface SpaceBookingModalProps {
  point: LearningPoint | null;
  onClose: () => void;
}

export default function SpaceBookingModal({ point, onClose }: SpaceBookingModalProps) {
  const [applicant, setApplicant] = useState('');
  const [groupName, setGroupName] = useState('');
  const [phone, setPhone] = useState('');
  const [purpose, setPurpose] = useState('학습동아리 정기 스터디');
  const [date, setDate] = useState('2026-09-10');
  const [time, setTime] = useState('14:00 ~ 16:00');
  const [headcount, setHeadcount] = useState(4);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!point) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!applicant.trim() || !phone.trim()) {
      alert('신청인 이름과 연락처를 입력해주세요.');
      return;
    }
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-t-3xl relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-amber-100 hover:text-white rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="text-xs font-bold text-amber-200 uppercase mb-1">
            의왕학습포인트 공간 대관
          </div>
          <h3 className="text-xl font-bold">{point.name}</h3>
          <p className="text-xs text-amber-100 mt-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {point.address}
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4 animate-in fade-in duration-200">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">학습공간 예약 신청이 완료되었습니다!</h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                공간 담당자 확인 후 <strong>{phone}</strong> 번호로 예약 확정 문자가 전송됩니다.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-left space-y-1">
                <div><strong>예약 공간:</strong> {point.name}</div>
                <div><strong>신청 단체:</strong> {groupName || applicant} ({headcount}명)</div>
                <div><strong>이용 일시:</strong> {date} {time}</div>
                <div><strong>이용 요금:</strong> <span className="text-emerald-600 font-bold">무료 (의왕시민 지원)</span></div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs"
              >
                확인
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-100 text-xs text-amber-900 leading-relaxed">
                💡 학습동아리 및 소모임(3인 이상) 대상 무료 개방 공간입니다. (상업/종교 목적 불가)
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    신청자 성명 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="홍길동"
                    value={applicant}
                    onChange={(e) => setApplicant(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-amber-500"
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
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    동아리/모임 명칭
                  </label>
                  <input
                    type="text"
                    placeholder="예: 의왕 독서토론회"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    참여 인원 (명)
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={20}
                    value={headcount}
                    onChange={(e) => setHeadcount(parseInt(e.target.value) || 2)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    희망 이용일자
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    희망 이용시간
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="10:00 ~ 12:00">10:00 ~ 12:00 (오전)</option>
                    <option value="14:00 ~ 16:00">14:00 ~ 16:00 (오후)</option>
                    <option value="16:00 ~ 18:00">16:00 ~ 18:00 (오후)</option>
                    <option value="19:00 ~ 21:00">19:00 ~ 21:00 (야간)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition mt-2"
              >
                무료 공간 예약 신청하기
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
