import React from 'react';
import { X, Printer, ExternalLink, Clock, Award } from 'lucide-react';
import { PaperItem } from '../types';
import { SUBJECTS } from '../data/subjects';

interface PaperPreviewModalProps {
  paper: PaperItem;
  onClose: () => void;
}

export const PaperPreviewModal: React.FC<PaperPreviewModalProps> = ({ paper, onClose }) => {
  const subject = SUBJECTS.find((s) => s.id === paper.subjectId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-6">
      <div className="print-only-paper w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col">
        {/* Sticky Action Bar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#1D4ED8]">
              {paper.type === 'model' ? 'મોડેલ પ્રશ્નપત્ર (80 ગુણ)' : `જૂનું બોર્ડ પેપર — ${paper.year}`}
            </p>
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A] truncate">
              {paper.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {paper.pdfUrl && (
              <a
                href={paper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" />
                PDF ખોલો
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              પ્રિન્ટ / PDF સેવ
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

        {/* Printable Board Exam Paper Layout */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-1">
            <p className="text-xs font-semibold tracking-wide text-[#475569]">
              સરકારી માધ્યમિક શાળા, ભગવાનપરા — મિશન SSC 2027
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">{paper.title}</h2>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-semibold text-[#334155] tabular-nums">
              <span>વિષય: {subject?.name} ({subject?.code})</span>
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
            </div>
          </div>

          {paper.sections && paper.sections.length > 0 ? (
            <div className="space-y-6">
              {paper.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-1.5">
                    <h4 className="text-sm sm:text-base font-bold text-[#1D4ED8]">
                      {sec.sectionName}
                    </h4>
                    <span className="text-xs font-semibold text-[#475569]">{sec.marksInfo}</span>
                  </div>
                  <ul className="space-y-2 text-sm text-[#1E293B]">
                    {sec.questions.map((q, qIdx) => (
                      <li key={qIdx} className="leading-relaxed">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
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
