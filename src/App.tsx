import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LearningRailSection from './components/LearningRailSection';
import CourseCatalogSection from './components/CourseCatalogSection';
import LearningPointsMapSection from './components/LearningPointsMapSection';
import HumanBookSection from './components/HumanBookSection';
import DeliveryLectureSection from './components/DeliveryLectureSection';
import FaqSection from './components/FaqSection';
import CourseApplyModal from './components/CourseApplyModal';
import CourseDetailModal from './components/CourseDetailModal';
import SmartGuideModal from './components/SmartGuideModal';
import SpaceBookingModal from './components/SpaceBookingModal';
import HumanBookModal from './components/HumanBookModal';
import DeploymentModal from './components/DeploymentModal';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import { Course, LearningPoint, HumanBook } from './types';
import { COURSES_DATA, LEARNING_POINTS_DATA } from './data/mockData';
import { Sparkles, ArrowRight, PenSquare, GraduationCap, MapPin } from 'lucide-react';

export default function App() {
  // Accessibility Font Size state: 0 (Normal: 100%), 1 (Medium: 110%), 2 (Senior Large: 125%)
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1);

  // Modal States
  const [selectedCourseForApply, setSelectedCourseForApply] = useState<Course | null>(null);
  const [selectedCourseForDetail, setSelectedCourseForDetail] = useState<Course | null>(null);
  const [selectedPointForBooking, setSelectedPointForBooking] = useState<LearningPoint | null>(null);
  const [selectedHumanBook, setSelectedHumanBook] = useState<HumanBook | null>(null);
  const [humanBookModalMode, setHumanBookModalMode] = useState<'book' | 'register'>('book');
  const [isHumanBookModalOpen, setIsHumanBookModalOpen] = useState(false);
  const [isSmartGuideOpen, setIsSmartGuideOpen] = useState(false);
  const [isDeploymentModalOpen, setIsDeploymentModalOpen] = useState(false);

  // Navigation handlers
  const scrollToSection = (id: string) => {
    const cleanId = id.replace('#', '');
    const element = document.getElementById(cleanId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyCourse = (course: Course) => {
    setSelectedCourseForApply(course);
  };

  const handleQuickApply = () => {
    // Open apply with first available course or default
    setSelectedCourseForApply(COURSES_DATA[0]);
  };

  const handleOpenSearch = () => {
    scrollToSection('courses');
  };

  // Font size scale class wrapper
  const getFontSizeClass = () => {
    switch (fontSizeLevel) {
      case 0:
        return 'text-[92%]';
      case 2:
        return 'text-[115%]';
      case 1:
      default:
        return 'text-[100%]';
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-800 font-sans transition-all duration-200 ${getFontSizeClass()}`}>
      
      {/* Fixed Header */}
      <Header
        fontSizeLevel={fontSizeLevel}
        onSetFontSizeLevel={setFontSizeLevel}
        onOpenSmartGuide={() => setIsSmartGuideOpen(true)}
        onOpenSearch={handleOpenSearch}
        onSelectApply={handleQuickApply}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <HeroSection
          onOpenApply={handleQuickApply}
          onOpenSmartGuide={() => setIsSmartGuideOpen(true)}
          onScrollToRail={() => scrollToSection('rail')}
        />

        {/* Learning Rail Season 2 - 4 Pillars */}
        <LearningRailSection
          onSelectPillarAction={(target) => scrollToSection(target)}
        />

        {/* Real-time Course Catalog & Registration */}
        <CourseCatalogSection
          onApplyCourse={handleApplyCourse}
          onOpenDetailModal={(course) => setSelectedCourseForDetail(course)}
        />

        {/* Learning Points Interactive Map Section */}
        <LearningPointsMapSection
          onSelectSpaceBooking={(pt) => setSelectedPointForBooking(pt)}
        />

        {/* Human Book Library Section */}
        <HumanBookSection
          onRequestBook={(book) => {
            setSelectedHumanBook(book);
            setHumanBookModalMode('book');
            setIsHumanBookModalOpen(true);
          }}
          onRegisterAsBook={() => {
            setSelectedHumanBook(null);
            setHumanBookModalMode('register');
            setIsHumanBookModalOpen(true);
          }}
        />

        {/* Free Delivery Lecture (찾아가는 배달강좌) */}
        <DeliveryLectureSection
          onSubmitDeliveryApp={(data) => {
            alert('배달강좌 신청이 완료되었습니다.');
          }}
        />

        {/* Interactive FAQ Accordion */}
        <FaqSection />

        {/* Call-to-Action Banner */}
        <section id="apply" className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 rounded-3xl p-8 sm:p-12 shadow-2xl text-center text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 text-blue-200 font-bold text-xs rounded-full mb-3 backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                2026 의왕시 평생학습 온·오프라인 수강생 대모집
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 tracking-tight leading-tight">
                지금, 배움과 나눔의 여정을 시작해보세요!
              </h2>

              <p className="text-blue-100 max-w-xl mx-auto mb-8 text-xs sm:text-base font-light leading-relaxed">
                의왕시민 누구나 참여할 수 있는 다양한 평생학습 프로그램과 내 집 앞 배움터가 여러분을 기다립니다.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3.5 max-w-md mx-auto">
                <button
                  type="button"
                  onClick={() => scrollToSection('courses')}
                  className="flex-1 px-6 py-4 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs sm:text-sm rounded-2xl transition shadow-lg flex items-center justify-center gap-2"
                >
                  <PenSquare className="w-4 h-4 text-blue-600" />
                  <span>의왕학습레일 강좌 신청</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('courses')}
                  className="flex-1 px-6 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm rounded-2xl transition shadow-lg flex items-center justify-center gap-2"
                >
                  <GraduationCap className="w-4 h-4 text-amber-300" />
                  <span>의왕시민대학 수강 신청</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onOpenDeploymentModal={() => setIsDeploymentModalOpen(true)} />

      {/* Mobile Floating Bottom Navigation Dock */}
      <MobileBottomNav
        onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onScrollToCourses={() => scrollToSection('courses')}
        onScrollToSpaces={() => scrollToSection('learning-points')}
        onOpenApply={handleQuickApply}
        onOpenSmartGuide={() => setIsSmartGuideOpen(true)}
      />

      {/* Modals */}
      {selectedCourseForApply && (
        <CourseApplyModal
          course={selectedCourseForApply}
          onClose={() => setSelectedCourseForApply(null)}
        />
      )}

      {selectedCourseForDetail && (
        <CourseDetailModal
          course={selectedCourseForDetail}
          onClose={() => setSelectedCourseForDetail(null)}
          onApply={(c) => {
            setSelectedCourseForDetail(null);
            setSelectedCourseForApply(c);
          }}
        />
      )}

      {selectedPointForBooking && (
        <SpaceBookingModal
          point={selectedPointForBooking}
          onClose={() => setSelectedPointForBooking(null)}
        />
      )}

      {isHumanBookModalOpen && (
        <HumanBookModal
          book={selectedHumanBook}
          mode={humanBookModalMode}
          onClose={() => setIsHumanBookModalOpen(false)}
        />
      )}

      <SmartGuideModal
        isOpen={isSmartGuideOpen}
        onClose={() => setIsSmartGuideOpen(false)}
        onSelectCourse={(course) => {
          setSelectedCourseForApply(course);
        }}
      />

      <DeploymentModal
        isOpen={isDeploymentModalOpen}
        onClose={() => setIsDeploymentModalOpen(false)}
      />

    </div>
  );
}
