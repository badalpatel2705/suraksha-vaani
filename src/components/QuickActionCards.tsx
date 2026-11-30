import { BookOpen, ChevronRight, Lightbulb, ShieldCheck } from 'lucide-react';
import type { MachineDefinition, NavTab } from '../types/safety';

interface QuickActionCardsProps {
  activeMachine: MachineDefinition;
  checklistCompleted: number;
  checklistTotal: number;
  onNavigate: (tab: NavTab) => void;
  onTestSupervisorFallback: () => void;
}

export function QuickActionCards({
  activeMachine,
  checklistCompleted,
  checklistTotal,
  onNavigate,
  onTestSupervisorFallback,
}: QuickActionCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {/* Daily Safety Check */}
      <button
        type="button"
        onClick={() => onNavigate('daily-safety')}
        className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 text-left transition-colors hover:border-emerald-300 hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900">Daily Safety Check</div>
            <p className="mt-0.5 text-xs text-slate-600">
              {checklistCompleted}/{checklistTotal} pre-shift items checked
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
      </button>

      {/* Machine Safety Guide */}
      <button
        type="button"
        onClick={() => onNavigate('library')}
        className="flex items-center justify-between gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-4 text-left transition-colors hover:border-blue-300 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900">Machine Safety Guide</div>
            <p className="mt-0.5 text-xs text-slate-600">
              View {activeMachine.name} demo docs
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
      </button>

      {/* Supervisor Escalation Rule */}
      <button
        type="button"
        onClick={onTestSupervisorFallback}
        className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-left transition-colors hover:border-amber-300 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900">When Unsure</div>
            <p className="mt-0.5 text-xs text-slate-600">
              See supervisor escalation rule
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
      </button>
    </div>
  );
}
