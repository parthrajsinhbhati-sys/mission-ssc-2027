import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import {
  AlertTriangle,
  Play,
  TrendingUp,
  CheckCircle2,
  Target,
  Clock,
  BarChart3,
} from 'lucide-react';
import { CHAPTERS, SUBJECTS } from '../data/subjects';
import { useApp } from '../context/AppContext';
import { ActiveTestConfig, NavTab, SubjectId } from '../types';

interface AnalyticsViewProps {
  onStartTest: (config: ActiveTestConfig) => void;
  onNavigateTab: (tab: NavTab) => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  onStartTest,
  onNavigateTab,
}) => {
  const { state, allMCQs, allIMPQuestions } = useApp();

  // Compute subject-level and chapter-level accuracy from test history
  const { subjectChartData, weakChapters, strongChapters, avgAccuracy } = useMemo(() => {
    const subjStats: Record<SubjectId, { total: number; correct: number }> = {
      maths: { total: 0, correct: 0 },
      science: { total: 0, correct: 0 },
      social: { total: 0, correct: 0 },
      english: { total: 0, correct: 0 },
    };

    const chMap = new Map<
      string,
      { chapterId: string; subjectId: SubjectId; total: number; correct: number }
    >();

    state.testHistory.forEach((attempt) => {
      attempt.chapterStats.forEach((cs) => {
        if (subjStats[cs.subjectId]) {
          subjStats[cs.subjectId].total += cs.total;
          subjStats[cs.subjectId].correct += cs.correct;
        }
        const prev = chMap.get(cs.chapterId);
        if (prev) {
          prev.total += cs.total;
          prev.correct += cs.correct;
        } else {
          chMap.set(cs.chapterId, { ...cs });
        }
      });
    });

    const chartData = SUBJECTS.map((s) => {
      const st = subjStats[s.id];
      const acc = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      return {
        subjectId: s.id,
        name: s.shortName,
        ચોકસાઈ: acc,
        attempted: st.total,
      };
    });

    const allChaptersEvaluated = Array.from(chMap.values()).map((c) => {
      const chInfo = CHAPTERS.find((item) => item.id === c.chapterId);
      const subjInfo = SUBJECTS.find((item) => item.id === c.subjectId);
      const accuracy = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
      return {
        ...c,
        accuracy,
        chapterTitle: chInfo?.title || c.chapterId,
        chapterNumber: chInfo?.number || 0,
        subjectName: subjInfo?.shortName || '',
      };
    });

    const weak = allChaptersEvaluated
      .filter((c) => c.accuracy < 60)
      .sort((a, b) => a.accuracy - b.accuracy);

    const strong = allChaptersEvaluated
      .filter((c) => c.accuracy >= 60)
      .sort((a, b) => b.accuracy - a.accuracy);

    const avg =
      state.testHistory.length > 0
        ? Math.round(
            state.testHistory.reduce((sum, t) => sum + t.accuracy, 0) /
              state.testHistory.length
          )
        : 0;

    return {
      subjectChartData: chartData,
      weakChapters: weak,
      strongChapters: strong,
      avgAccuracy: avg,
    };
  }, [state.testHistory]);

  const practiceChapter = (chapterId: string, subjectId: SubjectId, chapterTitle: string) => {
    const questions = allMCQs.filter((q) => q.chapterId === chapterId);
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    onStartTest({
      title: `પુનઃ પ્રેક્ટિસ: ${chapterTitle}`,
      subjectId,
      questions: shuffled,
      timeLimitMinutes: Math.max(5, Math.ceil(shuffled.length * 1.5)),
    });
  };

  const launchQuickDiagnostic = () => {
    const shuffled = [...allMCQs].sort(() => Math.random() - 0.5).slice(0, 10);
    onStartTest({
      title: 'બોર્ડ તૈયારી નિદાન ટેસ્ટ (૧૦ પ્રશ્નો)',
      subjectId: 'mixed',
      questions: shuffled,
      timeLimitMinutes: 10,
    });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
              સ્માર્ટ એનાલિટિક્સ અને નબળા પ્રકરણ વિશ્લેષણ
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              OMR ટેસ્ટના પરિણામોના આધારે ૬૦% થી ઓછી ચોકસાઈ ધરાવતા પ્રકરણો આપોઆપ ઓળખાય છે.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={launchQuickDiagnostic}
          className="min-h-[44px] px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
        >
          <Play className="w-4 h-4" />
          ઝડપી નિદાન ટેસ્ટ
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs text-[#64748B]">કુલ આપેલી ટેસ્ટ</p>
          <p className="text-2xl font-extrabold text-[#0F172A] tabular-nums mt-1">
            {state.testHistory.length}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs text-[#64748B]">સરેરાશ ચોકસાઈ</p>
          <p className="text-2xl font-extrabold text-[#1D4ED8] tabular-nums mt-1">
            {avgAccuracy}%
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs text-[#64748B]">ધ્યાન આપવા જેવા પ્રકરણો</p>
          <p className="text-2xl font-extrabold text-amber-600 tabular-nums mt-1">
            {weakChapters.length}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs text-[#64748B]">IMP રિવિઝન પૂર્ણ</p>
          <p className="text-2xl font-extrabold text-emerald-700 tabular-nums mt-1">
            {state.revisedQuestionIds.length}/{allIMPQuestions.length}
          </p>
        </div>
      </div>

      {state.testHistory.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center mx-auto">
            <Target className="w-7 h-7" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
              હજુ સુધી કોઈ OMR ટેસ્ટ આપવામાં આવી નથી
            </h3>
            <p className="text-sm text-[#64748B]">
              તમારા નબળા અને મજબૂત પ્રકરણોનો ગ્રાફ જોવા માટે માત્ર ૧૦ પ્રશ્નોની ઝડપી OMR પ્રેક્ટિસ ટેસ્ટ આપો.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={launchQuickDiagnostic}
              className="min-h-[44px] px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              પ્રથમ નિદાન ટેસ્ટ શરૂ કરો
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('test')}
              className="min-h-[44px] px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-semibold cursor-pointer"
            >
              કસ્ટમ ટેસ્ટ બનાવો
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Charts Grid: Bar Chart + Radar Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">
                  વિષયવાર ચોકસાઈ (Accuracy %)
                </h3>
                <p className="text-xs text-[#64748B]">દરેક વિષયમાં OMR પ્રશ્નોની સરેરાશ ચોકસાઈ</p>
              </div>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectChartData} margin={{ top: 10, right: 12, left: -16, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#334155' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} unit="%" />
                    <Tooltip
                      formatter={(value) => [`${value}%`, 'ચોકસાઈ']}
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E2E8F0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="ચોકસાઈ" fill="#1D4ED8" radius={[8, 8, 0, 0]} maxBarSize={48} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">બોર્ડ તૈયારી રડાર</h3>
                <p className="text-xs text-[#64748B]">ચારેય વિષયોનું સંતુલિત વિશ્લેષણ</p>
              </div>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="72%" data={subjectChartData}>
                    <PolarGrid stroke="#CBD5E1" />
                    <PolarAngleAxis dataKey="name" tick={{ fontSize: 11, fill: '#334155' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Radar
                      name="ચોકસાઈ %"
                      dataKey="ચોકસાઈ"
                      stroke="#1D4ED8"
                      fill="#2563EB"
                      fillOpacity={0.28}
                    />
                    <Tooltip formatter={(value) => [`${value}%`, 'ચોકસાઈ']} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Weak Chapters Section (< 60%) */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    ધ્યાન આપવા જેવા પ્રકરણો (Weak Chapters)
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    ૬૦% થી ઓછી ચોકસાઈ ધરાવતા પ્રકરણો — સીધો ફરી મહાવરો કરો
                  </p>
                </div>
              </div>
            </div>

            {weakChapters.length === 0 ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-sm text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  શાબાશ! અત્યાર સુધી આપેલા તમામ પ્રકરણોમાં તમારી ચોકસાઈ ૬૦% કે તેથી વધુ છે.
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {weakChapters.map((wc) => (
                  <div
                    key={wc.chapterId}
                    className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#64748B]">
                        {wc.subjectName} · પ્રકરણ {wc.chapterNumber}
                      </p>
                      <h4 className="text-sm font-bold text-[#0F172A] truncate mt-0.5">
                        {wc.chapterTitle}
                      </h4>
                      <p className="text-xs font-bold text-red-700 mt-1 tabular-nums">
                        ચોકસાઈ: {wc.accuracy}% ({wc.correct}/{wc.total} સાચા)
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        practiceChapter(wc.chapterId, wc.subjectId, wc.chapterTitle)
                      }
                      className="min-h-[42px] px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5" />
                      ફરી પ્રેક્ટિસ કરો
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Strong Chapters & Recent Attempts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {strongChapters.length > 0 && (
              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  મજબૂત પ્રકરણો (૬૦%+)
                </h3>
                <div className="divide-y divide-slate-100">
                  {strongChapters.slice(0, 6).map((sc) => (
                    <div key={sc.chapterId} className="py-2.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A] truncate">
                          {sc.chapterTitle}
                        </p>
                        <p className="text-xs text-[#64748B]">{sc.subjectName}</p>
                      </div>
                      <span className="text-sm font-bold text-emerald-700 tabular-nums shrink-0">
                        {sc.accuracy}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#1D4ED8]" />
                તાજેતરની OMR ટેસ્ટ હિસ્ટ્રી
              </h3>
              <div className="divide-y divide-slate-100">
                {state.testHistory.slice(0, 6).map((t) => (
                  <div key={t.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] truncate">{t.title}</p>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {new Date(t.dateISO).toLocaleDateString('gu-IN')} · {t.correctCount}/
                        {t.totalQuestions} સાચા
                      </p>
                    </div>
                    <span
                      className={`text-sm font-extrabold tabular-nums shrink-0 ${
                        t.accuracy >= 60 ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {t.accuracy}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
