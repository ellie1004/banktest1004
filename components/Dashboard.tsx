import React, { useMemo } from 'react';
import { Play, BarChart3, AlertCircle, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TestResult } from '../types';

interface DashboardProps {
  onStartQuiz: () => void;
  onReview: () => void;
  history: TestResult[];
  wrongCount: number;
}

const Dashboard: React.FC<DashboardProps> = ({ onStartQuiz, onReview, history, wrongCount }) => {
  
  const lastResult = history.length > 0 ? history[history.length - 1] : null;
  const averageScore = useMemo(() => {
    if (history.length === 0) return 0;
    const sum = history.reduce((acc, curr) => acc + curr.score, 0);
    return Math.round(sum / history.length);
  }, [history]);

  const chartData = history.map((h, idx) => ({
    name: `${idx + 1}회`,
    score: h.score,
  })).slice(-5); // Show last 5 attempts

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">안녕하세요, 예비 설계사님!</h2>
        <p className="text-slate-500 mb-6">오늘도 합격을 위해 힘차게 달려볼까요?</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={onStartQuiz}
            className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Play fill="currentColor" size={20} />
            </div>
            <div className="text-left">
              <div className="font-bold text-lg">실전 모의고사 시작</div>
              <div className="text-blue-100 text-xs">총 10문제 / 제한시간 10분</div>
            </div>
          </button>

          <button 
            onClick={onReview}
            className="flex items-center justify-center gap-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-4 px-6 rounded-xl transition-all"
          >
             <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
              <AlertCircle size={20} />
            </div>
            <div className="text-left">
              <div className="font-bold text-lg">오답노트 복습하기</div>
              <div className="text-slate-500 text-xs">
                {wrongCount > 0 ? `${wrongCount}개의 복습할 문제가 있습니다` : '복습할 문제가 없습니다'}
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-slate-500 text-xs font-medium mb-1">총 응시 횟수</div>
          <div className="text-2xl font-bold text-slate-800">{history.length}회</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-slate-500 text-xs font-medium mb-1">평균 점수</div>
          <div className="text-2xl font-bold text-blue-600">{averageScore}점</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-slate-500 text-xs font-medium mb-1">최근 점수</div>
          <div className="text-2xl font-bold text-slate-800">{lastResult ? `${lastResult.score}점` : '-'}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <div className="text-slate-500 text-xs font-medium mb-1">합격 가능성</div>
          <div className={`text-2xl font-bold ${averageScore >= 60 ? 'text-green-600' : 'text-orange-500'}`}>
            {averageScore >= 60 ? '유력' : '노력'}
          </div>
        </div>
      </div>

      {/* Chart Section */}
      {history.length > 0 && (
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
              <BarChart3 className="text-blue-500" size={20} />
              성적 변화 추이
            </h3>
            <span className="text-xs text-slate-400">최근 5회</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}
    </div>
  );
};

export default Dashboard;