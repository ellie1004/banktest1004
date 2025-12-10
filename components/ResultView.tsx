import React from 'react';
import { TestResult, Question } from '../types';
import { CheckCircle, XCircle, RefreshCw, Home, ChevronDown, ChevronUp } from 'lucide-react';

interface ResultViewProps {
  result: TestResult;
  questions: Question[];
  userAnswers: Record<number, number>;
  onRetry: () => void;
  onGoHome: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ result, questions, userAnswers, onRetry, onGoHome }) => {
  const isPassed = result.score >= 60;

  return (
    <div className="space-y-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Score Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden text-center pb-8">
        <div className={`h-2 w-full ${isPassed ? 'bg-green-500' : 'bg-orange-500'}`} />
        <div className="pt-8 px-6">
          <div className="text-slate-500 font-medium mb-2">모의고사 결과</div>
          <h2 className="text-5xl font-black text-slate-900 mb-2">
            {result.score}<span className="text-2xl font-medium text-slate-400">점</span>
          </h2>
          <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold mb-6
            ${isPassed ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
            {isPassed ? (
              <><CheckCircle size={16} /> 합격입니다!</>
            ) : (
              <><XCircle size={16} /> 조금 더 노력해보세요</>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4 bg-slate-50 rounded-xl p-4">
            <div>
              <div className="text-xs text-slate-500 mb-1">정답</div>
              <div className="text-lg font-bold text-green-600">{result.correctCount}개</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">오답</div>
              <div className="text-lg font-bold text-red-500">{result.totalQuestions - result.correctCount}개</div>
            </div>
          </div>
        </div>
      </div>

      {/* Answer Review List */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg text-slate-800 px-2">문제 해설</h3>
        {questions.map((q, idx) => {
          const userAnswer = userAnswers[q.id];
          const isCorrect = userAnswer === q.answer;
          
          return (
            <ReviewItem 
              key={q.id} 
              question={q} 
              userAnswer={userAnswer} 
              isCorrect={isCorrect} 
              idx={idx} 
            />
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="sticky bottom-4 flex gap-3">
        <button 
          onClick={onGoHome}
          className="flex-1 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-50 flex items-center justify-center gap-2 shadow-sm"
        >
          <Home size={18} /> 홈으로
        </button>
        <button 
          onClick={onRetry}
          className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
        >
          <RefreshCw size={18} /> 다시 풀기
        </button>
      </div>
    </div>
  );
};

const ReviewItem: React.FC<{question: Question, userAnswer: number, isCorrect: boolean, idx: number}> = ({
  question, userAnswer, isCorrect, idx
}) => {
  const [isOpen, setIsOpen] = React.useState(!isCorrect);

  return (
    <div className={`bg-white rounded-xl border transition-all overflow-hidden
      ${isCorrect ? 'border-slate-200' : 'border-red-200 shadow-sm'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start gap-3 p-4 text-left hover:bg-slate-50"
      >
        <div className={`mt-0.5 flex-shrink-0
          ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
          {isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <span className="text-sm font-bold text-slate-400 mb-1">문제 {idx + 1}</span>
            {isOpen ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
          </div>
          <h4 className={`font-medium text-slate-800 ${!isOpen && 'truncate'}`}>{question.question}</h4>
        </div>
      </button>
      
      {isOpen && (
        <div className="px-4 pb-4 pt-0 bg-slate-50/50 border-t border-slate-100">
          <div className="mt-3 space-y-2">
             {question.options.map((opt, i) => {
               const isAns = (i + 1) === question.answer;
               const isUserSel = (i + 1) === userAnswer;
               let styleClass = "text-slate-600";
               if (isAns) styleClass = "text-green-700 font-bold bg-green-50 -mx-2 px-2 rounded";
               else if (isUserSel && !isCorrect) styleClass = "text-red-600 line-through decoration-red-400";

               return (
                 <div key={i} className={`text-sm py-1 flex gap-2 ${styleClass}`}>
                   <span className="w-4 text-center shrink-0">{i + 1}.</span>
                   <span>{opt}</span>
                 </div>
               )
             })}
          </div>
          <div className="mt-4 bg-blue-50 p-3 rounded-lg border border-blue-100">
            <span className="text-xs font-bold text-blue-600 block mb-1">해설</span>
            <p className="text-sm text-slate-700 leading-relaxed">{question.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultView;