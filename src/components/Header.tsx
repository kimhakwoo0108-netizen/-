import { useState } from 'react';
import { Menu, X, Phone, Search, Sparkles, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface HeaderProps {
  fontSizeLevel: number;
  onSetFontSizeLevel: (level: number) => void;
  onOpenSmartGuide: () => void;
  onOpenSearch: () => void;
  onSelectApply: () => void;
}

export default function Header({
  fontSizeLevel,
  onSetFontSizeLevel,
  onOpenSmartGuide,
  onOpenSearch,
  onSelectApply,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: '학습레일 시즌2', href: '#rail' },
    { name: '모집강좌', href: '#courses' },
    { name: '학습포인트 공간', href: '#learning-points' },
    { name: '인생도서관 (사람책)', href: '#human-books' },
    { name: '배달강좌 신청', href: '#delivery-guide' },
    { name: '자주묻는질문', href: '#faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top Utility Bar for Accessibility & Hotline (Desktop & Tablet) */}
      <div className="hidden sm:block bg-slate-900 text-slate-300 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center text-blue-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1.5 animate-pulse"></span>
              2026 하반기 의왕학습레일 & 시민대학 수강생 모집 중
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">문의: 평생학습과 031-345-3000</span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Senior Friendly Font Resizer */}
            <div className="flex items-center space-x-1 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700 text-[11px]">
              <span className="text-slate-400 mr-1 font-medium">글자크기:</span>
              <button
                type="button"
                onClick={() => onSetFontSizeLevel(Math.max(0, fontSizeLevel - 1))}
                title="글자 축소"
                className={`p-1 hover:text-white transition rounded ${fontSizeLevel === 0 ? 'text-blue-400 font-bold' : 'text-slate-400'}`}
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onSetFontSizeLevel(1)}
                title="기본 크기"
                className={`px-1 hover:text-white transition rounded ${fontSizeLevel === 1 ? 'text-blue-400 font-bold' : 'text-slate-400'}`}
              >
                <RotateCcw className="w-3 h-3 inline mr-0.5" />
                기본
              </button>
              <button
                type="button"
                onClick={() => onSetFontSizeLevel(Math.min(2, fontSizeLevel + 1))}
                title="글자 확대 (시니어 모드)"
                className={`p-1 hover:text-white transition rounded ${fontSizeLevel === 2 ? 'text-amber-400 font-bold' : 'text-slate-400'}`}
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={onOpenSmartGuide}
              className="inline-flex items-center text-amber-300 hover:text-amber-200 transition font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              AI 배움 길잡이
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-500/20 group-hover:scale-105 transition">
            의
          </div>
          <div className="flex flex-col">
            <div className="flex items-center space-x-1.5">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-blue-700">의왕시</span>
              <span className="text-lg sm:text-xl font-bold text-slate-800">평생학습</span>
            </div>
            <span className="text-[10px] sm:text-xs text-slate-500 font-medium tracking-tight -mt-1">
              배움과 나눔이 달리는 의왕학습레일
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition-colors py-2 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2 sm:p-2.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition"
            title="강좌 및 공간 검색"
            aria-label="검색"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenSmartGuide}
            className="hidden sm:inline-flex items-center px-3.5 py-2 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 rounded-xl transition"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-600" />
            맞춤 강좌 찾기
          </button>

          <button
            type="button"
            onClick={onSelectApply}
            className="inline-flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 active:scale-95 transition"
          >
            수강신청 바로가기
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          {/* Senior Accessibility Quick Button on Mobile */}
          <div className="flex items-center justify-between bg-slate-100 p-3 rounded-xl text-xs">
            <span className="font-semibold text-slate-700">글자 크기 조절</span>
            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={() => onSetFontSizeLevel(0)}
                className={`px-2.5 py-1 rounded-lg ${fontSizeLevel === 0 ? 'bg-blue-600 text-white font-bold' : 'bg-white text-slate-600 border'}`}
              >
                보통
              </button>
              <button
                type="button"
                onClick={() => onSetFontSizeLevel(1)}
                className={`px-2.5 py-1 rounded-lg ${fontSizeLevel === 1 ? 'bg-blue-600 text-white font-bold' : 'bg-white text-slate-600 border'}`}
              >
                크게
              </button>
              <button
                type="button"
                onClick={() => onSetFontSizeLevel(2)}
                className={`px-2.5 py-1 rounded-lg ${fontSizeLevel === 2 ? 'bg-amber-600 text-white font-bold' : 'bg-white text-slate-600 border'}`}
              >
                아주크게
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-slate-400 text-xs">→</span>
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSmartGuide();
              }}
              className="w-full py-3 bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold rounded-xl flex items-center justify-center text-sm"
            >
              <Sparkles className="w-4 h-4 mr-1.5" />
              AI 배움 길잡이 (맞춤형 추천)
            </button>
            <a
              href="tel:031-345-3000"
              className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl flex items-center justify-center text-sm"
            >
              <Phone className="w-4 h-4 mr-1.5 text-emerald-400" />
              전화 문의 031-345-3000
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
