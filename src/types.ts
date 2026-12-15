export type SubjectId = 'maths' | 'science' | 'social' | 'english';

export type NavTab = 'home' | 'subjects' | 'test' | 'analytics' | 'profile';

export type SubjectSubTab = 'reader' | 'imp' | 'mcq' | 'formulas' | 'notes' | 'model' | 'pyq';

export type ReaderTheme = 'light' | 'sepia' | 'dark';
export type ReaderFontFamily = 'hind' | 'noto';

export interface SmartHighlightBox {
  title: string;
  content: string;
  tone: 'blue' | 'amber';
}

export interface SmartStepItem {
  label?: string;
  detail: string;
  formula?: string;
}

export interface SmartWorkedExample {
  title: string;
  problem: string;
  steps: SmartStepItem[];
  finalAnswer: string;
}

export interface SmartChapterSection {
  id: string;
  title: string;
  /** Short crisp paragraphs; supports **bold keyword** syntax */
  paragraphs: string[];
  highlightBox?: SmartHighlightBox;
  boardImpPoints?: string[];
  workedExample?: SmartWorkedExample;
}

export interface SmartTextbookChapter {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sections: SmartChapterSection[];
  quickCheck?: {
    question: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
  };
  isCustom?: boolean;
}

export interface Chapter {
  id: string;
  subjectId: SubjectId;
  number: number;
  title: string;
  weightageMarks: number;
  shortSummary: string;
}

export type SectionASubTab = 'mcq' | 'blanks' | 'tf' | 'oneword' | 'match';

export interface IMPQuestion {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  marks: 2 | 3 | 4;
  question: string;
  answer: string;
  boardTag?: string;
  isExtra?: boolean;
  isCustom?: boolean;
}

export interface MCQQuestion {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  isCustom?: boolean;
}

export interface BlankQuestion {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  prompt: string; // Contains ______ for blank
  options: [string, string] | [string, string, string];
  answer: string;
  explanation?: string;
}

export interface TrueFalseQuestion {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface OneWordQuestion {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  question: string;
  answer: string;
  hint?: string;
}

export interface MatchPairItem {
  id: string;
  left: string;
  right: string;
}

export interface MatchPairSet {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  pairs: MatchPairItem[];
}

export interface FormulaCard {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  formula: string;
  note: string;
  isCustom?: boolean;
}

export interface MindMapNode {
  id: string;
  label: string;
  detail?: string;
  children?: MindMapNode[];
}

export interface ChapterNote {
  chapterId: string;
  subjectId: SubjectId;
  bulletPoints: string[];
  keyTerms: { term: string; meaning: string }[];
  mindMap: MindMapNode;
}

export interface PaperQuestionItem {
  number?: number;
  question: string;
  options?: string[];
  subGroup?: string;
  chapterRef?: string;
  solution?: string;
}

export interface PaperSection {
  sectionName: string; // e.g., "વિભાગ A (24 ગુણ)"
  marksInfo: string;   // e.g., "પ્રશ્ન 1 થી 24 (દરેકનો 1 ગુણ)"
  questions: (string | PaperQuestionItem)[];
}

export interface PaperItem {
  id: string;
  type: 'model' | 'pyq';
  subjectId: SubjectId;
  title: string;
  shortLabel?: string;
  examSession?: string;
  paperCode?: string;
  year: number;
  sortOrder?: number;
  totalMarks: number;
  durationMinutes: number;
  pdfUrl?: string;
  sections?: PaperSection[];
  isCustom?: boolean;
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  code: string;
  subtitle: string;
  tag?: string;
  accentHex: string;
  softBgHex: string;
}

export interface ChapterAttemptStat {
  chapterId: string;
  subjectId: SubjectId;
  total: number;
  correct: number;
}

export interface TestAttempt {
  id: string;
  dateISO: string;
  subjectId: SubjectId | 'mixed';
  title: string;
  totalQuestions: number;
  correctCount: number;
  accuracy: number;
  durationSeconds: number;
  chapterStats: ChapterAttemptStat[];
}

export interface CustomContentStore {
  impQuestions: IMPQuestion[];
  mcqs: MCQQuestion[];
  formulas: FormulaCard[];
  papers: PaperItem[];
  smartChapters: SmartTextbookChapter[];
}

export interface StreakData {
  current: number;
  longest: number;
  lastActiveDate: string; // YYYY-MM-DD
}

export interface StudentState {
  studentName: string;
  xp: number;
  streak: StreakData;
  revisedQuestionIds: string[];
  bookmarkedFormulaIds: string[];
  completedReaderChapterIds: string[];
  testHistory: TestAttempt[];
  customContent: CustomContentStore;
  adminPasscode: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressText: string;
  iconName: 'trophy' | 'flame' | 'calculator' | 'flask' | 'globe' | 'book' | 'bookmark' | 'award';
}

export interface ActiveTestConfig {
  title: string;
  subjectId: SubjectId | 'mixed';
  questions: MCQQuestion[];
  timeLimitMinutes: number;
}
