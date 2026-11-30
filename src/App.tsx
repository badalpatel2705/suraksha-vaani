import { useCallback, useMemo, useState } from 'react';
import { AskAssistantView } from './components/AskAssistantView';
import { ConversationPanel } from './components/ConversationPanel';
import { DailySafetyCheck } from './components/DailySafetyCheck';
import { EmergencyModal } from './components/EmergencyModal';
import { EmergencySection } from './components/EmergencySection';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { MachineReferenceView } from './components/MachineReferenceView';
import { MachineSelector } from './components/MachineSelector';
import { MicrophoneHub } from './components/MicrophoneHub';
import { MoreMachinesModal } from './components/MoreMachinesModal';
import { QuickActionCards } from './components/QuickActionCards';
import { Sidebar } from './components/Sidebar';
import { WorkerAuthModal } from './components/WorkerAuthModal';
import {
  getSavedWorkerSession,
  saveWorkerSession,
  type DemoWorkerAccount,
} from './data/demoAuth';
import { LANGUAGES, UI_STRINGS } from './data/languages';
import {
  DAILY_SAFETY_CHECKLIST,
  MACHINES,
  retrieveMachineSafetyAnswer,
} from './data/machineMemory';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import type {
  ChatMessage,
  EmergencyType,
  LanguageCode,
  MachineDefinition,
  MachineId,
  NavTab,
} from './types/safety';

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [machines, setMachines] = useState<MachineDefinition[]>(MACHINES);
  const [removedCustomMachines, setRemovedCustomMachines] = useState<MachineDefinition[]>([]);
  const [selectedMachineId, setSelectedMachineId] = useState<MachineId>('cnc-lathe');
  const [isMoreMachinesOpen, setIsMoreMachinesOpen] = useState<boolean>(false);
  const [messagesByMachine, setMessagesByMachine] = useState<Record<MachineId, ChatMessage[]>>({
    'cnc-lathe': [],
    'cnc-milling': [],
    'conventional-lathe': [],
  });
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState<boolean>(false);
  const [emergencyType, setEmergencyType] = useState<EmergencyType>('hand-injury');
  const [workerAccount, setWorkerAccount] = useState<DemoWorkerAccount | null>(() =>
    getSavedWorkerSession()
  );
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const activeLanguage = useMemo(
    () => LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0],
    [language]
  );

  const activeMachine = useMemo(
    () => machines.find((m) => m.id === selectedMachineId) ?? machines[0],
    [machines, selectedMachineId]
  );

  const messages = messagesByMachine[selectedMachineId] ?? [];

  const {
    isSupported: isTtsSupported,
    isSpeaking,
    speakingMessageId,
    ttsNotice,
    clearTtsNotice,
    speak,
    stop: stopSpeaking,
  } = useSpeechSynthesis();

  const processQuestion = useCallback(
    (questionText: string, inputMethod: 'voice' | 'text' | 'quick-chip') => {
      const trimmed = questionText.trim();
      if (!trimmed) return;

      const timestamp = formatTime();
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'user',
        text: trimmed,
        machineId: activeMachine.id,
        machineName: activeMachine.name,
        language,
        timestamp,
        inputMethod,
      };

      const retrieval = retrieveMachineSafetyAnswer(
        activeMachine.id,
        trimmed,
        language,
        activeMachine.name
      );

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'assistant',
        text: retrieval.explanation,
        topicName: retrieval.topicName,
        points: retrieval.points,
        machineId: activeMachine.id,
        machineName: activeMachine.name,
        language,
        sourceDocument: retrieval.sourceDocument,
        sourceSection: retrieval.sourceSection,
        isFallback: !retrieval.found,
        timestamp,
      };

      setMessagesByMachine((prev) => ({
        ...prev,
        [activeMachine.id]: [...prev[activeMachine.id], userMessage, assistantMessage],
      }));

      if (autoSpeak && isTtsSupported) {
        const spokenText =
          retrieval.points.length > 0
            ? `${retrieval.explanation} ${retrieval.points.join(' ')}`
            : retrieval.explanation;
        speak(spokenText, activeLanguage.speechLang, assistantMessage.id);
      }
    },
    [activeMachine, activeLanguage.speechLang, autoSpeak, isTtsSupported, language, speak]
  );

  const handleVoiceFinalTranscript = useCallback(
    (transcript: string) => {
      processQuestion(transcript, 'voice');
    },
    [processQuestion]
  );

  const {
    isSupported: isSpeechSupported,
    status: voiceStatus,
    interimTranscript,
    lastRecognizedText,
    errorMessage: voiceError,
    startListening,
    stopListening,
    clearError: clearVoiceError,
  } = useSpeechRecognition({
    language,
    speechLang: activeLanguage.speechLang,
    onFinalTranscript: handleVoiceFinalTranscript,
  });

  const handleStartListening = () => {
    stopSpeaking();
    startListening();
  };

  const handleLanguageChange = (newLang: LanguageCode) => {
    if (voiceStatus === 'listening') {
      stopListening();
    }
    stopSpeaking();
    clearTtsNotice();
    setLanguage(newLang);
  };

  const handleSelectMachine = (machineId: MachineId) => {
    if (voiceStatus === 'listening') {
      stopListening();
    }
    stopSpeaking();
    clearVoiceError();
    setSelectedMachineId(machineId);
  };

  const handleAddCustomMachine = (name: string, category: string) => {
    const builtInMatch = MACHINES.find(
      (m) => m.name.toLowerCase() === name.trim().toLowerCase()
    );
    if (builtInMatch) {
      if (!machines.some((m) => m.id === builtInMatch.id)) {
        setMachines((prev) => [...prev, builtInMatch]);
        setMessagesByMachine((prev) => ({
          ...prev,
          [builtInMatch.id]: prev[builtInMatch.id] ?? [],
        }));
      }
      handleSelectMachine(builtInMatch.id);
      return;
    }

    const removedMatch = removedCustomMachines.find(
      (m) => m.name.toLowerCase() === name.trim().toLowerCase()
    );
    if (removedMatch) {
      setRemovedCustomMachines((prev) => prev.filter((m) => m.id !== removedMatch.id));
      setMachines((prev) => [...prev, removedMatch]);
      setMessagesByMachine((prev) => ({
        ...prev,
        [removedMatch.id]: prev[removedMatch.id] ?? [],
      }));
      handleSelectMachine(removedMatch.id);
      return;
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `${slug || 'machine'}-${Date.now().toString(36)}`;
    const newMachine: MachineDefinition = {
      id,
      name,
      code: `M-0${machines.length + 1} • DEMO`,
      category,
      documentTitle: `${name} Safety Manual (No Docs Loaded • DEMO ONLY)`,
      shortDescription: 'Added for current demo session (no approved safety docs loaded).',
      imagePath: '',
    };
    setMachines((prev) => [...prev, newMachine]);
    setMessagesByMachine((prev) => ({ ...prev, [id]: [] }));
    handleSelectMachine(id);
  };

  const handleRemoveMachine = (machineId: MachineId) => {
    if (machines.length <= 1) return;
    const removedMachine = machines.find((m) => m.id === machineId);
    const remaining = machines.filter((m) => m.id !== machineId);
    setMachines(remaining);

    if (removedMachine && !MACHINES.some((m) => m.id === removedMachine.id)) {
      setRemovedCustomMachines((prev) =>
        prev.some((m) => m.name.toLowerCase() === removedMachine.name.toLowerCase())
          ? prev
          : [...prev, removedMachine]
      );
    }

    setMessagesByMachine((prev) => {
      const next = { ...prev };
      delete next[machineId];
      return next;
    });
    if (selectedMachineId === machineId && remaining[0]) {
      handleSelectMachine(remaining[0].id);
    }
  };

  const handleSpeakMessage = (msg: ChatMessage) => {
    const langObj = LANGUAGES.find((l) => l.code === msg.language) ?? activeLanguage;
    const spokenText =
      msg.points && msg.points.length > 0 ? `${msg.text} ${msg.points.join(' ')}` : msg.text;
    speak(spokenText, langObj.speechLang, msg.id);
  };

  const handleAskFromReference = (question: string) => {
    setActiveTab('home');
    processQuestion(question, 'quick-chip');
  };

  const handleTestSupervisorFallback = () => {
    const fallbackPrompt =
      language === 'hi'
        ? 'अज्ञात मशीन मरम्मत प्रक्रिया'
        : language === 'gu'
          ? 'અજાણ્યું મશીન સમારકામ'
          : 'Can I repair an internal electrical fault myself?';
    processQuestion(fallbackPrompt, 'quick-chip');
  };

  const handleClearConversation = () => {
    stopSpeaking();
    setMessagesByMachine((prev) => ({
      ...prev,
      [selectedMachineId]: [],
    }));
  };

  const handleToggleChecklistItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenEmergency = (type?: EmergencyType) => {
    if (type) {
      setEmergencyType(type);
    }
    setIsEmergencyOpen(true);
  };

  const handleAuthenticated = (account: DemoWorkerAccount) => {
    saveWorkerSession(account);
    setWorkerAccount(account);
    setIsAuthModalOpen(false);
  };

  const handleSignOut = () => {
    saveWorkerSession(null);
    setWorkerAccount(null);
  };

  return (
    <div className="flex min-h-screen bg-[#F2F6FC] text-slate-900">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenEmergency={() => handleOpenEmergency()}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activeMachine={activeMachine}
          workerAccount={workerAccount}
          language={language}
          onLanguageChange={handleLanguageChange}
          onOpenEmergency={() => handleOpenEmergency()}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onSignOut={handleSignOut}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-7">
          {activeTab === 'home' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
              {/* Center Main Column */}
              <div className="space-y-5 xl:col-span-7">
                <HeroBanner language={language} />

                <MachineSelector
                  machines={machines}
                  selectedMachine={selectedMachineId}
                  onSelectMachine={handleSelectMachine}
                  onMoreMachines={() => setIsMoreMachinesOpen(true)}
                  language={language}
                />

                <MicrophoneHub
                  activeMachine={activeMachine}
                  language={language}
                  onLanguageChange={handleLanguageChange}
                  speechLangLabel={`${activeLanguage.name} • ${activeLanguage.speechLang}`}
                  isSpeechSupported={isSpeechSupported}
                  voiceStatus={voiceStatus}
                  interimTranscript={interimTranscript}
                  lastRecognizedText={lastRecognizedText}
                  voiceError={voiceError}
                  onStartListening={handleStartListening}
                  onStopListening={stopListening}
                  onClearVoiceError={clearVoiceError}
                  onSubmitQuestion={processQuestion}
                />

                <QuickActionCards
                  activeMachine={activeMachine}
                  checklistCompleted={checkedIds.length}
                  checklistTotal={DAILY_SAFETY_CHECKLIST.length}
                  onNavigate={setActiveTab}
                  onTestSupervisorFallback={handleTestSupervisorFallback}
                />

                <EmergencySection
                  language={language}
                  onOpenEmergency={() => handleOpenEmergency()}
                />
              </div>

              {/* Right Assistant Column */}
              <div className="xl:col-span-5">
                <div className="xl:sticky xl:top-20">
                  <ConversationPanel
                    messages={messages}
                    activeMachine={activeMachine}
                    language={language}
                    autoSpeak={autoSpeak}
                    onToggleAutoSpeak={() => setAutoSpeak((prev) => !prev)}
                    isTtsSupported={isTtsSupported}
                    ttsNotice={ttsNotice}
                    onDismissTtsNotice={clearTtsNotice}
                    isSpeaking={isSpeaking}
                    speakingMessageId={speakingMessageId}
                    onSpeakMessage={handleSpeakMessage}
                    onStopSpeaking={stopSpeaking}
                    onClearConversation={handleClearConversation}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'assistant' && (
            <AskAssistantView
              machines={machines}
              activeMachine={activeMachine}
              selectedMachineId={selectedMachineId}
              onSelectMachine={handleSelectMachine}
              onMoreMachines={() => setIsMoreMachinesOpen(true)}
              language={language}
              onLanguageChange={handleLanguageChange}
              speechLangLabel={`${activeLanguage.name} • ${activeLanguage.speechLang}`}
              isSpeechSupported={isSpeechSupported}
              voiceStatus={voiceStatus}
              interimTranscript={interimTranscript}
              lastRecognizedText={lastRecognizedText}
              voiceError={voiceError}
              onStartListening={handleStartListening}
              onStopListening={stopListening}
              onClearVoiceError={clearVoiceError}
              onSubmitQuestion={processQuestion}
              messages={messages}
              autoSpeak={autoSpeak}
              onToggleAutoSpeak={() => setAutoSpeak((prev) => !prev)}
              isTtsSupported={isTtsSupported}
              ttsNotice={ttsNotice}
              onDismissTtsNotice={clearTtsNotice}
              isSpeaking={isSpeaking}
              speakingMessageId={speakingMessageId}
              onSpeakMessage={handleSpeakMessage}
              onStopSpeaking={stopSpeaking}
              onClearConversation={handleClearConversation}
            />
          )}

          {activeTab === 'daily-safety' && (
            <div className="space-y-6">
              <DailySafetyCheck
                language={language}
                checkedIds={checkedIds}
                onToggleItem={handleToggleChecklistItem}
                onReset={() => setCheckedIds([])}
              />
              <EmergencySection
                language={language}
                onOpenEmergency={() => handleOpenEmergency()}
              />
            </div>
          )}

          {activeTab === 'library' && (
            <div className="space-y-6">
              <MachineSelector
                machines={machines}
                selectedMachine={selectedMachineId}
                onSelectMachine={handleSelectMachine}
                onMoreMachines={() => setIsMoreMachinesOpen(true)}
                language={language}
              />
              <MachineReferenceView
                activeMachine={activeMachine}
                language={language}
                onAskFromReference={handleAskFromReference}
              />
            </div>
          )}
        </main>

        <footer className="border-t border-slate-200/80 bg-white px-4 py-3.5 text-center text-xs text-slate-500">
          {UI_STRINGS[language].demoNotice}
        </footer>
      </div>

      <WorkerAuthModal
        isOpen={workerAccount === null || isAuthModalOpen}
        isGateMode={workerAccount === null}
        onAuthenticated={handleAuthenticated}
        onOpenEmergency={() => handleOpenEmergency()}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <EmergencyModal
        isOpen={isEmergencyOpen}
        language={language}
        selectedType={emergencyType}
        onSelectType={setEmergencyType}
        onClose={() => setIsEmergencyOpen(false)}
      />

      <MoreMachinesModal
        isOpen={isMoreMachinesOpen}
        machines={machines}
        removedCustomMachines={removedCustomMachines}
        selectedMachineId={selectedMachineId}
        onSelectMachine={handleSelectMachine}
        onAddCustomMachine={handleAddCustomMachine}
        onRemoveMachine={handleRemoveMachine}
        onClose={() => setIsMoreMachinesOpen(false)}
      />
    </div>
  );
}

export default App;
