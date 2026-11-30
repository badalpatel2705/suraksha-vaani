import { BookCheck, Info, Mic, ShieldCheck } from 'lucide-react';
import { UI_STRINGS } from '../data/languages';
import type { LanguageCode } from '../types/safety';

interface HeroBannerProps {
  language: LanguageCode;
}

export function HeroBanner({ language }: HeroBannerProps) {
  const strings = UI_STRINGS[language];

  return (
    <div className="space-y-3">
      {/* Dark Navy Hero Card matching reference */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0A1D3B] via-[#102B57] to-[#174182] p-5 text-white shadow-sm sm:p-6">
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {strings.heroGreeting}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-blue-100">
              {strings.heroSubtitle}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-50 ring-1 ring-white/15">
                <Mic className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                Voice First
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-50 ring-1 ring-white/15">
                <BookCheck className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                Machine Memory
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-200 ring-1 ring-amber-300/30">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                DEMO ONLY
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Clear Demo Disclaimer */}
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-2.5 text-xs text-amber-950"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <span>{strings.demoNotice}</span>
      </div>
    </div>
  );
}
