import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import QuizView from './components/QuizView';
import ResultView from './components/ResultView';
import ReviewView from './components/ReviewView';
import CategorySelector from './components/CategorySelector';
import { getQuestionsByCategory } from './services/questionData';
import { TestResult, AppScreen, QuizCategory } from './types';

// Helper to generate dynamic storage keys
const getStorageKeys = (category: QuizCategory | null) => {
  const suffix = category || 'LIFE'; // default to LIFE if null, though null shouldn't save
  return {
    HISTORY: `bankdiary_history_${suffix}`,
    WRONG: `bankdiary_wrong_${suffix}`
  };
};

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('selection');
  const [category, setCategory] = useState<QuizCategory | null>(null);
  
  const [testHistory, setTestHistory] = useState<TestResult[]>([]);
  const [wrongQuestionIds, setWrongQuestionIds] = useState<number[]>([]);
  
  const [currentResult, setCurrentResult] = useState<TestResult | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);

  // Load data when category changes
  useEffect(() => {
    if (!category) return;

    const { HISTORY, WRONG } = getStorageKeys(category);
    const savedHistory = localStorage.getItem(HISTORY);
    const savedWrongIds = localStorage.getItem(WRONG);
    
    setTestHistory(savedHistory ? JSON.parse(savedHistory) : []);
    setWrongQuestionIds(savedWrongIds ? JSON.parse(savedWrongIds) : []);
  }, [category]);

  // Save data whenever it changes
  useEffect(() => {
    if (!category) return;
    const { HISTORY } = getStorageKeys(category);
    localStorage.setItem(HISTORY, JSON.stringify(testHistory));
  }, [testHistory, category]);

  useEffect(() => {
    if (!category) return;
    const { WRONG } = getStorageKeys(category);
    localStorage.setItem(WRONG, JSON.stringify(wrongQuestionIds));
  }, [wrongQuestionIds, category]);

  const handleSelectCategory = (cat: QuizCategory) => {
    setCategory(cat);
    setCurrentScreen('dashboard');
  };

  const handleChangeCategory = () => {
    setCategory(null);
    setCurrentScreen('selection');
    setTestHistory([]);
    setWrongQuestionIds([]);
  };

  const handleStartQuiz = useCallback(() => {
    if (!category) return;
    const allQuestions = getQuestionsByCategory(category);
    // Shuffle and take 10 questions
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);
    
    setQuizQuestions(selected);
    setUserAnswers({});
    setCurrentResult(null);
    setCurrentScreen('quiz');
  }, [category]);

  const handleQuizFinish = (answers: Record<number, number>) => {
    let correctCount = 0;
    const newWrongIds: number[] = [];

    quizQuestions.forEach(q => {
      const userAnswer = answers[q.id];
      if (userAnswer === q.answer) {
        correctCount++;
      } else {
        newWrongIds.push(q.id);
      }
    });

    const result: TestResult = {
      date: new Date().toISOString(),
      score: (correctCount / quizQuestions.length) * 100,
      totalQuestions: quizQuestions.length,
      correctCount,
      wrongQuestions: newWrongIds
    };

    // Update history
    setTestHistory(prev => [...prev, result]);
    
    // Update wrong questions
    setWrongQuestionIds(prev => {
      const combined = new Set([...prev, ...newWrongIds]);
      return Array.from(combined);
    });

    setCurrentResult(result);
    setUserAnswers(answers);
    setCurrentScreen('result');
  };

  const handleRemoveFromWrongNote = (id: number) => {
    setWrongQuestionIds(prev => prev.filter(qid => qid !== id));
  };

  const renderScreen = () => {
    if (!category && currentScreen !== 'selection') {
      setCurrentScreen('selection');
      return null;
    }

    const allQuestions = category ? getQuestionsByCategory(category) : [];

    switch (currentScreen) {
      case 'selection':
        return <CategorySelector onSelect={handleSelectCategory} />;
      case 'dashboard':
        return (
          <Dashboard 
            onStartQuiz={handleStartQuiz} 
            onReview={() => setCurrentScreen('review')}
            history={testHistory}
            wrongCount={wrongQuestionIds.length}
          />
        );
      case 'quiz':
        return (
          <QuizView 
            questions={quizQuestions} 
            onFinish={handleQuizFinish} 
          />
        );
      case 'result':
        return currentResult ? (
          <ResultView 
            result={currentResult}
            questions={quizQuestions}
            userAnswers={userAnswers}
            onRetry={handleStartQuiz}
            onGoHome={() => setCurrentScreen('dashboard')}
          />
        ) : null;
      case 'review':
        const wrongQs = allQuestions.filter(q => wrongQuestionIds.includes(q.id));
        return (
          <ReviewView 
            wrongQuestions={wrongQs}
            onRemoveFromNote={handleRemoveFromWrongNote}
          />
        );
      default:
        return <div>Page Not Found</div>;
    }
  };

  return (
    <Layout 
      currentScreen={currentScreen} 
      category={category}
      onNavigate={(screen) => setCurrentScreen(screen)}
      onChangeCategory={handleChangeCategory}
    >
      {renderScreen()}
    </Layout>
  );
};

export default App;