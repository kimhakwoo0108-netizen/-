import { Phone, Mail, MapPin, Globe, Server, Shield, Share2 } from 'lucide-react';

interface FooterProps {
  onOpenDeploymentModal: () => void;
}

export default function Footer({ onOpenDeploymentModal }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs pt-16 pb-24 md:pb-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-base">
                의
              </div>
              <span className="text-lg font-bold text-white tracking-tight">의왕시 평생학습관</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              시민의 꿈이 자라고 배움의 기쁨이 나눔으로 이어지는 평생학습도시 의왕입니다.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenDeploymentModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 border border-slate-700 text-xs font-semibold transition"
              >
                <Server className="w-3.5 h-3.5" />
                <span>호스팅 및 배포 설정 안내</span>
              </button>
            </div>
          </div>

          {/* Contact Info Col */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm mb-3">연락처 및 운영안내</h4>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>(16075) 경기도 의왕시 사래이길 9 (오전동) 의왕시평생학습관</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>대표전화: 031-345-3000 (평일 09:00~18:00)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>팩스: 031-345-3009</span>
            </div>
          </div>

          {/* Family Sites */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm mb-3">관련 유관기관</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><a href="https://www.uiwang.go.kr" target="_blank" rel="noreferrer" className="hover:text-white transition">▶ 의왕시청 공식 홈페이지</a></li>
              <li><a href="https://www.gseek.kr" target="_blank" rel="noreferrer" className="hover:text-white transition">▶ 경기도 지식(GSEEK) 온라인학습</a></li>
              <li><a href="https://www.nile.or.kr" target="_blank" rel="noreferrer" className="hover:text-white transition">▶ 국가평생교육진흥원 (NILE)</a></li>
              <li><a href="https://www.nll.go.kr" target="_blank" rel="noreferrer" className="hover:text-white transition">▶ 늘배움 국가평생학습포털</a></li>
            </ul>
          </div>

          {/* Accessibility & Certifications */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm mb-2">웹 접근성 및 품질인증</h4>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 space-y-1 text-[11px]">
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <Shield className="w-4 h-4" />
                <span>웹 접근성(WA) 표준 준수</span>
              </div>
              <p className="text-slate-400">
                시니어 및 장애인 사용자를 위한 고대비·글자확대 및 스크린리더 접근성을 지원합니다.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-[11px]">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-center sm:text-left">
            <a href="#" className="hover:text-slate-300 transition">개인정보처리방침</a>
            <span>|</span>
            <a href="#" className="hover:text-slate-300 transition">이용약관</a>
            <span>|</span>
            <a href="#" className="hover:text-slate-300 transition">이메일무단수집거부</a>
            <span>|</span>
            <a href="#" className="hover:text-slate-300 transition">찾아오시는 길</a>
          </div>
          <div>
            <p>Copyright © 2026 Uiwang City Lifelong Learning Center. All Rights Reserved.</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
