import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Award,
  AlertTriangle,
} from 'lucide-react';
import { CHAPTERS } from '../data/subjects';
import { useApp } from '../context/AppContext';
import { ActiveTestConfig, ChapterAttemptStat, TestAttempt } from '../types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface OMRQuizRunnerProps {
  config: ActiveTestConfig;
  onExit: () => void;
}

export const OMRQuizRunner: React.FC<OMRQuizRunnerProps> = ({ config, onExit }) => {
  const { recordTestAttempt } = useApp();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(config.timeLimitMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const startedAtRef = useRef<number>(Date.now());
  const submittedRef = useRef<boolean>(false);

  const questions = config.questions;
  const currentQ = questions[currentIdx];

  const finalizeQuiz = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitted(true);
    setShowConfirmSubmit(false);

    const elapsedSeconds = Math.max(
      1,
      Math.min(
        config.timeLimitMinutes * 60,
        Math.round((Date.now() - startedAtRef.current) / 1000)
      )
    );

    let correctCount = 0;
    const chapterMap = new Map<string, ChapterAttemptStat>();

    questions.forEach((q) => {
      const selected = answers[q.id];
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) correctCount += 1;

      const existing = chapterMap.get(q.chapterId);
      if (existing) {
        existing.total += 1;
        if (isCorrect) existing.correct += 1;
      } else {
        chapterMap.set(q.chapterId, {
          chapterId: q.chapterId,
          subjectId: q.subjectId,
          total: 1,
          correct: isCorrect ? 1 : 0,
        });
      }
    });

    const accuracy =
      questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

    const attempt: TestAttempt = {
      id: `test-${Date.now()}`,
      dateISO: new Date().toISOString(),
      subjectId: config.subjectId,
      title: config.title,
      totalQuestions: questions.length,
      correctCount,
      accuracy,
      durationSeconds: elapsedSeconds,
      chapterStats: Array.from(chapterMap.values()),
    };

    recordTestAttempt(attempt);
  };

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalizeQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, answers]);

  const answeredCount = Object.keys(answers).length;
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const results = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    questions.forEach((q) => {
      if (answers[q.id] === undefined) skipped += 1;
      else if (answers[q.id] === q.correctIndex) correct += 1;
      else wrong += 1;
    });
    const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    return { correct, wrong, skipped, pct };
  }, [answers, questions]);

  const handleRestart = () => {
    submittedRef.current = false;
    startedAtRef.current = Date.now();
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(config.timeLimitMinutes * 60);
    setSubmitted(false);
    setShowConfirmSubmit(false);
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center space-y-4">
        <p className="text-base font-semibold text-[#0F172A]">
          પસંદ કરેલા વિભાગમાં કોઈ MCQ પ્રશ્નો ઉપલબ્ધ નથી.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
        >
          પાછા જાઓ
        </button>
      </div>
    );
  }

  if (submitted) {
    const performanceMsg =
      results.pct >= 80
        ? 'ઉત્તમ પ્રદર્શન! તમારી તૈયારી બોર્ડ પરીક્ષા માટે મજબૂત છે.'
        : results.pct >= 60
        ? 'સારું પ્રદર્શન! થોડા વધુ પુનરાવર્તનથી ૮૦%+ મેળવી શકાશે.'
        : 'વધુ મહાવરાની જરૂર છે. ખોટા પ્રશ્નોના જવાબ ધ્યાનથી વાંચી ફરી ટેસ્ટ આપો.';

    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">OMR ટેસ્ટ પરિણામ</p>
              <h2 className="text-xl font-bold text-[#0F172A] mt-1">{config.title}</h2>
              <p className="text-sm text-[#475569] mt-1">{performanceMsg}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] flex flex-col items-center justify-center">
                <span className="text-xl font-extrabold text-[#1D4ED8] tabular-nums">
                  {results.pct}%
                </span>
                <span className="text-[11px] font-medium text-[#475569]">ચોકસાઈ</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200/70 p-3.5 text-center">
              <p className="text-xs font-medium text-emerald-800">સાચા જવાબ</p>
              <p className="text-2xl font-bold text-emerald-700 tabular-nums mt-0.5">
                {results.correct}
              </p>
            </div>
            <div className="rounded-xl bg-red-50 border border-red-200/70 p-3.5 text-center">
              <p className="text-xs font-medium text-red-800">ખોટા જવાબ</p>
              <p className="text-2xl font-bold text-red-700 tabular-nums mt-0.5">
                {results.wrong}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-center">
              <p className="text-xs font-medium text-slate-600">છોડેલા પ્રશ્ન</p>
              <p className="text-2xl font-bold text-slate-800 tabular-nums mt-0.5">
                {results.skipped}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              ફરી ટેસ્ટ આપો
            </button>
            <button
              type="button"
              onClick={onExit}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
            >
              પાછા જાઓ
            </button>
            <span className="text-xs text-[#475569] flex items-center gap-1.5 ml-auto">
              <Award className="w-4 h-4 text-[#1D4ED8]" />
              પરિણામ એનાલિટિક્સમાં આપોઆપ સાચવાયું છે
            </span>
          </div>
        </div>

        {/* વિગતવાર ઉત્તર સમીક્ષા */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-[#0F172A]">પ્રશ્નવાર સમીક્ષા અને સાચા ઉત્તરો</h3>
          {questions.map((q, index) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            const isSkipped = chosen === undefined;
            const chapter = CHAPTERS.find((c) => c.id === q.chapterId);

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#64748B]">
                      પ્રશ્ન {index + 1} · {chapter ? chapter.title : ''}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[#0F172A] mt-1">
                      {q.question}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1 text-xs font-semibold">
                    {isCorrect ? (
                      <span className="text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        સાચો
                      </span>
                    ) : isSkipped ? (
                      <span className="text-slate-500">છોડેલો</span>
                    ) : (
                      <span className="text-red-600 flex items-center gap-1">
                        <XCircle className="w-4 h-4" />
                        ખોટો
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isRightOpt = optIdx === q.correctIndex;
                    const isUserWrong = chosen === optIdx && !isRightOpt;
                    let cls = 'border-slate-200 bg-slate-50/70 text-[#334155]';
                    if (isRightOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                    else if (isUserWrong) cls = 'border-red-400 bg-red-50 text-red-900';

                    return (
                      <div
                        key={optIdx}
                        className={`rounded-xl border px-3.5 py-2.5 text-sm flex items-center gap-2.5 ${cls}`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            isRightOpt
                              ? 'bg-emerald-600 text-white'
                              : isUserWrong
                              ? 'bg-red-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-700'
                          }`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>

                <p className="text-xs sm:text-sm text-[#475569] bg-[#F8FAFC] rounded-xl p-3 border border-slate-100">
                  <strong className="text-[#0F172A]">સમજૂતી:</strong> {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top OMR Status Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="text-xs font-semibold text-[#1D4ED8] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            ટેસ્ટ બહાર નીકળો
          </button>
          <h2 className="text-base font-bold text-[#0F172A] truncate mt-0.5">{config.title}</h2>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="text-[11px] text-[#64748B]">ભરેલા ગોળ (OMR)</p>
            <p className="text-sm font-bold text-[#0F172A] tabular-nums">
              {answeredCount} / {questions.length}
            </p>
          </div>
          <div
            className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 font-mono text-sm font-bold tabular-nums ${
              secondsLeft <= 60
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTime(secondsLeft)}
          </div>
        </div>
      </div>

      {/* Main Split: Question + Realistic OMR Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Active Question & Bubble Selector */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#64748B] border-b border-slate-100 pb-3">
            <span className="font-semibold text-[#1D4ED8] tabular-nums">
              પ્રશ્ન {currentIdx + 1} / {questions.length}
            </span>
            <span>
              {CHAPTERS.find((c) => c.id === currentQ.chapterId)?.title || ''}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#0F172A] leading-relaxed">
            {currentQ.question}
          </h3>

          {/* OMR Bubble Option Rows */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, optIdx) => {
              const isSelected = answers[currentQ.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [currentQ.id]: optIdx,
                    }))
                  }
                  className={`w-full min-h-[52px] text-left rounded-xl border p-3.5 flex items-center gap-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#0F172A] shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-[#1E293B]'
                  }`}
                >
                  {/* Realistic OMR Bubble */}
                  <span
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold shrink-0 transition-colors ${
                      isSelected
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                        : 'border-slate-400 bg-white text-slate-600'
                    }`}
                  >
                    {OPTION_LETTERS[optIdx]}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 rounded-xl border border-slate-200 text-sm font-semibold text-[#334155] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              પાછળ
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="min-h-[44px] px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                આગળનો પ્રશ્ન
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(true)}
                className="min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                OMR સબમિટ કરો
              </button>
            )}
          </div>
        </div>

        {/* Right: Authentic OMR Answer Sheet Grid */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">OMR ઉત્તરપત્રક (Bubble Sheet)</h4>
              <p className="text-xs text-[#64748B]">ગોળ પર ટેપ કરી સીધો જવાબ ભરી શકો છો</p>
            </div>
            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              સબમિટ કરો
            </button>
          </div>

          <div className="max-h-[340px] overflow-y-auto pr-1 space-y-1.5">
            {questions.map((q, idx) => {
              const selected = answers[q.id];
              const isActive = idx === currentIdx;
              return (
                <div
                  key={q.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 cursor-pointer transition-colors ${
                    isActive ? 'bg-[#EFF6FF] ring-1 ring-[#BFDBFE]' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-bold text-[#334155] w-8 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <div className="flex items-center gap-2.5">
                    {OPTION_LETTERS.map((letter, optIdx) => {
                      const filled = selected === optIdx;
                      return (
                        <button
                          key={letter}
                          type="button"
                          aria-label={`પ્રશ્ન ${idx + 1} વિકલ્પ ${letter}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentIdx(idx);
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                          className={`w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center transition-colors cursor-pointer ${
                            filled
                              ? 'bg-[#0F172A] border-[#0F172A] text-white'
                              : 'bg-white border-slate-300 text-slate-600 hover:border-[#1D4ED8]'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Confirm Submit Modal */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">ટેસ્ટ સબમિટ કરવી છે?</h3>
                <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                  તમે {questions.length} માંથી {answeredCount} પ્રશ્નોના જવાબ આપ્યા છે.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(false)}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-200 text-sm font-semibold text-[#334155] hover:bg-slate-50 cursor-pointer"
              >
                પાછા જાઓ
              </button>
              <button
                type="button"
                onClick={finalizeQuiz}
                className="flex-1 min-h-[44px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
              >
                હા, પરિણામ જુઓ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
