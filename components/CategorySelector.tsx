import React from 'react';
import { Heart, ShieldCheck, Briefcase } from 'lucide-react';
import { QuizCategory } from '../types';

interface CategorySelectorProps {
  onSelect: (category: QuizCategory) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ onSelect }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight">
          {/* Brand Color: Dark Grey to match logo */}
          <span className="text-slate-600 block mb-2">뱅크다이어리</span>
          <span className="text-slate-900 block">모집인 등록시험</span>
        </h1>
        <p className="text-slate-500 text-base md:text-lg break-keep font-medium">
          영업의 시작, 자격증 취득부터!<br className="hidden md:block" />
          실전과 동일한 유형의 모의고사로 합격을 지원합니다.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Life Insurance Block */}
        <button
          onClick={() => onSelect('LIFE')}
          className="group relative overflow-hidden bg-white border-2 border-slate-100 hover:border-pink-500 rounded-[2rem] p-8 text-left transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
        >
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-pink-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-in-out" />
          
          <div className="relative z-10">
            {/* Hot Pink Heart Icon */}
            <div className="w-14 h-14 bg-pink-100 text-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-pink-500 group-hover:text-white transition-colors duration-300">
              <Heart size={32} fill="currentColor" className="text-pink-500 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-pink-500 transition-colors">
              생명보험 · 제3보험
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 break-keep">
              생명보험 공통, 생명보험 고유, 제3보험 영역을 포함한 실전 모의고사입니다.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-600 font-medium">
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full mr-2" />
                생명보험의 법규와 실무
              </li>
              <li className="flex items-center text-sm text-slate-600 font-medium">
                <span className="w-1.5 h-1.5 bg-pink-400 rounded-full mr-2" />
                제3보험 (질병/상해/간병)
              </li>
            </ul>
          </div>
        </button>

        {/* Non-Life Insurance Block */}
        <button
          onClick={() => onSelect('NON_LIFE')}
          className="group relative overflow-hidden bg-white border-2 border-slate-100 hover:border-indigo-500 rounded-[2rem] p-8 text-left transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
        >
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-indigo-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-in-out" />
          
          <div className="relative z-10">
            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
              손해보험
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 break-keep">
              화재, 자동차, 장기, 연금 등 손해보험 전 영역을 다루는 실전 모의고사입니다.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-600 font-medium">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2" />
                화재/특종/자동차 보험
              </li>
              <li className="flex items-center text-sm text-slate-600 font-medium">
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2" />
                장기손해 및 연금퇴직
              </li>
            </ul>
          </div>
        </button>
      </div>

      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-full text-xs font-bold text-slate-500 shadow-sm">
          <Briefcase size={14} />
          <span>설계사님의 합격을 뱅크다이어리가 응원합니다</span>
        </div>
      </div>
    </div>
  );
};

export default CategorySelector;