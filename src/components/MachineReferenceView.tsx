import { BookOpen, FileText, MessageSquarePlus } from 'lucide-react';
import { MACHINE_SAFETY_MEMORY } from '../data/machineMemory';
import type { LanguageCode, MachineDefinition } from '../types/safety';

interface MachineReferenceViewProps {
  activeMachine: MachineDefinition;
  language: LanguageCode;
  onAskFromReference: (question: string) => void;
}

export function MachineReferenceView({
  activeMachine,
  language,
  onAskFromReference,
}: MachineReferenceViewProps) {
  const entries = MACHINE_SAFETY_MEMORY[activeMachine.id] ?? [];

  return (
    <section
      aria-labelledby="machine-reference-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-200">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="machine-reference-heading" className="text-lg font-bold text-slate-900">
              {activeMachine.documentTitle}
            </h2>
            <p className="text-xs text-slate-500">
              Machine-scoped sample safety documents for {activeMachine.name}
            </p>
          </div>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 text-center">
          <p className="text-sm font-bold text-amber-950">
            No approved demonstration safety documents are loaded for {activeMachine.name} yet.
          </p>
          <p className="mt-1 text-xs text-amber-900">
            Please STOP work and contact your shift supervisor before operating this machine.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 ring-1 ring-blue-200">
                    {entry.section}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">{entry.topic[language]}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {entry.explanation[language]}
                </p>

                <ul className="mt-2.5 space-y-1.5">
                  {entry.points[language].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 space-y-3 border-t border-slate-200/80 pt-3">
                <div className="flex items-start gap-1.5 text-[11px] font-medium text-slate-600">
                  <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>
                    Source: {entry.documentTitle} • {entry.section}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onAskFromReference(entry.sampleQuestion[language])}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                  <span>Ask &amp; Hear in Assistant</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
