import React, { useState } from 'react';
import { Question } from '../types';
import { ChevronDown, ChevronUp, CheckCircle, AlertTriangle, Trash2 } from 'lucide-react';

interface ReviewViewProps {
  wrongQuestions: Question[];
  onRemoveFromNote: (id: number) => void;
}

const ReviewView: React.FC<ReviewViewProps> = ({ wrongQuestions, onRemoveFromNote }) => {
  const [openId, setOpenId] = useState<number | null>(null);

  if (wrongQuestions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-slate-400">
        <CheckCircle size={48} className="mb-4 text-green-200" />
        <p className="text-lg font-medium text-slate-600">오답노트가 비어있습니다.</p>
        <p className="text-sm">모든 문제를 완벽하게 이해하셨군요!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="text-orange-500 shrink-0" size={20} />
        <div>
          <h3 className="font-bold text-orange-800">오답 집중 공략</h3>
          <p className="text-sm text-orange-700 mt-1">
            틀린 문제는 다시 출제될 확률이 높습니다. 해설을 꼼꼼히 읽고 이해했으면 목록에서 삭제하세요.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {wrongQuestions.map((q, idx) => (
          <div key={q.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div 
              className="p-5 cursor-pointer hover:bg-slate-50 transition-colors"
              onClick={() => setOpenId(openId === q.id ? null : q.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="inline-block bg-slate-100 text-slate-500 text-xs px-2 py-0.5 rounded">
                  {q.type}
                </span>
                {openId === q.id ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
              </div>
              <h3 className="font-medium text-slate-800 leading-relaxed">
                <span className="text-orange-500 font-bold mr-2">Q{idx + 1}.</span>
                {q.question}
              </h3>
            </div>

            {openId === q.id && (
              <div className="px-5 pb-5 pt-0 border-t border-slate-100 bg-slate-50/50">
                <div className="mt-4 space-y-2">
                  {q.options.map((opt, i) => (
                    <div 
                      key={i} 
                      className={`text-sm p-3 rounded-lg border ${
                        q.answer === i + 1 
                          ? 'bg-green-50 border-green-200 text-green-800 font-medium' 
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="mr-2">{i + 1}.</span>
                      {opt}
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <h4 className="font-bold text-blue-800 text-sm mb-1">해설</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{q.explanation}</p>
                </div>

                <div className="mt-4 flex justify-end">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFromNote(q.id);
                    }}
                    className="flex items-center gap-1 text-sm text-slate-400 hover:text-red-500 transition-colors px-3 py-2 rounded hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                    <span>완전히 이해했어요 (목록에서 삭제)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewView;