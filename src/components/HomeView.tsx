import React, { useEffect, useMemo, useState } from 'react';
import {
  Flame,
  Trophy,
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  Languages,
  ChevronRight,
  RefreshCw,
  Lightbulb,
  Quote,
  Award,
  Bookmark,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  BOARD_TIPS,
  CHAPTERS,
  DAILY_QUOTES,
  SCHOOL_CLASSMATES,
  SUBJECTS,
} from '../data/subjects';
import { useApp } from '../context/AppContext';
import { BadgeItem, NavTab, SubjectId } from '../types';
import { PWAInstallBanner } from './PWAInstallBanner';

interface HomeViewProps {
  onOpenSubject: (subjectId: SubjectId) => void;
  onNavigateTab: (tab: NavTab) => void;
}

const EXAM_TARGET_MS = new Date('2027-03-01T10:00:00+05:30').getTime();

function computeCountdown(nowMs: number) {
  const diff = Math.max(0, EXAM_TARGET_MS - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const SubjectIcon: React.FC<{ id: SubjectId; className?: string }> = ({ id, className = 'w-5 h-5' }) => {
  switch (id) {
    case 'maths':
      return <Calculator className={className} />;
    case 'science':
      return <FlaskConical className={className} />;
    case 'social':
      return <Globe2 className={className} />;
    case 'english':
      return <Languages className={className} />;
  }
};

const BadgeIcon: React.FC<{ name: BadgeItem['iconName']; className?: string }> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'trophy':
      return <Trophy className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'globe':
      return <Globe2 className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'bookmark':
      return <Bookmark className={className} />;
    case 'award':
      return <Award className={className} />;
  }
};

