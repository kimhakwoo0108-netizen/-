import { X, Calendar, MapPin, User, Tag, Clock, Users, DollarSign, CheckCircle2, ArrowRight } from 'lucide-react';
import { Course } from '../types';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  onApply: (course: Course) => void;
}

export default function CourseDetailModal({ course, onClose, onApply }: CourseDetailModalProps) {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Header with image */}
        <div className="relative h-56 w-full bg-slate-900 overflow-hidden">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
          
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/70 text-white rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-xs font-bold">
                {course.categoryName}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-white/20 text-slate-200 text-xs font-semibold backdrop-blur-xs">
                {course.district}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black leading-tight">
              {course.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">수강료</span>
              <span className="text-sm font-black text-slate-900">
                {course.fee === 0 ? '전액 무료' : `${course.fee.toLocaleString()}원`}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">모집 정원</span>
              <span className="text-sm font-bold text-blue-600">
                {course.enrolled} / {course.capacity}명
              </span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">교육 대상</span>
              <span className="text-xs font-bold text-slate-800 truncate block">
                {course.target}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">접수 상태</span>
              <span className="text-xs font-bold text-emerald-600">
                {course.status}
              </span>
            </div>
          </div>

          {/* Course Intro */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-2">강좌 소개</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-100">
              {course.description}
            </p>
          </div>

          {/* Schedule & Location */}
          <div className="space-y-2 text-xs sm:text-sm text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong>교육 기간:</strong> {course.period}
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong>강의 시간:</strong> {course.schedule}
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong>교육 장소:</strong> {course.location}
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <User className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong>강사 정보:</strong> {course.instructor} 강사 ({course.instructorTitle})
              </div>
            </div>
            {course.materialsFee && (
              <div className="flex items-start gap-2.5 text-amber-700">
                <DollarSign className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>재료비/교재비:</strong> {course.materialsFee.toLocaleString()}원 (개강 첫날 강사에게 직접 납부)
                </div>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {course.tags.map((tag, i) => (
              <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-lg font-medium">
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-slate-100 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs sm:text-sm transition"
            >
              닫기
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onApply(course);
              }}
              disabled={course.status === '마감'}
              className={`flex-2 py-3 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 ${
                course.status === '마감'
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
              }`}
            >
              <span>{course.status === '마감' ? '접수마감' : '수강신청 바로가기'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
