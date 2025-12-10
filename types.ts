export type QuizCategory = 'LIFE' | 'NON_LIFE';

export enum ExamType {
  // Life Insurance Types
  COMMON = '공통',
  LIFE = '생명보험',
  THIRD_LIFE = '제3보험(생명)',
  
  // Non-Life Insurance Types
  FIRE = '화재/특종',
  AUTO = '자동차',
  LONG_TERM = '장기',
  PENSION = '연금/퇴직',
  THIRD_NONLIFE = '제3보험(손해)',
  ETHICS = '모집종사자 윤리/법규'
}

export interface Question {
  id: number;
  type: ExamType;
  question: string;
  options: string[];
  answer: number; // 1-based index
  explanation: string;
  source: string; // e.g., "4월 1회"
}

export interface TestResult {
  date: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongQuestions: number[]; // IDs of wrong questions
}

export type AppScreen = 'selection' | 'dashboard' | 'quiz' | 'result' | 'review';