import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageCode, VoiceStatus } from '../types/safety';

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: {
        transcript: string;
        confidence: number;
      };
    };
  };
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

const LOCALIZED_VOICE_ERRORS: Record<
  LanguageCode,
  {
    unsupported: string;
    notAllowed: string;
    noSpeech: string;
    audioCapture: string;
    network: string;
    languageNotSupported: string;
    aborted: string;
    startFailed: string;
    generic: (code: string) => string;
  }
> = {
  en: {
    unsupported:
      'Speech recognition is not supported in this browser. Please type your question below.',
    notAllowed:
      'Microphone permission was denied. Allow microphone access in your browser or use the text input below.',
    noSpeech:
      'No speech was detected. Please tap the microphone and speak clearly, or type your question.',
    audioCapture:
      'No working microphone was found on this device. Please use the text input below.',
    network:
      'Speech recognition requires an active network connection in this browser. Use the text input below.',
    languageNotSupported:
      'Voice recognition for this language is not available in your browser. Please type your question below.',
    aborted: 'Listening was stopped.',
    startFailed: 'Could not start microphone listening. Please try again or use text input.',
    generic: (code) =>
      `Voice recognition error (${code}). Please try again or use the text input below.`,
  },
  hi: {
    unsupported:
      'इस ब्राउज़र में वॉयस पहचान उपलब्ध नहीं है। कृपया नीचे अपना प्रश्न लिखें।',
    notAllowed:
      'माइक्रोफ़ोन की अनुमति अस्वीकार कर दी गई। ब्राउज़र में माइक्रोफ़ोन की अनुमति दें या नीचे टाइप करें।',
    noSpeech:
      'कोई आवाज़ नहीं सुनाई दी। कृपया माइक्रोफ़ोन दबाएं और स्पष्ट बोलें, या नीचे टाइप करें।',
    audioCapture:
      'इस डिवाइस पर कोई काम करने वाला माइक्रोफ़ोन नहीं मिला। कृपया नीचे टाइप करें।',
    network:
      'इस ब्राउज़र में वॉयस पहचान के लिए इंटरनेट कनेक्शन आवश्यक है। कृपया नीचे टाइप करें।',
    languageNotSupported:
      'इस ब्राउज़र में चुनी गई भाषा के लिए वॉयस पहचान उपलब्ध नहीं है। कृपया नीचे टाइप करें।',
    aborted: 'सुनना बंद कर दिया गया।',
    startFailed: 'माइक्रोफ़ोन शुरू नहीं हो सका। कृपया पुनः प्रयास करें या नीचे टाइप करें।',
    generic: (code) =>
      `वॉयस पहचान त्रुटि (${code})। कृपया पुनः प्रयास करें या नीचे टाइप करें।`,
  },
  gu: {
    unsupported:
      'આ બ્રાઉઝરમાં વોઇસ ઓળખ ઉપલબ્ધ નથી. કૃપા કરીને નીચે તમારો પ્રશ્ન લખો.',
    notAllowed:
      'માઇક્રોફોનની પરવાનગી નકારવામાં આવી છે. બ્રાઉઝરમાં પરવાનગી આપો અથવા નીચે ટાઇપ કરો.',
    noSpeech:
      'કોઈ અવાજ સંભળાયો નથી. કૃપા કરીને માઇક્રોફોન દબાવી સ્પષ્ટ બોલો, અથવા નીચે ટાઇપ કરો.',
    audioCapture:
      'આ ઉપકરણ પર કોઈ કાર્યરત માઇક્રોફોન મળ્યો નથી. કૃપા કરીને નીચે ટાઇપ કરો.',
    network:
      'આ બ્રાઉઝરમાં વોઇસ ઓળખ માટે ઇન્ટરનેટ કનેક્શન જરૂરી છે. કૃપા કરીને નીચે ટાઇપ કરો.',
    languageNotSupported:
      'આ બ્રાઉઝરમાં પસંદ કરેલી ભાષા માટે વોઇસ ઓળખ ઉપલબ્ધ નથી. કૃપા કરીને નીચે ટાઇપ કરો.',
    aborted: 'સાંભળવાનું બંધ કરવામાં આવ્યું.',
    startFailed: 'માઇક્રોફોન શરૂ થઈ શક્યો નથી. ફરી પ્રયાસ કરો અથવા નીચે ટાઇપ કરો.',
    generic: (code) =>
      `વોઇસ ઓળખ ભૂલ (${code}). કૃપા કરીને ફરી પ્રયાસ કરો અથવા નીચે ટાઇપ કરો.`,
  },
};

