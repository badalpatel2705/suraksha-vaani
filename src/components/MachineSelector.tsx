import { Check, Cog, Plus, Settings } from 'lucide-react';
import { UI_STRINGS } from '../data/languages';
import { MACHINE_SAFETY_MEMORY } from '../data/machineMemory';
import type { LanguageCode, MachineDefinition, MachineId } from '../types/safety';

interface MachineSelectorProps {
  machines: MachineDefinition[];
  selectedMachine: MachineId;
  onSelectMachine: (id: MachineId) => void;
  onMoreMachines: () => void;
  language: LanguageCode;
}

export function MachineSelector({
  machines,
  selectedMachine,
  onSelectMachine,
  onMoreMachines,
  language,
}: MachineSelectorProps) {
  const strings = UI_STRINGS[language];

  return (
    <section aria-labelledby="machine-selector-heading">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h2 id="machine-selector-heading" className="text-base font-bold text-slate-900">
            {strings.selectMachineTitle}
          </h2>
        </div>
        <span className="text-xs text-slate-500">{strings.selectMachineSubtitle}</span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {machines.map((machine) => {
          const isSelected = machine.id === selectedMachine;
          const topicCount = MACHINE_SAFETY_MEMORY[machine.id]?.length ?? 0;

          return (
            <button
              key={machine.id}
              type="button"
              onClick={() => onSelectMachine(machine.id)}
              aria-pressed={isSelected}
              className={`group relative flex cursor-pointer flex-col items-center rounded-2xl p-3 text-center transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isSelected
                  ? 'border-2 border-blue-600 bg-blue-50/35 shadow-md shadow-blue-600/10'
                  : 'border border-slate-200/90 bg-white shadow-2xs hover:border-blue-300 hover:shadow-sm'
              }`}
            >
              {isSelected ? (
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm"
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
              ) : (
                <span className="absolute top-2.5 right-2.5 z-10 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-600 opacity-0 shadow-2xs transition-opacity group-hover:opacity-100">
                  Select
                </span>
              )}

              <div className="flex h-20 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                {machine.imagePath ? (
                  <img
                    src={machine.imagePath}
                    alt={machine.name}
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                ) : (
                  <Cog className="h-8 w-8 text-blue-600" aria-hidden="true" />
                )}
              </div>

              <h3 className="mt-2.5 text-sm font-bold text-slate-900">{machine.name}</h3>
              <p className="mt-0.5 text-[11px] font-medium text-slate-500">{machine.category}</p>

              <div className="mt-2 flex items-center gap-1.5">
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isSelected ? 'Active' : `${topicCount} Demo Docs`}
                </span>
              </div>
            </button>
          );
        })}

        {/* Functional More Machines Button Card */}
        <button
          type="button"
          onClick={onMoreMachines}
          className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white/80 p-4 text-center shadow-2xs transition-all hover:border-blue-400 hover:bg-blue-50/40 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-600 text-blue-600 transition-transform group-hover:scale-105">
            <Plus className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
          </span>
          <span className="mt-2.5 text-sm font-bold text-slate-900">More Machines</span>
          <span className="mt-0.5 text-[11px] font-medium text-slate-500">
            View all safety docs
          </span>
        </button>
      </div>
    </section>
  );
}
