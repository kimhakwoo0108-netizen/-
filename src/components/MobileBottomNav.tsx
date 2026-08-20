import { Home, BookOpen, MapPin, Sparkles, Phone, CheckCircle } from 'lucide-react';

interface MobileBottomNavProps {
  onScrollToTop: () => void;
  onScrollToCourses: () => void;
  onScrollToSpaces: () => void;
  onOpenApply: () => void;
  onOpenSmartGuide: () => void;
}

export default function MobileBottomNav({
  onScrollToTop,
  onScrollToCourses,
  onScrollToSpaces,
  onOpenApply,
  onOpenSmartGuide,
}: MobileBottomNavProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 px-3 py-2 shadow-2xl safe-area-pb">
      <div className="grid grid-cols-5 gap-1 text-center">
        
        {/* Home */}
        <button
          type="button"
          onClick={onScrollToTop}
          className="flex flex-col items-center justify-center py-1 text-slate-600 hover:text-blue-600 active:scale-95 transition"
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-semibold">홈</span>
        </button>

        {/* Courses */}
        <button
          type="button"
          onClick={onScrollToCourses}
          className="flex flex-col items-center justify-center py-1 text-slate-600 hover:text-blue-600 active:scale-95 transition"
        >
          <BookOpen className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-semibold">모집강좌</span>
        </button>

        {/* Center Primary Action: Apply */}
        <button
          type="button"
          onClick={onOpenApply}
          className="flex flex-col items-center justify-center -mt-4 active:scale-95 transition"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 border-2 border-white">
            <CheckCircle className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold text-blue-700 mt-0.5">수강신청</span>
        </button>

        {/* Spaces */}
        <button
          type="button"
          onClick={onScrollToSpaces}
          className="flex flex-col items-center justify-center py-1 text-slate-600 hover:text-blue-600 active:scale-95 transition"
        >
          <MapPin className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-semibold">학습공간</span>
        </button>

        {/* AI Guide */}
        <button
          type="button"
          onClick={onOpenSmartGuide}
          className="flex flex-col items-center justify-center py-1 text-indigo-600 hover:text-indigo-800 active:scale-95 transition"
        >
          <Sparkles className="w-5 h-5 mb-0.5 text-amber-500" />
          <span className="text-[10px] font-bold">AI추천</span>
        </button>

      </div>
    </div>
  );
}
