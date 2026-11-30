import { useCallback, useEffect, useRef, useState } from 'react';

function findVoiceForLang(
  availableVoices: SpeechSynthesisVoice[],
  speechLang: string
): SpeechSynthesisVoice | undefined {
  const target = speechLang.toLowerCase();
  const prefix = target.split('-')[0];
  return (
    availableVoices.find((v) => v.lang.toLowerCase() === target) ||
    availableVoices.find((v) => v.lang.toLowerCase().startsWith(prefix))
  );
}

/**
 * Splits longer safety answers into sentence-sized chunks so browser
 * speech synthesis never hits Chromium's ~15-second single-utterance cutoff.
 */
function splitIntoSpeakableChunks(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const parts = cleaned
    .split(/(?<=[.!?।])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return parts.length > 0 ? parts : [cleaned];
}

export function useSpeechSynthesis() {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [ttsNotice, setTtsNotice] = useState<string | null>(null);

  const speakTimerRef = useRef<number | null>(null);
  const playbackTokenRef = useRef(0);

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      playbackTokenRef.current += 1;
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const clearTtsNotice = useCallback(() => {
    setTtsNotice(null);
  }, []);

  const stop = useCallback(() => {
    if (!isSupported) return;
    playbackTokenRef.current += 1;
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSpeakingMessageId(null);
  }, [isSupported]);

  const speak = useCallback(
    (text: string, speechLang: string, messageId?: string) => {
      if (!isSupported || !text.trim()) return;

      playbackTokenRef.current += 1;
      const activeToken = playbackTokenRef.current;

      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }

      setTtsNotice(null);

      const wasActive = window.speechSynthesis.speaking || window.speechSynthesis.pending;
      if (wasActive) {
        window.speechSynthesis.cancel();
      }

      const chunks = splitIntoSpeakableChunks(text);
      if (chunks.length === 0) return;

      const speakNextChunk = (index: number) => {
        if (playbackTokenRef.current !== activeToken) return;

        if (index >= chunks.length) {
          setIsSpeaking(false);
          setSpeakingMessageId(null);
          return;
        }

        const currentVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();
        const matchingVoice = findVoiceForLang(currentVoices, speechLang);

        const utterance = new window.SpeechSynthesisUtterance(chunks[index]);
        utterance.lang = speechLang;
        utterance.rate = 0.96;
        utterance.pitch = 1;
        utterance.volume = 1;

        if (matchingVoice) {
          utterance.voice = matchingVoice;
        }

        let didStart = false;

        utterance.onstart = () => {
          if (playbackTokenRef.current !== activeToken) return;
          didStart = true;
          setTtsNotice(null);
          setIsSpeaking(true);
          setSpeakingMessageId(messageId ?? null);
        };

        utterance.onend = () => {
          if (playbackTokenRef.current !== activeToken) return;
          if (!didStart && index === 0 && currentVoices.length > 0 && !matchingVoice) {
            setIsSpeaking(false);
            setSpeakingMessageId(null);
            setTtsNotice(
              speechLang.startsWith('gu')
                ? 'આ બ્રાઉઝર/ડિવાઇસમાં ગુજરાતી ઓડિયો વોઇસ ઇન્સ્ટોલ નથી. કૃપા કરીને સ્ક્રીન પરનું લખાણ વાંચો અથવા હિન્દી/અંગ્રેજી પસંદ કરો.'
                : `No audio voice found for (${speechLang}) on this device.`
            );
            return;
          }
          speakNextChunk(index + 1);
        };

        utterance.onerror = () => {
          if (playbackTokenRef.current !== activeToken) return;
          setIsSpeaking(false);
          setSpeakingMessageId(null);
          setTtsNotice(
            speechLang.startsWith('gu')
              ? 'આ બ્રાઉઝર/ડિવાઇસમાં ગુજરાતી ઓડિયો ચલાવી શકાયો નથી. કૃપા કરીને સ્ક્રીન પરનો જવાબ વાંચો.'
              : `Audio playback is unavailable for (${speechLang}) in this browser.`
          );
        };

        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        window.speechSynthesis.speak(utterance);
      };

      if (wasActive) {
        speakTimerRef.current = window.setTimeout(() => speakNextChunk(0), 60);
      } else {
        speakNextChunk(0);
      }
    },
    [isSupported, voices]
  );

  return {
    isSupported,
    isSpeaking,
    speakingMessageId,
    ttsNotice,
    clearTtsNotice,
    speak,
    stop,
  };
}
