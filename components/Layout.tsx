import React from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';
import { QuizCategory } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: string;
  category: QuizCategory | null;
  onNavigate: (screen: any) => void;
  onChangeCategory: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentScreen, category, onNavigate, onChangeCategory }) => {
  const categoryName = category === 'LIFE' ? '생명보험' : category === 'NON_LIFE' ? '손해보험' : '';
  
  // Bank Diary Brand Colors
  // Life: Blue theme (Standard)
  // Non-Life: Indigo theme (Differentiation)
  const themeColor = category === 'NON_LIFE' ? 'bg-indigo-600' : 'bg-blue-600';
  const textColor = category === 'NON_LIFE' ? 'text-indigo-600' : 'text-blue-600';

  const APPLE_LINK = "https://apps.apple.com/kr/app/%EB%B1%85%ED%81%AC%EB%8B%A4%EC%9D%B4%EC%96%B4%EB%A6%AC-%EB%B3%B4%ED%97%98-%EC%A0%84%EB%AC%B8%EA%B0%80%EC%9A%A9/id1543640453";
  const ANDROID_LINK = "https://play.google.com/store/apps/details?id=com.appg.bankdiary.expert";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* Sticky Container for Top Elements */}
      <div className="sticky top-0 z-50 w-full shadow-md bg-white">
        {/* Promotional Text Banner */}
        <div className="bg-blue-600 text-white text-xs md:text-sm font-bold py-3 text-center px-4 break-keep leading-snug">
          영업력 1000프로 올리는 설계사 전용 앱
        </div>

        {/* App Download Banners - Split with distinct colors */}
        <div className="grid grid-cols-2 text-white text-[11px] md:text-xs font-medium">
          <a 
            href={APPLE_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-black hover:bg-gray-800 transition-colors flex items-center justify-center py-3 px-2 gap-2"
          >
            {/* Apple Icon SVG */}
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.64 4.45-1.54.3.01 2.55.03 3.95 2.07-3.5 1.69-2.9 5.83.27 7.16-.73 1.79-1.75 3.56-3.75 4.54zM12.03 5.08c-.26-1.96 1.38-3.89 3.22-4.08.26 2.12-1.88 4.06-3.22 4.08z"/></svg>
            <div className="flex flex-col leading-tight text-left">
              <span className="opacity-75 text-[9px]">Download on the</span>
              <span className="font-bold text-sm">App Store</span>
            </div>
          </a>
          <a 
            href={ANDROID_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#01875f] hover:bg-[#016f4e] transition-colors flex items-center justify-center py-3 px-2 gap-2"
          >
            {/* Android Icon SVG */}
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997M6.4769 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997M12 1.9994c-5.5217 0-9.9981 4.477-9.9981 9.9997 0 5.5217 4.4764 9.9981 9.9981 9.9981s9.9981-4.4764 9.9981-9.9981c0-5.5227-4.4764-9.9997-9.9981-9.9997"/></svg>
            <div className="flex flex-col leading-tight text-left">
              <span className="opacity-75 text-[9px]">GET IT ON</span>
              <span className="font-bold text-sm">Google Play</span>
            </div>
          </a>
        </div>

        {/* Header */}
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
            <div 
              className="flex items-center gap-2 cursor-pointer" 
              onClick={() => onNavigate('dashboard')}
            >
              {/* Brand Logo Icon */}
              <div className={`w-8 h-8 ${category ? themeColor : 'bg-blue-600'} rounded-lg flex items-center justify-center text-white transition-colors shadow-sm`}>
                <BookOpen size={20} strokeWidth={2.5} />
              </div>
              {/* Brand Name Text - Dark Grey to match the logo image */}
              <div className="flex flex-col justify-center">
                <h1 className="font-black text-lg leading-none text-slate-600 tracking-tight mb-0.5">뱅크다이어리</h1>
                {category ? (
                  <p className="text-[11px] text-slate-400 font-medium">{categoryName} 모의고사</p>
                ) : (
                  <p className="text-[11px] text-slate-400 font-medium">모집인 등록시험</p>
                )}
              </div>
            </div>
            
            {category && (
              <nav className="flex items-center gap-2 md:gap-6">
                <button 
                  onClick={() => onNavigate('dashboard')}
                  className={`hidden md:block text-sm font-medium transition-colors ${currentScreen === 'dashboard' ? textColor : 'text-slate-500 hover:text-slate-800'}`}
                >
                  홈
                </button>
                <button 
                  onClick={() => onNavigate('review')}
                  className={`hidden md:block text-sm font-medium transition-colors ${currentScreen === 'review' ? textColor : 'text-slate-500 hover:text-slate-800'}`}
                >
                  오답노트
                </button>
                <div className="h-4 w-[1px] bg-slate-300 hidden md:block"></div>
                <button 
                  onClick={onChangeCategory}
                  className="text-xs flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full transition-colors font-bold"
                >
                  <RefreshCw size={12} strokeWidth={2.5} />
                  <span className="hidden sm:inline">과목 변경</span>
                  <span className="sm:hidden">변경</span>
                </button>
              </nav>
            )}
          </div>
        </header>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 py-8 border-t border-slate-200 mt-auto">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4 text-slate-400">
            <BookOpen size={16} />
            <span className="font-bold text-slate-500">뱅크다이어리</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            본 서비스는 생명보험 및 손해보험 모집인 등록자격시험 대비용 학습 도구입니다.<br/>
            문제가 실제 시험과 상이할 수 있으며, 합격을 보장하지 않습니다.<br/>
            © 2024 Bank Diary. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;