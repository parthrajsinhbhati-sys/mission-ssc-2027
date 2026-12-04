import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Toast: React.FC = () => {
  const { toast } = useApp();
  if (!toast) return null;

  const toneStyles =
    toast.tone === 'error'
      ? 'bg-red-700 text-white'
      : toast.tone === 'info'
      ? 'bg-slate-800 text-white'
      : 'bg-[#0F172A] text-white';

  const Icon =
    toast.tone === 'error'
      ? AlertCircle
      : toast.tone === 'info'
      ? Info
      : CheckCircle2;

  return (
    <div className="no-print fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-md pointer-events-none">
      <div
        role="status"
        className={`${toneStyles} rounded-xl px-4 py-3 shadow-lg flex items-center gap-2.5 text-sm font-medium`}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span>{toast.text}</span>
      </div>
    </div>
  );
};
