import { Check, Plus, Settings, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { MACHINES } from '../data/machineMemory';
import type { MachineDefinition, MachineId } from '../types/safety';

interface MoreMachinesModalProps {
  isOpen: boolean;
  machines: MachineDefinition[];
  removedCustomMachines: MachineDefinition[];
  selectedMachineId: MachineId;
  onSelectMachine: (id: MachineId) => void;
  onAddCustomMachine: (name: string, category: string) => void;
  onRemoveMachine: (id: MachineId) => void;
  onClose: () => void;
}

const PRESET_ADDITIONAL_MACHINES = [
  { name: 'Surface Grinder', category: 'Precision Grinding (Demo)' },
  { name: 'Radial Drilling Machine', category: 'Drilling Station (Demo)' },
  { name: 'Hydraulic Press', category: 'Forming Press (Demo)' },
];

export function MoreMachinesModal({
  isOpen,
  machines,
  removedCustomMachines,
  selectedMachineId,
  onSelectMachine,
  onAddCustomMachine,
  onRemoveMachine,
  onClose,
}: MoreMachinesModalProps) {
  const [customName, setCustomName] = useState('');
  const [customCategory, setCustomCategory] = useState('');

  if (!isOpen) return null;

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customName.trim();
    if (!trimmedName) return;
    onAddCustomMachine(trimmedName, customCategory.trim() || 'Shop-Floor Machine (Demo)');
    setCustomName('');
    setCustomCategory('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="more-machines-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Settings className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="more-machines-title" className="text-base font-bold text-slate-900">
                More Machines (DEMO ONLY)
              </h2>
              <p className="text-xs text-slate-500">
                Switch active machine or add a demo machine to this session
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close more machines dialog"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5">
          {/* Existing / Added Machines */}
          <div>
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Available in Session ({machines.length})
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {machines.map((machine) => {
                const isSelected = machine.id === selectedMachineId;
                const canRemove = machines.length > 1;
                return (
                  <div
                    key={machine.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border p-3 transition-colors ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/60 text-blue-950'
                        : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectMachine(machine.id);
                        onClose();
                      }}
                      className="min-w-0 flex-1 cursor-pointer text-left focus:outline-none"
                    >
                      <div className="truncate text-sm font-bold text-slate-900">
                        {machine.name}
                      </div>
                      <div className="truncate text-[11px] text-slate-500">{machine.category}</div>
                    </button>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {isSelected && (
                        <span
                          aria-label="Active machine"
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white"
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      )}

                      <button
                        type="button"
                        disabled={!canRemove}
                        onClick={() => onRemoveMachine(machine.id)}
                        aria-label={`Remove ${machine.name}`}
                        title={
                          canRemove
                            ? `Remove ${machine.name}`
                            : 'At least one machine must remain active'
                        }
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-400"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Add Preset */}
          <div className="border-t border-slate-100 pt-4">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Quick-Add Demo Machine
            </h3>
            <p className="mb-3 text-xs text-slate-500">
              Added machines start with no approved safety documents. Questions asked on them will
              safely direct the worker to their supervisor.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                ...MACHINES.filter((m) => !machines.some((active) => active.id === m.id)).map(
                  (m) => ({ name: m.name, category: m.category })
                ),
                ...PRESET_ADDITIONAL_MACHINES,
                ...removedCustomMachines
                  .filter(
                    (rm) =>
                      !PRESET_ADDITIONAL_MACHINES.some(
                        (p) => p.name.toLowerCase() === rm.name.toLowerCase()
                      ) && !machines.some((active) => active.name.toLowerCase() === rm.name.toLowerCase())
                  )
                  .map((rm) => ({ name: rm.name, category: rm.category })),
              ].map((preset) => {
                const alreadyAdded = machines.some(
                  (m) => m.name.toLowerCase() === preset.name.toLowerCase()
                );
                return (
                  <button
                    key={preset.name}
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => {
                      onAddCustomMachine(preset.name, preset.category);
                      onClose();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{alreadyAdded ? `${preset.name} (Added)` : preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Machine Form */}
          <form onSubmit={handleAddSubmit} className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Or Add Custom Machine
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Machine name (e.g. Band Saw)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Category (optional)"
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!customName.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Machine</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
