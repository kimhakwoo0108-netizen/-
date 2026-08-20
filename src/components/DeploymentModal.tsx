import { useState } from 'react';
import { X, Cloud, Server, Globe, Check, Copy, Terminal, Shield, FileCode, ExternalLink, Smartphone } from 'lucide-react';

interface DeploymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DeploymentModal({ isOpen, onClose }: DeploymentModalProps) {
  const [activeTab, setActiveTab] = useState<'vercel' | 'netlify' | 'docker' | 'github'>('vercel');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-t-3xl relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-300 font-bold text-xs rounded-full mb-2 border border-blue-400/30">
            <Globe className="w-3.5 h-3.5" />
            <span>외부 배포 & 호스팅 가이드</span>
          </div>

          <h3 className="text-xl font-bold">
            의왕시 평생학습 포털 외부 배포 및 호스팅 설정
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Vercel, Netlify, Cloud Run(Docker), GitHub Pages 등 다양한 환경으로 즉시 배포할 수 있도록 최적화되었습니다.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 pt-4 pb-2 border-b border-slate-200 flex gap-2 overflow-x-auto">
          {[
            { id: 'vercel', label: '▲ Vercel 배포', icon: Globe },
            { id: 'netlify', label: '◆ Netlify 배포', icon: Cloud },
            { id: 'docker', label: '🐳 Docker & Cloud Run', icon: Server },
            { id: 'github', label: '🐙 GitHub Pages', icon: FileCode },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="p-6 space-y-4">
          
          {activeTab === 'vercel' && (
            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 leading-relaxed text-blue-900">
                <strong>Vercel 배포 최적화 완료:</strong> 프로젝트 루트의 <code className="bg-blue-200/60 px-1.5 py-0.5 rounded text-blue-950 font-mono">vercel.json</code> 파일에 SPA 라우팅 리라이트 및 보안 헤더가 설정되어 있어 바로 배포 가능합니다.
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">CLI 배포 명령어:</h4>
                <div className="relative bg-slate-900 text-emerald-400 p-3.5 rounded-xl font-mono text-xs flex items-center justify-between">
                  <code>npm i -g vercel && vercel --prod</code>
                  <button
                    onClick={() => copyToClipboard('npm i -g vercel && vercel --prod', 'vercel-cli')}
                    className="text-slate-400 hover:text-white p-1"
                  >
                    {copiedKey === 'vercel-cli' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div>• <strong>Build Command:</strong> <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">npm run build</code></div>
                <div>• <strong>Output Directory:</strong> <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">dist</code></div>
                <div>• <strong>Node.js Version:</strong> 20.x 이상 권장</div>
              </div>
            </div>
          )}

          {activeTab === 'netlify' && (
            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="bg-teal-50 p-4 rounded-2xl border border-teal-100 leading-relaxed text-teal-900">
                <strong>Netlify 배포 최적화 완료:</strong> <code className="bg-teal-200/60 px-1.5 py-0.5 rounded text-teal-950 font-mono">netlify.toml</code> 설정이 포함되어 SPA 200 리다이렉트와 Vite 빌드가 자동 처리됩니다.
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">CLI 배포 명령어:</h4>
                <div className="relative bg-slate-900 text-emerald-400 p-3.5 rounded-xl font-mono text-xs flex items-center justify-between">
                  <code>npm i -g netlify-cli && netlify deploy --prod --dir=dist</code>
                  <button
                    onClick={() => copyToClipboard('npm i -g netlify-cli && netlify deploy --prod --dir=dist', 'netlify-cli')}
                    className="text-slate-400 hover:text-white p-1"
                  >
                    {copiedKey === 'netlify-cli' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'docker' && (
            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 leading-relaxed text-indigo-900">
                <strong>Docker & Google Cloud Run 컨테이너 호스팅:</strong> 다단계 빌드(Multi-stage build) <code className="bg-indigo-200/60 px-1.5 py-0.5 rounded text-indigo-950 font-mono">Dockerfile</code>이 포함되어 포트 3000(0.0.0.0)으로 가볍게 서비스됩니다.
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">Docker 빌드 및 실행 명령어:</h4>
                <div className="relative bg-slate-900 text-emerald-400 p-3.5 rounded-xl font-mono text-xs flex items-center justify-between">
                  <code>docker build -t uiwang-lifelong . && docker run -p 3000:3000 uiwang-lifelong</code>
                  <button
                    onClick={() => copyToClipboard('docker build -t uiwang-lifelong . && docker run -p 3000:3000 uiwang-lifelong', 'docker-cli')}
                    className="text-slate-400 hover:text-white p-1"
                  >
                    {copiedKey === 'docker-cli' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'github' && (
            <div className="space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200 leading-relaxed text-slate-800">
                <strong>GitHub Pages 정적 호스팅:</strong> <code className="bg-white px-1.5 py-0.5 rounded font-mono">npm run build</code> 후 <code className="bg-white px-1.5 py-0.5 rounded font-mono">dist</code> 폴더를 GitHub Pages 브랜치 또는 GitHub Actions를 통해 무료 호스팅할 수 있습니다.
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">빌드 실행:</h4>
                <div className="relative bg-slate-900 text-emerald-400 p-3.5 rounded-xl font-mono text-xs flex items-center justify-between">
                  <code>npm run build</code>
                  <button
                    onClick={() => copyToClipboard('npm run build', 'build-cli')}
                    className="text-slate-400 hover:text-white p-1"
                  >
                    {copiedKey === 'build-cli' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Optimization Checklist */}
          <div className="pt-3 border-t border-slate-100 bg-slate-50 p-4 rounded-2xl space-y-2">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-blue-600" />
              모바일 사용자 경험(UX) 최적화 적용 항목:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
              <div>✓ 하단 고정 모바일 퀵 액션 독(Dock)</div>
              <div>✓ 시니어 친화 3단계 글자크기 조절기</div>
              <div>✓ 44px+ 엄지손가락 터치 타겟 규격</div>
              <div>✓ 스마트폰 원터치 전화(tel:) 연동</div>
              <div>✓ 모바일 스와이프 필터 칩</div>
              <div>✓ PWA 웹앱 매니페스트 및 뷰포트 메타</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800 transition"
          >
            가이드 닫기
          </button>

        </div>

      </div>
    </div>
  );
}
