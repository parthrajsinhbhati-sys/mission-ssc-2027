import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Lightbulb,
  Maximize2,
  Minimize2,
  Moon,
  Play,
  Sparkles,
  Sun,
  FileText,
  ListChecks,
  HelpCircle,
} from 'lucide-react';
import { CHAPTERS, SUBJECTS } from '../data/subjects';
import { useApp } from '../context/AppContext';
import {
  ReaderFontFamily,
  ReaderTheme,
  SmartTextbookChapter,
  SubjectId,
} from '../types';

interface SmartTextbookReaderProps {
  subjectId: SubjectId;
  onStartChapterMCQ?: (chapterId: string) => void;
}

const PREFS_STORAGE_KEY = 'mission_ssc_smart_reader_prefs_v1';
const FONT_SIZES = [15, 16, 18, 20, 22] as const;

interface ReaderPrefs {
  theme: ReaderTheme;
  fontSizeIndex: number;
  fontFamily: ReaderFontFamily;
}

function loadReaderPrefs(): ReaderPrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { theme: 'light', fontSizeIndex: 1, fontFamily: 'hind' };
    const parsed = JSON.parse(raw) as Partial<ReaderPrefs>;
    return {
      theme:
        parsed.theme === 'sepia' || parsed.theme === 'dark' || parsed.theme === 'light'
          ? parsed.theme
          : 'light',
      fontSizeIndex:
        typeof parsed.fontSizeIndex === 'number' &&
        parsed.fontSizeIndex >= 0 &&
        parsed.fontSizeIndex < FONT_SIZES.length
          ? parsed.fontSizeIndex
          : 1,
      fontFamily: parsed.fontFamily === 'noto' ? 'noto' : 'hind',
    };
  } catch {
    return { theme: 'light', fontSizeIndex: 1, fontFamily: 'hind' };
  }
}

/**
 * Safely renders **bold keywords** in Gujarati/English paragraphs without raw HTML injection.
 */
