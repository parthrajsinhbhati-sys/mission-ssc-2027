import React, { useState } from 'react';
import { Download, Smartphone, X, CheckCircle2 } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallBannerProps {
  compact?: boolean;
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  if (compact) {
    return (
      <>
        <button
          type="button"
          onClick={handleInstallClick}
          className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-[#EFF6FF] px-3 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span className="truncate">ફોનમાં ઇન્સ્ટોલ કરો</span>
        </button>
        {showGuide && <InstallGuideModal isIOS={isIOS} onClose={() => setShowGuide(false)} />}
      </>
    );
  }

  if (dismissed) return null;

  return (
    <>
      <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0F172A]">
              ફોનમાં ઇન્સ્ટોલ કરો (Install App)
            </p>
            <p className="text-xs text-[#475569] mt-0.5">
              ઇન્ટરનેટ વગર પણ ઝડપી ઓફલાઇન અભ્યાસ માટે હોમ સ્ક્રીન પર ઉમેરો.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleInstallClick}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            ઇન્સ્ટોલ કરો
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="બંધ કરો"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#475569] hover:bg-white/70 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showGuide && <InstallGuideModal isIOS={isIOS} onClose={() => setShowGuide(false)} />}
    </>
  );
};

const InstallGuideModal: React.FC<{ isIOS: boolean; onClose: () => void }> = ({ isIOS, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-base font-bold text-[#0F172A]">
          {isIOS ? 'iPhone / iPad માં ઇન્સ્ટોલ કરો' : 'ફોનમાં એપ ઇન્સ્ટોલ કરવાની રીત'}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="બંધ કરો"
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="mt-4 space-y-3 text-sm text-[#334155]">
        {isIOS ? (
          <>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
              <span>૧. Safari બ્રાઉઝરના નીચેના <strong>Share</strong> બટન પર ટેપ કરો.</span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
              <span>૨. નીચે સ્ક્રોલ કરી <strong>“Add to Home Screen”</strong> પસંદ કરો.</span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
              <span>૩. ઉપરના જમણા ખૂણે <strong>Add</strong> દબાવો — મિશન SSC 2027 એપ તૈયાર છે!</span>
            </p>
          </>
        ) : (
          <>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
              <span>૧. Chrome બ્રાઉઝરના ઉપર જમણા ખૂણે આવેલા ત્રણ ટપકાં (<strong>⋮</strong>) પર ક્લિક કરો.</span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
              <span>૨. <strong>“Install app”</strong> અથવા <strong>“Add to Home screen”</strong> વિકલ્પ પસંદ કરો.</span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0" />
              <span>૩. ઇન્સ્ટોલ થયા બાદ આ એપ ઇન્ટરનેટ વગર પણ ૧૦૦% ઓફલાઇન ચાલશે.</span>
            </p>
          </>
        )}
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mt-5 w-full min-h-[44px] rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        સમજાઈ ગયું
      </button>
    </div>
  </div>
);
