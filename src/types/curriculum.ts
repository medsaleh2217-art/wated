export type TrackId = 'html' | 'css' | 'javascript';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  codeSnippet?: string;
}

export interface LessonCodeExample {
  html?: string;
  css?: string;
  js?: string;
}

export interface Lesson {
  id: string;
  trackId: TrackId;
  order: number;
  title: string;
  englishTitle: string;
  subtitle: string;
  description: string;
  realWorldAnalogy: string;
  keyTakeaways: string[];
  animationType: string;
  codeExample: LessonCodeExample;
  quizzes: QuizQuestion[];
  estimatedMinutes: number;
}

export interface Track {
  id: TrackId;
  name: string;
  englishName: string;
  badge: string;
  tagline: string;
  description: string;
  themeColor: {
    primary: string;
    bg: string;
    border: string;
    text: string;
    glow: string;
  };
  iconName: string;
  lessons: Lesson[];
}

export interface UserProgress {
  completedLessonIds: string[];
  quizScores: Record<string, { score: number; total: number; passed: boolean; completedAt: string }>;
  xp: number;
  bookmarkedLessonIds: string[];
}