function renderFormattedParagraph(text: string, strongClassName: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className={strongClassName}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

const THEME_STYLES: Record<
  ReaderTheme,
  {
    shellBg: string;
    toolbarBg: string;
    toolbarBorder: string;
    cardBg: string;
    cardBorder: string;
    subSurfaceBg: string;
    headingText: string;
    bodyText: string;
    mutedText: string;
    strongText: string;
    divider: string;
    highlightBlueBg: string;
    highlightBlueBorder: string;
    highlightBlueTitle: string;
    highlightBlueText: string;
    highlightAmberBg: string;
    highlightAmberBorder: string;
    highlightAmberTitle: string;
    highlightAmberText: string;
    impBoxBg: string;
    impBoxBorder: string;
    impBadgeBg: string;
    impText: string;
    stepNumBg: string;
    formulaBg: string;
    formulaText: string;
    answerBg: string;
    answerText: string;
    controlTrack: string;
    controlActive: string;
    controlInactive: string;
    selectBg: string;
  }
> = {
  light: {
    shellBg: 'bg-white',
    toolbarBg: 'bg-white/95',
    toolbarBorder: 'border-slate-200',
    cardBg: 'bg-white',
    cardBorder: 'border-slate-200',
    subSurfaceBg: 'bg-[#F8FAFC]',
    headingText: 'text-[#0F172A]',
    bodyText: 'text-[#1E293B]',
    mutedText: 'text-[#64748B]',
    strongText: 'font-bold text-[#0F172A]',
    divider: 'border-slate-100',
    highlightBlueBg: 'bg-[#EFF6FF]',
    highlightBlueBorder: 'border-[#BFDBFE]',
    highlightBlueTitle: 'text-[#1D4ED8]',
    highlightBlueText: 'text-[#1E3A8A]',
    highlightAmberBg: 'bg-[#FFFBEB]',
    highlightAmberBorder: 'border-[#FDE68A]',
    highlightAmberTitle: 'text-[#B45309]',
    highlightAmberText: 'text-[#78350F]',
    impBoxBg: 'bg-[#FFF7ED]',
    impBoxBorder: 'border-[#FED7AA]',
    impBadgeBg: 'bg-[#DC2626] text-white',
    impText: 'text-[#7C2D12]',
    stepNumBg: 'bg-[#1D4ED8] text-white',
    formulaBg: 'bg-white border border-slate-200',
    formulaText: 'text-[#0F172A]',
    answerBg: 'bg-emerald-50 border border-emerald-200',
    answerText: 'text-emerald-900',
    controlTrack: 'bg-slate-100',
    controlActive: 'bg-white text-[#1D4ED8] shadow-xs',
    controlInactive: 'text-[#475569] hover:text-[#0F172A]',
    selectBg: 'bg-[#F8FAFC] border-slate-200 text-[#0F172A]',
  },
  sepia: {
    shellBg: 'bg-[#FDF6E3]',
    toolbarBg: 'bg-[#FDF6E3]/95',
    toolbarBorder: 'border-[#E6D8B8]',
    cardBg: 'bg-[#FAF0D7]',
    cardBorder: 'border-[#E6D8B8]',
    subSurfaceBg: 'bg-[#F5E8C7]',
    headingText: 'text-[#2D2216]',
    bodyText: 'text-[#3D2F1F]',
    mutedText: 'text-[#7A654A]',
    strongText: 'font-bold text-[#24190E]',
    divider: 'border-[#E9DCB9]',
    highlightBlueBg: 'bg-[#EDF3F7]',
    highlightBlueBorder: 'border-[#C5D8E8]',
    highlightBlueTitle: 'text-[#1E4E79]',
    highlightBlueText: 'text-[#1D3B56]',
    highlightAmberBg: 'bg-[#FBF0CC]',
    highlightAmberBorder: 'border-[#E6CB7C]',
    highlightAmberTitle: 'text-[#92400E]',
    highlightAmberText: 'text-[#5C3409]',
    impBoxBg: 'bg-[#FCECE2]',
    impBoxBorder: 'border-[#ECC2A8]',
    impBadgeBg: 'bg-[#C2410C] text-white',
    impText: 'text-[#5B210B]',
    stepNumBg: 'bg-[#8B4513] text-[#FDF6E3]',
    formulaBg: 'bg-[#FDF6E3] border border-[#DFCEAA]',
    formulaText: 'text-[#2D2216]',
    answerBg: 'bg-[#EAF3E5] border border-[#C1D9B5]',
    answerText: 'text-[#1E4620]',
    controlTrack: 'bg-[#EFE3C2]',
    controlActive: 'bg-[#FDF6E3] text-[#78350F] shadow-xs',
    controlInactive: 'text-[#6B563C] hover:text-[#2D2216]',
    selectBg: 'bg-[#FAF0D7] border-[#DFCEAA] text-[#2D2216]',
  },
  dark: {
    shellBg: 'bg-[#0F172A]',
    toolbarBg: 'bg-[#0F172A]/95',
    toolbarBorder: 'border-slate-800',
    cardBg: 'bg-[#1E293B]',
    cardBorder: 'border-slate-700/80',
    subSurfaceBg: 'bg-[#0F172A]/80',
    headingText: 'text-slate-100',
    bodyText: 'text-slate-200 tracking-[0.01em]',
    mutedText: 'text-slate-400',
    strongText: 'font-bold text-white',
    divider: 'border-slate-700/70',
    highlightBlueBg: 'bg-[#172554]/60',
    highlightBlueBorder: 'border-[#1E40AF]/80',
    highlightBlueTitle: 'text-blue-300',
    highlightBlueText: 'text-blue-100',
    highlightAmberBg: 'bg-[#451A03]/55',
    highlightAmberBorder: 'border-[#B45309]/70',
    highlightAmberTitle: 'text-amber-300',
    highlightAmberText: 'text-amber-100',
    impBoxBg: 'bg-[#431407]/60',
    impBoxBorder: 'border-[#C2410C]/70',
    impBadgeBg: 'bg-[#EA580C] text-white',
    impText: 'text-orange-100',
    stepNumBg: 'bg-blue-600 text-white',
    formulaBg: 'bg-[#0F172A] border border-slate-700',
    formulaText: 'text-blue-200',
    answerBg: 'bg-emerald-950/70 border border-emerald-800',
    answerText: 'text-emerald-200',
    controlTrack: 'bg-slate-800',
    controlActive: 'bg-slate-700 text-white shadow-xs',
    controlInactive: 'text-slate-400 hover:text-slate-100',
    selectBg: 'bg-[#1E293B] border-slate-700 text-slate-100',
  },
};

export const SmartTextbookReader: React.FC<SmartTextbookReaderProps> = ({
  subjectId,
  onStartChapterMCQ,
}) => {
  const { state, allSmartChapters, markReaderChapterCompleted } = useApp();

  const [prefs, setPrefs] = useState<ReaderPrefs>(() => loadReaderPrefs());
  const [focusMode, setFocusMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [collapsedSectionIds, setCollapsedSectionIds] = useState<string[]>([]);
  const [quickCheckChoice, setQuickCheckChoice] = useState<number | null>(null);

  const articleRef = useRef<HTMLDivElement>(null);
  const focusContainerRef = useRef<HTMLDivElement>(null);

  const subjectInfo = SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0];
  const subjectChapters = useMemo(
    () => CHAPTERS.filter((c) => c.subjectId === subjectId),
    [subjectId]
  );

  const smartMapByChapterId = useMemo(() => {
    const map = new Map<string, SmartTextbookChapter>();
    for (const ch of allSmartChapters) {
      if (ch.subjectId === subjectId) {
        map.set(ch.chapterId, ch);
      }
    }
    return map;
  }, [allSmartChapters, subjectId]);

  // Default to the first chapter in this subject that has Smart Reader content
  const defaultChapterId = useMemo(() => {
    const firstWithContent = subjectChapters.find((c) => smartMapByChapterId.has(c.id));
    return firstWithContent?.id || subjectChapters[0]?.id || '';
  }, [subjectChapters, smartMapByChapterId]);

  const [selectedChapterId, setSelectedChapterId] = useState<string>(defaultChapterId);

  // Sync selected chapter when subject changes
  useEffect(() => {
    setSelectedChapterId(defaultChapterId);
    setCollapsedSectionIds([]);
    setQuickCheckChoice(null);
    setScrollProgress(0);
  }, [defaultChapterId, subjectId]);

  // Persist reader preferences
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  // Lock body scroll in fullscreen Focus Mode
  useEffect(() => {
    if (!focusMode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [focusMode]);

  const activeChapterMeta =
    subjectChapters.find((c) => c.id === selectedChapterId) || subjectChapters[0];
  const activeSmartChapter = activeChapterMeta
    ? smartMapByChapterId.get(activeChapterMeta.id) || null
    : null;

  // Reading scroll progress tracker (works in both normal page scroll & Focus Mode container scroll)
  useEffect(() => {
    if (!activeSmartChapter) {
      setScrollProgress(0);
      return;
    }

    const computeInlineProgress = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const totalScrollable = Math.max(1, el.offsetHeight - viewportH * 0.55);
      const passed = Math.max(0, 120 - rect.top);
      const pct = Math.min(1, Math.max(0, passed / totalScrollable));
      setScrollProgress(pct);
    };

    const computeFocusProgress = () => {
      const container = focusContainerRef.current;
      if (!container) return;
      const maxScroll = Math.max(1, container.scrollHeight - container.clientHeight);
      const pct = Math.min(1, Math.max(0, container.scrollTop / maxScroll));
      setScrollProgress(pct);
    };

    if (focusMode) {
      const container = focusContainerRef.current;
      computeFocusProgress();
      container?.addEventListener('scroll', computeFocusProgress, { passive: true });
      return () => container?.removeEventListener('scroll', computeFocusProgress);
    } else {
      computeInlineProgress();
      window.addEventListener('scroll', computeInlineProgress, { passive: true });
      window.addEventListener('resize', computeInlineProgress, { passive: true });
      return () => {
        window.removeEventListener('scroll', computeInlineProgress);
        window.removeEventListener('resize', computeInlineProgress);
      };
    }
  }, [focusMode, activeSmartChapter, collapsedSectionIds]);

  const t = THEME_STYLES[prefs.theme];
  const currentFontSize = FONT_SIZES[prefs.fontSizeIndex];
  const fontFamilyClass = prefs.fontFamily === 'hind' ? 'font-reader-hind' : 'font-reader-noto';

  const isCompleted = activeSmartChapter
    ? state.completedReaderChapterIds.includes(activeSmartChapter.chapterId)
    : false;

  const toggleSection = (secId: string) => {
    setCollapsedSectionIds((prev) =>
      prev.includes(secId) ? prev.filter((id) => id !== secId) : [...prev, secId]
    );
  };

  const allExpanded =
    activeSmartChapter !== null &&
    activeSmartChapter.sections.every((s) => !collapsedSectionIds.includes(s.id));

  const toggleAllSections = () => {
    if (!activeSmartChapter) return;
    if (allExpanded) {
      setCollapsedSectionIds(activeSmartChapter.sections.map((s) => s.id));
    } else {
      setCollapsedSectionIds([]);
    }
  };

  const adjustFontSize = (delta: -1 | 1) => {
    setPrefs((prev) => ({
      ...prev,
      fontSizeIndex: Math.min(FONT_SIZES.length - 1, Math.max(0, prev.fontSizeIndex + delta)),
    }));
  };

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setCollapsedSectionIds([]);
    setQuickCheckChoice(null);
    setScrollProgress(0);
    if (focusMode && focusContainerRef.current) {
      focusContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCompleteTopic = () => {
    if (!activeSmartChapter) return;
    markReaderChapterCompleted(activeSmartChapter.chapterId);
  };

  const progressPercent = Math.round(scrollProgress * 100);

  const readerContent = (
    <div
      className={`${t.shellBg} ${fontFamilyClass} transition-colors duration-200 ${
        focusMode
          ? 'min-h-full'
          : `rounded-2xl border ${t.cardBorder} overflow-clip`
      }`}
    >
      {/* 1. STICKY READING CONTROLS TOOLBAR + TOP READING PROGRESS BAR */}
      <div
        className={`sticky ${
          focusMode ? 'top-0 z-30' : 'top-14 sm:top-16 z-20'
        } ${t.toolbarBg} backdrop-blur-md border-b ${t.toolbarBorder}`}
      >
        <div className="max-w-3xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
          {/* Font Size Controls (A- / A+) & Font Family */}
          <div className="flex items-center gap-1.5">
            <div className={`inline-flex items-center p-0.5 rounded-xl ${t.controlTrack}`}>
              <button
                type="button"
                onClick={() => adjustFontSize(-1)}
                disabled={prefs.fontSizeIndex === 0}
                aria-label="અક્ષર નાના કરો"
                title="અક્ષર નાના કરો"
                className={`min-h-[36px] min-w-[38px] px-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap ${t.controlInactive}`}
              >
                A-
              </button>
              <span
                className={`px-1.5 text-[11px] font-mono tabular-nums font-semibold ${t.mutedText}`}
                aria-label="અક્ષરનું માપ"
              >
                {currentFontSize}px
              </span>
              <button
                type="button"
                onClick={() => adjustFontSize(1)}
                disabled={prefs.fontSizeIndex === FONT_SIZES.length - 1}
                aria-label="અક્ષર મોટા કરો"
                title="અક્ષર મોટા કરો"
                className={`min-h-[36px] min-w-[38px] px-2 rounded-lg text-sm font-extrabold transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap ${t.controlInactive}`}
              >
                A+
              </button>
            </div>

            {/* Font Family Switcher (Hind Vadodara / Noto Sans Gujarati) */}
            <button
              type="button"
              onClick={() =>
                setPrefs((prev) => ({
                  ...prev,
                  fontFamily: prev.fontFamily === 'hind' ? 'noto' : 'hind',
                }))
              }
              title="ગુજરાતી ફોન્ટ બદલો (Hind Vadodara / Noto Sans Gujarati)"
              className={`min-h-[38px] px-2.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${t.controlTrack} ${t.headingText}`}
            >
              {prefs.fontFamily === 'hind' ? 'Hind' : 'Noto'}
            </button>
          </div>

          {/* 3-Theme Reading Mode Switcher (લાઇટ / સેપિયા / ડાર્ક) + Focus Toggle */}
          <div className="flex items-center gap-1.5">
            <div
              role="group"
              aria-label="વાંચન થીમ પસંદ કરો"
              className={`inline-flex items-center p-0.5 rounded-xl ${t.controlTrack}`}
            >
              {(
                [
                  { id: 'light' as const, label: 'લાઇટ', Icon: Sun },
                  { id: 'sepia' as const, label: 'સેપિયા', Icon: FileText },
                  { id: 'dark' as const, label: 'ડાર્ક', Icon: Moon },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = prefs.theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPrefs((prev) => ({ ...prev, theme: id }))}
                    aria-pressed={active}
                    className={`min-h-[36px] px-2.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active ? t.controlActive : t.controlInactive
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setFocusMode((v) => !v)}
              aria-label={focusMode ? 'ફોકસ મોડ બંધ કરો' : 'ફોકસ રીડિંગ મોડ'}
              title={focusMode ? 'ફોકસ મોડ બંધ કરો' : 'ડિસ્ટ્રેક્શન-ફ્રી ફોકસ મોડ'}
              className={`min-h-[38px] min-w-[38px] px-2.5 rounded-xl flex items-center justify-center gap-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${t.controlTrack} ${t.headingText}`}
            >
              {focusMode ? (
                <>
                  <Minimize2 className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">બહાર નીકળો</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">ફોકસ</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Scroll Reading Progress Bar */}
        <div className="relative h-1 w-full bg-slate-200/50 dark:bg-slate-800/80 overflow-hidden">
          <div
            className="h-full w-full origin-left bg-[#1D4ED8] transition-transform duration-100 ease-out"
            style={{
              transform: `scaleX(${scrollProgress})`,
              backgroundColor: prefs.theme === 'sepia' ? '#B45309' : prefs.theme === 'dark' ? '#3B82F6' : subjectInfo.accentHex,
            }}
          />
        </div>
      </div>

      {/* 2. READER BODY CANVAS */}
      <div ref={articleRef} className="max-w-3xl mx-auto px-4 sm:px-7 py-5 sm:py-7 space-y-6">
        {/* Chapter Selector Bar & Progress Meta */}
        <div className={`rounded-2xl border ${t.cardBorder} ${t.subSurfaceBg} p-3.5 sm:p-4 space-y-3`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <label
              htmlFor="smart-reader-chapter-select"
              className={`text-xs font-bold flex items-center gap-1.5 ${t.mutedText}`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              સ્માર્ટ પાઠ્યપુસ્તક પ્રકરણ પસંદ કરો
            </label>
            {activeSmartChapter && (
              <div className={`flex items-center gap-2 text-xs tabular-nums ${t.mutedText}`}>
                <span>વાંચન પ્રગતિ: {progressPercent}%</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={toggleAllSections}
                  className="font-bold underline underline-offset-2 cursor-pointer"
                >
                  {allExpanded ? 'બધા સંકોચો' : 'બધા ખોલો'}
                </button>
              </div>
            )}
          </div>

          <select
            id="smart-reader-chapter-select"
            value={selectedChapterId}
            onChange={(e) => handleSelectChapter(e.target.value)}
            className={`w-full min-h-[44px] rounded-xl border px-3.5 text-sm font-semibold focus:outline-none ${t.selectBg}`}
          >
            {subjectChapters.map((ch) => {
              const hasContent = smartMapByChapterId.has(ch.id);
              const done = state.completedReaderChapterIds.includes(ch.id);
              return (
                <option key={ch.id} value={ch.id}>
                  પ્રકરણ {ch.number}: {ch.title}
                  {done ? ' ✓ (વંચાઈ ગયું)' : hasContent ? ' ★ (સ્માર્ટ રીડર તૈયાર)' : ' (ટૂંક સમયમાં)'}
                </option>
              );
            })}
          </select>
        </div>

        {/* 3. CHAPTER CONTENT OR GRACEFUL EMPTY STATE */}
        {!activeSmartChapter ? (
          <div className={`rounded-2xl border ${t.cardBorder} ${t.cardBg} p-6 sm:p-8 text-center space-y-4`}>
            <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className={`text-lg font-bold ${t.headingText}`}>
                {activeChapterMeta?.title || 'પ્રકરણ'} — સ્માર્ટ વાંચન સામગ્રી ઉમેરવાની બાકી છે
              </h3>
              <p className={`text-sm leading-relaxed ${t.mutedText}`}>
                શિક્ષક એડમિન પેનલ (લૉક આઇકન) માંથી તમે આ પ્રકરણ માટે મુખ્ય સમજૂતી, ખાસ યાદ રાખો બોક્સ અને બોર્ડ IMP મુદ્દાઓ ઉમેરી શકો છો.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {defaultChapterId && smartMapByChapterId.has(defaultChapterId) && (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(defaultChapterId)}
                  className="min-h-[42px] px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  તૈયાર સ્માર્ટ પ્રકરણ વાંચો
                </button>
              )}
              {activeChapterMeta && onStartChapterMCQ && (
                <button
                  type="button"
                  onClick={() => onStartChapterMCQ(activeChapterMeta.id)}
                  className="min-h-[42px] px-4 rounded-xl border border-slate-300 bg-white text-[#0F172A] text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  આ પ્રકરણની OMR ટેસ્ટ આપો
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Editorial Chapter Header */}
            <header className={`pb-5 border-b ${t.divider} space-y-2.5`}>
              <div className={`flex flex-wrap items-center gap-2 text-xs font-medium ${t.mutedText}`}>
                <span>{subjectInfo.shortName}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  ~{activeSmartChapter.estimatedMinutes} મિનિટ વાંચન
                </span>
                {activeChapterMeta && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">બોર્ડ ગુણભાર ~{activeChapterMeta.weightageMarks} ગુણ</span>
                  </>
                )}
                {isCompleted && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">વંચાઈ ગયું ✓</span>
                  </>
                )}
                {activeSmartChapter.isCustom && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>શિક્ષક સંપાદિત</span>
                  </>
                )}
              </div>

              <h2 className={`text-xl sm:text-2xl font-extrabold leading-snug ${t.headingText}`}>
                {activeSmartChapter.title}
              </h2>

              {activeSmartChapter.subtitle && (
                <p className={`text-sm sm:text-base leading-relaxed ${t.mutedText}`}>
                  {activeSmartChapter.subtitle}
                </p>
              )}
            </header>

            {/* Bite-Sized Collapsible Sections (No walls of text) */}
            <div className="space-y-5">
              {activeSmartChapter.sections.map((section, idx) => {
                const isCollapsed = collapsedSectionIds.includes(section.id);
                return (
                  <article
                    key={section.id}
                    className={`rounded-2xl border ${t.cardBorder} ${t.cardBg} transition-colors`}
                  >
                    {/* Section Collapsible Header */}
                    <button
                      type="button"
                      onClick={() => toggleSection(section.id)}
                      aria-expanded={!isCollapsed}
                      className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className={`text-[11px] font-bold ${t.mutedText} tabular-nums`}>
                          મુખ્ય સમજૂતી · ભાગ {idx + 1}
                        </p>
                        <h3 className={`text-base sm:text-lg font-extrabold leading-snug mt-0.5 ${t.headingText}`}>
                          {section.title}
                        </h3>
                      </div>
                      <span
                        className={`w-9 h-9 rounded-xl ${t.subSurfaceBg} flex items-center justify-center shrink-0 ${t.mutedText}`}
                      >
                        {isCollapsed ? (
                          <ChevronDown className="w-5 h-5" />
                        ) : (
                          <ChevronUp className="w-5 h-5" />
                        )}
                      </span>
                    </button>

                    {/* Section Body */}
                    {!isCollapsed && (
                      <div className={`px-4 sm:px-6 pb-6 pt-3 border-t ${t.divider} space-y-5`}>
                        {/* A. Concept Paragraphs with Bold Keywords */}
                        <div
                          className={`space-y-3.5 leading-relaxed ${t.bodyText}`}
                          style={{ fontSize: `${currentFontSize}px`, lineHeight: 1.85 }}
                        >
                          {section.paragraphs.map((para, pIdx) => (
                            <p key={pIdx}>{renderFormattedParagraph(para, t.strongText)}</p>
                          ))}
                        </div>

                        {/* B. Highlight Box (ખાસ યાદ રાખો / વ્યાખ્યા) — Soft Blue or Amber + Lightbulb */}
                        {section.highlightBox && (
                          <div
                            className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${
                              section.highlightBox.tone === 'amber'
                                ? `${t.highlightAmberBg} ${t.highlightAmberBorder}`
                                : `${t.highlightBlueBg} ${t.highlightBlueBorder}`
                            }`}
                          >
                            <div
                              className={`flex items-center gap-2 text-xs sm:text-sm font-extrabold ${
                                section.highlightBox.tone === 'amber'
                                  ? t.highlightAmberTitle
                                  : t.highlightBlueTitle
                              }`}
                            >
                              <Lightbulb className="w-4 h-4 shrink-0" />
                              <span>{section.highlightBox.title}</span>
                            </div>
                            <p
                              className={`leading-relaxed ${
                                section.highlightBox.tone === 'amber'
                                  ? t.highlightAmberText
                                  : t.highlightBlueText
                              }`}
                              style={{ fontSize: `${Math.max(14, currentFontSize - 1)}px`, lineHeight: 1.8 }}
                            >
                              {renderFormattedParagraph(section.highlightBox.content, 'font-bold')}
                            </p>
                          </div>
                        )}

                        {/* C. Board IMP Points (⭐ બોર્ડ IMP Exam Badge) */}
                        {section.boardImpPoints && section.boardImpPoints.length > 0 && (
                          <div className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${t.impBoxBg} ${t.impBoxBorder}`}>
                            <div className="flex items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap ${t.impBadgeBg}`}
                              >
                                ⭐ બોર્ડ IMP
                              </span>
                              <span className={`text-xs font-semibold ${t.impText}`}>
                                પરીક્ષામાં વારંવાર પૂછાતા મુદ્દાઓ
                              </span>
                            </div>
                            <ul
                              className={`space-y-2.5 leading-relaxed ${t.impText}`}
                              style={{ fontSize: `${Math.max(14, currentFontSize - 1)}px`, lineHeight: 1.78 }}
                            >
                              {section.boardImpPoints.map((pt, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-2.5">
                                  <span className="font-extrabold shrink-0 mt-0.5 tabular-nums">
                                    {bIdx + 1}.
                                  </span>
                                  <span>{renderFormattedParagraph(pt, 'font-bold')}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* D. Step-by-Step Worked Example (સ્ટેપ-બાય-સ્ટેપ ઉદાહરણ) */}
                        {section.workedExample && (
                          <div className={`rounded-2xl border ${t.cardBorder} ${t.subSurfaceBg} p-4 sm:p-5 space-y-4`}>
                            <div className="flex items-start gap-2.5">
                              <ListChecks className={`w-5 h-5 shrink-0 mt-0.5 ${t.highlightBlueTitle}`} />
                              <div>
                                <p className={`text-xs font-extrabold ${t.highlightBlueTitle}`}>
                                  {section.workedExample.title}
                                </p>
                                <p
                                  className={`font-bold mt-1 leading-relaxed ${t.headingText}`}
                                  style={{ fontSize: `${Math.max(15, currentFontSize - 1)}px` }}
                                >
                                  {section.workedExample.problem}
                                </p>
                              </div>
                            </div>

                            <ol className="space-y-3">
                              {section.workedExample.steps.map((step, sIdx) => (
                                <li key={sIdx} className="flex items-start gap-3">
                                  <span
                                    className={`w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${t.stepNumBg}`}
                                  >
                                    {sIdx + 1}
                                  </span>
                                  <div className="min-w-0 flex-1 space-y-1.5">
                                    {step.label && (
                                      <p className={`text-xs sm:text-sm font-bold ${t.headingText}`}>
                                        {step.label}
                                      </p>
                                    )}
                                    <p
                                      className={`leading-relaxed ${t.bodyText}`}
                                      style={{ fontSize: `${Math.max(14, currentFontSize - 1)}px`, lineHeight: 1.75 }}
                                    >
                                      {step.detail}
                                    </p>
                                    {step.formula && (
                                      <div
                                        className={`rounded-xl px-3.5 py-2.5 font-mono text-xs sm:text-sm font-semibold overflow-x-auto ${t.formulaBg} ${t.formulaText}`}
                                      >
                                        {step.formula}
                                      </div>
                                    )}
                                  </div>
                                </li>
                              ))}
                            </ol>

                            <div className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-bold ${t.answerBg} ${t.answerText}`}>
                              જવાબ: {section.workedExample.finalAnswer}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* 4. QUICK CHECK MINI QUESTION */}
            {activeSmartChapter.quickCheck && (
              <section className={`rounded-2xl border ${t.cardBorder} ${t.cardBg} p-5 space-y-4`}>
                <div className="flex items-center gap-2">
                  <HelpCircle className={`w-5 h-5 shrink-0 ${t.highlightBlueTitle}`} />
                  <div>
                    <h3 className={`text-sm sm:text-base font-extrabold ${t.headingText}`}>
                      ઝડપી સમજ ચકાસણી (Quick Check)
                    </h3>
                    <p className={`text-xs ${t.mutedText}`}>
                      વાંચેલો ટોપિક કેટલો સમજાયો તે તરત ચકાસો
                    </p>
                  </div>
                </div>

                <p
                  className={`font-bold leading-relaxed ${t.headingText}`}
                  style={{ fontSize: `${currentFontSize}px` }}
                >
                  {activeSmartChapter.quickCheck.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeSmartChapter.quickCheck.options.map((opt, idx) => {
                    const isPicked = quickCheckChoice === idx;
                    const isCorrect = idx === activeSmartChapter.quickCheck!.correctIndex;
                    const showResult = quickCheckChoice !== null;

                    let optionStyle = `${t.subSurfaceBg} ${t.cardBorder} ${t.bodyText}`;
                    if (showResult && isCorrect) {
                      optionStyle = 'bg-emerald-600 border-emerald-600 text-white';
                    } else if (showResult && isPicked && !isCorrect) {
                      optionStyle = 'bg-red-600 border-red-600 text-white';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuickCheckChoice(idx)}
                        className={`min-h-[46px] px-4 py-2.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2.5 ${optionStyle}`}
                      >
                        <span className="font-mono text-xs font-extrabold opacity-80">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {quickCheckChoice !== null && (
                  <div
                    className={`rounded-xl p-3.5 text-xs sm:text-sm leading-relaxed ${
                      quickCheckChoice === activeSmartChapter.quickCheck.correctIndex
                        ? `${t.answerBg} ${t.answerText}`
                        : `${t.highlightAmberBg} ${t.highlightAmberBorder} border ${t.highlightAmberText}`
                    }`}
                  >
                    <strong>
                      {quickCheckChoice === activeSmartChapter.quickCheck.correctIndex
                        ? 'સાચો જવાબ ✓ — '
                        : 'ફરી સમજો — '}
                    </strong>
                    {activeSmartChapter.quickCheck.explanation}
                  </div>
                )}
              </section>
            )}

            {/* 5. TOPIC COMPLETION CTA (+20 XP) & NEXT STEP */}
            <section
              className={`rounded-2xl border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isCompleted
                  ? `${t.answerBg}`
                  : `${t.cardBg} ${t.cardBorder}`
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <Sparkles className="w-5 h-5 text-[#1D4ED8] shrink-0" />
                  )}
                  <h3
                    className={`text-base font-extrabold ${
                      isCompleted ? t.answerText : t.headingText
                    }`}
                  >
                    {isCompleted
                      ? 'આ ટોપિક વંચાઈ ગયો છે ✓ (+20 XP પ્રાપ્ત)'
                      : 'પ્રકરણનું વાંચન પૂર્ણ થયું?'}
                  </h3>
                </div>
                <p className={`text-xs sm:text-sm ${isCompleted ? t.answerText : t.mutedText}`}>
                  {isCompleted
                    ? 'શાબાશ! હવે આ પ્રકરણની OMR પ્રેક્ટિસ ટેસ્ટ આપીને તમારી તૈયારી પાકી કરો.'
                    : 'નીચેના બટન પર ક્લિક કરીને આ ટોપિક પૂર્ણ કરો અને તરત +20 XP મેળવો.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCompleteTopic}
                  disabled={isCompleted}
                  className={`min-h-[46px] px-5 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                    isCompleted
                      ? 'bg-emerald-600 text-white cursor-default opacity-95'
                      : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white cursor-pointer'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {isCompleted ? 'આ ટોપિક વંચાઈ ગયો ✓' : 'આ ટોપિક વંચાઈ ગયો ✓ (+20 XP)'}
                </button>

                {activeChapterMeta && onStartChapterMCQ && (
                  <button
                    type="button"
                    onClick={() => {
                      setFocusMode(false);
                      onStartChapterMCQ(activeChapterMeta.id);
                    }}
                    className={`min-h-[46px] px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${t.cardBorder} ${t.cardBg} ${t.headingText}`}
                  >
                    <Play className="w-4 h-4 shrink-0" />
                    OMR ટેસ્ટ આપો
                  </button>
                )}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );

  if (focusMode) {
    return (
      <div
        ref={focusContainerRef}
        role="dialog"
        aria-modal="true"
        aria-label="સ્માર્ટ પાઠ્યપુસ્તક ફોકસ મોડ"
        className={`fixed inset-0 z-50 overflow-y-auto ${t.shellBg}`}
      >
        {readerContent}
      </div>
    );
  }

  return readerContent;
};
