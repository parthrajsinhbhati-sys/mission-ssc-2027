import React, { useMemo, useState } from 'react';
import {
  X,
  Printer,
  ExternalLink,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
} from 'lucide-react';
import { PaperItem, PaperQuestionItem } from '../types';
import { SUBJECTS } from '../data/subjects';

interface PaperPreviewModalProps {
  paper: PaperItem;
  onClose: () => void;
}

function isStructuredQuestion(q: string | PaperQuestionItem): q is PaperQuestionItem {
  return typeof q !== 'string';
}

export const PaperPreviewModal: React.FC<PaperPreviewModalProps> = ({ paper, onClose }) => {
  const subject = SUBJECTS.find((s) => s.id === paper.subjectId);
  const [openSolutionKeys, setOpenSolutionKeys] = useState<string[]>([]);
  const [activeSectionIdx, setActiveSectionIdx] = useState<number | 'all'>('all');

  const { allSolutionKeys, totalQuestionCount } = useMemo(() => {
    const keys: string[] = [];
    let count = 0;
    (paper.sections || []).forEach((sec, sIdx) => {
      sec.questions.forEach((q, qIdx) => {
        count += 1;
        if (isStructuredQuestion(q) && q.solution) {
          keys.push(`${sIdx}-${qIdx}`);
        }
      });
    });
    return { allSolutionKeys: keys, totalQuestionCount: count };
  }, [paper.sections]);

  const hasSolutions = allSolutionKeys.length > 0;
  const allSolutionsOpen =
    hasSolutions && openSolutionKeys.length === allSolutionKeys.length;

  const toggleSingleSolution = (key: string) => {
    setOpenSolutionKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleAllSolutions = () => {
    if (allSolutionsOpen) {
      setOpenSolutionKeys([]);
    } else {
      setOpenSolutionKeys(allSolutionKeys);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={paper.title}
    >
      <div className="print-only-paper w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col">
        {/* Sticky Top Action Bar (hidden when printing) */}
        <div className="no-print sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#1D4ED8] truncate">
                {paper.type === 'model'
                  ? 'મોડેલ પ્રશ્નપત્ર (80 ગુણ)'
                  : paper.shortLabel
                  ? `બોર્ડ પ્રશ્નપત્ર · ${paper.shortLabel}`
                  : `જૂનું બોર્ડ પેપર — ${paper.year}`}
              </p>
              <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A] truncate">
                {paper.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {hasSolutions && (
                <button
                  type="button"
                  onClick={toggleAllSolutions}
                  className={`min-h-[40px] px-3 sm:px-3.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                    allSolutionsOpen
                      ? 'bg-[#0F172A] border-[#0F172A] text-white hover:bg-slate-800'
                      : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8] hover:bg-[#DBEAFE]'
                  }`}
                >
                  {allSolutionsOpen ? (
                    <>
                      <EyeOff className="w-4 h-4 shrink-0" />
                      <span className="hidden sm:inline">બધા સોલ્યુશન બંધ કરો</span>
                      <span className="sm:hidden">બંધ કરો</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 shrink-0" />
                      <span className="hidden sm:inline">બધા સોલ્યુશન ખોલો</span>
                      <span className="sm:hidden">બધા ખોલો</span>
                    </>
                  )}
                </button>
              )}

              {paper.pdfUrl && (
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3 rounded-xl bg-slate-100 text-[#334155] hover:bg-slate-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  PDF ખોલો
                </a>
              )}

              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[40px] px-3 sm:px-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">પ્રિન્ટ / PDF સેવ</span>
                <span className="sm:hidden">પ્રિન્ટ</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="બંધ કરો"
                className="min-h-[40px] min-w-[40px] rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Section Quick-Jump Filter Bar (for multi-section papers) */}
          {paper.sections && paper.sections.length > 1 && (
            <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pt-0.5">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveSectionIdx('all')}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                    activeSectionIdx === 'all'
                      ? 'bg-white text-[#1D4ED8] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  બધા વિભાગ ({totalQuestionCount})
                </button>
                {paper.sections.map((sec, idx) => {
                  const shortTitle = sec.sectionName.split('—')[0].trim();
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveSectionIdx(idx)}
                      className={`min-h-[34px] px-3 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                        activeSectionIdx === idx
                          ? 'bg-white text-[#1D4ED8] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {shortTitle}
                    </button>
                  );
                })}
              </div>

              {hasSolutions && (
                <span className="hidden md:inline-block text-xs text-[#64748B] whitespace-nowrap tabular-nums">
                  ખુલેલા સોલ્યુશન: {openSolutionKeys.length}/{allSolutionKeys.length}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Printable Board Exam Paper Layout */}
        <div className="p-5 sm:p-8 space-y-8">
          {/* Official Paper Header */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1.5">
            <p className="text-xs font-semibold tracking-wide text-[#475569]">
              સરકારી માધ્યમિક શાળા, ભગવાનપરા — મિશન SSC 2027
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">{paper.title}</h2>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-1.5 text-xs font-semibold text-[#334155] tabular-nums">
              <span>
                વિષય: {subject?.name} ({paper.paperCode || subject?.code})
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                કુલ ગુણ: {paper.totalMarks}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                સમય: {Math.floor(paper.durationMinutes / 60)} કલાક
              </span>
              {totalQuestionCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    કુલ પ્રશ્નો: {totalQuestionCount}
                  </span>
                </>
              )}
            </div>
          </div>

          {paper.sections && paper.sections.length > 0 ? (
            <div className="space-y-8">
              {paper.sections.map((sec, sIdx) => {
                const isHiddenOnScreen =
                  activeSectionIdx !== 'all' && activeSectionIdx !== sIdx;

                return (
                  <section
                    key={sIdx}
                    className={`space-y-4 ${isHiddenOnScreen ? 'hidden print:block' : ''}`}
                  >
                    {/* Section Title Strip */}
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-slate-200 pb-2">
                      <h4 className="text-base sm:text-lg font-extrabold text-[#1D4ED8]">
                        {sec.sectionName}
                      </h4>
                      <span className="text-xs font-semibold text-[#475569] tabular-nums">
                        {sec.marksInfo}
                      </span>
                    </div>

                    {/* Questions List */}
                    <div className="divide-y divide-slate-100">
                      {sec.questions.map((qItem, qIdx) => {
                        const key = `${sIdx}-${qIdx}`;

                        if (!isStructuredQuestion(qItem)) {
                          return (
                            <div
                              key={key}
                              className="py-2.5 text-sm text-[#1E293B] leading-relaxed"
                            >
                              {qItem}
                            </div>
                          );
                        }

                        const isSolutionOpen = openSolutionKeys.includes(key);

                        return (
                          <div key={key} className="py-4 first:pt-1 space-y-2.5">
                            {/* Optional Sub-group heading (for Section A categories) */}
                            {qItem.subGroup && (
                              <div className="pt-1 pb-1.5">
                                <p className="text-xs font-extrabold text-[#0F172A] tracking-tight">
                                  {qItem.subGroup}
                                </p>
                              </div>
                            )}

                            {/* Question Row */}
                            <div className="flex items-start gap-3">
                              <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                {qItem.number ?? qIdx + 1}
                              </span>

                              <div className="flex-1 min-w-0 space-y-2">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <p className="text-sm sm:text-[15px] font-semibold text-[#0F172A] leading-relaxed">
                                    {qItem.question}
                                  </p>
                                  {qItem.chapterRef && (
                                    <span className="text-[11px] font-medium text-[#64748B] whitespace-nowrap shrink-0">
                                      {qItem.chapterRef}
                                    </span>
                                  )}
                                </div>

                                {/* MCQ Options Grid */}
                                {qItem.options && qItem.options.length > 0 && (
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-0.5 text-sm text-[#334155]">
                                    {qItem.options.map((opt, oIdx) => (
                                      <p key={oIdx} className="leading-snug">
                                        {opt}
                                      </p>
                                    ))}
                                  </div>
                                )}

                                {/* Interactive Show Solution Toggle Button */}
                                {qItem.solution && (
                                  <div className="no-print pt-1">
                                    <button
                                      type="button"
                                      onClick={() => toggleSingleSolution(key)}
                                      aria-expanded={isSolutionOpen}
                                      className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                                        isSolutionOpen
                                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                                          : 'bg-[#F8FAFC] text-[#1D4ED8] border border-slate-200 hover:bg-[#EFF6FF] hover:border-[#BFDBFE]'
                                      }`}
                                    >
                                      {isSolutionOpen ? (
                                        <>
                                          <ChevronUp className="w-4 h-4 shrink-0" />
                                          સોલ્યુશન છુપાવો (Hide Solution)
                                        </>
                                      ) : (
                                        <>
                                          <ChevronDown className="w-4 h-4 shrink-0" />
                                          સોલ્યુશન જુઓ (Show Solution)
                                        </>
                                      )}
                                    </button>
                                  </div>
                                )}

                                {/* Revealed Step-by-Step Gujarati Solution */}
                                {qItem.solution && isSolutionOpen && (
                                  <div className="mt-2 rounded-xl bg-[#F8FAFC] border border-emerald-200/80 p-3.5 sm:p-4 space-y-1.5">
                                    <p className="text-xs font-extrabold text-emerald-700">
                                      પગલાંવાર સોલ્યુશન:
                                    </p>
                                    <div className="text-sm text-[#1E293B] whitespace-pre-line leading-relaxed">
                                      {qItem.solution}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-6 text-center space-y-3">
              <p className="text-sm text-[#334155]">
                આ પેપર શિક્ષક દ્વારા બાહ્ય PDF લિંક તરીકે ઉમેરવામાં આવ્યું છે.
              </p>
              {paper.pdfUrl && (
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF]"
                >
                  <ExternalLink className="w-4 h-4" />
                  PDF ફાઇલ ખોલો / ડાઉનલોડ કરો
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
