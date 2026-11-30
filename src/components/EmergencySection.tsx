import { AlertOctagon, PhoneCall } from 'lucide-react';
import { UI_STRINGS } from '../data/languages';
import type { LanguageCode } from '../types/safety';

interface EmergencySectionProps {
  language: LanguageCode;
  onOpenEmergency: () => void;
}

export function EmergencySection({ language, onOpenEmergency }: EmergencySectionProps) {
  const strings = UI_STRINGS[language];

  return (
    <section
      aria-labelledby="emergency-section-heading"
      className="flex flex-col justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/80 p-4 shadow-2xs sm:flex-row sm:items-center sm:px-5"
    >
      <div className="flex items-start gap-3 sm:items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
          <AlertOctagon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id="emergency-section-heading" className="text-sm font-bold text-red-900 sm:text-base">
            {strings.emergencyTitle}
          </h2>
          <p className="text-xs text-red-800 sm:text-sm">{strings.emergencySubtitle}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenEmergency}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2.5 text-xs font-bold text-red-700 shadow-2xs transition-colors hover:bg-red-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-400 sm:text-sm"
      >
        <PhoneCall className="h-4 w-4" aria-hidden="true" />
        <span>{strings.emergencyCta}</span>
      </button>
    </section>
  );
}
