import { CheckCircle2, Circle, ClipboardCheck, RotateCcw } from 'lucide-react';
import { DAILY_SAFETY_CHECKLIST } from '../data/machineMemory';
import type { LanguageCode } from '../types/safety';

interface DailySafetyCheckProps {
  language: LanguageCode;
  checkedIds: string[];
  onToggleItem: (id: string) => void;
  onReset: () => void;
}

export function DailySafetyCheck({
  language,
  checkedIds,
  onToggleItem,
  onReset,
}: DailySafetyCheckProps) {
  const total = DAILY_SAFETY_CHECKLIST.length;
  const completed = checkedIds.length;
  const progressPercent = Math.round((completed / total) * 100);
  const allDone = completed === total;

  return (
    <section
      aria-labelledby="daily-check-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
            <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="daily-check-heading" className="text-base font-bold text-slate-900">
              Daily Safety Check (DEMO ONLY)
            </h2>
            <p className="text-xs text-slate-500">Pre-shift readiness reminder</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700">
            {allDone ? 'Pre-shift checklist complete' : `${completed} of ${total} items checked`}
          </span>
          <span className={`font-bold ${allDone ? 'text-emerald-600' : 'text-blue-600'}`}>
            {progressPercent}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              allDone ? 'bg-emerald-600' : 'bg-blue-600'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Checklist */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {DAILY_SAFETY_CHECKLIST.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleItem(item.id)}
              aria-pressed={isChecked}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                isChecked
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-slate-200 bg-slate-50/60 hover:border-blue-300 hover:bg-white'
              }`}
            >
              {isChecked ? (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
              ) : (
                <Circle
                  className="mt-0.5 h-5 w-5 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
              )}
              <div>
                <div className="text-sm font-bold text-slate-900">{item.label[language]}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {item.detail[language]}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