function mapRecognitionError(errorCode: string, language: LanguageCode): string {
  const msgs = LOCALIZED_VOICE_ERRORS[language];
  switch (errorCode) {
    case 'not-allowed':
    case 'service-not-allowed':
      return msgs.notAllowed;
    case 'no-speech':
      return msgs.noSpeech;
    case 'audio-capture':
      return msgs.audioCapture;
    case 'network':
      return msgs.network;
    case 'language-not-supported':
      return msgs.languageNotSupported;
    case 'aborted':
      return msgs.aborted;
    default:
      return msgs.generic(errorCode);
  }
}

interface UseSpeechRecognitionOptions {
  language: LanguageCode;
  speechLang: string;
  onFinalTranscript: (transcript: string) => void;
}

export function useSpeechRecognition({
  language,
  speechLang,
  onFinalTranscript,
}: UseSpeechRecognitionOptions) {
  const RecognitionCtor = getSpeechRecognitionConstructor();
  const isSupported = RecognitionCtor !== null;

  const [status, setStatus] = useState<VoiceStatus>('idle');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [lastRecognizedText, setLastRecognizedText] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const onFinalRef = useRef(onFinalTranscript);
  const finalCapturedRef = useRef(false);
  const latestInterimRef = useRef('');

  useEffect(() => {
    onFinalRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }
  }, []);

  const clearError = useCallback(() => {
    setErrorMessage(null);
    setStatus((prev) => (prev === 'error' ? 'idle' : prev));
  }, []);

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) {
      setStatus('error');
      setErrorMessage(LOCALIZED_VOICE_ERRORS[language].unsupported);
      return;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors
      }
      recognitionRef.current = null;
    }

    setErrorMessage(null);
    setInterimTranscript('');
    latestInterimRef.current = '';
    finalCapturedRef.current = false;

    const recognition = new Ctor();
    recognition.lang = speechLang;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      if (recognitionRef.current !== recognition) return;
      setStatus('listening');
    };

    recognition.onresult = (event: BrowserSpeechRecognitionEvent) => {
      if (recognitionRef.current !== recognition) return;
      let interim = '';
      let finalText = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = result[0]?.transcript ?? '';
        if (result.isFinal) {
          finalText += transcript;
        } else {
          interim += transcript;
        }
      }

      const cleanedInterim = interim.trim();
      if (cleanedInterim) {
        latestInterimRef.current = cleanedInterim;
        setInterimTranscript(cleanedInterim);
      }

      const cleanedFinal = finalText.trim();
      if (cleanedFinal) {
        finalCapturedRef.current = true;
        latestInterimRef.current = '';
        setInterimTranscript('');
        setLastRecognizedText(cleanedFinal);
        setStatus('processing');
        onFinalRef.current(cleanedFinal);
        setStatus('idle');
      }
    };

    recognition.onerror = (event: BrowserSpeechRecognitionErrorEvent) => {
      if (recognitionRef.current !== recognition) return;
      setInterimTranscript('');
      latestInterimRef.current = '';
      if (event.error === 'aborted' && finalCapturedRef.current) {
        setStatus('idle');
        return;
      }
      setStatus('error');
      setErrorMessage(mapRecognitionError(event.error, language));
    };

    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return;
      recognitionRef.current = null;
      const pendingInterim = latestInterimRef.current;
      latestInterimRef.current = '';
      setInterimTranscript('');

      // Some mobile/regional speech engines end without marking isFinal; submit captured text cleanly.
      if (!finalCapturedRef.current && pendingInterim) {
        finalCapturedRef.current = true;
        setLastRecognizedText(pendingInterim);
        onFinalRef.current(pendingInterim);
      }

      setStatus((prev) => (prev === 'listening' || prev === 'processing' ? 'idle' : prev));
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      setStatus('error');
      setErrorMessage(LOCALIZED_VOICE_ERRORS[language].startFailed);
    }
  }, [language, speechLang]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  return {
    isSupported,
    status,
    interimTranscript,
    lastRecognizedText,
    errorMessage,
    startListening,
    stopListening,
    clearError,
  };
}
