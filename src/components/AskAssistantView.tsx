import { ChevronRight, MessageSquare, Plus, ShieldCheck } from 'lucide-react';
import { MACHINE_SAFETY_MEMORY } from '../data/machineMemory';
import type {
  ChatMessage,
  LanguageCode,
  MachineDefinition,
  MachineId,
  VoiceStatus,
} from '../types/safety';
import { ConversationPanel } from './ConversationPanel';
import { MicrophoneHub } from './MicrophoneHub';

interface AskAssistantViewProps {
  machines: MachineDefinition[];
  activeMachine: MachineDefinition;
  selectedMachineId: MachineId;
  onSelectMachine: (id: MachineId) => void;
  onMoreMachines: () => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  speechLangLabel: string;
  isSpeechSupported: boolean;
  voiceStatus: VoiceStatus;
  interimTranscript: string;
  lastRecognizedText: string;
  voiceError: string | null;
  onStartListening: () => void;
  onStopListening: () => void;
  onClearVoiceError: () => void;
  onSubmitQuestion: (question: string, method: 'text' | 'quick-chip') => void;
  messages: ChatMessage[];
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
  isTtsSupported: boolean;
  ttsNotice: string | null;
  onDismissTtsNotice: () => void;
  isSpeaking: boolean;
  speakingMessageId: string | null;
  onSpeakMessage: (message: ChatMessage) => void;
  onStopSpeaking: () => void;
  onClearConversation: () => void;
}

export function AskAssistantView({
  machines,
  activeMachine,
  selectedMachineId,
  onSelectMachine,
  onMoreMachines,
  language,
  onLanguageChange,
  speechLangLabel,
  isSpeechSupported,
  voiceStatus,
  interimTranscript,
  lastRecognizedText,
  voiceError,
  onStartListening,
  onStopListening,
  onClearVoiceError,
  onSubmitQuestion,
  messages,
  autoSpeak,
  onToggleAutoSpeak,
  isTtsSupported,
  ttsNotice,
  onDismissTtsNotice,
  isSpeaking,
  speakingMessageId,
  onSpeakMessage,
  onStopSpeaking,
  onClearConversation,
}: AskAssistantViewProps) {
  const allTopics = MACHINE_SAFETY_MEMORY[activeMachine.id] ?? [];

  return (
    <div className="space-y-5">
      {/* Focused Assistant Studio Header */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 sm:text-lg">
              Ask Safety Assistant
            </h1>
            <p className="flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span>{activeMachine.documentTitle}</span>
            </p>
          </div>
        </div>

        {/* Compact Machine Switcher Pills */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Switch machine">
          {machines.map((machine) => {
            const isSelected = machine.id === selectedMachineId;
            return (
              <button
                key={machine.id}
                type="button"
                onClick={() => onSelectMachine(machine.id)}
                aria-pressed={isSelected}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-white'
                }`}
              >
                {machine.name}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onMoreMachines}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>More</span>
          </button>
        </div>
      </section>

      {/* Focused Split Studio: Voice/Topics Left (5 cols), Expanded Chat Right (7 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <MicrophoneHub
            activeMachine={activeMachine}
            language={language}
            onLanguageChange={onLanguageChange}
            speechLangLabel={speechLangLabel}
            isSpeechSupported={isSpeechSupported}
            voiceStatus={voiceStatus}
            interimTranscript={interimTranscript}
            lastRecognizedText={lastRecognizedText}
            voiceError={voiceError}
            onStartListening={onStartListening}
            onStopListening={onStopListening}
            onClearVoiceError={onClearVoiceError}
            onSubmitQuestion={onSubmitQuestion}
          />

          {/* All 7 Machine Safety Topics Quick-Ask List */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="text-sm font-bold text-slate-900">
              All Topics for {activeMachine.name}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Tap any safety topic to ask and hear the verified demo answer
            </p>

            {allTopics.length === 0 ? (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                No approved demo documents are loaded for this machine yet. Any question will direct
                you to your shift supervisor.
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                {allTopics.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSubmitQuestion(entry.sampleQuestion[language], 'quick-chip')}
                    className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/60"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="shrink-0 rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                          {entry.section.split('—')[0].trim()}
                        </span>
                        <span className="truncate text-xs font-bold text-slate-900 group-hover:text-blue-900">
                          {entry.topic[language]}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-slate-500">
                        “{entry.sampleQuestion[language]}”
                      </div>
                    </div>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-20">
            <ConversationPanel
              messages={messages}
              activeMachine={activeMachine}
              language={language}
              autoSpeak={autoSpeak}
              onToggleAutoSpeak={onToggleAutoSpeak}
              isTtsSupported={isTtsSupported}
              ttsNotice={ttsNotice}
              onDismissTtsNotice={onDismissTtsNotice}
              isSpeaking={isSpeaking}
              speakingMessageId={speakingMessageId}
              onSpeakMessage={onSpeakMessage}
              onStopSpeaking={onStopSpeaking}
              onClearConversation={onClearConversation}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
