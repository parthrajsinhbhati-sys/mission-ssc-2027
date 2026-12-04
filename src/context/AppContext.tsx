import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_FORMULAS } from '../data/formulasAndNotesData';
import { INITIAL_IMP_QUESTIONS, INITIAL_MCQS } from '../data/impAndMcqData';
import { INITIAL_PAPERS } from '../data/papersData';
import { INITIAL_SMART_CHAPTERS } from '../data/smartTextbookData';
import {
  BadgeItem,
  CustomContentStore,
  FormulaCard,
  IMPQuestion,
  MCQQuestion,
  PaperItem,
  SmartTextbookChapter,
  StudentState,
  TestAttempt,
} from '../types';

const STORAGE_KEY = 'mission_ssc_2027_bhagwanpara_v1';

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDateDiffInDays(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00`);
  const b = new Date(`${toISO}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

const DEFAULT_CUSTOM_CONTENT: CustomContentStore = {
  impQuestions: [],
  mcqs: [],
  formulas: [],
  papers: [],
  smartChapters: [],
};

function getInitialState(): StudentState {
  const today = getTodayDateString();
  const fallback: StudentState = {
    studentName: '',
    xp: 25,
    streak: { current: 1, longest: 1, lastActiveDate: today },
    revisedQuestionIds: [],
    bookmarkedFormulaIds: [],
    completedReaderChapterIds: [],
    testHistory: [],
    customContent: DEFAULT_CUSTOM_CONTENT,
    adminPasscode: '2027',
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StudentState>;

    const lastDate = parsed.streak?.lastActiveDate || today;
    const diff = getDateDiffInDays(lastDate, today);
    let currentStreak = parsed.streak?.current ?? 1;
    let longestStreak = parsed.streak?.longest ?? currentStreak;

    if (diff === 1) {
      currentStreak += 1;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else if (diff > 1) {
      currentStreak = 1;
    }

    return {
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      xp: typeof parsed.xp === 'number' ? parsed.xp : 25,
      streak: {
        current: currentStreak,
        longest: Math.max(longestStreak, currentStreak),
        lastActiveDate: today,
      },
      revisedQuestionIds: Array.isArray(parsed.revisedQuestionIds) ? parsed.revisedQuestionIds : [],
      bookmarkedFormulaIds: Array.isArray(parsed.bookmarkedFormulaIds) ? parsed.bookmarkedFormulaIds : [],
      completedReaderChapterIds: Array.isArray(parsed.completedReaderChapterIds) ? parsed.completedReaderChapterIds : [],
      testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : [],
      customContent: {
        impQuestions: Array.isArray(parsed.customContent?.impQuestions) ? parsed.customContent!.impQuestions : [],
        mcqs: Array.isArray(parsed.customContent?.mcqs) ? parsed.customContent!.mcqs : [],
        formulas: Array.isArray(parsed.customContent?.formulas) ? parsed.customContent!.formulas : [],
        papers: Array.isArray(parsed.customContent?.papers) ? parsed.customContent!.papers : [],
        smartChapters: Array.isArray(parsed.customContent?.smartChapters) ? parsed.customContent!.smartChapters : [],
      },
      adminPasscode: typeof parsed.adminPasscode === 'string' && parsed.adminPasscode.length >= 4 ? parsed.adminPasscode : '2027',
    };
  } catch {
    return fallback;
  }
}

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface AppContextValue {
  state: StudentState;
  allIMPQuestions: IMPQuestion[];
  allMCQs: MCQQuestion[];
  allFormulas: FormulaCard[];
  allPapers: PaperItem[];
  allSmartChapters: SmartTextbookChapter[];
  badges: BadgeItem[];
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'error') => void;
  setStudentName: (name: string) => void;
  toggleRevisedIMP: (questionId: string) => void;
  toggleBookmarkFormula: (formulaId: string) => void;
  markReaderChapterCompleted: (chapterId: string) => boolean;
  recordTestAttempt: (attempt: TestAttempt) => void;
  addCustomIMP: (item: Omit<IMPQuestion, 'id' | 'isCustom'>) => void;
  addCustomMCQ: (item: Omit<MCQQuestion, 'id' | 'isCustom'>) => void;
  addCustomFormula: (item: Omit<FormulaCard, 'id' | 'isCustom'>) => void;
  addCustomPaper: (item: Omit<PaperItem, 'id' | 'isCustom'>) => void;
  saveCustomSmartChapter: (item: Omit<SmartTextbookChapter, 'id' | 'isCustom'> & { id?: string }) => void;
  deleteCustomItem: (category: keyof CustomContentStore, id: string) => void;
  updateAdminPasscode: (newCode: string) => void;
  importFullBackup: (jsonText: string) => boolean;
  exportFullBackup: () => string;
  importCustomBank: (jsonText: string, mode: 'merge' | 'replace') => boolean;
  exportCustomBank: () => string;
  resetStudentProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudentState>(() => getInitialState());
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota fallback
    }
  }, [state]);

  const showToast = (text: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const allIMPQuestions = useMemo(
    () => [...state.customContent.impQuestions, ...INITIAL_IMP_QUESTIONS],
    [state.customContent.impQuestions]
  );

  const allMCQs = useMemo(
    () => [...state.customContent.mcqs, ...INITIAL_MCQS],
    [state.customContent.mcqs]
  );

  const allFormulas = useMemo(
    () => [...state.customContent.formulas, ...INITIAL_FORMULAS],
    [state.customContent.formulas]
  );

  const allPapers = useMemo(
    () => [...state.customContent.papers, ...INITIAL_PAPERS],
    [state.customContent.papers]
  );

  // Merge custom Smart Textbook chapters, allowing custom entries to override built-in chapters for the same chapterId
  const allSmartChapters = useMemo(() => {
    const customChapterIds = new Set(state.customContent.smartChapters.map((c) => c.chapterId));
    const nonOverriddenInitial = INITIAL_SMART_CHAPTERS.filter(
      (c) => !customChapterIds.has(c.chapterId)
    );
    return [...state.customContent.smartChapters, ...nonOverriddenInitial];
  }, [state.customContent.smartChapters]);

  const badges = useMemo<BadgeItem[]>(() => {
    const testsCount = state.testHistory.length;
    const mathsHigh = state.testHistory.some((t) => t.subjectId === 'maths' && t.accuracy >= 80);
    const scienceHigh = state.testHistory.some((t) => t.subjectId === 'science' && t.accuracy >= 80);
    const socialHigh = state.testHistory.some((t) => t.subjectId === 'social' && t.accuracy >= 80);
    const englishHigh = state.testHistory.some((t) => t.subjectId === 'english' && t.accuracy >= 80);
    const revisedCount = state.revisedQuestionIds.length;
    const bookmarkCount = state.bookmarkedFormulaIds.length;

    return [
      {
        id: 'first-test',
        title: 'પ્રથમ ટેસ્ટ વિજેતા',
        description: 'તમારી પ્રથમ OMR પ્રેક્ટિસ ટેસ્ટ પૂર્ણ કરો',
        unlocked: testsCount >= 1,
        progressText: `${Math.min(testsCount, 1)}/1 ટેસ્ટ`,
        iconName: 'trophy',
      },
      {
        id: 'streak-7',
        title: '૭ દિવસની સ્ટ્રીક',
        description: 'સતત ૭ દિવસ નિયમિત અભ્યાસ કરો',
        unlocked: state.streak.longest >= 7,
        progressText: `${Math.min(state.streak.longest, 7)}/7 દિવસ`,
        iconName: 'flame',
      },
      {
        id: 'maths-master',
        title: 'બેઝિક ગણિત માસ્ટર',
        description: 'બેઝિક ગણિત ટેસ્ટમાં ૮૦% કે તેથી વધુ ગુણ મેળવો',
        unlocked: mathsHigh,
        progressText: mathsHigh ? 'અનલોક થયેલ' : '૮૦%+ જરૂરી',
        iconName: 'calculator',
      },
      {
        id: 'science-hero',
        title: 'વિજ્ઞાન વીર',
        description: 'વિજ્ઞાન OMR ટેસ્ટમાં ૮૦% કે તેથી વધુ ગુણ મેળવો',
        unlocked: scienceHigh,
        progressText: scienceHigh ? 'અનલોક થયેલ' : '૮૦%+ જરૂરી',
        iconName: 'flask',
      },
      {
        id: 'social-star',
        title: 'સામાજિક વિજ્ઞાન સારથી',
        description: 'સામાજિક વિજ્ઞાન ટેસ્ટમાં ૮૦%+ ચોકસાઈ મેળવો',
        unlocked: socialHigh,
        progressText: socialHigh ? 'અનલોક થયેલ' : '૮૦%+ જરૂરી',
        iconName: 'globe',
      },
      {
        id: 'english-pro',
        title: 'અંગ્રેજી એક્સપર્ટ',
        description: 'અંગ્રેજી ટેસ્ટમાં ૮૦% કે તેથી વધુ ગુણ મેળવો',
        unlocked: englishHigh,
        progressText: englishHigh ? 'અનલોક થયેલ' : '૮૦%+ જરૂરી',
        iconName: 'book',
      },
      {
        id: 'imp-10',
        title: 'IMP રિવિઝન ચેમ્પિયન',
        description: 'ઓછામાં ઓછા ૧૦ IMP પ્રશ્નો યાદ કરો',
        unlocked: revisedCount >= 10,
        progressText: `${Math.min(revisedCount, 10)}/10 પ્રશ્નો`,
        iconName: 'award',
      },
      {
        id: 'formula-5',
        title: 'સૂત્ર સંગ્રાહક',
        description: '૫ અગત્યના સૂત્રો બુકમાર્ક કરો',
        unlocked: bookmarkCount >= 5,
        progressText: `${Math.min(bookmarkCount, 5)}/5 સૂત્રો`,
        iconName: 'bookmark',
      },
    ];
  }, [state]);

  const setStudentName = (name: string) => {
    const clean = name.trim().slice(0, 40);
    setState((prev) => ({ ...prev, studentName: clean }));
    if (clean) {
      showToast(`સ્વાગત છે, ${clean}! તમારી વિગત સાચવાઈ ગઈ છે.`);
    }
  };

  const toggleRevisedIMP = (questionId: string) => {
    setState((prev) => {
      const exists = prev.revisedQuestionIds.includes(questionId);
      const nextRevised = exists
        ? prev.revisedQuestionIds.filter((id) => id !== questionId)
        : [...prev.revisedQuestionIds, questionId];
      return {
        ...prev,
        revisedQuestionIds: nextRevised,
        xp: Math.max(0, prev.xp + (exists ? -10 : 10)),
      };
    });
  };

  const toggleBookmarkFormula = (formulaId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedFormulaIds.includes(formulaId);
      const nextBookmarks = exists
        ? prev.bookmarkedFormulaIds.filter((id) => id !== formulaId)
        : [...prev.bookmarkedFormulaIds, formulaId];
      return {
        ...prev,
        bookmarkedFormulaIds: nextBookmarks,
        xp: Math.max(0, prev.xp + (exists ? 0 : 5)),
      };
    });
  };

  const markReaderChapterCompleted = (chapterId: string): boolean => {
    if (state.completedReaderChapterIds.includes(chapterId)) {
      return false;
    }
    const today = getTodayDateString();
    setState((prev) => {
      if (prev.completedReaderChapterIds.includes(chapterId)) return prev;
      const diff = getDateDiffInDays(prev.streak.lastActiveDate, today);
      let current = prev.streak.current;
      if (diff === 1) current += 1;
      else if (diff > 1) current = 1;

      return {
        ...prev,
        xp: prev.xp + 20,
        streak: {
          current,
          longest: Math.max(prev.streak.longest, current),
          lastActiveDate: today,
        },
        completedReaderChapterIds: [...prev.completedReaderChapterIds, chapterId],
      };
    });
    showToast('શાબાશ! ટોપિક વંચાઈ ગયો — તમને +20 XP મળ્યા.');
    return true;
  };

  const recordTestAttempt = (attempt: TestAttempt) => {
    const earnedXP = Math.max(15, attempt.correctCount * 10 + (attempt.accuracy >= 80 ? 25 : 0));
    const today = getTodayDateString();

    setState((prev) => {
      const diff = getDateDiffInDays(prev.streak.lastActiveDate, today);
      let current = prev.streak.current;
      if (diff === 1) current += 1;
      else if (diff > 1) current = 1;

      return {
        ...prev,
        xp: prev.xp + earnedXP,
        streak: {
          current,
          longest: Math.max(prev.streak.longest, current),
          lastActiveDate: today,
        },
        testHistory: [attempt, ...prev.testHistory],
      };
    });

    showToast(`ટેસ્ટ પૂર્ણ! તમને +${earnedXP} XP મળ્યા.`);
  };

  const addCustomIMP = (item: Omit<IMPQuestion, 'id' | 'isCustom'>) => {
    const created: IMPQuestion = {
      ...item,
      id: `custom-imp-${Date.now()}`,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      customContent: {
        ...prev.customContent,
        impQuestions: [created, ...prev.customContent.impQuestions],
      },
    }));
    showToast('નવો IMP પ્રશ્ન સફળતાપૂર્વક ઉમેરાઈ ગયો.');
  };

  const addCustomMCQ = (item: Omit<MCQQuestion, 'id' | 'isCustom'>) => {
    const created: MCQQuestion = {
      ...item,
      id: `custom-mcq-${Date.now()}`,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      customContent: {
        ...prev.customContent,
        mcqs: [created, ...prev.customContent.mcqs],
      },
    }));
    showToast('નવો MCQ પ્રશ્ન પ્રશ્નબેંકમાં ઉમેરાઈ ગયો.');
  };

  const addCustomFormula = (item: Omit<FormulaCard, 'id' | 'isCustom'>) => {
    const created: FormulaCard = {
      ...item,
      id: `custom-formula-${Date.now()}`,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      customContent: {
        ...prev.customContent,
        formulas: [created, ...prev.customContent.formulas],
      },
    }));
    showToast('નવું સૂત્ર / વન-લાઇનર કાર્ડ ઉમેરાઈ ગયું.');
  };

  const addCustomPaper = (item: Omit<PaperItem, 'id' | 'isCustom'>) => {
    const created: PaperItem = {
      ...item,
      id: `custom-paper-${Date.now()}`,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      customContent: {
        ...prev.customContent,
        papers: [created, ...prev.customContent.papers],
      },
    }));
    showToast('નવું PDF પેપર સફળતાપૂર્વક ઉમેરાઈ ગયું.');
  };

  const saveCustomSmartChapter = (
    item: Omit<SmartTextbookChapter, 'id' | 'isCustom'> & { id?: string }
  ) => {
    const targetId = item.id && item.id.startsWith('custom-smart-')
      ? item.id
      : `custom-smart-${item.chapterId}-${Date.now()}`;
    const saved: SmartTextbookChapter = {
      ...item,
      id: targetId,
      isCustom: true,
    };
    setState((prev) => {
      const existingIndex = prev.customContent.smartChapters.findIndex(
        (c) => c.id === saved.id || c.chapterId === saved.chapterId
      );
      const nextSmartChapters =
        existingIndex >= 0
          ? prev.customContent.smartChapters.map((c, idx) => (idx === existingIndex ? saved : c))
          : [saved, ...prev.customContent.smartChapters];
      return {
        ...prev,
        customContent: {
          ...prev.customContent,
          smartChapters: nextSmartChapters,
        },
      };
    });
    showToast('સ્માર્ટ પાઠ્યપુસ્તક પ્રકરણ સફળતાપૂર્વક સાચવાઈ ગયું.');
  };

  const deleteCustomItem = (category: keyof CustomContentStore, id: string) => {
    setState((prev) => ({
      ...prev,
      customContent: {
        ...prev.customContent,
        [category]: prev.customContent[category].filter((item) => item.id !== id),
      },
    }));
    showToast('પસંદ કરેલી વિગત દૂર કરવામાં આવી.', 'info');
  };

  const updateAdminPasscode = (newCode: string) => {
    const trimmed = newCode.trim();
    if (trimmed.length < 4) {
      showToast('પાસકોડ ઓછામાં ઓછા 4 અંકનો હોવો જોઈએ.', 'error');
      return;
    }
    setState((prev) => ({ ...prev, adminPasscode: trimmed }));
    showToast('શિક્ષક એડમિન પાસકોડ બદલાઈ ગયો.');
  };

  const exportFullBackup = () => JSON.stringify(state, null, 2);

  const importFullBackup = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<StudentState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState((prev) => ({
        ...prev,
        studentName: typeof parsed.studentName === 'string' ? parsed.studentName : prev.studentName,
        xp: typeof parsed.xp === 'number' ? parsed.xp : prev.xp,
        streak: parsed.streak ?? prev.streak,
        revisedQuestionIds: Array.isArray(parsed.revisedQuestionIds) ? parsed.revisedQuestionIds : prev.revisedQuestionIds,
        bookmarkedFormulaIds: Array.isArray(parsed.bookmarkedFormulaIds) ? parsed.bookmarkedFormulaIds : prev.bookmarkedFormulaIds,
        completedReaderChapterIds: Array.isArray(parsed.completedReaderChapterIds) ? parsed.completedReaderChapterIds : prev.completedReaderChapterIds,
        testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : prev.testHistory,
        customContent: parsed.customContent ? {
          impQuestions: Array.isArray(parsed.customContent.impQuestions) ? parsed.customContent.impQuestions : [],
          mcqs: Array.isArray(parsed.customContent.mcqs) ? parsed.customContent.mcqs : [],
          formulas: Array.isArray(parsed.customContent.formulas) ? parsed.customContent.formulas : [],
          papers: Array.isArray(parsed.customContent.papers) ? parsed.customContent.papers : [],
          smartChapters: Array.isArray(parsed.customContent.smartChapters) ? parsed.customContent.smartChapters : [],
        } : prev.customContent,
      }));
      showToast('તમારો સંપૂર્ણ ડેટા સફળતાપૂર્વક રિસ્ટોર થઈ ગયો!');
      return true;
    } catch {
      showToast('અમાન્ય JSON ફાઇલ છે. કૃપા કરીને સાચી બેકઅપ ફાઇલ પસંદ કરો.', 'error');
      return false;
    }
  };

  const exportCustomBank = () => JSON.stringify(state.customContent, null, 2);

  const importCustomBank = (jsonText: string, mode: 'merge' | 'replace'): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<CustomContentStore>;
      if (!parsed || typeof parsed !== 'object') return false;
      const incoming: CustomContentStore = {
        impQuestions: Array.isArray(parsed.impQuestions) ? parsed.impQuestions : [],
        mcqs: Array.isArray(parsed.mcqs) ? parsed.mcqs : [],
        formulas: Array.isArray(parsed.formulas) ? parsed.formulas : [],
        papers: Array.isArray(parsed.papers) ? parsed.papers : [],
        smartChapters: Array.isArray(parsed.smartChapters) ? parsed.smartChapters : [],
      };
      setState((prev) => ({
        ...prev,
        customContent:
          mode === 'replace'
            ? incoming
            : {
                impQuestions: [...incoming.impQuestions, ...prev.customContent.impQuestions],
                mcqs: [...incoming.mcqs, ...prev.customContent.mcqs],
                formulas: [...incoming.formulas, ...prev.customContent.formulas],
                papers: [...incoming.papers, ...prev.customContent.papers],
                smartChapters: [
                  ...incoming.smartChapters,
                  ...prev.customContent.smartChapters.filter(
                    (existing) => !incoming.smartChapters.some((inc) => inc.chapterId === existing.chapterId)
                  ),
                ],
              },
      }));
      showToast('કસ્ટમ પ્રશ્નબેંક અને સ્માર્ટ પાઠ્યપુસ્તક સફળતાપૂર્વક ઇમ્પોર્ટ થઈ ગયું!');
      return true;
    } catch {
      showToast('પ્રશ્નબેંક JSON અમાન્ય છે.', 'error');
      return false;
    }
  };

  const resetStudentProgress = () => {
    const today = getTodayDateString();
    setState((prev) => ({
      ...prev,
      xp: 25,
      streak: { current: 1, longest: 1, lastActiveDate: today },
      revisedQuestionIds: [],
      bookmarkedFormulaIds: [],
      completedReaderChapterIds: [],
      testHistory: [],
    }));
    showToast('અભ્યાસની પ્રગતિ રીસેટ કરવામાં આવી છે.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        state,
        allIMPQuestions,
        allMCQs,
        allFormulas,
        allPapers,
        allSmartChapters,
        badges,
        toast,
        showToast,
        setStudentName,
        toggleRevisedIMP,
        toggleBookmarkFormula,
        markReaderChapterCompleted,
        recordTestAttempt,
        addCustomIMP,
        addCustomMCQ,
        addCustomFormula,
        addCustomPaper,
        saveCustomSmartChapter,
        deleteCustomItem,
        updateAdminPasscode,
        importFullBackup,
        exportFullBackup,
        importCustomBank,
        exportCustomBank,
        resetStudentProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
