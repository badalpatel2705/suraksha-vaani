import {
  AlertTriangle,
  Bot,
  FileText,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { UI_STRINGS } from '../data/languages';
import { MACHINE_SAFETY_MEMORY } from '../data/machineMemory';
import type { ChatMessage, LanguageCode, MachineDefinition } from '../types/safety';

interface ConversationPanelProps {
  messages: ChatMessage[];
  activeMachine: MachineDefinition;
  language: LanguageCode;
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

export function ConversationPanel({
  messages,
  activeMachine,
  language,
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
}: ConversationPanelProps) {
  const strings = UI_STRINGS[language];
  const topicCount = MACHINE_SAFETY_MEMORY[activeMachine.id]?.length ?? 0;
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages.length]);

  return (
    <div className="flex flex-col gap-4">
      <section
        aria-labelledby="conversation-heading"
        className="flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="conversation-heading" className="text-sm font-bold text-slate-900">
                {strings.assistantTitle}
              </h2>
              <p className="text-[11px] font-medium text-slate-500">
                Scoped to {activeMachine.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {isSpeaking && (
              <button
                type="button"
                onClick={onStopSpeaking}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>Stop Speaking</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleAutoSpeak}
              disabled={!isTtsSupported}
              aria-pressed={autoSpeak}
              title={isTtsSupported ? 'Toggle automatic voice playback' : 'Audio output unavailable'}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                !isTtsSupported
                  ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                  : autoSpeak
                    ? 'border-blue-200 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {autoSpeak && isTtsSupported ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{autoSpeak && isTtsSupported ? 'Audio On' : 'Audio Off'}</span>
            </button>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={onClearConversation}
                aria-label="Clear conversation"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Audio Voice Availability Notice */}
        {ttsNotice && (
          <div
            role="status"
            className="mx-4 mt-3 flex items-start justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 sm:mx-5"
          >
            <span>{ttsNotice}</span>
            <button
              type="button"
              onClick={onDismissTtsNotice}
              className="shrink-0 font-bold text-amber-800 hover:underline"
            >
              OK
            </button>
          </div>
        )}

        {/* Messages */}
        <div
          ref={scrollContainerRef}
          className="custom-scrollbar max-h-[520px] min-h-[300px] space-y-4 overflow-y-auto p-4 sm:p-5 xl:max-h-[calc(100vh-13.5rem)]"
        >
          {messages.length === 0 ? (
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
              <Bot className="h-8 w-8 text-blue-500" aria-hidden="true" />
              <p className="mt-3 text-sm font-bold text-slate-800">
                Ask a question about {activeMachine.name}
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
                Answers are retrieved only from {activeMachine.documentTitle}. If no verified
                match exists, you will be directed to your supervisor.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isThisSpeaking = isSpeaking && speakingMessageId === msg.id;

              if (isUser) {
                return (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div className="max-w-[90%] rounded-2xl rounded-tr-xs bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-2xs">
                      {msg.text}
                    </div>
                    <span className="mt-1 text-[11px] text-slate-400">
                      {msg.machineName} • {msg.timestamp}
                    </span>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex items-start gap-2.5">
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      msg.isFallback
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-50 text-blue-600 ring-1 ring-blue-200'
                    }`}
                  >
                    {msg.isFallback ? (
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Bot className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>

                  <div
                    className={`min-w-0 flex-1 rounded-2xl rounded-tl-xs border p-4 ${
                      msg.isFallback
                        ? 'border-amber-200 bg-amber-50/80'
                        : 'border-slate-200/80 bg-slate-50/80'
                    }`}
                  >
                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span
                        className={`rounded-md px-2 py-0.5 font-bold ${
                          msg.isFallback
                            ? 'bg-amber-200/70 text-amber-950'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {msg.machineName}
                      </span>
                      {msg.topicName && (
                        <span className="font-bold text-slate-700">{msg.topicName}</span>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed font-medium text-slate-900">
                      {msg.text}
                    </p>

                    {msg.points && msg.points.length > 0 && (
                      <ol className="mt-2.5 space-y-2">
                        {msg.points.map((point, index) => (
                          <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                              {index + 1}
                            </span>
                            <span className="leading-relaxed text-slate-700">{point}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {/* Source Document Citation */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2.5">
                      <div className="flex items-start gap-1.5 text-[11px] text-slate-600">
                        <FileText
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="text-slate-800">Source:</strong> {msg.sourceDocument}
                          {msg.sourceSection ? ` • ${msg.sourceSection}` : ''}
                        </span>
                      </div>

                      {isTtsSupported && (
                        <button
                          type="button"
                          onClick={() =>
                            isThisSpeaking ? onStopSpeaking() : onSpeakMessage(msg)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                            isThisSpeaking
                              ? 'bg-blue-600 text-white'
                              : 'bg-white text-blue-700 ring-1 ring-slate-200 hover:bg-blue-50'
                          }`}
                        >
                          {isThisSpeaking ? (
                            <>
                              <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                              <span>Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Listen</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Real Machine Memory Source Summary (no fake statistics) */}
      <section
        aria-label="Active machine knowledge source"
        className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Active Machine Memory
            </span>
            <h3 className="truncate text-sm font-bold text-slate-900">
              {activeMachine.documentTitle}
            </h3>
          </div>
          <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
            {topicCount} Demo Topics
          </span>
        </div>
      </section>
    </div>
  );
}
