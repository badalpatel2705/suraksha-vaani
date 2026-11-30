/**
 * Primary supported Indian languages: English, Hindi, Gujarati.
 * Extend this union and add matching entries in `src/data/languages.ts`
 * to support additional Indian languages.
 */
export type LanguageCode = 'en' | 'hi' | 'gu';

export type MachineId = string;

export type SafetyTopicId =
  | 'pre-operation'
  | 'ppe'
  | 'machine-guards'
  | 'emergency-stop'
  | 'cleaning'
  | 'common-hazards'
  | 'daily-checks';

export type VoiceStatus = 'idle' | 'listening' | 'processing' | 'error';

export type EmergencyType = 'hand-injury' | 'electrical-hazard' | 'machine-malfunction';

export type NavTab =
  | 'home'
  | 'assistant'
  | 'daily-safety'
  | 'library';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechLang: string;
}

export type LocalizedText = Record<LanguageCode, string>;
export type LocalizedPoints = Record<LanguageCode, string[]>;

export interface SafetyEntry {
  id: string;
  machineId: MachineId;
  topicId: SafetyTopicId;
  documentTitle: string;
  section: string;
  topic: LocalizedText;
  explanation: LocalizedText;
  sampleQuestion: LocalizedText;
  points: LocalizedPoints;
}

export interface MachineDefinition {
  id: MachineId;
  name: string;
  code: string;
  category: string;
  documentTitle: string;
  shortDescription: string;
  imagePath: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  explanation?: string;
  points?: string[];
  machineId: MachineId;
  machineName: string;
  language: LanguageCode;
  sourceDocument?: string;
  sourceSection?: string;
  topicName?: string;
  isFallback?: boolean;
  timestamp: string;
  inputMethod?: 'voice' | 'text' | 'quick-chip';
}

export interface RetrievalResult {
  found: boolean;
  machineId: MachineId;
  machineName: string;
  topicName: string;
  explanation: string;
  points: string[];
  sourceDocument: string;
  sourceSection: string;
}

export interface DailyCheckItem {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
}
