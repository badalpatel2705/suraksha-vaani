import type { LanguageCode, LanguageOption } from '../types/safety';

/**
 * Extensible language registry.
 * English, Hindi, and Gujarati are enabled first; additional Indian languages
 * can be added by appending an entry here and providing UI_STRINGS / safety translations.
 */
export const LANGUAGES: LanguageOption[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    speechLang: 'en-IN',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    speechLang: 'hi-IN',
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    speechLang: 'gu-IN',
  },
];

export interface LocalizedStrings {
  heroGreeting: string;
  heroSubtitle: string;
  selectMachineTitle: string;
  selectMachineSubtitle: string;
  tapAndSpeakTitle: string;
  tapAndSpeakSubtitle: string;
  listeningLabel: string;
  micUnsupportedHint: string;
  textInputPlaceholder: string;
  askButton: string;
  tryAskingLabel: string;
  assistantTitle: string;
  emergencyTitle: string;
  emergencySubtitle: string;
  emergencyCta: string;
  demoNotice: string;
  supervisorFallbackTitle: string;
  supervisorFallbackBody: string;
}

export const UI_STRINGS: Record<LanguageCode, LocalizedStrings> = {
  en: {
    heroGreeting: 'Hello Worker!',
    heroSubtitle:
      'Ask safety questions by voice in your language and get answers strictly from the selected machine’s sample safety documents.',
    selectMachineTitle: 'Select Machine',
    selectMachineSubtitle: 'Choose the machine you are working with',
    tapAndSpeakTitle: 'Tap and Speak',
    tapAndSpeakSubtitle: 'Ask any safety question about the selected machine',
    listeningLabel: 'Listening... Speak clearly near your device',
    micUnsupportedHint: 'Voice input is unavailable in this browser. Type your question below.',
    textInputPlaceholder: 'Type a safety question for the selected machine...',
    askButton: 'Ask',
    tryAskingLabel: 'Try asking:',
    assistantTitle: 'Safety Assistant',
    emergencyTitle: 'Emergency Help',
    emergencySubtitle: 'In case of an accident, injury or dangerous situation, get immediate guidance.',
    emergencyCta: 'Get Help Now',
    demoNotice:
      'DEMO ONLY: All safety documents shown are sample demonstration records, not factory-approved SOPs. Always follow your supervisor.',
    supervisorFallbackTitle: 'No Verified Demo Answer Found',
    supervisorFallbackBody:
      'This question is not covered in the selected machine’s approved demonstration documents. Please STOP work and contact your shift supervisor before proceeding.',
  },
  hi: {
    heroGreeting: 'नमस्ते साथी!',
    heroSubtitle:
      'अपनी भाषा में बोलकर सुरक्षा प्रश्न पूछें और चुनी गई मशीन के नमूना सुरक्षा दस्तावेज़ से उत्तर प्राप्त करें।',
    selectMachineTitle: 'मशीन चुनें',
    selectMachineSubtitle: 'जिस मशीन पर आप काम कर रहे हैं उसे चुनें',
    tapAndSpeakTitle: 'बोलने के लिए दबाएं',
    tapAndSpeakSubtitle: 'चुनी गई मशीन के बारे में कोई भी सुरक्षा प्रश्न पूछें',
    listeningLabel: 'सुन रहा हूँ... कृपया स्पष्ट रूप से बोलें',
    micUnsupportedHint: 'इस ब्राउज़र में वॉयस इनपुट उपलब्ध नहीं है। नीचे अपना प्रश्न लिखें।',
    textInputPlaceholder: 'चुनी गई मशीन के लिए सुरक्षा प्रश्न लिखें...',
    askButton: 'पूछें',
    tryAskingLabel: 'पूछकर देखें:',
    assistantTitle: 'सुरक्षा सहायक',
    emergencyTitle: 'आपातकालीन सहायता',
    emergencySubtitle: 'दुर्घटना, चोट या खतरनाक स्थिति में तुरंत मार्गदर्शन प्राप्त करें।',
    emergencyCta: 'अभी मदद लें',
    demoNotice:
      'केवल डेमो (DEMO ONLY): यहाँ दिखाए गए सभी दस्तावेज़ केवल नमूना हैं, वास्तविक कारखाना SOP नहीं। हमेशा अपने सुपरवाइज़र का पालन करें।',
    supervisorFallbackTitle: 'कोई सत्यापित डेमो उत्तर नहीं मिला',
    supervisorFallbackBody:
      'यह जानकारी चुनी गई मशीन के नमूना सुरक्षा दस्तावेज़ में उपलब्ध नहीं है। कृपया काम रोकें और आगे बढ़ने से पहले अपने सुपरवाइज़र से संपर्क करें।',
  },
  gu: {
    heroGreeting: 'નમસ્તે સાથી!',
    heroSubtitle:
      'તમારી ભાષામાં બોલીને સુરક્ષા પ્રશ્નો પૂછો અને પસંદ કરેલા મશીનના નમૂના સુરક્ષા દસ્તાવેજમાંથી જવાબ મેળવો.',
    selectMachineTitle: 'મશીન પસંદ કરો',
    selectMachineSubtitle: 'તમે જે મશીન પર કામ કરી રહ્યા છો તે પસંદ કરો',
    tapAndSpeakTitle: 'બોલવા માટે દબાવો',
    tapAndSpeakSubtitle: 'પસંદ કરેલા મશીન વિશે કોઈપણ સુરક્ષા પ્રશ્ન પૂછો',
    listeningLabel: 'સાંભળી રહ્યું છે... કૃપા કરીને સ્પષ્ટ બોલો',
    micUnsupportedHint: 'આ બ્રાઉઝરમાં વોઇસ ઇનપુટ ઉપલબ્ધ નથી. નીચે તમારો પ્રશ્ન લખો.',
    textInputPlaceholder: 'પસંદ કરેલા મશીન માટે સુરક્ષા પ્રશ્ન લખો...',
    askButton: 'પૂછો',
    tryAskingLabel: 'પૂછી જુઓ:',
    assistantTitle: 'સુરક્ષા સહાયક',
    emergencyTitle: 'કટોકટી મદદ',
    emergencySubtitle: 'અકસ્માત, ઈજા અથવા જોખમી પરિસ્થિતિમાં તાત્કાલિક માર્ગદર્શન મેળવો.',
    emergencyCta: 'હમણાં મદદ લો',
    demoNotice:
      'ફક્ત ડેમો (DEMO ONLY): અહીં દર્શાવેલ તમામ દસ્તાવેજો ફક્ત નમૂના છે, ફેક્ટરીના સત્તાવાર SOP નથી. હંમેશા તમારા સુપરવાઇઝરની સૂચનાનું પાલન કરો.',
    supervisorFallbackTitle: 'કોઈ ચકાસાયેલ ડેમો જવાબ મળ્યો નથી',
    supervisorFallbackBody:
      'આ માહિતી પસંદ કરેલા મશીનના નમૂના સુરક્ષા દસ્તાવેજમાં ઉપલબ્ધ નથી. કૃપા કરીને કામ બંધ કરો અને આગળ વધતા પહેલા તમારા સુપરવાઇઝરનો સંપર્ક કરો.',
  },
};
