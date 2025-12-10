import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { Timer, ChevronRight, CheckCircle } from 'lucide-react';

interface QuizViewProps {
  questions: Question[];
  onFinish: (answers: Record<number, number>) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ questions, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionIndex + 1 // 1-based index
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    onFinish(answers);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress & Timer */}
      <div className="mb-8 sticky top-40 bg-slate-50 pt-4 pb-2 z-40">
        <div className="flex justify-between items-end mb-2">
          <div className="text-sm font-medium text-slate-500">
            문제 <span className="text-blue-600 text-lg font-bold">{currentIndex + 1}</span> / {questions.length}
          </div>
          <div className="flex items-center gap-1 text-slate-600 bg-white px-3 py-1 rounded-full shadow-sm border border-slate-200">
            <Timer size={16} className={timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-slate-400'} />
            <span className={`font-mono font-bold ${timeLeft < 60 ? 'text-red-500' : ''}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 mb-6">
        <div className="mb-6">
          <span className="inline-block bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded mb-3">
            {currentQuestion.type}
          </span>
          <h2 className="text-xl font-bold text-slate-900 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = answers[currentQuestion.id] === idx + 1;
            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3 group
                  ${isSelected 
                    ? 'border-blue-500 bg-blue-50 text-blue-900' 
                    : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                  }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors
                  ${isSelected ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-500 group-hover:bg-slate-300'}`}>
                  {isSelected ? <CheckCircle size={14} /> : <span className="text-xs font-bold">{idx + 1}</span>}
                </div>
                <span className="leading-relaxed">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <button
        onClick={handleNext}
        disabled={!answers[currentQuestion.id]}
        className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg
          ${answers[currentQuestion.id] 
            ? 'bg-blue-600 hover:bg-blue-700 text-white translate-y-0' 
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
      >
        {currentIndex === questions.length - 1 ? '제출하기' : '다음 문제'}
      </button>
    </div>
  );
};

export default QuizView;