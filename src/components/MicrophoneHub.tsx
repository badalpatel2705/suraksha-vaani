import { AlertCircle, ChevronRight, Mic, MicOff, Send, Square } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { LANGUAGES, UI_STRINGS } from '../data/languages';
import { MACHINE_SAFETY_MEMORY } from '../data/machineMemory';
import type { LanguageCode, MachineDefinition, VoiceStatus } from '../types/safety';

interface MicrophoneHubProps {
  activeMachine: MachineDefinition;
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
}

export function MicrophoneHub({
  activeMachine,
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
}: MicrophoneHubProps) {
  const [textInput, setTextInput] = useState('');
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const strings = UI_STRINGS[language];
  const sampleEntries = (MACHINE_SAFETY_MEMORY[activeMachine.id] ?? []).slice(0, 3);

  const isListening = voiceStatus === 'listening';
  const hasError = voiceStatus === 'error' || Boolean(voiceError);

  const handleMicClick = () => {
    if (!isSpeechSupported) {
      onStartListening();
      textInputRef.current?.focus();
      return;
    }
    if (isListening) {
      onStopListening();
    } else {
      onClearVoiceError();
      onStartListening();
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed) return;
    onSubmitQuestion(trimmed, 'text');
    setTextInput('');
  };

  return (
    <section
      aria-label="Voice Assistant Controls"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      {/* Center Microphone Area */}
      <div className="flex flex-col items-center rounded-2xl bg-gradient-to-b from-blue-50/70 via-white to-white px-4 py-6 text-center">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-800 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-blue-600" aria-hidden="true" />
            <span>Active Machine: {activeMachine.name}</span>
          </div>

          <div
            role="group"
            aria-label="Voice input language"
            className="inline-flex items-center rounded-full border border-slate-200 bg-white p-0.5 shadow-2xs"
          >
            {LANGUAGES.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lang.nativeName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-5">
          {/* Subtle decorative wave bars left */}
          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            <span className="h-3 w-1 rounded-full bg-blue-200" />
            <span className="h-6 w-1 rounded-full bg-blue-300" />
            <span className="h-9 w-1 rounded-full bg-blue-400" />
            <span className="h-5 w-1 rounded-full bg-blue-300" />
          </div>

          <div className="relative flex items-center justify-center">
            {isListening && (
              <span
                className="animate-listen-ring absolute h-28 w-28 rounded-full bg-blue-500/35"
                aria-hidden="true"
              />
            )}

            <button
              type="button"
              onClick={handleMicClick}
              aria-label={isListening ? 'Stop listening' : 'Tap and speak your safety question'}
              className={`relative z-10 flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border-4 transition-colors focus:outline-none focus:ring-4 sm:h-28 sm:w-28 ${
                !isSpeechSupported
                  ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 focus:ring-amber-200'
                  : isListening
                    ? 'border-blue-200 bg-blue-700 text-white shadow-lg shadow-blue-600/30 ring-4 ring-blue-100'
                    : hasError
                      ? 'border-red-200 bg-red-600 text-white shadow-md hover:bg-red-700 focus:ring-red-200'
                      : 'border-white bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-600/25 hover:from-blue-600 hover:to-blue-800 focus:ring-blue-200'
              }`}
            >
              {!isSpeechSupported ? (
                <MicOff className="h-9 w-9" aria-hidden="true" />
              ) : isListening ? (
                <Square className="h-8 w-8 fill-current" aria-hidden="true" />
              ) : (
                <Mic className="h-10 w-10" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Subtle decorative wave bars right */}
          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            <span className="h-5 w-1 rounded-full bg-blue-300" />
            <span className="h-9 w-1 rounded-full bg-blue-400" />
            <span className="h-6 w-1 rounded-full bg-blue-300" />
            <span className="h-3 w-1 rounded-full bg-blue-200" />
          </div>
        </div>

        <h2 className="mt-4 text-lg font-bold text-slate-900">{strings.tapAndSpeakTitle}</h2>
        <p
          className={`mt-1 text-xs sm:text-sm ${
            isListening
              ? 'font-semibold text-blue-700'
              : hasError
                ? 'font-semibold text-red-600'
                : 'text-slate-500'
          }`}
        >
          {!isSpeechSupported
            ? strings.micUnsupportedHint
            : isListening
              ? strings.listeningLabel
              : `${strings.tapAndSpeakSubtitle} (${speechLangLabel})`}
        </p>

        {/* Recognized Transcript */}
        {(interimTranscript || lastRecognizedText) && (
          <div
            aria-live="polite"
            className="mt-4 w-full max-w-xl rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-left"
          >
            <span className="block text-[11px] font-bold uppercase tracking-wider text-blue-700">
              {interimTranscript ? 'Recognizing...' : 'Recognized Question'}
            </span>
            <p className="mt-0.5 text-sm font-medium text-slate-900">
              “{interimTranscript || lastRecognizedText}”
            </p>
          </div>
        )}

        {/* Voice Error Alert */}
        {voiceError && (
          <div
            role="alert"
            className="mt-4 flex w-full max-w-xl items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-left text-xs text-red-800"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{voiceError}</span>
            </div>
            <button
              type="button"
              onClick={onClearVoiceError}
              className="shrink-0 font-bold text-red-700 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Try asking chips */}
        {sampleEntries.length > 0 && (
          <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold text-slate-500">{strings.tryAskingLabel}</span>
            {sampleEntries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSubmitQuestion(entry.sampleQuestion[language], 'quick-chip')}
                className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50/60 px-3 py-1.5 text-xs font-medium text-blue-800 transition-colors hover:border-blue-400 hover:bg-blue-100/70"
              >
                <span>“{entry.sampleQuestion[language]}”</span>
                <ChevronRight className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Text Input Alternative */}
      <form onSubmit={handleFormSubmit} className="mt-4">
        <label htmlFor="safety-text-input" className="sr-only">
          {strings.textInputPlaceholder}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            ref={textInputRef}
            id="safety-text-input"
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={strings.textInputPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <button
            type="submit"
            disabled={!textInput.trim()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-2xs transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{strings.askButton}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
