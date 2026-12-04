import React, { useRef, useState } from 'react';
import {
  User,
  Download,
  Upload,
  RotateCcw,
  Flame,
  Award,
  Bookmark,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PWAInstallBanner } from './PWAInstallBanner';

interface ProfileViewProps {
  onOpenAdmin: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenAdmin }) => {
  const {
    state,
    badges,
    setStudentName,
    exportFullBackup,
    importFullBackup,
    resetStudentProgress,
    showToast,
  } = useApp();

  const [nameDraft, setNameDraft] = useState(state.studentName);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setStudentName(nameDraft);
  };

  const handleDownloadBackup = () => {
    const json = exportFullBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mission-ssc-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('ડેટા બેકઅપ JSON ફાઇલ ડાઉનલોડ થઈ ગઈ.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        importFullBackup(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Profile Identity Card */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#1D4ED8] text-white flex items-center justify-center text-xl font-extrabold shrink-0">
            {state.studentName ? state.studentName.slice(0, 1) : <User className="w-7 h-7" />}
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
              {state.studentName || 'ધોરણ ૧૦ વિદ્યાર્થી'}
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              સરકારી માધ્યમિક શાળા, ભગવાનપરા · GSEB SSC 2027 (ગુજરાતી માધ્યમ)
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveName} className="flex flex-col sm:flex-row gap-2.5 max-w-lg">
          <input
            type="text"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            placeholder="તમારું નામ અહીં લખો (વૈકલ્પિક)"
            className="flex-1 min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
          />
          <button
            type="submit"
            className="min-h-[44px] px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            નામ અપડેટ કરો
          </button>
        </form>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-slate-100">
            <p className="text-xs text-[#64748B] flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-500" />
              શ્રેષ્ઠ સ્ટ્રીક
            </p>
            <p className="text-lg font-extrabold text-[#0F172A] tabular-nums mt-0.5">
              {state.streak.longest} દિવસ
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-slate-100">
            <p className="text-xs text-[#64748B] flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-[#1D4ED8]" />
              કુલ XP
            </p>
            <p className="text-lg font-extrabold text-[#0F172A] tabular-nums mt-0.5">
              {state.xp} XP
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-slate-100">
            <p className="text-xs text-[#64748B] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              અનલોક બેજિસ
            </p>
            <p className="text-lg font-extrabold text-[#0F172A] tabular-nums mt-0.5">
              {unlockedBadges} / {badges.length}
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-slate-100">
            <p className="text-xs text-[#64748B] flex items-center gap-1">
              <Bookmark className="w-3.5 h-3.5 text-amber-600" />
              બુકમાર્ક સૂત્રો
            </p>
            <p className="text-lg font-extrabold text-[#0F172A] tabular-nums mt-0.5">
              {state.bookmarkedFormulaIds.length}
            </p>
          </div>
        </div>
      </div>

      {/* PWA Install Prompt */}
      <PWAInstallBanner />

      {/* Data Backup & Restore (Export/Import JSON) */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-[#0F172A]">
            ડેટા બેકઅપ અને રિસ્ટોર (Export / Import JSON)
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            આ એપ ૧૦૦% ઓફલાઇન (લોગિન વગર) તમારા ફોનમાં જ ડેટા સાચવે છે. નવો ફોન બદલતી વખતે નીચેથી બેકઅપ ફાઇલ સાચવી શકો છો.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="min-h-[44px] px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            ડેટા બેકઅપ (Export JSON)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            બેકઅપ રિસ્ટોર (Import JSON)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {/* Teacher Admin Access & Reset */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />
              શિક્ષક એડમિન પેનલ
            </h4>
            <p className="text-xs text-[#64748B] mt-0.5">
              નવા IMP, MCQ, સૂત્રો અને PDF પેપર ઉમેરવા માટે (પાસકોડ સુરક્ષિત).
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="min-h-[42px] px-4 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold shrink-0 cursor-pointer"
          >
            ખોલો
          </button>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-[#0F172A]">અભ્યાસ પ્રગતિ રીસેટ</h4>
            <p className="text-xs text-[#64748B] mt-0.5">
              માત્ર ટેસ્ટ હિસ્ટ્રી અને રિવિઝન ટિકમાર્ક સાફ કરો (શિક્ષક પ્રશ્નો સુરક્ષિત રહેશે).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[42px] px-4 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            રીસેટ
          </button>
        </div>
      </div>

      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-[#0F172A]">
              શું તમે ખરેખર પ્રગતિ રીસેટ કરવા માંગો છો?
            </h3>
            <p className="text-xs text-[#475569]">
              આ ક્રિયા તમારા ટેસ્ટ સ્કોર, XP અને યાદ કરેલા IMP પ્રશ્નોની યાદી સાફ કરી દેશે.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 min-h-[44px] rounded-xl border border-slate-200 text-sm font-semibold text-[#334155] hover:bg-slate-50 cursor-pointer"
              >
                રદ કરો
              </button>
              <button
                type="button"
                onClick={() => {
                  resetStudentProgress();
                  setConfirmReset(false);
                }}
                className="flex-1 min-h-[44px] rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer"
              >
                હા, રીસેટ કરો
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
