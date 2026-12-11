import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  Languages,
  ChevronDown,
  ChevronUp,
  CheckSquare,
  Square,
  Bookmark,
  BookmarkCheck,
  FileText,
  History,
  Play,
  RotateCw,
  GitBranch,
  Printer,
  ExternalLink,
} from 'lucide-react';
import { CHAPTERS, SUBJECTS } from '../data/subjects';
import { getNoteForChapter } from '../data/formulasAndNotesData';
import { useApp } from '../context/AppContext';
import { ActiveTestConfig, IMPQuestion, PaperItem, SubjectId, SubjectSubTab } from '../types';
import { MindMapTree } from './MindMapTree';
import { PaperPreviewModal } from './PaperPreviewModal';
import { SmartTextbookReader } from './SmartTextbookReader';
import { SectionAPractice } from './SectionAPractice';

interface SubjectsViewProps {
  selectedSubject: SubjectId;
  onSelectSubject: (id: SubjectId) => void;
  onStartTest: (config: ActiveTestConfig) => void;
}

const SUB_TABS: { id: SubjectSubTab; label: string }[] = [
  { id: 'reader', label: 'સ્માર્ટ પાઠ્યપુસ્તક (Smart Reader)' },
  { id: 'imp', label: 'IMP પ્રશ્નો' },
  { id: 'mcq', label: 'વિભાગ A: હેતુલક્ષી પ્રેક્ટિસ (24 ગુણ)' },
  { id: 'formulas', label: 'સૂત્રો અને વન-લાઇનર' },
  { id: 'notes', label: 'નોટ્સ અને માઇન્ડ મેપ' },
  { id: 'model', label: 'મોડેલ પેપર્સ (80 ગુણ)' },
  { id: 'pyq', label: 'જૂના બોર્ડ પેપર્સ' },
];

const BOARD_PYQ_TAG_REGEX = /(?:માર્ચ|જૂન|જુલાઈ|મે|March|June|July)\s*20\d{2}|\bPYQ\b/i;

function isBoardPYQQuestion(item: IMPQuestion): boolean {
  return Boolean(item.boardTag && BOARD_PYQ_TAG_REGEX.test(item.boardTag));
}

function getPaperMetaStats(paper: PaperItem): { questionCount: number; hasSolutions: boolean } {
  let questionCount = 0;
  let hasSolutions = false;
  (paper.sections || []).forEach((sec) => {
    sec.questions.forEach((q) => {
      questionCount += 1;
      if (typeof q !== 'string' && q.solution) {
        hasSolutions = true;
      }
    });
  });
  return { questionCount, hasSolutions };
}

const SubjectSmallIcon: React.FC<{ id: SubjectId }> = ({ id }) => {
  switch (id) {
    case 'maths':
      return <Calculator className="w-4 h-4 shrink-0" />;
    case 'science':
      return <FlaskConical className="w-4 h-4 shrink-0" />;
    case 'social':
      return <Globe2 className="w-4 h-4 shrink-0" />;
    case 'english':
      return <Languages className="w-4 h-4 shrink-0" />;
  }
};

