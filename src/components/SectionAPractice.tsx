import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  RotateCcw,
  Play,
  Link2,
  Check,
  Sparkles,
  ListChecks,
  HelpCircle,
  FileEdit,
  CheckSquare,
} from 'lucide-react';
import {
  SECTION_A_BLANKS,
  SECTION_A_MATCH_SETS,
  SECTION_A_ONE_WORD,
  SECTION_A_TRUE_FALSE,
} from '../data/sectionAData';
import {
  Chapter,
  MatchPairSet,
  MCQQuestion,
  SectionASubTab,
  SubjectId,
  SubjectInfo,
} from '../types';

interface SectionAPracticeProps {
  subjectId: SubjectId;
  subjectInfo: SubjectInfo;
  chapters: Chapter[];
  subjectMCQs: MCQQuestion[];
  onLaunchMCQTest: (chapterId: string | 'all') => void;
}

const SECTION_A_TABS: {
  id: SectionASubTab;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'mcq', label: 'MCQ (OMR ટેસ્ટ)', shortLabel: 'MCQ (OMR)', icon: ListChecks },
  { id: 'blanks', label: 'ખાલી જગ્યા (Blanks)', shortLabel: 'ખાલી જગ્યા', icon: FileEdit },
  { id: 'tf', label: 'ખરાં-ખોટાં (True / False)', shortLabel: 'ખરાં-ખોટાં', icon: CheckSquare },
  { id: 'oneword', label: 'એક શબ્દ/અંક/વાક્યમાં ઉત્તર', shortLabel: 'એક શબ્દમાં ઉત્તર', icon: HelpCircle },
  { id: 'match', label: 'જોડકાં (Match the Pair)', shortLabel: 'જોડકાં', icon: Link2 },
];

