import React, { useMemo, useState } from 'react';
import { Shuffle, Clock, CheckSquare, Square, Play, Layers } from 'lucide-react';
import { CHAPTERS, SUBJECTS } from '../data/subjects';
import { useApp } from '../context/AppContext';
import { ActiveTestConfig, SubjectId } from '../types';

interface TestGeneratorViewProps {
  onStartTest: (config: ActiveTestConfig) => void;
}

export const TestGeneratorView: React.FC<TestGeneratorViewProps> = ({ onStartTest }) => {
  const { allMCQs, showToast } = useApp();
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('maths');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [questionCount, setQuestionCount] = useState<10 | 20 | 30>(10);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(15);

  const visibleChapters = useMemo(() => {
    if (selectedSubject === 'all') return CHAPTERS;
    return CHAPTERS.filter((c) => c.subjectId === selectedSubject);
  }, [selectedSubject]);

  const effectiveChapterIds = useMemo(() => {
    const validIds = visibleChapters.map((c) => c.id);
    const chosen = selectedChapterIds.filter((id) => validIds.includes(id));
    return chosen.length > 0 ? chosen : validIds;
  }, [visibleChapters, selectedChapterIds]);

  const availablePool = useMemo(() => {
    return allMCQs.filter((q) => effectiveChapterIds.includes(q.chapterId));
  }, [allMCQs, effectiveChapterIds]);

  const toggleChapter = (id: string) => {
    setSelectedChapterIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    if (availablePool.length === 0) {
      showToast('પસંદ કરેલા પ્રકરણોમાં કોઈ MCQ ઉપલબ્ધ નથી.', 'error');
      return;
    }

    const shuffled = [...availablePool].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, Math.min(questionCount, shuffled.length));

    const subjLabel =
      selectedSubject === 'all'
        ? 'મિશ્ર બોર્ડ મોક ટેસ્ટ'
        : SUBJECTS.find((s) => s.id === selectedSubject)?.shortName || 'OMR ટેસ્ટ';

    onStartTest({
      title: `${subjLabel} — ઓટોમેટિક OMR ટેસ્ટ (${picked.length} પ્રશ્નો)`,
      subjectId: selectedSubject === 'all' ? 'mixed' : selectedSubject,
      questions: picked,
      timeLimitMinutes,
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
            <Shuffle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
              ઓટોમેટિક OMR ટેસ્ટ જનરેટર
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              વિષય, પ્રકરણો, પ્રશ્નોની સંખ્યા અને સમય પસંદ કરો — તરત જ નવી રેન્ડમ OMR ટેસ્ટ તૈયાર થશે.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Step 1 & 2: Subject + Chapters */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5">
            <h3 className="text-sm font-bold text-[#0F172A]">૧. વિષય પસંદ કરો</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedSubject('all');
                  setSelectedChapterIds([]);
                }}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedSubject === 'all'
                    ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                    : 'bg-white border-slate-200 text-[#334155] hover:border-[#2563EB]'
                }`}
              >
                બધા વિષયો (મિશ્ર)
              </button>
              {SUBJECTS.map((subj) => (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => {
                    setSelectedSubject(subj.id);
                    setSelectedChapterIds([]);
                  }}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    selectedSubject === subj.id
                      ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                      : 'bg-white border-slate-200 text-[#334155] hover:border-[#2563EB]'
                  }`}
                >
                  {subj.shortName}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">૨. પ્રકરણો પસંદ કરો</h3>
                <p className="text-xs text-[#64748B]">
                  કોઈ પસંદ ન કરો તો બધા પ્રકરણો આપોઆપ સામેલ થશે.
                </p>
              </div>
              {selectedChapterIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedChapterIds([])}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  બધા પસંદ કરો
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[320px] overflow-y-auto pr-1">
              {visibleChapters.map((ch) => {
                const checked = selectedChapterIds.includes(ch.id);
                const chMcqCount = allMCQs.filter((q) => q.chapterId === ch.id).length;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleChapter(ch.id)}
                    className={`min-h-[48px] text-left rounded-xl border p-3 flex items-start gap-2.5 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#0F172A]'
                        : 'bg-white border-slate-200 text-[#334155] hover:bg-slate-50'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-snug">
                        {ch.number}. {ch.title}
                      </p>
                      <p className="text-[11px] text-[#64748B] tabular-nums">
                        {chMcqCount} MCQs ઉપલબ્ધ
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3 & 4: Question Count, Timer, Launch */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-5">
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#1D4ED8]" />
              ૩. પ્રશ્નોની સંખ્યા
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              {([10, 20, 30] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuestionCount(cnt)}
                  className={`min-h-[46px] rounded-xl border text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                    questionCount === cnt
                      ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                      : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#2563EB]'
                  }`}
                >
                  {cnt} પ્રશ્નો
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1D4ED8]" />
              ૪. સમય મર્યાદા
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
              {[10, 15, 20, 30].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setTimeLimitMinutes(mins)}
                  className={`min-h-[44px] rounded-xl border text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                    timeLimitMinutes === mins
                      ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                      : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#2563EB]'
                  }`}
                >
                  {mins} મિનિટ
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1 text-xs text-[#475569] tabular-nums">
            <p>
              પસંદ કરેલ પ્રશ્નબેંકમાં ઉપલબ્ધ પ્રશ્નો:{' '}
              <strong className="text-[#0F172A]">{availablePool.length}</strong>
            </p>
            <p>
              આ ટેસ્ટમાં આવનારા પ્રશ્નો:{' '}
              <strong className="text-[#1D4ED8]">
                {Math.min(questionCount, availablePool.length)}
              </strong>{' '}
              (સમય: {timeLimitMinutes} મિનિટ)
            </p>
            {availablePool.length < questionCount && (
              <p className="text-amber-700 pt-1">
                નોંધ: વધુ પ્રશ્નો માટે "બધા વિષયો" પસંદ કરો અથવા શિક્ષક એડમિન પેનલથી નવા MCQ ઉમેરો.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="w-full min-h-[50px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4" />
            રેન્ડમ OMR ટેસ્ટ શરૂ કરો
          </button>
        </div>
      </div>
    </div>
  );
};
