import { AlertOctagon, Hand, PhoneCall, Wrench, X, Zap } from 'lucide-react';
import type { EmergencyType, LanguageCode, LocalizedText } from '../types/safety';

interface EmergencyModalProps {
  isOpen: boolean;
  language: LanguageCode;
  selectedType: EmergencyType;
  onSelectType: (type: EmergencyType) => void;
  onClose: () => void;
}

interface EmergencyOption {
  id: EmergencyType;
  title: LocalizedText;
  subtitle: LocalizedText;
  guidance: LocalizedText;
}

const MODAL_STRINGS: Record<
  LanguageCode,
  {
    title: string;
    subtitle: string;
    selectSituation: string;
    contactHeading: string;
    demoNotice: string;
    returnButton: string;
  }
> = {
  en: {
    title: 'Emergency Help',
    subtitle: 'Immediate Factory Escalation & Supervisor Contact',
    selectSituation: 'Select Emergency Situation',
    contactHeading: 'Contact Factory Emergency Responder or Supervisor Immediately',
    demoNotice:
      'Demo Notice: Use your factory’s designated emergency phone, alarm call point, or supervisor channel.',
    returnButton: 'Return to Safety Assistant',
  },
  hi: {
    title: 'आपातकालीन सहायता',
    subtitle: 'तत्काल कारखाना सहायता और सुपरवाइज़र संपर्क',
    selectSituation: 'आपातकालीन स्थिति चुनें',
    contactHeading: 'तुरंत कारखाने के आपातकालीन रिस्पॉन्डर या सुपरवाइज़र से संपर्क करें',
    demoNotice:
      'डेमो सूचना: अपने कारखाने के निर्धारित इमरजेंसी फ़ोन, अलार्म कॉल पॉइंट या सुपरवाइज़र चैनल का उपयोग करें।',
    returnButton: 'सुरक्षा सहायक पर वापस जाएं',
  },
  gu: {
    title: 'કટોકટી મદદ',
    subtitle: 'તાત્કાલિક ફેક્ટરી સહાય અને સુપરવાઇઝર સંપર્ક',
    selectSituation: 'કટોકટીની પરિસ્થિતિ પસંદ કરો',
    contactHeading: 'તાત્કાલિક ફેક્ટરી ઇમરજન્સી રિસ્પોન્ડર અથવા સુપરવાઇઝરનો સંપર્ક કરો',
    demoNotice:
      'ડેમો સૂચના: તમારી ફેક્ટરીના નિર્ધારિત ઇમરજન્સી ફોન, એલાર્મ કોલ પોઇન્ટ અથવા સુપરવાઇઝર ચેનલનો ઉપયોગ કરો.',
    returnButton: 'સુરક્ષા સહાયક પર પાછા જાઓ',
  },
};

