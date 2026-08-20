import { useState, type FormEvent } from 'react';
import { X, CheckCircle, Calendar, MapPin, User, ShieldCheck, Printer, Bell, ArrowRight } from 'lucide-react';
import { Course, ApplicationFormData, DistrictType } from '../types';
import { DISTRICTS } from '../data/mockData';

interface CourseApplyModalProps {
  course: Course | null;
  onClose: () => void;
}

export default function CourseApplyModal({ course, onClose }: CourseApplyModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState<ApplicationFormData>({
    courseId: course?.id || '',
    courseTitle: course?.title || '',
    applicantName: '',
    phone: '',
    birthDate: '',
    gender: 'female',
    isResident: true,
    district: course?.district || '오전동',
    addressDetail: '',
    smsAgree: true,
    privacyAgree: true,
    notes: ''
  });

  if (!course) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.applicantName.trim()) {
      alert('신청자 성명을 입력해주세요.');
      return;
    }
    if (!formData.phone.trim()) {
      alert('휴대폰 번호를 입력해주세요.');
      return;
    }
    if (!formData.privacyAgree) {
      alert('개인정보 수집 및 이용에 동의하셔야 신청이 완료됩니다.');
      return;
    }
    setStep('success');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div>
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
              {course.categoryName}
            </span>
            <h3 className="text-lg font-bold text-slate-900 leading-tight truncate max-w-sm sm:max-w-md">
              {step === 'form' ? '온라인 수강신청' : '수강신청 접수 완료'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Selected Course Summary Box */}
              <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-700">{course.district}</span>
                  <span className="text-xs font-black text-slate-800">
                    {course.fee === 0 ? '전액 무료' : `${course.fee.toLocaleString()}원`}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{course.title}</h4>
                <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-blue-200/50">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    <span>{course.location}</span>
                  </div>
                </div>
              </div>

              {/* Applicant Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    신청자 성명 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="홍길동"
                    value={formData.applicantName}
                    onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    휴대폰 번호 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="010-1234-5678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Resident Check & District */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    의왕시민 여부 <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isResident: true })}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                        formData.isResident
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      의왕시민 (거주/직장)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isResident: false })}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                        !formData.isResident
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      타지역 주민
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    거주 동 선택
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value as DistrictType })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500"
                  >
                    {DISTRICTS.filter((d) => d.id !== 'all').map((d) => (
                      <option key={d.id} value={d.id}>{d.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Birth Date & Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  생년월일 (6자리, 예: 750312)
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="예: 750312"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Agreements */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.privacyAgree}
                    onChange={(e) => setFormData({ ...formData, privacyAgree: e.target.checked })}
                    className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <span className="font-semibold">[필수] 개인정보 수집 및 평생학습 학적 관리 이용 동의</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.smsAgree}
                    onChange={(e) => setFormData({ ...formData, smsAgree: e.target.checked })}
                    className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                  />
                  <span>[선택] 개강 안내 및 수강 알림톡/SMS 수신 동의</span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-600/20 active:scale-98 transition flex items-center justify-center gap-2"
              >
                <span>수강신청 접수 완료하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </form>
          ) : (
            /* Step 2: Digital Registration Confirmation Receipt */
            <div className="space-y-5 animate-in fade-in duration-300">
              
              <div className="text-center py-2">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">수강신청이 정상 접수되었습니다!</h3>
                <p className="text-xs text-slate-500 mt-1">
                  접수번호: <strong>UW-2026-{Math.floor(100000 + Math.random() * 900000)}</strong>
                </p>
              </div>

              {/* Printable Registration Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="font-bold text-slate-900 text-sm">의왕시 평생학습 수강증</span>
                  <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded">정상접수</span>
                </div>

                <div className="space-y-1.5 text-slate-700">
                  <div><strong>신청 강좌:</strong> {course.title}</div>
                  <div><strong>신청인:</strong> {formData.applicantName} ({formData.phone})</div>
                  <div><strong>수업 일정:</strong> {course.schedule} ({course.period})</div>
                  <div><strong>교육 장소:</strong> {course.location}</div>
                  <div><strong>수강료:</strong> {course.fee === 0 ? '전액 무료' : `${course.fee.toLocaleString()}원`}</div>
                </div>

                <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500 flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>개강 3일 전 등록하신 휴대폰 번호로 상세 안내 알림톡이 발송됩니다.</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  수강증 인쇄 / 저장
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition"
                >
                  확인 완료
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