export const HomeView: React.FC<HomeViewProps> = ({ onOpenSubject, onNavigateTab }) => {
  const { state, allIMPQuestions, badges, setStudentName } = useApp();
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [nameInput, setNameInput] = useState('');
  const [quoteIdx, setQuoteIdx] = useState(() => {
    const dayOfYear = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return dayOfYear % DAILY_QUOTES.length;
  });

  useEffect(() => {
    const interval = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdown = useMemo(() => computeCountdown(nowMs), [nowMs]);
  const activeQuote = DAILY_QUOTES[quoteIdx % DAILY_QUOTES.length];
  const activeTip = BOARD_TIPS[quoteIdx % BOARD_TIPS.length];

  const leaderboard = useMemo(() => {
    const userRow = {
      id: 'me',
      name: state.studentName ? `${state.studentName} (તમે)` : 'તમે (વિદ્યાર્થી)',
      xp: state.xp,
      streak: state.streak.current,
      division: 'ધો. 10',
      isCurrentUser: true,
    };
    const merged = [
      ...SCHOOL_CLASSMATES.map((c) => ({ ...c, isCurrentUser: false })),
      userRow,
    ];
    merged.sort((a, b) => b.xp - a.xp);
    return merged;
  }, [state.studentName, state.xp, state.streak.current]);

  const userRank = leaderboard.findIndex((r) => r.isCurrentUser) + 1;
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setStudentName(nameInput);
    setNameInput('');
  };

  return (
    <div className="space-y-6">
      {/* 1. Prominent 2027 SSC Board Exam Countdown Hero Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#1E40AF] text-white p-5 sm:p-7 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-blue-100">
              {state.studentName
                ? `નમસ્તે, ${state.studentName}! આજનું લક્ષ્ય પૂર્ણ કરો.`
                : 'નમસ્તે વિદ્યાર્થી મિત્ર! GSEB બોર્ડ 2027 ની સચોટ તૈયારી.'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              ૨૦૨૭ બોર્ડ એક્ઝામ કાઉન્ટડાઉન
            </h2>
            <p className="text-xs sm:text-sm text-blue-100">
              લક્ષ્ય તારીખ: ૧ માર્ચ, ૨૦૨૭ · સરકારી માધ્યમિક શાળા, ભગવાનપરા
            </p>
          </div>

          {/* Live Countdown Tiles */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 shrink-0">
            {[
              { val: countdown.days, label: 'દિવસ' },
              { val: countdown.hours, label: 'કલાક' },
              { val: countdown.minutes, label: 'મિનિટ' },
              { val: countdown.seconds, label: 'સેકન્ડ' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/14 border border-white/20 px-2.5 sm:px-4 py-3 text-center min-w-[68px] sm:min-w-[82px]"
              >
                <div className="text-xl sm:text-2xl font-extrabold tabular-nums leading-none">
                  {String(item.val).padStart(2, '0')}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-blue-100 mt-1.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Zero-Friction First Name Bar */}
        {!state.studentName && (
          <form
            onSubmit={handleSaveName}
            className="mt-5 pt-4 border-t border-white/20 flex flex-col sm:flex-row gap-2.5 sm:items-center"
          >
            <label htmlFor="student-name-quick" className="text-xs sm:text-sm text-blue-50 shrink-0">
              લીડરબોર્ડ અને બેજિસ માટે તમારું નામ લખો (વૈકલ્પિક):
            </label>
            <div className="flex gap-2 flex-1 max-w-md">
              <input
                id="student-name-quick"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="દા.ત. પ્રિયાંશી અથવા રોહન"
                className="flex-1 min-h-[42px] rounded-xl bg-white/15 border border-white/25 px-3.5 text-sm text-white placeholder:text-blue-200 focus:outline-none focus:bg-white/20"
              />
              <button
                type="submit"
                className="min-h-[42px] px-4 rounded-xl bg-white text-[#1D4ED8] hover:bg-blue-50 text-xs sm:text-sm font-bold shrink-0 cursor-pointer"
              >
                સાચવો
              </button>
            </div>
          </form>
        )}
      </section>

      {/* PWA Install Prompt Banner */}
      <PWAInstallBanner />

      {/* 2. Daily Study Streak & Core Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#64748B]">ડેઇલી સ્ટ્રીક</p>
            <p className="text-xl font-extrabold text-[#0F172A] tabular-nums">
              {state.streak.current} દિવસ
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#64748B]">કુલ XP / ક્રમ</p>
            <p className="text-xl font-extrabold text-[#0F172A] tabular-nums">
              {state.xp} <span className="text-xs font-semibold text-[#1D4ED8]">(#{userRank})</span>
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#64748B]">યાદ કરેલા IMP</p>
            <p className="text-xl font-extrabold text-[#0F172A] tabular-nums">
              {state.revisedQuestionIds.length}/{allIMPQuestions.length}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-[#64748B]">મેળવેલા બેજિસ</p>
            <p className="text-xl font-extrabold text-[#0F172A] tabular-nums">
              {unlockedCount}/{badges.length}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Quick Access to 4 Core GSEB Subjects */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#0F172A]">તમારા વિષયો</h3>
            <p className="text-xs text-[#64748B]">ધોરણ ૧૦ ગુજરાતી માધ્યમ — પસંદ કરી અભ્યાસ શરૂ કરો</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('test')}
            className="min-h-[40px] px-3.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            ઝડપી OMR ટેસ્ટ
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SUBJECTS.map((subj) => {
            const subjChapters = CHAPTERS.filter((c) => c.subjectId === subj.id);
            const subjIMPs = allIMPQuestions.filter((q) => q.subjectId === subj.id);
            const revised = subjIMPs.filter((q) => state.revisedQuestionIds.includes(q.id)).length;
            const pct = subjIMPs.length > 0 ? Math.round((revised / subjIMPs.length) * 100) : 0;

            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onOpenSubject(subj.id)}
                className="text-left rounded-2xl bg-white border border-slate-200 hover:border-[#2563EB] p-5 transition-all flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: subj.softBgHex, color: subj.accentHex }}
                    >
                      <SubjectIcon id={subj.id} />
                    </div>
                    <div>
                      <div className="flex items-center flex-wrap gap-2">
                        <h4 className="text-base font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                          {subj.name}
                        </h4>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {subj.code} · {subjChapters.length} પ્રકરણો · {subjIMPs.length} IMP પ્રશ્નો
                      </p>
                      {subj.tag && (
                        <p className="text-xs font-bold text-[#1D4ED8] mt-1">
                          {subj.tag} (ફક્ત બેઝિક અભ્યાસક્રમ)
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#1D4ED8] shrink-0 mt-1" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#475569]">
                    <span>રિવિઝન પ્રગતિ</span>
                    <span className="font-bold tabular-nums">{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: subj.accentHex }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Motivational Quote & Practical SSC Board Tip */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1D4ED8] flex items-center gap-1.5">
                <Quote className="w-4 h-4" />
                આજનો મોટિવેશનલ સુવિચાર
              </span>
              <button
                type="button"
                onClick={() => setQuoteIdx((i) => i + 1)}
                className="min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-[#475569] hover:bg-slate-100 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                બદલો
              </button>
            </div>
            <blockquote className="text-base font-bold text-[#0F172A] leading-relaxed">
              “{activeQuote.quote}”
            </blockquote>
          </div>
          <p className="text-xs font-medium text-[#64748B]">— {activeQuote.author}</p>
        </div>

        <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-5 space-y-2">
          <p className="text-xs font-bold text-[#1D4ED8] flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4" />
            બોર્ડ પરીક્ષા લેખન ટિપ
          </p>
          <h4 className="text-base font-bold text-[#0F172A]">{activeTip.title}</h4>
          <p className="text-sm text-[#334155] leading-relaxed">{activeTip.tip}</p>
        </div>
      </section>

      {/* 5. School Leaderboard & Unlockable Badges */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* School Leaderboard */}
        <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0F172A]">શાળા લીડરબોર્ડ</h3>
              <p className="text-xs text-[#64748B]">સરકારી માધ્યમિક શાળા, ભગવાનપરા (XP મુજબ)</p>
            </div>
            <span className="text-xs font-bold text-[#1D4ED8] tabular-nums">
              તમારો ક્રમ: #{userRank}
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {leaderboard.map((entry, idx) => (
              <div
                key={entry.id}
                className={`py-2.5 px-3 rounded-xl flex items-center justify-between gap-3 ${
                  entry.isCurrentUser ? 'bg-[#EFF6FF] border border-[#BFDBFE]' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${
                      idx === 0
                        ? 'bg-amber-100 text-amber-800'
                        : idx === 1
                        ? 'bg-slate-200 text-slate-700'
                        : idx === 2
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-sm truncate ${
                        entry.isCurrentUser
                          ? 'font-extrabold text-[#1D4ED8]'
                          : 'font-semibold text-[#0F172A]'
                      }`}
                    >
                      {entry.name}
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {entry.division} · {entry.streak} દિવસની સ્ટ્રીક
                    </p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-[#0F172A] tabular-nums shrink-0">
                  {entry.xp} XP
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Unlockable Gujarati Badges */}
        <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0F172A]">તમારા બેજિસ</h3>
              <p className="text-xs text-[#64748B]">ટેસ્ટ અને નિયમિત અભ્યાસથી નવા બેજિસ અનલોક કરો</p>
            </div>
            <span className="text-xs font-bold text-[#0F172A] tabular-nums">
              {unlockedCount} / {badges.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`rounded-xl border p-3.5 flex items-start gap-3 ${
                  badge.unlocked
                    ? 'bg-[#EFF6FF]/60 border-[#BFDBFE]'
                    : 'bg-slate-50/70 border-slate-200 opacity-75'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    badge.unlocked
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {badge.unlocked ? <BadgeIcon name={badge.iconName} /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F172A] leading-snug">{badge.title}</p>
                  <p className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                    {badge.description}
                  </p>
                  <p
                    className={`text-[11px] font-bold mt-1.5 tabular-nums ${
                      badge.unlocked ? 'text-emerald-700' : 'text-[#64748B]'
                    }`}
                  >
                    {badge.unlocked ? 'અનલોક થયેલ ✓' : badge.progressText}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
