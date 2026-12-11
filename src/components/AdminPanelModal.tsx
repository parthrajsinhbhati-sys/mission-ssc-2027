import React, { useMemo, useRef, useState } from 'react';
import {
  Lock,
  Unlock,
  X,
  PlusCircle,
  FileUp,
  Database,
  Trash2,
  Download,
  Upload,
  KeyRound,
  BookOpen,
  Plus,
  Pencil,
} from 'lucide-react';
import { CHAPTERS, SUBJECTS } from '../data/subjects';
import { useApp } from '../context/AppContext';
import { SmartChapterSection, SmartTextbookChapter, SubjectId } from '../types';

interface AdminPanelModalProps {
  onClose: () => void;
}

type AdminTab = 'question' | 'textbook' | 'paper' | 'manage';
type QuestionKind = 'imp' | 'mcq' | 'formula';

interface SectionDraft {
  id: string;
  title: string;
  paragraphsText: string;
  highlightTitle: string;
  highlightContent: string;
  highlightTone: 'blue' | 'amber';
  boardImpText: string;
  exampleTitle: string;
  exampleProblem: string;
  exampleStepsText: string;
  exampleAnswer: string;
}

function createEmptySectionDraft(): SectionDraft {
  return {
    id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: '',
    paragraphsText: '',
    highlightTitle: '',
    highlightContent: '',
    highlightTone: 'blue',
    boardImpText: '',
    exampleTitle: '',
    exampleProblem: '',
    exampleStepsText: '',
    exampleAnswer: '',
  };
}

