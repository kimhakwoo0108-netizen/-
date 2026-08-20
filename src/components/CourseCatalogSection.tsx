import { useState, useMemo } from 'react';
import { Search, Filter, Calendar, MapPin, User, Tag, Sparkles, Check, AlertCircle, Eye } from 'lucide-react';
import { COURSES_DATA, CATEGORIES, DISTRICTS } from '../data/mockData';
import { Course, CategoryType, DistrictType } from '../types';

interface CourseCatalogSectionProps {
  onApplyCourse: (course: Course) => void;
  onOpenDetailModal: (course: Course) => void;
}

export default function CourseCatalogSection({ onApplyCourse, onOpenDetailModal }: CourseCatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | '접수중'>('all');

  const filteredCourses = useMemo(() => {
    return COURSES_DATA.filter((course) => {
      // Category match
      const matchCategory =
        selectedCategory === 'all' ||
        course.category === selectedCategory ||
        (selectedCategory === 'college' && course.title.includes('의왕시민대학')) ||
        (selectedCategory === 'rail' && course.title.includes('의왕학습레일'));

      // District match
      const matchDistrict = selectedDistrict === 'all' || course.district === selectedDistrict;

      // Status match
      const matchStatus = statusFilter === 'all' || course.status === '접수중' || course.status === '마감임박';

      // Query match
      const matchQuery =
        !searchQuery.trim() ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchDistrict && matchStatus && matchQuery;
    });
  }, [selectedCategory, selectedDistrict, searchQuery, statusFilter]);

  const getStatusBadge = (status: Course['status']) => {
    switch (status) {
      case '접수중':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">● 접수중</span>;
      case '마감임박':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-800 flex items-center gap-1">⚡ 마감임박</span>;
      case '대기접수':
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-800 flex items-center gap-1">대기접수</span>;
      case '마감':
      default:
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-slate-200 text-slate-600">접수마감</span>;
    }
  };

  return (
    <section id="courses" className="py-20 sm:py-28 bg-slate-50 border-b border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 font-bold text-xs rounded-full uppercase tracking-wider mb-2">
              Course Catalog
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              실시간 모집 강좌 <span className="text-blue-600">수강신청</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              의왕시민 누구나 참여 가능한 다양한 평생학습 프로그램을 검색하고 바로 신청하세요.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>총 <strong className="text-blue-600 font-bold text-sm">{filteredCourses.length}</strong>개 강좌 개설 중</span>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-8 space-y-4">
          
          {/* Search Box & Quick Status Toggle */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="강좌명, 강사명, 동네명, 태그(#ChatGPT, #바리스타 등) 검색"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  지우기
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStatusFilter(statusFilter === 'all' ? '접수중' : 'all')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                  statusFilter === '접수중'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                접수 가능한 강좌만 보기
              </button>
            </div>
          </div>

          {/* Category Tabs (Horizontal Scrollable on Mobile) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* District Filter Chips */}
          <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-400 font-medium mr-1 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              지역별:
            </span>
            {DISTRICTS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDistrict(d.id)}
                className={`px-2.5 py-1 rounded-lg text-xs transition ${
                  selectedDistrict === d.id
                    ? 'bg-slate-800 text-white font-bold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

        </div>

        {/* Course Cards Grid */}
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-800 mb-1">검색 조건과 일치하는 강좌가 없습니다.</p>
            <p className="text-xs text-slate-500 mb-4">다른 카테고리나 검색어로 다시 시도해보세요.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedDistrict('all');
                setSearchQuery('');
                setStatusFilter('all');
              }}
              className="px-4 py-2 bg-blue-50 text-blue-700 font-bold rounded-xl text-xs"
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const enrollPercent = Math.round((course.enrolled / course.capacity) * 100);

              return (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* Thumbnail Image & Badge */}
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-white/90 text-slate-900 backdrop-blur-xs">
                        {course.district}
                      </span>
                      {course.badge && (
                        <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-blue-600 text-white">
                          {course.badge}
                        </span>
                      )}
                    </div>

                    {/* Status Top Right */}
                    <div className="absolute top-3 right-3">
                      {getStatusBadge(course.status)}
                    </div>

                    {/* Fee Tag Bottom Left */}
                    <div className="absolute bottom-3 left-3 text-white">
                      <span className="text-xs text-slate-200">수강료: </span>
                      <span className="text-base font-black">
                        {course.fee === 0 ? '전액 무료' : `${course.fee.toLocaleString()}원`}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1">
                        {course.categoryName}
                      </div>

                      <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug line-clamp-2 group-hover:text-blue-600 transition">
                        {course.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                        {course.description}
                      </p>

                      {/* Course Meta Info */}
                      <div className="space-y-1.5 text-xs text-slate-600 mb-4 bg-slate-50 p-3 rounded-xl">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate"><strong>강사:</strong> {course.instructor} ({course.instructorTitle})</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate"><strong>일정:</strong> {course.schedule}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate"><strong>장소:</strong> {course.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress & Enroll Capacity */}
                    <div>
                      <div className="flex justify-between items-center text-xs mb-1 font-medium">
                        <span className="text-slate-500">모집 정원</span>
                        <span className="text-slate-800">
                          <strong className="text-blue-600">{course.enrolled}</strong> / {course.capacity}명 ({enrollPercent}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                        <div
                          className={`h-full rounded-full ${
                            enrollPercent >= 100 ? 'bg-rose-500' : enrollPercent >= 80 ? 'bg-amber-500' : 'bg-blue-600'
                          }`}
                          style={{ width: `${Math.min(100, enrollPercent)}%` }}
                        ></div>
                      </div>

                      {/* Card Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => onOpenDetailModal(course)}
                          className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition flex items-center justify-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          상세보기
                        </button>
                        <button
                          type="button"
                          onClick={() => onApplyCourse(course)}
                          disabled={course.status === '마감'}
                          className={`py-2.5 px-3 font-bold rounded-xl text-xs transition flex items-center justify-center gap-1 ${
                            course.status === '마감'
                              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                          }`}
                        >
                          {course.status === '마감' ? '접수마감' : course.status === '대기접수' ? '대기자신청' : '수강신청'}
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