const PAIR_BADGES = ['૧', '૨', '૩', '૪', '૫', '૬'];

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed + 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ================= Interactive Match-the-Pair Set Card =================
const MatchPairCard: React.FC<{
  set: MatchPairSet;
  chapterLabel?: string;
}> = ({ set, chapterLabel }) => {
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<{ leftId: string; rightId: string } | null>(null);
  const [revealed, setRevealed] = useState(false);

  const rightColumn = useMemo(
    () => deterministicShuffle(set.pairs, shuffleSeed + set.id.length * 7),
    [set.pairs, set.id, shuffleSeed]
  );

  const allMatched = matchedIds.length === set.pairs.length;

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id) || revealed) return;
    setWrongFlash(null);
    setSelectedLeftId((prev) => (prev === id ? null : id));
  };

  const handleSelectRight = (rightPairId: string) => {
    if (matchedIds.includes(rightPairId) || revealed) return;
    if (!selectedLeftId) return;

    if (selectedLeftId === rightPairId) {
      setMatchedIds((prev) => [...prev, rightPairId]);
      setSelectedLeftId(null);
      setWrongFlash(null);
    } else {
      setWrongFlash({ leftId: selectedLeftId, rightId: rightPairId });
      window.setTimeout(() => {
        setWrongFlash(null);
      }, 750);
    }
  };

  const handleReset = () => {
    setMatchedIds([]);
    setSelectedLeftId(null);
    setWrongFlash(null);
    setRevealed(false);
    setShuffleSeed((s) => s + 1);
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
        <div>
          {chapterLabel && (
            <p className="text-[11px] font-semibold text-[#64748B]">{chapterLabel}</p>
          )}
          <h4 className="text-sm sm:text-base font-extrabold text-[#0F172A] mt-0.5">
            {set.title}
          </h4>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-[#1D4ED8] bg-[#EFF6FF] px-2.5 py-1 rounded-lg tabular-nums">
            {matchedIds.length}/{set.pairs.length} સાચા
          </span>
          <button
            type="button"
            onClick={() => {
              setRevealed((r) => !r);
              setSelectedLeftId(null);
              setWrongFlash(null);
            }}
            className="min-h-[36px] px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#334155] flex items-center gap-1.5 cursor-pointer"
          >
            {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {revealed ? 'જવાબ છુપાવો' : 'સાચા જોડકાં'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="ફરીથી રમો"
            className="min-h-[36px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#475569] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            ફરીથી
          </button>
        </div>
      </div>

      {!allMatched && !revealed && (
        <p className="text-xs text-[#475569] bg-[#F8FAFC] border border-slate-200/80 rounded-xl px-3 py-2">
          {selectedLeftId
            ? 'હવે જમણી બાજુ (વિભાગ B) માંથી તેનો સાચો જવાબ ટેપ કરો.'
            : 'પહેલા ડાબી બાજુ (વિભાગ A) માંથી કોઈપણ એક વિગત ટેપ કરો.'}
        </p>
      )}

      {wrongFlash && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-bold text-red-700 flex items-center gap-2">
          <XCircle className="w-4 h-4 shrink-0" />
          ખોટું જોડકું! ફરી પ્રયાસ કરો.
        </div>
      )}

      {allMatched && !revealed && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-bold text-emerald-800 flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
            શાબાશ! બધા {set.pairs.length} જોડકાં સાચા જોડાઈ ગયા ✓
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            ફરી રમો
          </button>
        </div>
      )}

      {revealed ? (
        <div className="space-y-2">
          {set.pairs.map((pair, idx) => (
            <div
              key={pair.id}
              className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-2 font-bold text-[#0F172A]">
                <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  {PAIR_BADGES[idx] || idx + 1}
                </span>
                <span>{pair.left}</span>
              </div>
              <span className="hidden sm:inline text-emerald-600 font-bold">→</span>
              <div className="font-bold text-emerald-800 bg-white border border-emerald-200 px-3 py-1.5 rounded-lg">
                {pair.right}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* વિભાગ A (Left Column) */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-[#1D4ED8] px-1">વિભાગ A</p>
            {set.pairs.map((pair, idx) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedLeftId === pair.id;
              const isWrong = wrongFlash?.leftId === pair.id;
              const matchOrder = isMatched ? matchedIds.indexOf(pair.id) : -1;

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectLeft(pair.id)}
                  className={`w-full min-h-[50px] rounded-xl border p-3 text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-default'
                      : isWrong
                      ? 'bg-red-50 border-red-400 text-red-800'
                      : isSelected
                      ? 'bg-[#EFF6FF] border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20 text-[#1D4ED8]'
                      : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#2563EB]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        isMatched
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-slate-100 text-[#475569]'
                      }`}
                    >
                      {isMatched ? PAIR_BADGES[matchOrder] || matchOrder + 1 : idx + 1}
                    </span>
                    <span className="leading-snug">{pair.left}</span>
                  </span>
                  {isMatched && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* વિભાગ B (Right Column - Shuffled) */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-[#0F766E] px-1">વિભાગ B</p>
            {rightColumn.map((pair, idx) => {
              const isMatched = matchedIds.includes(pair.id);
              const isWrong = wrongFlash?.rightId === pair.id;
              const matchOrder = isMatched ? matchedIds.indexOf(pair.id) : -1;

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched || !selectedLeftId}
                  onClick={() => handleSelectRight(pair.id)}
                  className={`w-full min-h-[50px] rounded-xl border p-3 text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-all ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-default'
                      : isWrong
                      ? 'bg-red-50 border-red-400 text-red-800 cursor-pointer'
                      : selectedLeftId
                      ? 'bg-white border-slate-300 text-[#0F172A] hover:border-[#0F766E] hover:bg-teal-50/40 cursor-pointer'
                      : 'bg-slate-50/70 border-slate-200 text-[#475569] cursor-not-allowed'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        isMatched
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-[#475569]'
                      }`}
                    >
                      {isMatched
                        ? PAIR_BADGES[matchOrder] || matchOrder + 1
                        : String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-snug">{pair.right}</span>
                  </span>
                  {isMatched && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ================= Main Section A (24 Marks) Practice Component =================
export const SectionAPractice: React.FC<SectionAPracticeProps> = ({
  subjectId,
  subjectInfo,
  chapters,
  subjectMCQs,
  onLaunchMCQTest,
}) => {
  const [subTab, setSubTab] = useState<SectionASubTab>('mcq');
  const [chapterFilter, setChapterFilter] = useState<string>('all');

  // Blanks interactive state: selected option per question id + revealed ids
  const [blankChoices, setBlankChoices] = useState<Record<string, string>>({});
  const [revealedBlankIds, setRevealedBlankIds] = useState<string[]>([]);

  // True/False interactive state: picked boolean per question id
  const [tfChoices, setTfChoices] = useState<Record<string, boolean>>({});

  // One-word interactive state: revealed answer ids + mastered ids
  const [revealedOneWordIds, setRevealedOneWordIds] = useState<string[]>([]);
  const [masteredOneWordIds, setMasteredOneWordIds] = useState<string[]>([]);

  // Reset chapter filter when subject changes
  useEffect(() => {
    setChapterFilter('all');
  }, [subjectId]);

  const subjectBlanks = useMemo(
    () =>
      SECTION_A_BLANKS.filter(
        (b) =>
          b.subjectId === subjectId &&
          (chapterFilter === 'all' || b.chapterId === chapterFilter)
      ),
    [subjectId, chapterFilter]
  );

  const subjectTF = useMemo(
    () =>
      SECTION_A_TRUE_FALSE.filter(
        (q) =>
          q.subjectId === subjectId &&
          (chapterFilter === 'all' || q.chapterId === chapterFilter)
      ),
    [subjectId, chapterFilter]
  );

  const subjectOneWord = useMemo(
    () =>
      SECTION_A_ONE_WORD.filter(
        (q) =>
          q.subjectId === subjectId &&
          (chapterFilter === 'all' || q.chapterId === chapterFilter)
      ),
    [subjectId, chapterFilter]
  );

  const subjectMatchSets = useMemo(
    () => SECTION_A_MATCH_SETS.filter((m) => m.subjectId === subjectId),
    [subjectId]
  );

  const getChapterLabel = (chId: string) => {
    const ch = chapters.find((c) => c.id === chId);
    return ch ? `પ્રકરણ ${ch.number}: ${ch.title}` : '';
  };

  // Live scores for Blanks & True/False
  const blanksCorrectCount = subjectBlanks.filter(
    (b) => blankChoices[b.id] === b.answer
  ).length;
  const blanksAttemptedCount = subjectBlanks.filter((b) => blankChoices[b.id] !== undefined).length;

  const tfCorrectCount = subjectTF.filter(
    (q) => tfChoices[q.id] === q.isTrue
  ).length;
  const tfAttemptedCount = subjectTF.filter((q) => tfChoices[q.id] !== undefined).length;

  const oneWordMasteredCount = subjectOneWord.filter((q) =>
    masteredOneWordIds.includes(q.id)
  ).length;

  return (
    <div className="space-y-4">
      {/* Section A Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold text-blue-100 uppercase tracking-wide">
            GSEB બોર્ડ બ્લુપ્રિન્ટ · દરેક પ્રશ્નનો ૧ ગુણ
          </p>
          <h3 className="text-base sm:text-lg font-extrabold mt-0.5">
            વિભાગ A: હેતુલક્ષી પ્રેક્ટિસ (24 ગુણ) — {subjectInfo.shortName}
          </h3>
          <p className="text-xs text-blue-100 mt-0.5">
            MCQ, ખાલી જગ્યા, ખરાં-ખોટાં, એક શબ્દમાં ઉત્તર અને જોડકાં — બધા ૫ પ્રકાર એક જ જગ્યાએ.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onLaunchMCQTest('all')}
          className="min-h-[42px] px-4 rounded-xl bg-white text-[#1D4ED8] hover:bg-blue-50 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
        >
          <Play className="w-4 h-4" />
          ફુલ OMR ટેસ્ટ ({subjectMCQs.length})
        </button>
      </div>

      {/* 5 Sub-Tabs Navigation */}
      <div className="overflow-x-auto no-scrollbar -mx-1 px-1">
        <div className="inline-flex items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-2xl min-w-full sm:min-w-0">
          {SECTION_A_TABS.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1D4ED8] text-white shadow-xs'
                    : 'text-[#475569] hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= SUB-TAB 1: MCQ (OMR ટેસ્ટ) ================= */}
      {subTab === 'mcq' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold text-[#0F172A]">
                {subjectInfo.shortName} — સંપૂર્ણ વિષય OMR પ્રેક્ટિસ ટેસ્ટ
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] mt-0.5 tabular-nums">
                કુલ {subjectMCQs.length} પ્રશ્નો · વાસ્તવિક OMR બબલ શીટ (A, B, C, D) · તાત્કાલિક પરિણામ
              </p>
            </div>
            <button
              type="button"
              onClick={() => onLaunchMCQTest('all')}
              className="min-h-[44px] px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              ટેસ્ટ શરૂ કરો
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {chapters.map((ch) => {
              const count = subjectMCQs.filter((m) => m.chapterId === ch.id).length;
              return (
                <div
                  key={ch.id}
                  className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-[#64748B] tabular-nums">
                      પ્રકરણ {ch.number} · બોર્ડ ગુણભાર ~{ch.weightageMarks} ગુણ · {count} MCQs
                    </p>
                    <h4 className="text-base font-bold text-[#0F172A] mt-1">{ch.title}</h4>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{ch.shortSummary}</p>
                  </div>
                  <button
                    type="button"
                    disabled={count === 0}
                    onClick={() => onLaunchMCQTest(ch.id)}
                    className="min-h-[42px] w-full rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#1D4ED8] hover:text-white text-[#1D4ED8] text-xs font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-40 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    આ પ્રકરણની OMR ટેસ્ટ આપો
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 2: ખાલી જગ્યા (Blanks) ================= */}
      {subTab === 'blanks' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-white border border-slate-200 rounded-2xl p-3.5">
            <select
              aria-label="ખાલી જગ્યા માટે પ્રકરણ પસંદ કરો"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              className="min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all">બધા પ્રકરણો ({chapters.length})</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  પ્રકરણ {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <span className="text-xs font-bold text-[#1D4ED8] bg-[#EFF6FF] px-3 py-1.5 rounded-xl tabular-nums">
                સ્કોર: {blanksCorrectCount}/{blanksAttemptedCount} (કુલ {subjectBlanks.length})
              </span>
              {(blanksAttemptedCount > 0 || revealedBlankIds.length > 0) && (
                <button
                  type="button"
                  onClick={() => {
                    setBlankChoices({});
                    setRevealedBlankIds([]);
                  }}
                  className="min-h-[36px] px-3 rounded-xl border border-slate-200 text-xs font-bold text-[#475569] hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  રીસેટ
                </button>
              )}
            </div>
          </div>

          {subjectBlanks.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-[#64748B]">
              આ પ્રકરણ માટે હાલ ખાલી જગ્યા પ્રશ્નો નથી. “બધા પ્રકરણો” પસંદ કરો.
            </div>
          ) : (
            <div className="space-y-3">
              {subjectBlanks.map((item, idx) => {
                const chosen = blankChoices[item.id];
                const isRevealed = revealedBlankIds.includes(item.id);
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === item.answer;
                const parts = item.prompt.split('______');

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl bg-white border p-4 sm:p-5 space-y-3.5 transition-colors ${
                      isAnswered
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/20'
                          : 'border-red-300 bg-red-50/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold">
                        પ્રશ્ન {idx + 1} · {getChapterLabel(item.chapterId)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedBlankIds((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((x) => x !== item.id)
                              : [...prev, item.id]
                          )
                        }
                        className="text-xs font-bold text-[#1D4ED8] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            છુપાવો
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            જવાબ જુઓ
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-[#0F172A] leading-relaxed">
                      {parts[0]}
                      <span
                        className={`inline-block mx-1 px-2.5 py-0.5 rounded-lg border font-extrabold ${
                          isAnswered
                            ? isCorrect
                              ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                              : 'bg-red-100 border-red-400 text-red-800'
                            : isRevealed
                            ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                            : 'bg-slate-100 border-dashed border-slate-400 text-slate-400'
                        }`}
                      >
                        {isAnswered ? chosen : isRevealed ? item.answer : '________'}
                      </span>
                      {parts[1] || ''}
                    </p>

                    {/* Quick Option Buttons */}
                    <div className="flex flex-wrap gap-2">
                      {item.options.map((opt) => {
                        const isPicked = chosen === opt;
                        const isRightOpt = opt === item.answer;
                        let btnClass =
                          'bg-[#F8FAFC] border-slate-200 text-[#0F172A] hover:border-[#1D4ED8] hover:bg-[#EFF6FF]';
                        if (isAnswered) {
                          if (isRightOpt) {
                            btnClass = 'bg-emerald-600 border-emerald-600 text-white';
                          } else if (isPicked && !isRightOpt) {
                            btnClass = 'bg-red-600 border-red-600 text-white';
                          } else {
                            btnClass = 'bg-slate-50 border-slate-200 text-slate-400';
                          }
                        } else if (isRevealed && isRightOpt) {
                          btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-800';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setBlankChoices((prev) => ({ ...prev, [item.id]: opt }))
                            }
                            className={`min-h-[40px] px-4 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${btnClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {(isAnswered || isRevealed) && (
                      <div
                        className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                          isAnswered && !isCorrect
                            ? 'bg-amber-50 border border-amber-200 text-amber-900'
                            : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                        }`}
                      >
                        <strong>સાચો જવાબ: {item.answer}</strong>
                        {item.explanation ? ` — ${item.explanation}` : ''}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= SUB-TAB 3: ખરાં-ખોટાં (True / False) ================= */}
      {subTab === 'tf' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-white border border-slate-200 rounded-2xl p-3.5">
            <select
              aria-label="ખરાં-ખોટાં માટે પ્રકરણ પસંદ કરો"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              className="min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all">બધા પ્રકરણો ({chapters.length})</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  પ્રકરણ {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              <span className="text-xs font-bold text-[#1D4ED8] bg-[#EFF6FF] px-3 py-1.5 rounded-xl tabular-nums">
                સાચા: {tfCorrectCount}/{tfAttemptedCount} (કુલ {subjectTF.length})
              </span>
              {tfAttemptedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setTfChoices({})}
                  className="min-h-[36px] px-3 rounded-xl border border-slate-200 text-xs font-bold text-[#475569] hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  રીસેટ
                </button>
              )}
            </div>
          </div>

          {subjectTF.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-[#64748B]">
              આ પ્રકરણ માટે હાલ ખરાં-ખોટાં પ્રશ્નો નથી. “બધા પ્રકરણો” પસંદ કરો.
            </div>
          ) : (
            <div className="space-y-3">
              {subjectTF.map((item, idx) => {
                const picked = tfChoices[item.id];
                const isAnswered = picked !== undefined;
                const isCorrect = picked === item.isTrue;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl bg-white border p-4 sm:p-5 space-y-3.5 transition-colors ${
                      isAnswered
                        ? isCorrect
                          ? 'border-emerald-300 bg-emerald-50/20'
                          : 'border-red-300 bg-red-50/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#64748B]">
                      વિધાન {idx + 1} · {getChapterLabel(item.chapterId)}
                    </p>
                    <h4 className="text-sm sm:text-base font-bold text-[#0F172A] leading-relaxed">
                      {item.statement}
                    </h4>

                    <div className="grid grid-cols-2 gap-2.5 max-w-sm">
                      {[
                        { val: true, label: 'ખરું ✓' },
                        { val: false, label: 'ખોટું ✗' },
                      ].map(({ val, label }) => {
                        const isThisPicked = picked === val;
                        const isThisCorrect = item.isTrue === val;
                        let style =
                          'bg-white border-slate-200 text-[#0F172A] hover:border-[#1D4ED8] hover:bg-[#EFF6FF]';

                        if (isAnswered) {
                          if (isThisPicked && isCorrect) {
                            style = 'bg-emerald-600 border-emerald-600 text-white';
                          } else if (isThisPicked && !isCorrect) {
                            style = 'bg-red-600 border-red-600 text-white';
                          } else if (isThisCorrect) {
                            style = 'bg-emerald-50 border-emerald-400 text-emerald-800';
                          } else {
                            style = 'bg-slate-50 border-slate-200 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() =>
                              setTfChoices((prev) => ({ ...prev, [item.id]: val }))
                            }
                            className={`min-h-[44px] rounded-xl border text-sm font-extrabold transition-colors cursor-pointer ${style}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${
                          isCorrect
                            ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                            : 'bg-red-50 border border-red-200 text-red-900'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <strong>
                            {isCorrect ? 'સાચો જવાબ! ' : `ખોટું — સાચું વિધાન: ${item.isTrue ? 'ખરું ✓' : 'ખોટું ✗'}. `}
                          </strong>
                          {item.explanation}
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

      {/* ================= SUB-TAB 4: એક શબ્દ/અંક/વાક્યમાં ઉત્તર ================= */}
      {subTab === 'oneword' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-white border border-slate-200 rounded-2xl p-3.5">
            <select
              aria-label="એક શબ્દ ઉત્તર માટે પ્રકરણ પસંદ કરો"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              className="min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all">બધા પ્રકરણો ({chapters.length})</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  પ્રકરણ {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl tabular-nums">
                આવડી ગયા: {oneWordMasteredCount}/{subjectOneWord.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  const allShown =
                    subjectOneWord.length > 0 &&
                    subjectOneWord.every((q) => revealedOneWordIds.includes(q.id));
                  if (allShown) {
                    setRevealedOneWordIds([]);
                  } else {
                    setRevealedOneWordIds(subjectOneWord.map((q) => q.id));
                  }
                }}
                className="min-h-[36px] px-3 rounded-xl border border-slate-200 text-xs font-bold text-[#1D4ED8] hover:bg-[#EFF6FF] cursor-pointer"
              >
                {subjectOneWord.length > 0 &&
                subjectOneWord.every((q) => revealedOneWordIds.includes(q.id))
                  ? 'બધા જવાબ છુપાવો'
                  : 'બધા જવાબ જુઓ'}
              </button>
            </div>
          </div>

          <p className="text-xs text-[#64748B]">
            પહેલા મનમાં ૧ ગુણનો સાચો જવાબ વિચારો, પછી “જવાબ જુઓ” પર ટેપ કરીને ચકાસણી કરો.
          </p>

          {subjectOneWord.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-[#64748B]">
              આ પ્રકરણ માટે હાલ એક શબ્દ/વાક્યના પ્રશ્નો નથી. “બધા પ્રકરણો” પસંદ કરો.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {subjectOneWord.map((item, idx) => {
                const isShown = revealedOneWordIds.includes(item.id);
                const isMastered = masteredOneWordIds.includes(item.id);

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl bg-white border p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-colors ${
                      isMastered ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#64748B]">
                        પ્રશ્ન {idx + 1} · {getChapterLabel(item.chapterId)}
                      </p>
                      <h4 className="text-sm sm:text-base font-bold text-[#0F172A] leading-relaxed">
                        {item.question}
                      </h4>
                      {item.hint && !isShown && (
                        <p className="text-xs text-[#64748B]">હિન્ટ: {item.hint}</p>
                      )}
                    </div>

                    {isShown && (
                      <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3.5">
                        <p className="text-[11px] font-bold text-[#1D4ED8] mb-0.5">સાચો ઉત્તર (૧ ગુણ):</p>
                        <p className="text-sm font-extrabold text-[#0F172A] leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedOneWordIds((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((x) => x !== item.id)
                              : [...prev, item.id]
                          )
                        }
                        className="min-h-[40px] px-3.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        {isShown ? (
                          <>
                            <EyeOff className="w-4 h-4" />
                            જવાબ છુપાવો
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4" />
                            જવાબ જુઓ
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setMasteredOneWordIds((prev) =>
                            prev.includes(item.id)
                              ? prev.filter((x) => x !== item.id)
                              : [...prev, item.id]
                          )
                        }
                        className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isMastered
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white border-slate-200 text-[#334155] hover:bg-slate-50'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        આવડી ગયું
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= SUB-TAB 5: જોડકાં (Match the Pair) ================= */}
      {subTab === 'match' && (
        <div className="space-y-4">
          {subjectMatchSets.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-[#64748B]">
              આ વિષય માટે હાલ કોઈ જોડકાં સેટ ઉપલબ્ધ નથી.
            </div>
          ) : (
            subjectMatchSets.map((set) => (
              <MatchPairCard
                key={set.id}
                set={set}
                chapterLabel={getChapterLabel(set.chapterId)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};