function sectionToDraft(sec: SmartChapterSection): SectionDraft {
  return {
    id: sec.id,
    title: sec.title,
    paragraphsText: sec.paragraphs.join('\n'),
    highlightTitle: sec.highlightBox?.title || '',
    highlightContent: sec.highlightBox?.content || '',
    highlightTone: sec.highlightBox?.tone || 'blue',
    boardImpText: (sec.boardImpPoints || []).join('\n'),
    exampleTitle: sec.workedExample?.title || '',
    exampleProblem: sec.workedExample?.problem || '',
    exampleStepsText: (sec.workedExample?.steps || [])
      .map((st) =>
        [st.label || '', st.detail, st.formula || ''].filter((v, idx) => idx === 1 || v).join(' | ')
      )
      .join('\n'),
    exampleAnswer: sec.workedExample?.finalAnswer || '',
  };
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({ onClose }) => {
  const {
    state,
    allSmartChapters,
    addCustomIMP,
    addCustomMCQ,
    addCustomFormula,
    addCustomPaper,
    saveCustomSmartChapter,
    deleteCustomItem,
    updateAdminPasscode,
    exportCustomBank,
    importCustomBank,
    showToast,
  } = useApp();

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [tab, setTab] = useState<AdminTab>('question');
  const [kind, setKind] = useState<QuestionKind>('imp');

  // Shared subject/chapter selectors
  const [subjectId, setSubjectId] = useState<SubjectId>('maths');
  const subjectChapters = useMemo(
    () => CHAPTERS.filter((c) => c.subjectId === subjectId),
    [subjectId]
  );
  const [chapterId, setChapterId] = useState<string>(CHAPTERS[0].id);

  const activeChapterId = subjectChapters.some((c) => c.id === chapterId)
    ? chapterId
    : subjectChapters[0]?.id || '';

  // IMP Form State
  const [impMarks, setImpMarks] = useState<2 | 3 | 4>(2);
  const [impQ, setImpQ] = useState('');
  const [impA, setImpA] = useState('');
  const [impTag, setImpTag] = useState('બોર્ડ 2027 IMP');
  const [impIsExtra, setImpIsExtra] = useState(false);

  // MCQ Form State
  const [mcqQ, setMcqQ] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIdx, setCorrectIdx] = useState<0 | 1 | 2 | 3>(0);
  const [mcqExp, setMcqExp] = useState('');

  // Formula Form State
  const [fTitle, setFTitle] = useState('');
  const [fFormula, setFFormula] = useState('');
  const [fNote, setFNote] = useState('');

  // Paper PDF Form State
  const [paperType, setPaperType] = useState<'model' | 'pyq'>('model');
  const [paperSubject, setPaperSubject] = useState<SubjectId>('maths');
  const [paperTitle, setPaperTitle] = useState('');
  const [paperYear, setPaperYear] = useState<number>(2027);
  const [paperUrl, setPaperUrl] = useState('');

  // Smart Textbook Editor State
  const [tbSubject, setTbSubject] = useState<SubjectId>('maths');
  const tbSubjectChapters = useMemo(
    () => CHAPTERS.filter((c) => c.subjectId === tbSubject),
    [tbSubject]
  );
  const [tbChapterId, setTbChapterId] = useState<string>(CHAPTERS[0].id);
  const activeTbChapterId = tbSubjectChapters.some((c) => c.id === tbChapterId)
    ? tbChapterId
    : tbSubjectChapters[0]?.id || '';
  const [tbEditingId, setTbEditingId] = useState<string | undefined>(undefined);
  const [tbTitle, setTbTitle] = useState('');
  const [tbSubtitle, setTbSubtitle] = useState('');
  const [tbMinutes, setTbMinutes] = useState<number>(8);
  const [tbSections, setTbSections] = useState<SectionDraft[]>(() => [createEmptySectionDraft()]);

  // Settings Passcode State
  const [newPasscode, setNewPasscode] = useState('');
  const bankFileRef = useRef<HTMLInputElement>(null);

  const loadSmartChapterIntoForm = (chapter: SmartTextbookChapter) => {
    setTbSubject(chapter.subjectId);
    setTbChapterId(chapter.chapterId);
    setTbEditingId(chapter.isCustom ? chapter.id : undefined);
    setTbTitle(chapter.title);
    setTbSubtitle(chapter.subtitle);
    setTbMinutes(chapter.estimatedMinutes);
    setTbSections(
      chapter.sections.length > 0
        ? chapter.sections.map(sectionToDraft)
        : [createEmptySectionDraft()]
    );
  };

  const handleLoadExistingForSelectedChapter = () => {
    const existing = allSmartChapters.find((c) => c.chapterId === activeTbChapterId);
    if (existing) {
      loadSmartChapterIntoForm(existing);
      showToast('હાલનું પ્રકરણ એડિટ કરવા માટે લોડ થઈ ગયું.', 'info');
    } else {
      const meta = CHAPTERS.find((c) => c.id === activeTbChapterId);
      setTbEditingId(undefined);
      setTbTitle(meta ? `પ્રકરણ ${meta.number}: ${meta.title}` : '');
      setTbSubtitle(meta?.shortSummary || '');
      setTbMinutes(8);
      setTbSections([createEmptySectionDraft()]);
      showToast('નવા પ્રકરણ માટે ખાલી ફોર્મ તૈયાર છે.', 'info');
    }
  };

  const updateSectionDraft = (idx: number, patch: Partial<SectionDraft>) => {
    setTbSections((prev) => prev.map((sec, i) => (i === idx ? { ...sec, ...patch } : sec)));
  };

  const handleSaveSmartChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTbChapterId || !tbTitle.trim()) {
      showToast('પ્રકરણનું શીર્ષક ફરજિયાત છે.', 'error');
      return;
    }

    const builtSections: SmartChapterSection[] = tbSections
      .filter((s) => s.title.trim() && s.paragraphsText.trim())
      .map((s) => {
        const paragraphs = s.paragraphsText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        const boardImpPoints = s.boardImpText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);

        const highlightBox =
          s.highlightTitle.trim() && s.highlightContent.trim()
            ? {
                title: s.highlightTitle.trim(),
                content: s.highlightContent.trim(),
                tone: s.highlightTone,
              }
            : undefined;

        const parsedSteps = s.exampleStepsText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => {
            const parts = line.split('|').map((p) => p.trim());
            if (parts.length >= 3) {
              return { label: parts[0], detail: parts[1], formula: parts[2] };
            }
            if (parts.length === 2) {
              return { label: parts[0], detail: parts[1] };
            }
            return { detail: line };
          });

        const workedExample =
          s.exampleProblem.trim() && parsedSteps.length > 0
            ? {
                title: s.exampleTitle.trim() || 'સ્ટેપ-બાય-સ્ટેપ ઉદાહરણ',
                problem: s.exampleProblem.trim(),
                steps: parsedSteps,
                finalAnswer: s.exampleAnswer.trim() || 'ઉકેલ પૂર્ણ.',
              }
            : undefined;

        return {
          id: s.id,
          title: s.title.trim(),
          paragraphs,
          highlightBox,
          boardImpPoints: boardImpPoints.length > 0 ? boardImpPoints : undefined,
          workedExample,
        };
      });

    if (builtSections.length === 0) {
      showToast('ઓછામાં ઓછો ૧ વિભાગ (શીર્ષક અને સમજૂતી) ભરો.', 'error');
      return;
    }

    const existing = allSmartChapters.find((c) => c.chapterId === activeTbChapterId);
    saveCustomSmartChapter({
      id: tbEditingId,
      subjectId: tbSubject,
      chapterId: activeTbChapterId,
      title: tbTitle.trim(),
      subtitle: tbSubtitle.trim(),
      estimatedMinutes: Math.max(2, Number(tbMinutes) || 8),
      sections: builtSections,
      quickCheck: existing?.quickCheck,
    });
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === state.adminPasscode) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('ખોટો પાસકોડ છે. ફરી પ્રયાસ કરો (ડિફોલ્ટ: 2027).');
    }
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChapterId) return;

    if (kind === 'imp') {
      if (!impQ.trim() || !impA.trim()) {
        showToast('પ્રશ્ન અને જવાબ બંને ફરજિયાત છે.', 'error');
        return;
      }
      addCustomIMP({
        subjectId,
        chapterId: activeChapterId,
        marks: impMarks,
        question: impQ.trim(),
        answer: impA.trim(),
        boardTag: impTag.trim() || (impIsExtra ? 'વધારાના પ્રેક્ટિસ (Extra)' : undefined),
        isExtra: impIsExtra,
      });
      setImpQ('');
      setImpA('');
      setImpIsExtra(false);
    } else if (kind === 'mcq') {
      if (!mcqQ.trim() || !optA.trim() || !optB.trim() || !optC.trim() || !optD.trim()) {
        showToast('પ્રશ્ન અને ચારેય વિકલ્પો (A, B, C, D) ભરો.', 'error');
        return;
      }
      addCustomMCQ({
        subjectId,
        chapterId: activeChapterId,
        question: mcqQ.trim(),
        options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
        correctIndex: correctIdx,
        explanation: mcqExp.trim() || 'શિક્ષક દ્વારા ઉમેરેલ સાચો જવાબ.',
      });
      setMcqQ('');
      setOptA('');
      setOptB('');
      setOptC('');
      setOptD('');
      setMcqExp('');
    } else {
      if (!fTitle.trim() || !fFormula.trim()) {
        showToast('શીર્ષક અને સૂત્ર/વન-લાઇનર ભરો.', 'error');
        return;
      }
      addCustomFormula({
        subjectId,
        chapterId: activeChapterId,
        title: fTitle.trim(),
        formula: fFormula.trim(),
        note: fNote.trim() || 'ઝડપી રિવિઝન માટે ખાસ.',
      });
      setFTitle('');
      setFFormula('');
      setFNote('');
    }
  };

  const handleAddPaper = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = paperUrl.trim();
    if (!paperTitle.trim() || !trimmedUrl) {
      showToast('પેપરનું શીર્ષક અને PDF લિંક ફરજિયાત છે.', 'error');
      return;
    }
    if (!/^https?:\/\//i.test(trimmedUrl)) {
      showToast('કૃપા કરીને માન્ય https:// અથવા http:// PDF લિંક દાખલ કરો.', 'error');
      return;
    }
    addCustomPaper({
      type: paperType,
      subjectId: paperSubject,
      title: paperTitle.trim(),
      year: paperYear,
      totalMarks: 80,
      durationMinutes: 180,
      pdfUrl: trimmedUrl,
    });
    setPaperTitle('');
    setPaperUrl('');
  };

  const handleDownloadBank = () => {
    const json = exportCustomBank();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhagwanpara-question-bank-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('કસ્ટમ પ્રશ્નબેંક JSON ડાઉનલોડ થઈ ગઈ.');
  };

  const handleImportBankFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        importCustomBank(reader.result, 'merge');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const totalCustomCount =
    state.customContent.impQuestions.length +
    state.customContent.mcqs.length +
    state.customContent.formulas.length +
    state.customContent.papers.length +
    state.customContent.smartChapters.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-5">
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
              {unlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#0F172A]">શિક્ષક એડમિન પેનલ</h2>
              <p className="text-xs text-[#64748B]">સરકારી માધ્યમિક શાળા, ભગવાનપરા</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="બંધ કરો"
            className="min-h-[40px] min-w-[40px] rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Passcode Gate */}
        {!unlocked ? (
          <form onSubmit={handleUnlock} className="p-6 sm:p-8 max-w-sm mx-auto space-y-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center mx-auto">
              <KeyRound className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0F172A]">પાસકોડ દાખલ કરો</h3>
              <p className="text-xs text-[#64748B] mt-1">
                નવા પ્રશ્નો અને PDF પેપર ઉમેરવા માટે શિક્ષક પાસકોડ દાખલ કરો.
              </p>
            </div>
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="પાસકોડ (ડિફોલ્ટ: 2027)"
              className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 text-center text-lg font-mono tracking-widest focus:outline-none focus:border-[#1D4ED8]"
              autoFocus
            />
            {pinError && <p className="text-xs font-semibold text-red-600">{pinError}</p>}
            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold cursor-pointer"
            >
              અનલોક કરો
            </button>
          </form>
        ) : (
          <div className="p-5 space-y-5">
            {/* Admin Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
              {[
                { id: 'question' as const, label: 'નવો પ્રશ્ન', icon: PlusCircle },
                { id: 'textbook' as const, label: 'સ્માર્ટ પાઠ્યપુસ્તક', icon: BookOpen },
                { id: 'paper' as const, label: 'PDF / પેપર', icon: FileUp },
                { id: 'manage' as const, label: `મેનેજમેન્ટ (${totalCustomCount})`, icon: Database },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`flex-1 min-h-[40px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                      tab === t.id
                        ? 'bg-white text-[#1D4ED8] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* TAB 1: Add New Question / Formula */}
            {tab === 'question' && (
              <form onSubmit={handleAddQuestion} className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'imp' as const, label: 'IMP પ્રશ્ન' },
                    { id: 'mcq' as const, label: 'MCQ પ્રશ્ન' },
                    { id: 'formula' as const, label: 'સૂત્ર / વન-લાઇનર' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setKind(item.id)}
                      className={`min-h-[42px] rounded-xl border text-xs font-bold cursor-pointer ${
                        kind === item.id
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                          : 'bg-white border-slate-200 text-[#334155]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">વિષય</label>
                    <select
                      value={subjectId}
                      onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">પ્રકરણ</label>
                    <select
                      value={activeChapterId}
                      onChange={(e) => setChapterId(e.target.value)}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    >
                      {subjectChapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.number}. {ch.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {kind === 'imp' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] mb-1">
                          ગુણ (Marks)
                        </label>
                        <select
                          value={impMarks}
                          onChange={(e) => setImpMarks(Number(e.target.value) as 2 | 3 | 4)}
                          className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                        >
                          <option value={2}>2 ગુણ</option>
                          <option value={3}>3 ગુણ</option>
                          <option value={4}>4 ગુણ</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] mb-1">
                          નોંધ / ટેગ (વૈકલ્પિક)
                        </label>
                        <input
                          type="text"
                          value={impTag}
                          onChange={(e) => setImpTag(e.target.value)}
                          placeholder="દા.ત. બોર્ડ 2027 IMP"
                          className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                        />
                      </div>
                    </div>
                    <label className="flex items-center gap-2.5 text-xs font-semibold text-[#334155] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={impIsExtra}
                        onChange={(e) => setImpIsExtra(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 accent-[#1D4ED8]"
                      />
                      વધારાના પ્રેક્ટિસ પ્રશ્નો (Extra) વિભાગમાં દર્શાવો
                    </label>
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] mb-1">
                        IMP પ્રશ્ન
                      </label>
                      <textarea
                        rows={2}
                        value={impQ}
                        onChange={(e) => setImpQ(e.target.value)}
                        placeholder="અહીં ગુજરાતીમાં પ્રશ્ન લખો..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] mb-1">
                        સંપૂર્ણ જવાબ
                      </label>
                      <textarea
                        rows={4}
                        value={impA}
                        onChange={(e) => setImpA(e.target.value)}
                        placeholder="મુદ્દાસર આદર્શ ઉત્તર લખો..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm"
                      />
                    </div>
                  </>
                )}

                {kind === 'mcq' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] mb-1">
                        MCQ પ્રશ્ન
                      </label>
                      <textarea
                        rows={2}
                        value={mcqQ}
                        onChange={(e) => setMcqQ(e.target.value)}
                        placeholder="હેતુલક્ષી પ્રશ્ન લખો..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={optA}
                        onChange={(e) => setOptA(e.target.value)}
                        placeholder="વિકલ્પ (A)"
                        className="min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                      />
                      <input
                        type="text"
                        value={optB}
                        onChange={(e) => setOptB(e.target.value)}
                        placeholder="વિકલ્પ (B)"
                        className="min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                      />
                      <input
                        type="text"
                        value={optC}
                        onChange={(e) => setOptC(e.target.value)}
                        placeholder="વિકલ્પ (C)"
                        className="min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                      />
                      <input
                        type="text"
                        value={optD}
                        onChange={(e) => setOptD(e.target.value)}
                        placeholder="વિકલ્પ (D)"
                        className="min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] mb-1">
                          સાચો વિકલ્પ
                        </label>
                        <select
                          value={correctIdx}
                          onChange={(e) => setCorrectIdx(Number(e.target.value) as 0 | 1 | 2 | 3)}
                          className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                        >
                          <option value={0}>વિકલ્પ A</option>
                          <option value={1}>વિકલ્પ B</option>
                          <option value={2}>વિકલ્પ C</option>
                          <option value={3}>વિકલ્પ D</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] mb-1">
                          ટૂંકી સમજૂતી
                        </label>
                        <input
                          type="text"
                          value={mcqExp}
                          onChange={(e) => setMcqExp(e.target.value)}
                          placeholder="સાચા જવાબનું કારણ..."
                          className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                        />
                      </div>
                    </div>
                  </>
                )}

                {kind === 'formula' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] mb-1">
                        સૂત્ર / વન-લાઇનરનું શીર્ષક
                      </label>
                      <input
                        type="text"
                        value={fTitle}
                        onChange={(e) => setFTitle(e.target.value)}
                        placeholder="દા.ત. પાયથાગોરસ પ્રમેય"
                        className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] mb-1">
                        સૂત્ર / સમીકરણ / મુખ્ય મુદ્દો
                      </label>
                      <input
                        type="text"
                        value={fFormula}
                        onChange={(e) => setFFormula(e.target.value)}
                        placeholder="દા.ત. a² + b² = c²"
                        className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] mb-1">
                        વધારાની સમજૂતી નોંધ
                      </label>
                      <textarea
                        rows={2}
                        value={fNote}
                        onChange={(e) => setFNote(e.target.value)}
                        placeholder="વિદ્યાર્થીઓને યાદ રાખવા માટે ટૂંકી ટિપ..."
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-sm"
                      />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[46px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold cursor-pointer"
                >
                  સાચવો અને વિદ્યાર્થી વિભાગમાં ઉમેરો
                </button>
              </form>
            )}

            {/* TAB 2: Add / Edit Smart Textbook Chapter */}
            {tab === 'textbook' && (
              <form onSubmit={handleSaveSmartChapter} className="space-y-4">
                <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <p className="text-xs text-[#1E3A8A] leading-relaxed">
                    વિષય અને પ્રકરણ પસંદ કરી નવું સ્માર્ટ પાઠ્યપુસ્તક બનાવો અથવા હાલનું પ્રકરણ લોડ કરીને એડિટ કરો.
                  </p>
                  <button
                    type="button"
                    onClick={handleLoadExistingForSelectedChapter}
                    className="min-h-[38px] px-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    હાલનું પ્રકરણ લોડ કરો
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">વિષય</label>
                    <select
                      value={tbSubject}
                      onChange={(e) => setTbSubject(e.target.value as SubjectId)}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">પ્રકરણ</label>
                    <select
                      value={activeTbChapterId}
                      onChange={(e) => setTbChapterId(e.target.value)}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    >
                      {tbSubjectChapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.number}. {ch.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      પાઠ્યપુસ્તક પ્રકરણ શીર્ષક
                    </label>
                    <input
                      type="text"
                      value={tbTitle}
                      onChange={(e) => setTbTitle(e.target.value)}
                      placeholder="દા.ત. પ્રકરણ 2: બહુપદીઓ"
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      વાંચન સમય (મિનિટ)
                    </label>
                    <input
                      type="number"
                      min={2}
                      max={45}
                      value={tbMinutes}
                      onChange={(e) => setTbMinutes(Number(e.target.value))}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    ટૂંકી પ્રસ્તાવના (Subtitle)
                  </label>
                  <input
                    type="text"
                    value={tbSubtitle}
                    onChange={(e) => setTbSubtitle(e.target.value)}
                    placeholder="પ્રકરણમાં આવતા મુખ્ય ટોપિકનો ટૂંકો સાર..."
                    className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                  />
                </div>

                {/* Sections Builder */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-[#0F172A]">
                      પ્રકરણના વિભાગો ({tbSections.length})
                    </h4>
                    <button
                      type="button"
                      onClick={() => setTbSections((prev) => [...prev, createEmptySectionDraft()])}
                      className="min-h-[34px] px-3 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE] text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      નવો વિભાગ ઉમેરો
                    </button>
                  </div>

                  {tbSections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#1D4ED8] tabular-nums">
                          ભાગ {idx + 1}
                        </span>
                        {tbSections.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setTbSections((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                          >
                            દૂર કરો
                          </button>
                        )}
                      </div>

                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => updateSectionDraft(idx, { title: e.target.value })}
                        placeholder="વિભાગનું શીર્ષક (દા.ત. ૧. મુખ્ય વ્યાખ્યા અને સમજૂતી)"
                        className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-sm"
                      />

                      <div>
                        <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                          મુખ્ય સમજૂતી ફકરા (દરેક ફકરો નવી લીટીમાં, બોલ્ડ માટે **શબ્દ** વાપરો)
                        </label>
                        <textarea
                          rows={3}
                          value={sec.paragraphsText}
                          onChange={(e) =>
                            updateSectionDraft(idx, { paragraphsText: e.target.value })
                          }
                          placeholder="દા.ત. કોઈ પણ **વિભાજ્ય સંખ્યા** ને તેના અવિભાજ્ય અવયવોના ગુણાકાર સ્વરૂપે લખી શકાય..."
                          className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-sm"
                        />
                      </div>

                      {/* Highlight Box (Optional) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={sec.highlightTitle}
                          onChange={(e) =>
                            updateSectionDraft(idx, { highlightTitle: e.target.value })
                          }
                          placeholder="ખાસ યાદ રાખો / વ્યાખ્યા શીર્ષક (વૈકલ્પિક)"
                          className="sm:col-span-2 min-h-[38px] rounded-xl border border-slate-200 bg-white px-3 text-xs"
                        />
                        <select
                          value={sec.highlightTone}
                          onChange={(e) =>
                            updateSectionDraft(idx, {
                              highlightTone: e.target.value as 'blue' | 'amber',
                            })
                          }
                          className="min-h-[38px] rounded-xl border border-slate-200 bg-white px-2.5 text-xs"
                        >
                          <option value="blue">સોફ્ટ બ્લુ બોક્સ</option>
                          <option value="amber">સોફ્ટ એમ્બર બોક્સ</option>
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        value={sec.highlightContent}
                        onChange={(e) =>
                          updateSectionDraft(idx, { highlightContent: e.target.value })
                        }
                        placeholder="ખાસ યાદ રાખો / વ્યાખ્યાની વિગત (વૈકલ્પિક)..."
                        className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs"
                      />

                      {/* Board IMP Points (Optional) */}
                      <div>
                        <label className="block text-[11px] font-semibold text-[#C2410C] mb-1">
                          ⭐ બોર્ડ IMP પોઇન્ટ્સ (વૈકલ્પિક — દરેક મુદ્દો નવી લીટીમાં)
                        </label>
                        <textarea
                          rows={2}
                          value={sec.boardImpText}
                          onChange={(e) =>
                            updateSectionDraft(idx, { boardImpText: e.target.value })
                          }
                          placeholder="પરીક્ષામાં વારંવાર પૂછાતી લીટીઓ અહીં લખો..."
                          className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs"
                        />
                      </div>

                      {/* Worked Example (Optional) */}
                      <details className="rounded-xl border border-slate-200 bg-white p-2.5">
                        <summary className="text-xs font-bold text-[#334155] cursor-pointer">
                          સ્ટેપ-બાય-સ્ટેપ ઉદાહરણ ઉમેરો (ગણિત/વિજ્ઞાન માટે વૈકલ્પિક)
                        </summary>
                        <div className="mt-2.5 space-y-2">
                          <input
                            type="text"
                            value={sec.exampleTitle}
                            onChange={(e) =>
                              updateSectionDraft(idx, { exampleTitle: e.target.value })
                            }
                            placeholder="ઉદાહરણ શીર્ષક (દા.ત. સ્ટેપ-બાય-સ્ટેપ ઉદાહરણ)"
                            className="w-full min-h-[36px] rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 text-xs"
                          />
                          <input
                            type="text"
                            value={sec.exampleProblem}
                            onChange={(e) =>
                              updateSectionDraft(idx, { exampleProblem: e.target.value })
                            }
                            placeholder="રકમ / પ્રશ્ન..."
                            className="w-full min-h-[36px] rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 text-xs"
                          />
                          <textarea
                            rows={3}
                            value={sec.exampleStepsText}
                            onChange={(e) =>
                              updateSectionDraft(idx, { exampleStepsText: e.target.value })
                            }
                            placeholder="દરેક સ્ટેપ નવી લીટીમાં (ફોર્મેટ: શીર્ષક | સમજૂતી | સૂત્ર)"
                            className="w-full rounded-lg border border-slate-200 bg-[#F8FAFC] p-2 text-xs"
                          />
                          <input
                            type="text"
                            value={sec.exampleAnswer}
                            onChange={(e) =>
                              updateSectionDraft(idx, { exampleAnswer: e.target.value })
                            }
                            placeholder="અંતિમ જવાબ..."
                            className="w-full min-h-[36px] rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 text-xs"
                          />
                        </div>
                      </details>
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold cursor-pointer"
                >
                  સ્માર્ટ પાઠ્યપુસ્તક પ્રકરણ સાચવો
                </button>
              </form>
            )}

            {/* TAB 3: Add PDF / Paper Link */}
            {tab === 'paper' && (
              <form onSubmit={handleAddPaper} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      પેપરનો પ્રકાર
                    </label>
                    <select
                      value={paperType}
                      onChange={(e) => setPaperType(e.target.value as 'model' | 'pyq')}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    >
                      <option value="model">મોડેલ પેપર (80 ગુણ)</option>
                      <option value="pyq">જૂનું બોર્ડ પેપર (PYQ)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">વિષય</label>
                    <select
                      value={paperSubject}
                      onChange={(e) => setPaperSubject(e.target.value as SubjectId)}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      પેપરનું શીર્ષક
                    </label>
                    <input
                      type="text"
                      value={paperTitle}
                      onChange={(e) => setPaperTitle(e.target.value)}
                      placeholder="દા.ત. ગાલા અસાઇનમેન્ટ પેપર — ૨"
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">વર્ષ</label>
                    <input
                      type="number"
                      min={2018}
                      max={2027}
                      value={paperYear}
                      onChange={(e) => setPaperYear(Number(e.target.value))}
                      className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Google Drive / Direct PDF લિંક
                  </label>
                  <input
                    type="url"
                    value={paperUrl}
                    onChange={(e) => setPaperUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold cursor-pointer"
                >
                  PDF પેપર ઉમેરો
                </button>
              </form>
            )}

            {/* TAB 3: Data Management, JSON Export/Import & Passcode */}
            {tab === 'manage' && (
              <div className="space-y-5">
                {/* Export/Import Custom Question Bank */}
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      કસ્ટમ પ્રશ્નબેંક Export / Import (JSON)
                    </h4>
                    <p className="text-xs text-[#64748B]">
                      શિક્ષકે ઉમેરેલા બધા પ્રશ્નો, PDF લિંક્સ અને સ્માર્ટ પાઠ્યપુસ્તક પ્રકરણો JSON ફાઇલમાં શેર કરો અથવા બલ્ક અપલોડ કરો.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadBank}
                      className="min-h-[40px] px-3.5 rounded-xl bg-[#1D4ED8] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      પ્રશ્નબેંક Export
                    </button>
                    <button
                      type="button"
                      onClick={() => bankFileRef.current?.click()}
                      className="min-h-[40px] px-3.5 rounded-xl border border-slate-300 bg-white text-[#0F172A] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      પ્રશ્નબેંક Import
                    </button>
                    <input
                      ref={bankFileRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportBankFile}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Change Passcode */}
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-2.5">
                  <h4 className="text-sm font-bold text-[#0F172A]">એડમિન પાસકોડ બદલો</h4>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      inputMode="numeric"
                      value={newPasscode}
                      onChange={(e) => setNewPasscode(e.target.value)}
                      placeholder="નવો પાસકોડ (ઓછામાં ઓછા 4 અંક)"
                      className="flex-1 min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        updateAdminPasscode(newPasscode);
                        setNewPasscode('');
                      }}
                      className="min-h-[40px] px-4 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
                    >
                      બદલો
                    </button>
                  </div>
                </div>

                {/* List of Teacher-Added Items */}
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-[#0F172A]">
                    શિક્ષક દ્વારા ઉમેરેલી વિગતો ({totalCustomCount})
                  </h4>

                  {totalCustomCount === 0 ? (
                    <p className="text-xs text-[#64748B] py-4 text-center border border-dashed border-slate-200 rounded-xl">
                      હજુ સુધી કોઈ કસ્ટમ પ્રશ્ન કે PDF ઉમેરવામાં આવ્યા નથી.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                      {state.customContent.impQuestions.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-[#1D4ED8]">
                              IMP ({item.marks} ગુણ)
                            </p>
                            <p className="text-xs font-semibold text-[#0F172A] truncate">
                              {item.question}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteCustomItem('impQuestions', item.id)}
                            aria-label="કાઢી નાખો"
                            className="min-h-[36px] min-w-[36px] rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}

                      {state.customContent.mcqs.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-emerald-700">MCQ પ્રશ્ન</p>
                            <p className="text-xs font-semibold text-[#0F172A] truncate">
                              {item.question}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteCustomItem('mcqs', item.id)}
                            aria-label="કાઢી નાખો"
                            className="min-h-[36px] min-w-[36px] rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}

                      {state.customContent.formulas.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-amber-700">સૂત્ર / વન-લાઇનર</p>
                            <p className="text-xs font-semibold text-[#0F172A] truncate">
                              {item.title} — {item.formula}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteCustomItem('formulas', item.id)}
                            aria-label="કાઢી નાખો"
                            className="min-h-[36px] min-w-[36px] rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}

                      {state.customContent.smartChapters.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-teal-700">
                              સ્માર્ટ પાઠ્યપુસ્તક ({item.sections.length} વિભાગો)
                            </p>
                            <p className="text-xs font-semibold text-[#0F172A] truncate">
                              {item.title}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                loadSmartChapterIntoForm(item);
                                setTab('textbook');
                              }}
                              aria-label="એડિટ કરો"
                              className="min-h-[36px] min-w-[36px] rounded-lg text-[#1D4ED8] hover:bg-[#EFF6FF] flex items-center justify-center cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteCustomItem('smartChapters', item.id)}
                              aria-label="કાઢી નાખો"
                              className="min-h-[36px] min-w-[36px] rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {state.customContent.papers.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-purple-700">
                              {item.type === 'model' ? 'મોડેલ પેપર' : 'જૂનું બોર્ડ પેપર'} ({item.year})
                            </p>
                            <p className="text-xs font-semibold text-[#0F172A] truncate">
                              {item.title}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteCustomItem('papers', item.id)}
                            aria-label="કાઢી નાખો"
                            className="min-h-[36px] min-w-[36px] rounded-lg text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