export const SubjectsView: React.FC<SubjectsViewProps> = ({
  selectedSubject,
  onSelectSubject,
  onStartTest,
}) => {
  const {
    state,
    allIMPQuestions,
    allMCQs,
    allFormulas,
    allPapers,
    toggleRevisedIMP,
    toggleBookmarkFormula,
  } = useApp();

  const [activeTab, setActiveTab] = useState<SubjectSubTab>('reader');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [marksFilter, setMarksFilter] = useState<'all' | 2 | 3 | 4 | 'pyq' | 'extra'>('all');
  const [expandedIMPIds, setExpandedIMPIds] = useState<string[]>([]);
  const [flippedFormulaIds, setFlippedFormulaIds] = useState<string[]>([]);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [noteChapterId, setNoteChapterId] = useState<string>('');
  const [pyqYearFilter, setPyqYearFilter] = useState<number | 'all'>('all');
  const [previewPaper, setPreviewPaper] = useState<PaperItem | null>(null);

  const subjectInfo = SUBJECTS.find((s) => s.id === selectedSubject) || SUBJECTS[0];
  const chapters = useMemo(
    () => CHAPTERS.filter((c) => c.subjectId === selectedSubject),
    [selectedSubject]
  );

  // Sync default note chapter when subject changes
  const activeNoteChapter =
    chapters.find((c) => c.id === noteChapterId) || chapters[0];

  const handleSubjectChange = (id: SubjectId) => {
    onSelectSubject(id);
    setSelectedChapterId('all');
    setMarksFilter('all');
    setNoteChapterId('');
    setPyqYearFilter('all');
  };

  // Filtered IMP Questions
  const filteredIMPs = useMemo(() => {
    return allIMPQuestions.filter((q) => {
      if (q.subjectId !== selectedSubject) return false;
      if (selectedChapterId !== 'all' && q.chapterId !== selectedChapterId) return false;
      if (marksFilter === 'pyq') return isBoardPYQQuestion(q);
      if (marksFilter === 'extra') return Boolean(q.isExtra);
      if (marksFilter !== 'all' && q.marks !== marksFilter) return false;
      return true;
    });
  }, [allIMPQuestions, selectedSubject, selectedChapterId, marksFilter]);

  const chapterPYQCount = useMemo(() => {
    return allIMPQuestions.filter((q) => {
      if (q.subjectId !== selectedSubject) return false;
      if (selectedChapterId !== 'all' && q.chapterId !== selectedChapterId) return false;
      return isBoardPYQQuestion(q);
    }).length;
  }, [allIMPQuestions, selectedSubject, selectedChapterId]);

  const subjectMCQs = useMemo(
    () => allMCQs.filter((q) => q.subjectId === selectedSubject),
    [allMCQs, selectedSubject]
  );

  const filteredFormulas = useMemo(() => {
    return allFormulas.filter((f) => {
      if (f.subjectId !== selectedSubject) return false;
      if (selectedChapterId !== 'all' && f.chapterId !== selectedChapterId) return false;
      if (onlyBookmarked && !state.bookmarkedFormulaIds.includes(f.id)) return false;
      return true;
    });
  }, [allFormulas, selectedSubject, selectedChapterId, onlyBookmarked, state.bookmarkedFormulaIds]);

  const modelPapers = useMemo(
    () => allPapers.filter((p) => p.subjectId === selectedSubject && p.type === 'model'),
    [allPapers, selectedSubject]
  );

  const allSubjectPyqPapers = useMemo(() => {
    return allPapers
      .filter((p) => p.subjectId === selectedSubject && p.type === 'pyq')
      .sort((a, b) => {
        if (a.sortOrder !== undefined && b.sortOrder !== undefined) {
          return a.sortOrder - b.sortOrder;
        }
        if (a.sortOrder !== undefined) return -1;
        if (b.sortOrder !== undefined) return 1;
        return b.year - a.year;
      });
  }, [allPapers, selectedSubject]);

  const pyqPapers = useMemo(() => {
    return allSubjectPyqPapers.filter((p) =>
      pyqYearFilter === 'all' ? true : p.year === pyqYearFilter
    );
  }, [allSubjectPyqPapers, pyqYearFilter]);

  const toggleExpandIMP = (id: string) => {
    setExpandedIMPIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleFlipFormula = (id: string) => {
    setFlippedFormulaIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const launchSubjectMCQTest = (chapterId: string | 'all') => {
    const pool =
      chapterId === 'all'
        ? subjectMCQs
        : subjectMCQs.filter((m) => m.chapterId === chapterId);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chapterTitle =
      chapterId === 'all'
        ? `${subjectInfo.shortName} — સંપૂર્ણ OMR ટેસ્ટ`
        : `${subjectInfo.shortName}: ${chapters.find((c) => c.id === chapterId)?.title || ''}`;

    onStartTest({
      title: chapterTitle,
      subjectId: selectedSubject,
      questions: shuffled,
      timeLimitMinutes: Math.max(5, Math.ceil(shuffled.length * 1.2)),
    });
  };

  const chapterNote = useMemo(() => {
    if (!activeNoteChapter) return null;
    return getNoteForChapter(
      activeNoteChapter.id,
      selectedSubject,
      activeNoteChapter.title,
      activeNoteChapter.shortSummary
    );
  }, [activeNoteChapter, selectedSubject]);

  return (
    <div className="space-y-5">
      {/* Subject Selector Segmented Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {SUBJECTS.map((subj) => {
          const isActive = subj.id === selectedSubject;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => handleSubjectChange(subj.id)}
              className={`min-h-[52px] rounded-2xl border px-3.5 py-2.5 text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                isActive
                  ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white shadow-xs'
                  : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#2563EB]'
              }`}
            >
              <SubjectSmallIcon id={subj.id} />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold truncate">{subj.shortName}</p>
                <p
                  className={`text-[11px] truncate ${
                    isActive ? 'text-blue-100' : 'text-[#64748B]'
                  }`}
                >
                  {subj.tag ? `${subj.tag} · ${subj.code}` : subj.code}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subject Title Header */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center flex-wrap gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
              {subjectInfo.name}
            </h2>
            {subjectInfo.tag && (
              <span className="text-xs font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 rounded-lg">
                {subjectInfo.tag}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            {subjectInfo.subtitle} · {chapters.length} પ્રકરણો
          </p>
        </div>

        <button
          type="button"
          onClick={() => launchSubjectMCQTest('all')}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Play className="w-4 h-4" />
          સંપૂર્ણ OMR ટેસ્ટ ({subjectMCQs.length})
        </button>
      </div>

      {/* 6 Core Study Feature Tabs */}
      <div className="overflow-x-auto no-scrollbar -mx-1 px-1">
        <div className="inline-flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl min-w-full sm:min-w-0">
          {SUB_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#1D4ED8] shadow-xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 0: સ્માર્ટ પાઠ્યપુસ્તક (Smart Reader) ================= */}
      {activeTab === 'reader' && (
        <SmartTextbookReader
          subjectId={selectedSubject}
          onStartChapterMCQ={(chId) => launchSubjectMCQTest(chId)}
        />
      )}

      {/* ================= TAB 1: IMP પ્રશ્નો ================= */}
      {activeTab === 'imp' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-white border border-slate-200 rounded-2xl p-3.5">
            <select
              aria-label="પ્રકરણ પસંદ કરો"
              value={selectedChapterId}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              className="min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all">બધા પ્રકરણો ({chapters.length})</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  પ્રકરણ {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <div className="flex items-center flex-wrap gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
              {(['all', 2, 3, 4, 'pyq', 'extra'] as const).map((m) => (
                <button
                  key={String(m)}
                  type="button"
                  onClick={() => setMarksFilter(m)}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                    marksFilter === m
                      ? 'bg-white text-[#1D4ED8] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {m === 'all'
                    ? 'બધા'
                    : m === 'pyq'
                    ? `બોર્ડ PYQs${chapterPYQCount > 0 ? ` (${chapterPYQCount})` : ''}`
                    : m === 'extra'
                    ? 'વધારાના પ્રેક્ટિસ પ્રશ્નો'
                    : `${m} ગુણ`}
                </button>
              ))}
            </div>
          </div>

          {filteredIMPs.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-[#64748B]">
              {marksFilter === 'pyq'
                ? 'આ પ્રકરણ માટે હાલ કોઈ બોર્ડ PYQ પ્રશ્ન નોંધાયેલ નથી. અન્ય પ્રકરણ અથવા "બધા" ફિલ્ટર પસંદ કરો.'
                : 'આ ફિલ્ટર માટે હાલ કોઈ IMP પ્રશ્નો નથી. અન્ય ગુણ અથવા પ્રકરણ પસંદ કરો.'}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredIMPs.map((item) => {
                const isExpanded = expandedIMPIds.includes(item.id);
                const isRevised = state.revisedQuestionIds.includes(item.id);
                const isPYQ = isBoardPYQQuestion(item);
                const ch = chapters.find((c) => c.id === item.chapterId);

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl bg-white border transition-colors ${
                      isRevised ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
                    }`}
                  >
                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                        <span>
                          પ્રકરણ {ch?.number}: {ch?.title} ·{' '}
                          <strong className="text-[#1D4ED8]">{item.marks} ગુણ</strong>
                          {item.boardTag && (
                            <>
                              {' · '}
                              <span className={isPYQ ? 'font-bold text-amber-700' : ''}>
                                {item.boardTag}
                              </span>
                            </>
                          )}
                          {item.isCustom ? ' · શિક્ષક ઉમેરેલ' : ''}
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base font-bold text-[#0F172A] leading-relaxed">
                        {item.question}
                      </h4>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => toggleExpandIMP(item.id)}
                          className="min-h-[40px] px-3.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-4 h-4" />
                              જવાબ છુપાવો
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-4 h-4" />
                              જવાબ જુઓ
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleRevisedIMP(item.id)}
                          className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                            isRevised
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-slate-200 text-[#334155] hover:bg-slate-50'
                          }`}
                        >
                          {isRevised ? (
                            <CheckSquare className="w-4 h-4" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                          યાદ થઈ ગયું
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-slate-100 bg-[#F8FAFC] rounded-b-2xl">
                        <p className="text-xs font-bold text-[#1D4ED8] mb-1.5">આદર્શ ઉત્તર:</p>
                        <div className="text-sm text-[#1E293B] whitespace-pre-line leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: વિભાગ A: હેતુલક્ષી પ્રેક્ટિસ (24 ગુણ) ================= */}
      {activeTab === 'mcq' && (
        <SectionAPractice
          subjectId={selectedSubject}
          subjectInfo={subjectInfo}
          chapters={chapters}
          subjectMCQs={subjectMCQs}
          onLaunchMCQTest={launchSubjectMCQTest}
        />
      )}

      {/* ================= TAB 3: સૂત્રો અને વન-લાઇનર (Formula Bank) ================= */}
      {activeTab === 'formulas' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-white border border-slate-200 rounded-2xl p-3.5">
            <select
              aria-label="સૂત્રો માટે પ્રકરણ પસંદ કરો"
              value={selectedChapterId}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              className="min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all">બધા પ્રકરણોના સૂત્રો</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  પ્રકરણ {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setOnlyBookmarked((v) => !v)}
              className={`min-h-[42px] px-4 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors ${
                onlyBookmarked
                  ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                  : 'bg-white border-slate-200 text-[#334155] hover:bg-slate-50'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              ફક્ત બુકમાર્ક કરેલા
            </button>
          </div>

          <p className="text-xs text-[#64748B]">
            ઝડપી રિવિઝન માટે કોઈપણ ફ્લેશકાર્ડ પર ટેપ કરીને સૂત્ર અથવા સમજૂતી પલટાવો.
          </p>

          {filteredFormulas.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-[#64748B]">
              કોઈ સૂત્ર કાર્ડ મળ્યા નથી.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFormulas.map((card) => {
                const isFlipped = flippedFormulaIds.includes(card.id);
                const isBookmarked = state.bookmarkedFormulaIds.includes(card.id);
                const ch = chapters.find((c) => c.id === card.chapterId);

                return (
                  <div
                    key={card.id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#64748B]">
                          પ્રકરણ {ch?.number}: {ch?.title}
                        </p>
                        <h4 className="text-base font-bold text-[#0F172A] mt-0.5">{card.title}</h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmarkFormula(card.id)}
                        aria-label="બુકમાર્ક કરો"
                        className={`min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-slate-50 text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {isBookmarked ? (
                          <BookmarkCheck className="w-5 h-5" />
                        ) : (
                          <Bookmark className="w-5 h-5" />
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFlipFormula(card.id)}
                      className={`w-full text-left rounded-xl p-4 border transition-all cursor-pointer ${
                        isFlipped
                          ? 'bg-[#0F172A] border-[#0F172A] text-white'
                          : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
                      }`}
                    >
                      {!isFlipped ? (
                        <div>
                          <p className="font-mono text-sm sm:text-base font-bold leading-relaxed break-words">
                            {card.formula}
                          </p>
                          <p className="text-[11px] text-[#475569] mt-2 flex items-center gap-1">
                            <RotateCw className="w-3 h-3" />
                            સમજૂતી જોવા ટેપ કરો
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-semibold text-blue-300 mb-1">
                            યાદ રાખવા જેવી નોંધ:
                          </p>
                          <p className="text-sm leading-relaxed text-slate-100">{card.note}</p>
                          <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
                            <RotateCw className="w-3 h-3" />
                            સૂત્ર જોવા ફરી ટેપ કરો
                          </p>
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 4: શોર્ટ નોટ્સ અને માઇન્ડ મેપ ================= */}
      {activeTab === 'notes' && activeNoteChapter && chapterNote && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5">
            <label htmlFor="notes-chapter-select" className="block text-xs font-semibold text-[#64748B] mb-1.5">
              રિવિઝન માટે પ્રકરણ પસંદ કરો
            </label>
            <select
              id="notes-chapter-select"
              value={activeNoteChapter.id}
              onChange={(e) => setNoteChapterId(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            >
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  પ્રકરણ {ch.number}: {ch.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Short Notes */}
            <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <BookOpen className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="text-base font-bold text-[#0F172A]">
                  શોર્ટ નોટ્સ — {activeNoteChapter.title}
                </h3>
              </div>

              <ul className="space-y-2.5 text-sm text-[#1E293B]">
                {chapterNote.bulletPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {chapterNote.keyTerms.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <p className="text-xs font-bold text-[#1D4ED8]">અગત્યના પારિભાષિક શબ્દો</p>
                  <div className="space-y-2">
                    {chapterNote.keyTerms.map((kt, i) => (
                      <div key={i} className="rounded-xl bg-[#F8FAFC] border border-slate-100 p-3">
                        <p className="text-xs font-bold text-[#0F172A]">{kt.term}</p>
                        <p className="text-xs text-[#475569] mt-0.5">{kt.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Visual Mind Map */}
            <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <GitBranch className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="text-base font-bold text-[#0F172A]">ઇન્ટરેક્ટિવ માઇન્ડ મેપ</h3>
              </div>
              <MindMapTree root={chapterNote.mindMap} />
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 5: મોડેલ પેપર્સ (80 ગુણ) ================= */}
      {activeTab === 'model' && (
        <div className="space-y-3.5">
          {modelPapers.map((paper) => (
            <div
              key={paper.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#0F172A]">{paper.title}</h4>
                  <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                    કુલ ગુણ: {paper.totalMarks} · સમય: 3 કલાક · વિભાગ A, B, C, D
                    {paper.isCustom ? ' · શિક્ષક ઉમેરેલ' : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {paper.pdfUrl && (
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 text-xs font-bold text-[#334155] hover:bg-slate-50 flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    PDF લિંક
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewPaper(paper)}
                  className="min-h-[42px] px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  પેપર જુઓ / પ્રિન્ટ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= TAB 6: જૂના બોર્ડ પેપર્સ (PYQs) ================= */}
      {activeTab === 'pyq' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 bg-slate-100 rounded-xl w-fit max-w-full">
              {(['all', 2022, 2023, 2024, 2025, 2026] as const).map((yr) => (
                <button
                  key={String(yr)}
                  type="button"
                  onClick={() => setPyqYearFilter(yr)}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold tabular-nums whitespace-nowrap cursor-pointer transition-colors ${
                    pyqYearFilter === yr
                      ? 'bg-white text-[#1D4ED8] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {yr === 'all' ? `બધા વર્ષ (${allSubjectPyqPapers.length})` : String(yr)}
                </button>
              ))}
            </div>

            {selectedSubject === 'maths' && (
              <p className="text-xs font-medium text-[#64748B] tabular-nums">
                બેઝિક ગણિત (કોડ 18 · 18G) — કુલ 7 અધિકૃત બોર્ડ પ્રશ્નપત્રો · પગલાંવાર સોલ્યુશન સહિત
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {pyqPapers.map((paper, idx) => {
              const { questionCount, hasSolutions } = getPaperMetaStats(paper);
              return (
                <div
                  key={paper.id}
                  className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-[#BFDBFE] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                      <History className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1D4ED8] tabular-nums">
                        {paper.shortLabel
                          ? `${idx + 1}. બોર્ડ પરીક્ષા · ${paper.paperCode || subjectInfo.code}`
                          : `બોર્ડ પરીક્ષા — ${paper.year}`}
                      </p>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#0F172A] mt-0.5">
                        {paper.shortLabel || paper.title}
                      </h4>
                      <p className="text-xs text-[#64748B] mt-1 tabular-nums">
                        {paper.totalMarks} ગુણ · 3 કલાક
                        {questionCount > 0 ? ` · ${questionCount} પ્રશ્નો` : ''}
                        {hasSolutions ? ' · પગલાંવાર સોલ્યુશન' : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {paper.pdfUrl && (
                      <a
                        href={paper.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-h-[42px] rounded-xl border border-slate-200 text-xs font-bold text-[#334155] hover:bg-slate-50 flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink className="w-4 h-4" />
                        ડાઉનલોડ PDF
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setPreviewPaper(paper)}
                      className="flex-1 min-h-[42px] rounded-xl bg-[#EFF6FF] hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      {hasSolutions ? 'પેપર અને સોલ્યુશન જુઓ' : 'પેપર જુઓ / પ્રિન્ટ'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {previewPaper && (
        <PaperPreviewModal paper={previewPaper} onClose={() => setPreviewPaper(null)} />
      )}
    </div>
  );
};