const EMERGENCY_OPTIONS: EmergencyOption[] = [
  {
    id: 'hand-injury',
    title: {
      en: 'Hand Injury',
      hi: 'हाथ में चोट',
      gu: 'હાથમાં ઈજા',
    },
    subtitle: {
      en: 'Cut, crush, pinch, or entanglement incident',
      hi: 'कटना, दबना, फंसना या उलझने की घटना',
      gu: 'કપાવું, દબાવું, ફસાવું અથવા અટવાવાની ઘટના',
    },
    guidance: {
      en: 'Stop work immediately if safe to do so. Do not attempt unapproved first aid. Contact the factory emergency responder, medical room, or your shift supervisor right away.',
      hi: 'यदि सुरक्षित हो तो तुरंत काम रोक दें। बिना स्वीकृति के प्राथमिक उपचार का प्रयास न करें। तुरंत कारखाने के आपातकालीन रिस्पॉन्डर, मेडिकल रूम या अपने शिफ्ट सुपरवाइज़र से संपर्क करें।',
      gu: 'જો સુરક્ષિત હોય તો તરત જ કામ બંધ કરો. અનધિકૃત પ્રાથમિક સારવારનો પ્રયાસ ન કરો. તરત જ ફેક્ટરી ઇમરજન્સી રિસ્પોન્ડર, મેડિકલ રૂમ અથવા તમારા શિફ્ટ સુપરવાઇઝરનો સંપર્ક કરો.',
    },
  },
  {
    id: 'electrical-hazard',
    title: {
      en: 'Electrical Hazard',
      hi: 'बिजली का खतरा',
      gu: 'વીજળીનું જોખમ',
    },
    subtitle: {
      en: 'Sparks, exposed wiring, shock, or burning smell',
      hi: 'चिंगारी, खुले तार, झटका या जलने की गंध',
      gu: 'તણખા, ખુલ્લા વાયર, કરંટ અથવા બળવાની ગંધ',
    },
    guidance: {
      en: 'Keep clear of the affected panel or machine. Do not touch wet surfaces or exposed conductors. Contact the factory emergency responder, plant electrician, or your shift supervisor immediately.',
      hi: 'प्रभावित पैनल या मशीन से दूर रहें। गीली सतहों या खुले तारों को न छुएं। तुरंत कारखाने के आपातकालीन रिस्पॉन्डर, प्लांट इलेक्ट्रीशियन या अपने शिफ्ट सुपरवाइज़र से संपर्क करें।',
      gu: 'અસરગ્રસ્ત પેનલ અથવા મશીનથી દૂર રહો. ભીની સપાટીઓ કે ખુલ્લા વાયરને અડશો નહીં. તરત જ ફેક્ટરી ઇમરજન્સી રિસ્પોન્ડર, પ્લાન્ટ ઇલેક્ટ્રિશિયન અથવા તમારા શિફ્ટ સુપરવાઇઝરનો સંપર્ક કરો.',
    },
  },
  {
    id: 'machine-malfunction',
    title: {
      en: 'Machine Malfunction',
      hi: 'मशीन में खराबी',
      gu: 'મશીનમાં ખામી',
    },
    subtitle: {
      en: 'Unusual vibration, smoke, jam, or guard failure',
      hi: 'असामान्य कंपन, धुआं, जाम या गार्ड की खराबी',
      gu: 'અસામાન્ય કંપન, ધુમાડો, જામ અથવા ગાર્ડની ખામી',
    },
    guidance: {
      en: 'Do not attempt to open guards or force jammed parts. Step back to a safe distance and contact your shift supervisor or maintenance emergency responder immediately.',
      hi: 'गार्ड खोलने या जाम हुए हिस्से को जबरदस्ती निकालने की कोशिश न करें। सुरक्षित दूरी पर हट जाएं और तुरंत अपने शिफ्ट सुपरवाइज़र या मेंटेनेंस रिस्पॉन्डर से संपर्क करें।',
      gu: 'ગાર્ડ ખોલવાનો કે જામ થયેલા ભાગને બળજબરીથી હટાવવાનો પ્રયાસ ન કરો. સુરક્ષિત અંતરે ખસી જાઓ અને તરત જ તમારા શિફ્ટ સુપરવાઇઝર અથવા મેન્ટેનન્સ રિસ્પોન્ડરનો સંપર્ક કરો.',
    },
  },
];

export function EmergencyModal({
  isOpen,
  language,
  selectedType,
  onSelectType,
  onClose,
}: EmergencyModalProps) {
  if (!isOpen) return null;

  const strings = MODAL_STRINGS[language];
  const activeOption =
    EMERGENCY_OPTIONS.find((item) => item.id === selectedType) ?? EMERGENCY_OPTIONS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-red-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#081426] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white">
              <AlertOctagon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 id="emergency-modal-title" className="text-lg font-bold">
                {strings.title}
              </h2>
              <p className="text-xs text-red-200">{strings.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close emergency dialog"
            className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-5">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              {strings.selectSituation}
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {EMERGENCY_OPTIONS.map((option) => {
                const isSelected = option.id === selectedType;
                const Icon =
                  option.id === 'hand-injury'
                    ? Hand
                    : option.id === 'electrical-hazard'
                      ? Zap
                      : Wrench;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectType(option.id)}
                    aria-pressed={isSelected}
                    className={`flex cursor-pointer flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-all focus:outline-none focus:ring-2 focus:ring-red-400 ${
                      isSelected
                        ? 'border-red-500 bg-red-50 text-slate-900 shadow-xs'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-red-300 hover:bg-white'
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${isSelected ? 'text-red-600' : 'text-blue-600'}`}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-sm font-bold">{option.title[language]}</div>
                      <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                        {option.subtitle[language]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Banner */}
          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-6 w-6 shrink-0 text-red-600" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">{strings.contactHeading}</h3>
                <p className="text-sm leading-relaxed text-slate-700">
                  {activeOption.guidance[language]}
                </p>
                <p className="text-xs font-medium text-red-700">{strings.demoNotice}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {strings.returnButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
