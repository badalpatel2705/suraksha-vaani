import type {
  DailyCheckItem,
  LanguageCode,
  MachineDefinition,
  MachineId,
  RetrievalResult,
  SafetyEntry,
  SafetyTopicId,
} from '../types/safety';
import { UI_STRINGS } from './languages.ts';

export const MACHINES: MachineDefinition[] = [
  {
    id: 'cnc-lathe',
    name: 'CNC Lathe',
    code: 'M-01 • TURNING',
    category: 'Enclosed Turning Center',
    documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
    shortDescription: 'Enclosed turning center with interlocked door and rotating chuck.',
    imagePath: '/images/cnc-lathe.jpg',
  },
  {
    id: 'cnc-milling',
    name: 'CNC Milling',
    code: 'M-02 • VMC',
    category: 'Vertical Machining Center',
    documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
    shortDescription: 'Enclosed multi-axis milling center with automatic tool changer.',
    imagePath: '/images/cnc-milling.jpg',
  },
  {
    id: 'conventional-lathe',
    name: 'Conventional Lathe',
    code: 'M-03 • MANUAL',
    category: 'Manual Engine Lathe',
    documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
    shortDescription: 'Open-bed manual lathe with exposed rotating chuck and carriage.',
    imagePath: '/images/conventional-lathe.jpg',
  },
];

export const DAILY_SAFETY_CHECKLIST: DailyCheckItem[] = [
  {
    id: 'check-ppe',
    label: {
      en: 'PPE & Attire Verified',
      hi: 'PPE और कपड़ों की जांच पूरी',
      gu: 'PPE અને કપડાંની ચકાસણી પૂર્ણ',
    },
    detail: {
      en: 'Safety glasses, steel-toe shoes, and fitted clothing worn; no loose jewelry.',
      hi: 'सुरक्षा चश्मा, सेफ्टी जूते और फिटिंग कपड़े पहने हैं; कोई ढीले गहने नहीं।',
      gu: 'સુરક્ષા ચશ્મા, સેફ્ટી શૂઝ અને ફિટ કપડાં પહેર્યા છે; કોઈ છૂટા દાગીના નથી.',
    },
  },
  {
    id: 'check-guards',
    label: {
      en: 'Guards & Emergency Stop Clear',
      hi: 'गार्ड और इमरजेंसी स्टॉप स्पष्ट हैं',
      gu: 'ગાર્ડ અને ઇમરજન્સી સ્ટોપ સ્પષ્ટ છે',
    },
    detail: {
      en: 'Safety guards, door interlocks, and emergency stop buttons are unobstructed.',
      hi: 'सुरक्षा गार्ड, डोर इंटरलॉक और इमरजेंसी स्टॉप बटन बिना किसी रुकावट के हैं।',
      gu: 'સુરક્ષા ગાર્ડ, ડોર ઇન્ટરલોક અને ઇમરજન્સી સ્ટોપ બટન અવરોધ વિનાના છે.',
    },
  },
  {
    id: 'check-floor',
    label: {
      en: 'Floor & Work Area Dry',
      hi: 'फर्श और कार्य क्षेत्र सूखा व साफ है',
      gu: 'ભોંયતળિયું અને કાર્યક્ષેત્ર સૂકું અને સ્વચ્છ છે',
    },
    detail: {
      en: 'Work area around the machine is free of coolant spills, oil, and metal chips.',
      hi: 'मशीन के आसपास का फर्श कूलेंट, तेल और धातु के बुरादे से मुक्त है।',
      gu: 'મશીનની આસપાસનો વિસ્તાર કૂલન્ટ, તેલ અને ધાતુના ટુકડાઓથી મુક્ત છે.',
    },
  },
  {
    id: 'check-supervisor',
    label: {
      en: 'Supervisor Shift Brief Confirmed',
      hi: 'सुपरवाइज़र शिफ्ट निर्देश की पुष्टि',
      gu: 'સુપરવાઇઝર શિફ્ટ સૂચનાની પુષ્ટિ',
    },
    detail: {
      en: 'Confirmed active machine assignment and any special shift instructions.',
      hi: 'सक्रिय मशीन असाइनमेंट और शिफ्ट के विशेष निर्देशों की पुष्टि गई।',
      gu: 'સક્રિય મશીન સોંપણી અને શિફ્ટની ખાસ સૂચનાઓની પુષ્ટિ કરી.',
    },
  },
];

/**
 * Machine-scoped demonstration safety knowledge (DEMO ONLY).
 * All 3 machines contain 7 structured safety topics.
 * Never invent machine operating procedures, G-code, shutdown sequences, or medical advice.
 */
export const MACHINE_SAFETY_MEMORY: Record<MachineId, SafetyEntry[]> = {
  'cnc-lathe': [
    {
      id: 'cnc-lathe-pre-operation',
      machineId: 'cnc-lathe',
      topicId: 'pre-operation',
      documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 1.1 — Pre-Operation Safety Checks',
      topic: {
        en: 'CNC Lathe Pre-Start & Leak Check',
        hi: 'CNC लेथ: शुरू करने से पहले जांच',
        gu: 'CNC લેથ: શરૂ કરતા પહેલાં તપાસ',
      },
      explanation: {
        en: 'Before starting work on the CNC Lathe, confirm the area is clean, guards are intact, and no alarms or leaks are present.',
        hi: 'CNC लेथ पर काम शुरू करने से पहले जांचें कि आसपास का क्षेत्र साफ है, गार्ड सही हैं और कोई अलार्म या रिसाव नहीं है।',
        gu: 'CNC લેથ પર કામ શરૂ કરતા પહેલાં ખાતરી કરો કે આસપાસનો વિસ્તાર સ્વચ્છ છે, ગાર્ડ સલામત છે અને કોઈ એલાર્મ કે લીકેજ નથી.',
      },
      sampleQuestion: {
        en: 'What should I check before starting the CNC Lathe?',
        hi: 'CNC लेथ शुरू करने से पहले मुझे क्या जांचना चाहिए?',
        gu: 'CNC લેથ શરૂ કરતા પહેલાં મારે શું તપાસવું જોઈએ?',
      },
      points: {
        en: [
          'Check that the floor around the CNC Lathe is dry and free of coolant or metal chips.',
          'Confirm all safety guards and the enclosure door interlock are intact.',
          'Verify the emergency stop button is visible and unobstructed.',
          'If you see any alarm, unusual sound, or oil leak, stop and inform your supervisor.',
        ],
        hi: [
          'जांचें कि CNC लेथ के आसपास का फर्श सूखा है और कूलेंट या बुरादे से मुक्त है।',
          'सुनिश्चित करें कि सभी सुरक्षा गार्ड और दरवाज़ा इंटरलॉक सही स्थिति में हैं।',
          'जांचें कि इमरजेंसी स्टॉप बटन साफ दिखाई दे रहा है और अवरुद्ध नहीं है।',
          'यदि कोई अलार्म, असामान्य आवाज़ या तेल रिसाव दिखे, तो रुकें और सुपरवाइज़र को बताएं।',
        ],
        gu: [
          'તપાસો કે CNC લેથની આસપાસનું ભોંયતળિયું સૂકું છે અને કૂલન્ટ કે ધાતુના ટુકડા નથી.',
          'ખાતરી કરો કે તમામ સુરક્ષા ગાર્ડ અને ડોર ઇન્ટરલોક બરાબર છે.',
          'ઇમરજન્સી સ્ટોપ બટન સ્પષ્ટ દેખાય છે અને અવરોધ વિનાનું છે તેની ખાતરી કરો.',
          'જો કોઈ એલાર્મ, અસામાન્ય અવાજ કે તેલનું લીકેજ દેખાય, તો અટકો અને સુપરવાઇઝરને જાણ કરો.',
        ],
      },
    },
    {
      id: 'cnc-lathe-ppe',
      machineId: 'cnc-lathe',
      topicId: 'ppe',
      documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 1.2 — Personal Protective Equipment (PPE)',
      topic: {
        en: 'Turning PPE & Fitted Attire',
        hi: 'टर्निंग PPE और फिटिंग कपड़े',
        gu: 'ટર્નિંગ PPE અને ફિટ કપડાં',
      },
      explanation: {
        en: 'Proper PPE protects your eyes, feet, and body from flying metal chips and coolant splashes around the CNC Lathe.',
        hi: 'सही PPE आपकी आँखों, पैरों और शरीर को उड़ते हुए धातु के बुरादे और कूलेंट के छींटों से बचाता है।',
        gu: 'યોગ્ય PPE તમારી આંખો, પગ અને શરીરને ઊડતા ધાતુના ટુકડા અને કૂલન્ટના છાંટાથી બચાવે છે.',
      },
      sampleQuestion: {
        en: 'What PPE should I wear on the CNC Lathe?',
        hi: 'CNC लेथ पर मुझे कौन सा PPE पहनना चाहिए?',
        gu: 'CNC લેથ પર મારે કયું PPE પહેરવું જોઈએ?',
      },
      points: {
        en: [
          'Wear approved safety glasses with side shields at all times.',
          'Wear steel-toe safety footwear to protect against heavy parts.',
          'Wear fitted work clothing; remove watches, rings, and loose jewelry.',
          'Tie back long hair before working near the machine.',
        ],
        hi: [
          'हर समय साइड शील्ड वाला स्वीकृत सुरक्षा चश्मा पहनें।',
          'भारी पार्ट्स से बचाव के लिए स्टील-टो सेफ्टी जूते पहनें।',
          'फिटिंग वाले कार्य कपड़े पहनें; घड़ी, अंगूठी और ढीले गहने उतार दें।',
          'मशीन के पास काम करने से पहले लंबे बाल बांध लें।',
        ],
        gu: [
          'હંમેશા સાઇડ શીલ્ડવાળા માન્ય સુરક્ષા ચશ્મા પહેરો.',
          'ભારે પાર્ટ્સથી બચવા સ્ટીલ-ટો સેફ્ટી શૂઝ પહેરો.',
          'ફિટિંગવાળા કામના કપડાં પહેરો; ઘડિયાળ, વીંટી અને છૂટા દાગીના કાઢી નાખો.',
          'મશીન પાસે કામ કરતા પહેલાં લાંબા વાળ બાંધી લો.',
        ],
      },
    },
    {
      id: 'cnc-lathe-guards',
      machineId: 'cnc-lathe',
      topicId: 'machine-guards',
      documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 1.3 — Machine Guards & Door Interlocks',
      topic: {
        en: 'Interlocked Enclosure Door',
        hi: 'इंटरलॉक दरवाज़ा और गार्ड',
        gu: 'ઇન્ટરલોક દરવાજો અને ગાર્ડ',
      },
      explanation: {
        en: 'The CNC Lathe enclosure door and interlocks prevent access to the rotating chuck and flying chips during operation.',
        hi: 'CNC लेथ का बंद दरवाज़ा और इंटरलॉक चलते समय घूमते हुए चक और उड़ते बुरादे से सुरक्षा प्रदान करते हैं।',
        gu: 'CNC લેથનો બંધ દરવાજો અને ઇન્ટરલોક ચાલતી વખતે ફરતા ચક અને ઊડતા ટુકડાઓથી રક્ષણ આપે છે.',
      },
      sampleQuestion: {
        en: 'Can I open the CNC Lathe door or bypass the guard?',
        hi: 'क्या मैं CNC लेथ का दरवाज़ा खोल सकता हूँ या गार्ड को बायपास कर सकता हूँ?',
        gu: 'શું હું CNC લેથનો દરવાજો ખોલી શકું કે ગાર્ડ બાયપાસ કરી શકું?',
      },
      points: {
        en: [
          'Keep the enclosure door closed and latched during machine operation.',
          'Never bypass, tape, or tamper with door safety interlocks.',
          'Wait until all motion has completely stopped before opening the door.',
          'Report cracked viewing windows or faulty interlocks to your supervisor.',
        ],
        hi: [
          'मशीन चलते समय एन्क्लोज़र दरवाज़ा बंद और लॉक रखें।',
          'कभी भी डोर सेफ्टी इंटरलॉक को बायपास या छेड़छाड़ न करें।',
          'दरवाज़ा खोलने से पहले मशीन के पूरी तरह रुकने की प्रतीक्षा करें।',
          'टूटे हुए शीशे या खराब इंटरलॉक की सूचना तुरंत सुपरवाइज़र को दें।',
        ],
        gu: [
          'મશીન ચાલતું હોય ત્યારે એન્ક્લોઝરનો દરવાજો બંધ અને લોક રાખો.',
          'ક્યારેય ડોર સેફ્ટી ઇન્ટરલોકને બાયપાસ કે ચેડાં ન કરો.',
          'દરવાજો ખોલતા પહેલાં મશીન સંપૂર્ણપણે બંધ થાય તેની રાહ જુઓ.',
          'તૂટેલા કાચ કે ખામીયુક્ત ઇન્ટરલોકની જાણ સુપરવાઇઝરને કરો.',
        ],
      },
    },
    {
      id: 'cnc-lathe-emergency-stop',
      machineId: 'cnc-lathe',
      topicId: 'emergency-stop',
      documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 1.4 — Emergency Stop Awareness',
      topic: {
        en: 'Panel Emergency Stop (E-Stop)',
        hi: 'कंट्रोल पैनल इमरजेंसी स्टॉप',
        gu: 'કંટ્રોલ પેનલ ઇમરજન્સી સ્ટોપ',
      },
      explanation: {
        en: 'Every operator must know where the red Emergency Stop button is located on the CNC Lathe before starting work.',
        hi: 'काम शुरू करने से पहले प्रत्येक ऑपरेटर को पता होना चाहिए कि CNC लेथ पर लाल इमरजेंसी स्टॉप बटन कहाँ है।',
        gu: 'કામ શરૂ કરતા પહેલાં દરેક ઓપરેટરને ખબર હોવી જોઈએ કે CNC લેથ પર લાલ ઇમરજન્સી સ્ટોપ બટન ક્યાં આવેલું છે.',
      },
      sampleQuestion: {
        en: 'What should I know about the Emergency Stop on the CNC Lathe?',
        hi: 'CNC लेथ के इमरजेंसी स्टॉप बटन के बारे में मुझे क्या पता होना चाहिए?',
        gu: 'CNC લેથના ઇમરજન્સી સ્ટોપ બટન વિશે મારે શું જાણવું જોઈએ?',
      },
      points: {
        en: [
          'Locate the red Emergency Stop button on the control panel before starting.',
          'Keep the area in front of the Emergency Stop clear of tools or boxes.',
          'If an unexpected hazard or malfunction occurs, press Emergency Stop if safe and call your supervisor immediately.',
          'Do not restart the machine after an emergency stop without supervisor clearance.',
        ],
        hi: [
          'शुरू करने से पहले कंट्रोल पैनल पर लाल इमरजेंसी स्टॉप बटन का स्थान देख लें।',
          'इमरजेंसी स्टॉप के सामने कोई टूल या डिब्बा न रखें।',
          'यदि कोई अचानक खतरा या खराबी हो, तो सुरक्षित होने पर इमरजेंसी स्टॉप दबाएं और तुरंत सुपरवाइज़र को बुलाएं।',
          'सुपरवाइज़र की अनुमति के बिना इमरजेंसी स्टॉप के बाद मशीन दोबारा न चलाएं।',
        ],
        gu: [
          'શરૂ કરતા પહેલાં કંટ્રોલ પેનલ પર લાલ ઇમરજન્સી સ્ટોપ બટનનું સ્થાન જોઈ લો.',
          'ઇમરજન્સી સ્ટોપ બટનની સામે કોઈ ટૂલ કે બોક્સ ન રાખો.',
          'જો અચાનક જોખમ કે ખામી સર્જાય, તો સુરક્ષિત હોય તો ઇમરજન્સી સ્ટોપ દબાવો અને તરત સુપરવાઇઝરને બોલાવો.',
          'સુપરવાઇઝરની મંજૂરી વિના ઇમરજન્સી સ્ટોપ પછી મશીન ફરીથી ચાલુ ન કરો.',
        ],
      },
    },
    {
      id: 'cnc-lathe-cleaning',
      machineId: 'cnc-lathe',
      topicId: 'cleaning',
      documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 1.5 — Cleaning Precautions',
      topic: {
        en: 'Swarf Hook & Coolant Cleanup',
        hi: 'चिप हुक और कूलेंट सफाई',
        gu: 'ચિપ હૂક અને કૂલન્ટ સફાઈ',
      },
      explanation: {
        en: 'Metal chips from CNC turning are razor-sharp and hot; cleaning must only be done safely after the machine stops.',
        hi: 'CNC टर्निंग से निकलने वाला धातु का बुरादा बहुत तेज़ और गर्म होता है; सफाई केवल मशीन रुकने के बाद ही सुरक्षित तरीके से करें।',
        gu: 'CNC ટર્નિંગમાંથી નીકળતા ધાતુના ટુકડા ખૂબ તીક્ષ્ણ અને ગરમ હોય છે; સફાઈ માત્ર મશીન બંધ થયા પછી જ સુરક્ષિત રીતે કરો.',
      },
      sampleQuestion: {
        en: 'How should I clean metal chips on the CNC Lathe?',
        hi: 'CNC लेथ से धातु का बुरादा कैसे साफ करना चाहिए?',
        gu: 'CNC લેથ પરથી ધાતુના ટુકડા કેવી રીતે સાફ કરવા?',
      },
      points: {
        en: [
          'Never touch or pull metal chips or swarf with bare hands.',
          'Ensure the CNC Lathe is completely stopped before cleaning inside.',
          'Use an approved chip hook or brush instead of bare fingers.',
          'Wipe up coolant spills on the floor promptly to prevent slips.',
        ],
        hi: [
          'नंगे हाथों से कभी भी धातु के बुरादे को न छुएं या न खींचें।',
          'अंदर सफाई करने से पहले सुनिश्चित करें कि CNC लेथ पूरी तरह रुका हुआ है।',
          'उंगलियों के बजाय स्वीकृत चिप हुक या ब्रश का उपयोग करें।',
          'फिसलन से बचने के लिए फर्श पर गिरे कूलेंट को तुरंत साफ करें।',
        ],
        gu: [
          'ખુલ્લા હાથે ક્યારેય ધાતુના ટુકડાઓને અડશો કે ખેંચશો નહીં.',
          'અંદર સફાઈ કરતા પહેલાં CNC લેથ સંપૂર્ણ બંધ હોવાની ખાતરી કરો.',
          'આંગળીઓના બદલે માન્ય ચિપ હૂક અથવા બ્રશનો ઉપયોગ કરો.',
          'લપસી જવાનું ટાળવા ફ્લોર પર પડેલું કૂલન્ટ તરત લૂછી લો.',
        ],
      },
    },
    {
      id: 'cnc-lathe-hazards',
      machineId: 'cnc-lathe',
      topicId: 'common-hazards',
      documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 1.6 — Common Hazards',
      topic: {
        en: 'Sharp Chips & Turret Hazards',
        hi: 'नुकीला बुरादा और टरेट खतरे',
        gu: 'તીક્ષ્ણ ટુકડા અને ટરેટ જોખમો',
      },
      explanation: {
        en: 'Key hazards on a CNC Lathe include sharp metal swarf, coolant mist/spills, pinch points at the door, and rotating chuck hazards if guards fail.',
        hi: 'CNC लेथ के मुख्य खतरों में तेज़ धातु का बुरादा, कूलेंट से फिसलन, दरवाज़े के पास दबने का खतरा और घूमते चक का जोखिम शामिल है।',
        gu: 'CNC લેથના મુખ્ય જોખમોમાં તીક્ષ્ણ ધાતુના ટુકડા, કૂલન્ટથી લપસવું, દરવાજા પાસે હાથ દબાવો અને ફરતા ચકનું જોખમ સામેલ છે.',
      },
      sampleQuestion: {
        en: 'What are the common hazards on a CNC Lathe?',
        hi: 'CNC लेथ पर सामान्य खतरे क्या हैं?',
        gu: 'CNC લેથ પર સામાન્ય જોખમો કયા છે?',
      },
      points: {
        en: [
          'Sharp, hot metal chips can cause severe cuts if handled without tools.',
          'Wet coolant around the machine base creates slip-and-fall hazards.',
          'Keep hands clear of the enclosure door track and turret area.',
          'Never reach inside if a cycle is paused rather than fully stopped.',
        ],
        hi: [
          'तेज़ और गर्म धातु के बुरादे को बिना टूल के छूने से गहरे कट लग सकते हैं।',
          'मशीन के पास गीले कूलेंट से फिसलने का खतरा रहता है।',
          'दरवाज़े के ट्रैक और टरेट क्षेत्र से हाथ दूर रखें।',
          'यदि साइकिल केवल पॉज़ है और पूरी तरह बंद नहीं है, तो अंदर हाथ न डालें।',
        ],
        gu: [
          'તીક્ષ્ણ અને ગરમ ધાતુના ટુકડા ટૂલ વિના અડવાથી ગંભીર ઈજા થઈ શકે છે.',
          'મશીનની આસપાસ ભીના કૂલન્ટથી લપસી પડવાનું જોખમ રહે છે.',
          'દરવાજાના ટ્રેક અને ટરેટ વિસ્તારથી હાથ દૂર રાખો.',
          'જો સાયકલ માત્ર પોઝ હોય અને સંપૂર્ણ બંધ ન હોય, તો અંદર હાથ ન નાખો.',
        ],
      },
    },
    {
      id: 'cnc-lathe-daily-checks',
      machineId: 'cnc-lathe',
      topicId: 'daily-checks',
      documentTitle: 'CNC Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 1.7 — Daily Safety Checks',
      topic: {
        en: 'CNC Lathe Shift Readiness Check',
        hi: 'CNC लेथ दैनिक शिफ्ट जांच',
        gu: 'CNC લેથ દૈનિક શિફ્ટ તપાસ',
      },
      explanation: {
        en: 'Performing a quick daily check at the start of every shift helps catch guard, floor, or PPE issues early.',
        hi: 'हर शिफ्ट की शुरुआत में दैनिक सुरक्षा जांच करने से गार्ड, फर्श या PPE की कमियाँ समय पर पकड़ी जा सकती हैं।',
        gu: 'દરેક શિફ્ટની શરૂઆતમાં દૈનિક સુરક્ષા તપાસ કરવાથી ગાર્ડ, ફ્લોર કે PPE ની ખામીઓ સમયસર પકડી શકાય છે.',
      },
      sampleQuestion: {
        en: 'What is included in the CNC Lathe daily safety check?',
        hi: 'CNC लेथ की दैनिक सुरक्षा जांच में क्या शामिल है?',
        gu: 'CNC લેથની દૈનિક સુરક્ષા તપાસમાં શું સામેલ છે?',
      },
      points: {
        en: [
          'Verify PPE (safety glasses, safety shoes, fitted clothes) before approaching.',
          'Confirm door interlocks, shields, and emergency stop buttons are intact.',
          'Check that the walkway is dry and free of scrap or oil.',
          'Confirm your shift assignment and instructions with your supervisor.',
        ],
        hi: [
          'मशीन के पास जाने से पहले PPE (चश्मा, जूते, फिटिंग कपड़े) की पुष्टि करें।',
          'पुष्टि करें कि डोर इंटरलॉक, शील्ड और इमरजेंसी स्टॉप बटन सही हैं।',
          'जांचें कि चलने का रास्ता सूखा है और कचरे या तेल से मुक्त है।',
          'अपने सुपरवाइज़र से शिफ्ट असाइनमेंट और निर्देशों की पुष्टि करें।',
        ],
        gu: [
          'મશીન પાસે જતા પહેલાં PPE (ચશ્મા, શૂઝ, ફિટ કપડાં) ની ખાતરી કરો.',
          'ડોર ઇન્ટરલોક, શીલ્ડ અને ઇમરજન્સી સ્ટોપ બટન સલામત હોવાની ખાતરી કરો.',
          'તપાસો કે ચાલવાનો રસ્તો સૂકો અને કચરા કે તેલ વિનાનો છે.',
          'તમારા સુપરવાઇઝર પાસેથી શિફ્ટની સોંપણી અને સૂચનાઓની પુષ્ટિ કરો.',
        ],
      },
    },
  ],

  'cnc-milling': [
    {
      id: 'cnc-milling-pre-operation',
      machineId: 'cnc-milling',
      topicId: 'pre-operation',
      documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
      section: 'Section 2.1 — Pre-Operation Safety Checks',
      topic: {
        en: 'VMC Enclosure & Clamp Check',
        hi: 'VMC एन्क्लोज़र और क्लैंप जांच',
        gu: 'VMC એન્ક્લોઝર અને ક્લેમ્પ તપાસ',
      },
      explanation: {
        en: 'Before operating the CNC Milling center, check the enclosure, work area, and emergency stop accessibility.',
        hi: 'CNC मिलिंग सेंटर चलाने से पहले एन्क्लोज़र, कार्य क्षेत्र और इमरजेंसी स्टॉप की उपलब्धता जांचें।',
        gu: 'CNC મિલિંગ સેન્ટર ચલાવતા પહેલાં એન્ક્લોઝર, કાર્યક્ષેત્ર અને ઇમરજન્સી સ્ટોપની ઉપલબ્ધતા તપાસો.',
      },
      sampleQuestion: {
        en: 'What should I check before starting CNC Milling?',
        hi: 'CNC मिलिंग शुरू करने से पहले मुझे क्या जांचना चाहिए?',
        gu: 'CNC મિલિંગ શરૂ કરતા પહેલાં મારે શું તપાસવું જોઈએ?',
      },
      points: {
        en: [
          'Confirm the work area and floor around the milling center are dry and clear.',
          'Check that enclosure doors and viewing windows are clean and undamaged.',
          'Verify the workpiece is properly secured before any work begins—ask your supervisor if unsure.',
          'Do not start the machine if any warning alarm or leak is present.',
        ],
        hi: [
          'सुनिश्चित करें कि मिलिंग सेंटर के आसपास का फर्श सूखा और साफ है।',
          'जांचें कि एन्क्लोज़र के दरवाज़े और शीशे साफ और बिना टूट-फूट के हैं।',
          'सुनिश्चित करें कि वर्कपीस सही से कसा हुआ है—संदेह होने पर सुपरवाइज़र से पूछें।',
          'यदि कोई चेतावनी अलार्म या रिसाव हो, तो मशीन शुरू न करें।',
        ],
        gu: [
          'ખાતરી કરો કે મિલિંગ સેન્ટરની આસપાસનો વિસ્તાર અને ફ્લોર સૂકો અને સ્વચ્છ છે.',
          'તપાસો કે એન્ક્લોઝરના દરવાજા અને કાચ સ્વચ્છ અને સલામત છે.',
          'કામ શરૂ કરતા પહેલાં વર્કપીસ બરાબર ફિટ છે તેની ખાતરી કરો—શંકા હોય તો સુપરવાઇઝરને પૂછો.',
          'જો કોઈ ચેતવણી એલાર્મ કે લીકેજ હોય, તો મશીન ચાલુ ન કરો.',
        ],
      },
    },
    {
      id: 'cnc-milling-ppe',
      machineId: 'cnc-milling',
      topicId: 'ppe',
      documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
      section: 'Section 2.2 — Personal Protective Equipment (PPE)',
      topic: {
        en: 'Milling Eye, Foot & Ear PPE',
        hi: 'मिलिंग: आँख, पैर और कान PPE',
        gu: 'મિલિંગ: આંખ, પગ અને કાન PPE',
      },
      explanation: {
        en: 'High-speed milling produces sharp chips and noise, requiring proper eye, foot, and hearing protection.',
        hi: 'तेज़ गति मिलिंग से तेज़ बुरादा और शोर होता है, इसलिए आँख, पैर और कान की सुरक्षा आवश्यक है।',
        gu: 'હાઈ-સ્પીડ મિલિંગથી તીક્ષ્ણ ટુકડા અને અવાજ થાય છે, તેથી આંખ, પગ અને કાનની સુરક્ષા જરૂરી છે.',
      },
      sampleQuestion: {
        en: 'What PPE is required for CNC Milling?',
        hi: 'CNC मिलिंग के लिए कौन सा PPE ज़रूरी है?',
        gu: 'CNC મિલિંગ માટે કયું PPE જરૂરી છે?',
      },
      points: {
        en: [
          'Wear impact-resistant safety glasses with side shields.',
          'Wear steel-toe safety shoes in the machining area.',
          'Use hearing protection if noise levels are high.',
          'Tie back long hair and secure loose clothing before working.',
        ],
        hi: [
          'साइड शील्ड वाला इम्पैक्ट-प्रतिरोधी सुरक्षा चश्मा पहनें।',
          'मशीनिंग क्षेत्र में स्टील-टो सेफ्टी जूते पहनें।',
          'शोर अधिक होने पर कान की सुरक्षा (ईयरप्लग/ईयरमफ) पहनें।',
          'काम करने से पहले लंबे बाल बांधें और ढीले कपड़े सुरक्षित करें।',
        ],
        gu: [
          'સાઇડ શીલ્ડવાળા ઇમ્પેક્ટ-પ્રતિરોધી સુરક્ષા ચશ્મા પહેરો.',
          'મશીનિંગ વિસ્તારમાં સ્ટીલ-ટો સેફ્ટી શૂઝ પહેરો.',
          'અવાજ વધુ હોય ત્યારે કાનની સુરક્ષા (ઇયરપ્લગ) પહેરો.',
          'કામ કરતા પહેલાં લાંબા વાળ બાંધો અને છૂટા કપડાં સુરક્ષિત કરો.',
        ],
      },
    },
    {
      id: 'cnc-milling-guards',
      machineId: 'cnc-milling',
      topicId: 'machine-guards',
      documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
      section: 'Section 2.3 — Machine Guards & Enclosure',
      topic: {
        en: 'Spindle & Tool Changer Guarding',
        hi: 'स्पिंडल और टूल चेंजर गार्ड',
        gu: 'સ્પિન્ડલ અને ટૂલ ચેન્જર ગાર્ડ',
      },
      explanation: {
        en: 'The CNC Milling enclosure protects workers from high-speed rotating cutters, tool changers, and flying chips.',
        hi: 'CNC मिलिंग का एन्क्लोज़र कर्मचारियों को तेज़ घूमते कटर, टूल चेंजर और उड़ते बुरादे से बचाता है।',
        gu: 'CNC મિલિંગનું એન્ક્લોઝર કામદારોને ઝડપી ફરતા કટર, ટૂલ ચેન્જર અને ઊડતા ટુકડાઓથી બચાવે છે.',
      },
      sampleQuestion: {
        en: 'Can I reach inside the CNC Milling guard or enclosure?',
        hi: 'क्या मैं CNC मिलिंग के गार्ड या एन्क्लोज़र के अंदर हाथ डाल सकता हूँ?',
        gu: 'શું હું CNC મિલિંગના ગાર્ડ કે એન્ક્લોઝરની અંદર હાથ નાખી શકું?',
      },
      points: {
        en: [
          'Never reach inside the enclosure while the spindle or tool changer can move.',
          'Keep enclosure doors closed during operation and never bypass interlocks.',
          'Wait for complete spindle stop before opening the door.',
          'Report any broken guard or loose door latch to your supervisor.',
        ],
        hi: [
          'स्पिंडल या टूल चेंजर के चलने की स्थिति में कभी अंदर हाथ न डालें।',
          'मशीन चलते समय दरवाज़ा बंद रखें और इंटरलॉक को कभी बायपास न करें।',
          'दरवाज़ा खोलने से पहले स्पिंडल के पूरी तरह रुकने की प्रतीक्षा करें।',
          'टूटे गार्ड या ढीले दरवाज़े की जानकारी तुरंत सुपरवाइज़र को दें।',
        ],
        gu: [
          'સ્પિન્ડલ કે ટૂલ ચેન્જર હલનચલન કરી શકે ત્યારે ક્યારેય અંદર હાથ ન નાખો.',
          'મશીન ચાલતું હોય ત્યારે દરવાજો બંધ રાખો અને ઇન્ટરલોક બાયપાસ ન કરો.',
          'દરવાજો ખોલતા પહેલાં સ્પિન્ડલ સંપૂર્ણ બંધ થાય તેની રાહ જુઓ.',
          'તૂટેલા ગાર્ડ કે ઢીલા દરવાજાની જાણ સુપરવાઇઝરને કરો.',
        ],
      },
    },
    {
      id: 'cnc-milling-emergency-stop',
      machineId: 'cnc-milling',
      topicId: 'emergency-stop',
      documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
      section: 'Section 2.4 — Emergency Stop Awareness',
      topic: {
        en: 'VMC Panel Emergency Stop',
        hi: 'VMC पैनल इमरजेंसी स्टॉप',
        gu: 'VMC પેનલ ઇમરજન્સી સ્ટોપ',
      },
      explanation: {
        en: 'Knowing the exact location of the Emergency Stop button lets you react immediately if a tool or spindle hazard arises.',
        hi: 'इमरजेंसी स्टॉप बटन का सही स्थान जानने से टूल या स्पिंडल में खराबी आने पर तुरंत प्रतिक्रिया दी जा सकती है।',
        gu: 'ઇમરજન્સી સ્ટોપ બટનનું ચોક્કસ સ્થાન જાણવાથી ટૂલ કે સ્પિન્ડલમાં જોખમ ઊભું થાય ત્યારે તરત પગલાં લઈ શકાય છે.',
      },
      sampleQuestion: {
        en: 'Where is the Emergency Stop and when should I use it on CNC Milling?',
        hi: 'CNC मिलिंग पर इमरजेंसी स्टॉप कहाँ है और इसका उपयोग कब करें?',
        gu: 'CNC મિલિંગ પર ઇમરજન્સી સ્ટોપ ક્યાં છે અને તેનો ઉપયોગ ક્યારે કરવો?',
      },
      points: {
        en: [
          'Confirm the red Emergency Stop button on the operator panel is visible and reachable.',
          'Never hang rags, tools, or bags over the Emergency Stop button.',
          'In case of collision, smoke, or hazard, press Emergency Stop if safe and alert your supervisor.',
          'Wait for supervisor approval before resetting after an emergency stop.',
        ],
        hi: [
          'सुनिश्चित करें कि ऑपरेटर पैनल पर लाल इमरजेंसी स्टॉप बटन साफ दिख रहा है और पहुँच में है।',
          'इमरजेंसी स्टॉप बटन पर कभी भी कपड़ा, टूल या बैग न लटकाएं।',
          'टकराव, धुआं या खतरे की स्थिति में सुरक्षित होने पर इमरजेंसी स्टॉप दबाएं और सुपरवाइज़र को बताएं।',
          'इमरजेंसी स्टॉप के बाद सुपरवाइज़र की मंजूरी के बिना रीसेट न करें।',
        ],
        gu: [
          'ખાતરી કરો કે ઓપરેટર પેનલ પર લાલ ઇમરજન્સી સ્ટોપ બટન દેખાય છે અને પહોંચમાં છે.',
          'ઇમરજન્સી સ્ટોપ બટન પર ક્યારેય કપડું, ટૂલ કે બેગ ન લટકાવો.',
          'અથડામણ, ધુમાડો કે જોખમ જણાય તો સુરક્ષિત હોય તો ઇમરજન્સી સ્ટોપ દબાવો અને સુપરવાઇઝરને જાણ કરો.',
          'ઇમરજન્સી સ્ટોપ પછી સુપરવાઇઝરની મંજૂરી વિના મશીન રીસેટ ન કરો.',
        ],
      },
    },
    {
      id: 'cnc-milling-cleaning',
      machineId: 'cnc-milling',
      topicId: 'cleaning',
      documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
      section: 'Section 2.5 — Cleaning Precautions',
      topic: {
        en: 'Compressed Air & Table Cleaning',
        hi: 'कम्प्रैस्ड एयर और टेबल सफाई',
        gu: 'કોમ્પ્રેસ્ડ એર અને ટેબલ સફાઈ',
      },
      explanation: {
        en: 'Cleaning chips from a CNC Milling table safely prevents eye injuries from flying particles and cuts from sharp cutters.',
        hi: 'CNC मिलिंग टेबल से बुरादा सुरक्षित तरीके से साफ करने से आँखों की चोट और तेज़ कटर से कटने से बचाव होता है।',
        gu: 'CNC મિલિંગ ટેબલ પરથી ટુકડા સુરક્ષિત રીતે સાફ કરવાથી આંખની ઈજા અને તીક્ષ્ણ કટરથી બચી શકાય છે.',
      },
      sampleQuestion: {
        en: 'Can I use compressed air to clean CNC Milling chips?',
        hi: 'क्या मैं CNC मिलिंग से बुरादा साफ करने के लिए हवा का उपयोग कर सकता हूँ?',
        gu: 'શું હું CNC મિલિંગના ટુકડા સાફ કરવા હવા વાપરી શકું?',
      },
      points: {
        en: [
          'Avoid using high-pressure compressed air to blow metal chips.',
          'Flying particles can injure eyes or embed into skin.',
          'Use a brush or approved vacuum tool only after the spindle stops completely.',
          'Keep hands away from sharp milling cutters during table cleaning.',
        ],
        hi: [
          'धातु के बुरादे को उड़ाने के लिए तेज़ कम्प्रैस्ड एयर का उपयोग न करें।',
          'उड़ते हुए कण आँखों या त्वचा को गंभीर चोट पहुंचा सकते हैं।',
          'स्पिंडल के पूरी तरह रुकने के बाद ही ब्रश या स्वीकृत वैक्यूम का उपयोग करें।',
          'टेबल साफ करते समय तेज़ मिलिंग कटर से हाथ दूर रखें।',
        ],
        gu: [
          'ધાતુના ટુકડા ઉડાડવા માટે ઊંચા દબાણવાળી હવાનો ઉપયોગ ટાળો.',
          'ઊડતા કણો આંખ કે ચામડીને ગંભીર ઈજા પહોંચાડી શકે છે.',
          'સ્પિન્ડલ સંપૂર્ણ બંધ થયા પછી જ બ્રશ કે માન્ય વેક્યૂમનો ઉપયોગ કરો.',
          'ટેબલ સાફ કરતી વખતે તીક્ષ્ણ મિલિંગ કટરથી હાથ દૂર રાખો.',
        ],
      },
    },
    {
      id: 'cnc-milling-hazards',
      machineId: 'cnc-milling',
      topicId: 'common-hazards',
      documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
      section: 'Section 2.6 — Common Hazards',
      topic: {
        en: 'Cutters, Fixtures & ATC Hazards',
        hi: 'कटर, फिक्सचर और ATC खतरे',
        gu: 'કટર, ફિક્સ્ચર અને ATC જોખમો',
      },
      explanation: {
        en: 'Common CNC Milling hazards include sharp multi-flute cutters, automatic tool changer motion, and loose workpieces.',
        hi: 'CNC मिलिंग के सामान्य खतरों में तेज़ कटर, ऑटोमैटिक टूल चेंजर की गति और ढीला वर्कपीस शामिल हैं।',
        gu: 'CNC મિલિંગના સામાન્ય જોખમોમાં તીક્ષ્ણ કટર, ઓટોમેટિક ટૂલ ચેન્જરની હલનચલન અને ઢીલો વર્કપીસ સામેલ છે.',
      },
      sampleQuestion: {
        en: 'What are the common hazards on CNC Milling?',
        hi: 'CNC मिलिंग पर सामान्य खतरे क्या हैं?',
        gu: 'CNC મિલિંગ પર સામાન્ય જોખમો કયા છે?',
      },
      points: {
        en: [
          'Sharp milling cutters can cut skin even when the spindle is stopped.',
          'An unsecured workpiece can shift or eject during cutting—verify clamping with your supervisor if unsure.',
          'Automatic tool changers move suddenly without warning when powered.',
          'Coolant on the floor creates slip hazards around the machine.',
        ],
        hi: [
          'स्पिंडल रुका होने पर भी तेज़ मिलिंग कटर से हाथ कट सकता है।',
          'ढीला वर्कपीस कटिंग के दौरान उछल सकता है—संदेह होने पर सुपरवाइज़र से जांच कराएं।',
          'पावर चालू होने पर ऑटोमैटिक टूल चेंजर अचानक चल सकता है।',
          'फर्श पर गिरा कूलेंट फिसलने का खतरा पैदा करता है।',
        ],
        gu: [
          'સ્પિન્ડલ બંધ હોય ત્યારે પણ તીક્ષ્ણ મિલિંગ કટરથી હાથ કપાઈ શકે છે.',
          'બરાબર ફિટ ન થયેલો વર્કપીસ કટિંગ દરમિયાન છટકી શકે છે—શંકા હોય તો સુપરવાઇઝર પાસે તપાસ કરાવો.',
          'પાવર ચાલુ હોય ત્યારે ઓટોમેટિક ટૂલ ચેન્જર અચાનક હલનચલન કરી શકે છે.',
          'ફ્લોર પર પડેલું કૂલન્ટ લપસી પડવાનું જોખમ ઊભું કરે છે.',
        ],
      },
    },
    {
      id: 'cnc-milling-daily-checks',
      machineId: 'cnc-milling',
      topicId: 'daily-checks',
      documentTitle: 'CNC Milling Safety Manual (DEMO ONLY)',
      section: 'Section 2.7 — Daily Safety Checks',
      topic: {
        en: 'CNC Milling Shift Readiness Check',
        hi: 'CNC मिलिंग दैनिक शिफ्ट जांच',
        gu: 'CNC મિલિંગ દૈનિક શિફ્ટ તપાસ',
      },
      explanation: {
        en: 'A daily pre-shift check confirms that PPE, guards, floor conditions, and supervisor instructions are in place.',
        hi: 'दैनिक प्री-शिफ्ट जांच से सुनिश्चित होता है कि PPE, गार्ड, फर्श और सुपरवाइज़र के निर्देश सही हैं।',
        gu: 'દૈનિક પ્રી-શિફ્ટ તપાસથી ખાતરી થાય છે કે PPE, ગાર્ડ, ફ્લોર અને સુપરવાઇઝરની સૂચનાઓ બરાબર છે.',
      },
      sampleQuestion: {
        en: 'What is included in the CNC Milling daily safety check?',
        hi: 'CNC मिलिंग की दैनिक सुरक्षा जांच में क्या शामिल है?',
        gu: 'CNC મિલિંગની દૈનિક સુરક્ષા તપાસમાં શું સામેલ છે?',
      },
      points: {
        en: [
          'Confirm safety glasses, safety shoes, and hearing protection are worn.',
          'Inspect enclosure door interlocks and emergency stop access.',
          'Ensure the floor around the machine is dry and free of chips.',
          'Confirm job setup and safety instructions with your supervisor.',
        ],
        hi: [
          'पुष्टि करें कि सुरक्षा चश्मा, सेफ्टी जूते और कान की सुरक्षा पहनी हुई है।',
          'एन्क्लोज़र डोर इंटरलॉक और इमरजेंसी स्टॉप की पहुँच की जांच करें।',
          'सुनिश्चित करें कि मशीन के आसपास का फर्श सूखा और बुरादे से मुक्त है।',
          'अपने सुपरवाइज़र से जॉब सेटअप और सुरक्षा निर्देशों की पुष्टि करें।',
        ],
        gu: [
          'ખાતરી કરો કે સુરક્ષા ચશ્મા, સેફ્ટી શૂઝ અને કાનની સુરક્ષા પહેરેલી છે.',
          'એન્ક્લોઝર ડોર ઇન્ટરલોક અને ઇમરજન્સી સ્ટોપની પહોંચ તપાસો.',
          'ખાતરી કરો કે મશીનની આસપાસનું ભોંયતળિયું સૂકું અને ટુકડા વિનાનું છે.',
          'તમારા સુપરવાઇઝર પાસેથી જોબ સેટઅપ અને સુરક્ષા સૂચનાઓની પુષ્ટિ કરો.',
        ],
      },
    },
  ],

  'conventional-lathe': [
    {
      id: 'conv-lathe-pre-operation',
      machineId: 'conventional-lathe',
      topicId: 'pre-operation',
      documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 3.1 — Pre-Operation Safety Checks',
      topic: {
        en: 'Manual Lathe Pre-Start & Chuck Check',
        hi: 'मैनुअल लेथ: शुरू करने से पहले जांच',
        gu: 'મેન્યુઅલ લેથ: શરૂ કરતા પહેલાં તપાસ',
      },
      explanation: {
        en: 'Because a Conventional Lathe has an exposed rotating chuck, pre-operation checks are critical before turning on power.',
        hi: 'कन्वेंशनल लेथ में चक खुला घूमता है, इसलिए पावर चालू करने से पहले सुरक्षा जांच बहुत महत्वपूर्ण है।',
        gu: 'કન્વેન્શનલ લેથમાં ચક ખુલ્લો ફરતો હોવાથી પાવર ચાલુ કરતા પહેલાં સુરક્ષા ચકાસણી ખૂબ જ મહત્વપૂર્ણ છે.',
      },
      sampleQuestion: {
        en: 'What should I check before starting a Conventional Lathe?',
        hi: 'कन्वेंशनल लेथ शुरू करने से पहले मुझे क्या जांचना चाहिए?',
        gu: 'કન્વેન્શનલ લેથ શરૂ કરતા પહેલાં મારે શું તપાસવું જોઈએ?',
      },
      points: {
        en: [
          'Verify the chuck key is completely removed from the chuck.',
          'Lower the transparent chuck guard into its protective position.',
          'Confirm you are not wearing gloves, rings, watches, or loose sleeves.',
          'Check that the emergency stop or foot brake is unobstructed.',
        ],
        hi: [
          'सुनिश्चित करें कि चक की को चक से पूरी तरह हटा दिया गया है।',
          'पारदर्शी चक गार्ड को सुरक्षा स्थिति में नीचे रखें।',
          'पुष्टि करें कि आपने दस्ताने, अंगूठी, घड़ी या ढीली आस्तीन नहीं पहनी है।',
          'जांचें कि इमरजेंसी स्टॉप या फुट ब्रेक बिना किसी रुकावट के है।',
        ],
        gu: [
          'ખાતરી કરો કે ચક કી ચકમાંથી સંપૂર્ણપણે બહાર કાઢી લીધી છે.',
          'પારદર્શક ચક ગાર્ડને સુરક્ષા સ્થિતિમાં નીચે રાખો.',
          'ખાતરી કરો કે તમે મોજા, વીંટી, ઘડિયાળ કે છૂટી બાંય પહેરી નથી.',
          'તપાસો કે ઇમરજન્સી સ્ટોપ કે ફૂટ બ્રેક અવરોધ વિનાના છે.',
        ],
      },
    },
    {
      id: 'conv-lathe-ppe',
      machineId: 'conventional-lathe',
      topicId: 'ppe',
      documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 3.2 — Personal Protective Equipment (PPE)',
      topic: {
        en: 'No Gloves & Entanglement PPE',
        hi: 'दस्ताने नहीं और सुरक्षित कपड़े (PPE)',
        gu: 'મોજા નહીં અને સુરક્ષિત કપડાં (PPE)',
      },
      explanation: {
        en: 'On a Conventional Lathe, eye protection and fitted attire are essential—and gloves must NOT be worn near rotating parts.',
        hi: 'कन्वेंशनल लेथ पर आँखों की सुरक्षा और फिटिंग कपड़े ज़रूरी हैं—और घूमते पार्ट्स के पास दस्ताने बिल्कुल नहीं पहनने चाहिए।',
        gu: 'કન્વેન્શનલ લેથ પર આંખની સુરક્ષા અને ફિટ કપડાં જરૂરી છે—અને ફરતા ભાગો પાસે મોજા બિલકુલ ન પહેરવા જોઈએ.',
      },
      sampleQuestion: {
        en: 'Should I wear gloves and what PPE is needed on a Conventional Lathe?',
        hi: 'क्या कन्वेंशनल लेथ पर दस्ताने पहनने चाहिए और कौन सा PPE ज़रूरी है?',
        gu: 'શું કન્વેન્શનલ લેથ પર મોજા પહેરવા જોઈએ અને કયું PPE જરૂરી છે?',
      },
      points: {
        en: [
          'Do NOT wear gloves near the exposed rotating chuck or workpiece.',
          'Always wear safety glasses with side shields and steel-toe shoes.',
          'Remove rings, watches, chains, and roll up or secure loose sleeves.',
          'Tie back long hair securely so it cannot reach rotating parts.',
        ],
        hi: [
          'खुले घूमते हुए चक या वर्कपीस के पास कभी भी दस्ताने न पहनें।',
          'हमेशा साइड शील्ड वाला सुरक्षा चश्मा और स्टील-टो जूते पहनें।',
          'अंगूठी, घड़ी, चेन उतार दें और ढीली आस्तीन मोड़ लें या बंद रखें।',
          'लंबे बालों को सुरक्षित रूप से बांध लें ताकि वे घूमते हिस्सों तक न पहुंचें।',
        ],
        gu: [
          'ખુલ્લા ફરતા ચક અથવા વર્કપીસ પાસે ક્યારેય મોજા ન પહેરો.',
          'હંમેશા સાઇડ શીલ્ડવાળા સુરક્ષા ચશ્મા અને સ્ટીલ-ટો શૂઝ પહેરો.',
          'વીંટી, ઘડિયાળ, ચેન કાઢી નાખો અને છૂટી બાંય વાળી લો.',
          'લાંબા વાળ સુરક્ષિત રીતે બાંધો જેથી તે ફરતા ભાગો સુધી ન પહોંચે.',
        ],
      },
    },
    {
      id: 'conv-lathe-guards',
      machineId: 'conventional-lathe',
      topicId: 'machine-guards',
      documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 3.3 — Machine Guards & Chuck Key Rule',
      topic: {
        en: 'Chuck Guard & Chuck Key Removal',
        hi: 'चक गार्ड और चक की हटाने का नियम',
        gu: 'ચક ગાર્ડ અને ચક કી કાઢવાનો નિયમ',
      },
      explanation: {
        en: 'The chuck guard and chip shield protect you from flying swarf and coolant, and must always be in place before running.',
        hi: 'चक गार्ड और चिप शील्ड आपको उड़ते बुरादे और कूलेंट से बचाते हैं, इसलिए चलाने से पहले इन्हें हमेशा सही जगह रखें।',
        gu: 'ચક ગાર્ડ અને ચિપ શીલ્ડ તમને ઊડતા ટુકડા અને કૂલન્ટથી બચાવે છે, તેથી ચલાવતા પહેલાં તેને હંમેશા યોગ્ય સ્થાને રાખો.',
      },
      sampleQuestion: {
        en: 'What are the chuck key and guard rules on a Conventional Lathe?',
        hi: 'कन्वेंशनल लेथ पर चक की और गार्ड के क्या नियम हैं?',
        gu: 'કન્વેન્શનલ લેથ પર ચક કી અને ગાર્ડના નિયમો શું છે?',
      },
      points: {
        en: [
          'Keep the transparent chuck guard lowered in position before starting.',
          'Never leave the chuck key in the chuck—remove it immediately after tightening.',
          'Keep gear and belt covers closed and latched.',
          'If a guard is missing or cracked, stop and report it to your supervisor.',
        ],
        hi: [
          'शुरू करने से पहले पारदर्शी चक गार्ड को सही स्थान पर नीचे रखें।',
          'चक की को कभी चक में न छोड़ें—कसने के तुरंत बाद बाहर निकाल लें।',
          'गियर और बेल्ट के कवर बंद और लॉक रखें।',
          'यदि कोई गार्ड टूटा या गायब है, तो रुकें और सुपरवाइज़र को सूचित करें।',
        ],
        gu: [
          'શરૂ કરતા પહેલાં પારદર્શક ચક ગાર્ડને યોગ્ય સ્થાને નીચે રાખો.',
          'ચક કીને ક્યારેય ચકમાં ન છોડો—ટાઇટ કર્યા પછી તરત જ કાઢી લો.',
          'ગિયર અને બેલ્ટના કવર બંધ અને લોક રાખો.',
          'જો કોઈ ગાર્ડ તૂટેલો કે ગાયબ હોય, તો અટકો અને સુપરવાઇઝરને જાણ કરો.',
        ],
      },
    },
    {
      id: 'conv-lathe-emergency-stop',
      machineId: 'conventional-lathe',
      topicId: 'emergency-stop',
      documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 3.4 — Emergency Stop Awareness',
      topic: {
        en: 'E-Stop & Foot Brake Awareness',
        hi: 'इमरजेंसी स्टॉप और फुट ब्रेक जानकारी',
        gu: 'ઇમરજન્સી સ્ટોપ અને ફૂટ બ્રેક સમજ',
      },
      explanation: {
        en: 'Know the location of the Emergency Stop button and foot brake before operating a Conventional Lathe, and never use your hands to slow a spinning chuck.',
        hi: 'कन्वेंशनल लेथ चलाने से पहले इमरजेंसी स्टॉप बटन और फुट ब्रेक का स्थान जान लें, और घूमते चक को कभी हाथ से न रोकें।',
        gu: 'કન્વેન્શનલ લેથ ચલાવતા પહેલાં ઇમરજન્સી સ્ટોપ બટન અને ફૂટ બ્રેકનું સ્થાન જાણી લો, અને ફરતા ચકને ક્યારેય હાથથી ન રોકો.',
      },
      sampleQuestion: {
        en: 'What should I know about Emergency Stop on a Conventional Lathe?',
        hi: 'कन्वेंशनल लेथ पर इमरजेंसी स्टॉप के बारे में क्या ध्यान रखना चाहिए?',
        gu: 'કન્વેન્શનલ લેથ પર ઇમરજન્સી સ્ટોપ વિશે શું ધ્યાન રાખવું જોઈએ?',
      },
      points: {
        en: [
          'Locate the red Emergency Stop switch and foot brake pedal before starting.',
          'Never use your hand or a rag to brake or slow down a spinning chuck.',
          'If an abnormal noise, jam, or hazard occurs, use the Emergency Stop if safe and call your supervisor.',
          'Keep the foot pedal area clear of scrap or oil.',
        ],
        hi: [
          'शुरू करने से पहले लाल इमरजेंसी स्टॉप स्विच और फुट ब्रेक पेडल का स्थान देख लें।',
          'घूमते हुए चक को धीमा करने के लिए कभी हाथ या कपड़े का उपयोग न करें।',
          'यदि असामान्य आवाज़, जाम या खतरा हो, तो सुरक्षित होने पर इमरजेंसी स्टॉप दबाएं और सुपरवाइज़र को बुलाएं।',
          'फुट पेडल के आसपास का स्थान कचरे या तेल से साफ रखें।',
        ],
        gu: [
          'શરૂ કરતા પહેલાં લાલ ઇમરજન્સી સ્ટોપ સ્વિચ અને ફૂટ બ્રેક પેડલનું સ્થાન જોઈ લો.',
          'ફરતા ચકને ધીમો પાડવા ક્યારેય હાથ કે કપડાનો ઉપયોગ ન કરો.',
          'જો અસામાન્ય અવાજ, જામ કે જોખમ થાય, તો સુરક્ષિત હોય તો ઇમરજન્સી સ્ટોપ દબાવો અને સુપરવાઇઝરને બોલાવો.',
          'ફૂટ પેડલની આસપાસની જગ્યા કચરા કે તેલ વિનાની રાખો.',
        ],
      },
    },
    {
      id: 'conv-lathe-cleaning',
      machineId: 'conventional-lathe',
      topicId: 'cleaning',
      documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 3.5 — Cleaning Precautions',
      topic: {
        en: 'No Wiping Spinning Parts',
        hi: 'घूमते पार्ट को न पोंछने का नियम',
        gu: 'ફરતા ભાગને ન લૂછવાનો નિયમ',
      },
      explanation: {
        en: 'Never wipe a rotating workpiece or clear stringy lathe chips by hand; wait until the spindle is completely stopped.',
        hi: 'घूमते हुए वर्कपीस को कभी कपड़े से न पोंछें और न ही हाथ से बुरादा हटाएं; स्पिंडल के पूरी तरह रुकने की प्रतीक्षा करें।',
        gu: 'ફરતા વર્કપીસને ક્યારેય કપડાથી ન લૂછો કે હાથથી ટુકડા ન હટાવો; સ્પિન્ડલ સંપૂર્ણ બંધ થાય તેની રાહ જુઓ.',
      },
      sampleQuestion: {
        en: 'How should I clean chips or wipe a part on a Conventional Lathe?',
        hi: 'कन्वेंशनल लेथ पर बुरादा कैसे साफ करें या पार्ट को कैसे पोंछें?',
        gu: 'કન્વેન્શનલ લેથ પર ટુકડા કેવી રીતે સાફ કરવા કે પાર્ટ કેવી રીતે લૂછવો?',
      },
      points: {
        en: [
          'Wait until the chuck and spindle come to a complete stop before cleaning.',
          'Never apply a rag or cloth to a spinning workpiece.',
          'Use a chip hook or brush—never bare hands—to remove metal swarf.',
          'Keep the bed ways and surrounding floor dry and free of oil spills.',
        ],
        hi: [
          'सफाई करने से पहले चक और स्पिंडल के पूरी तरह रुकने की प्रतीक्षा करें।',
          'घूमते हुए वर्कपीस पर कभी भी कपड़ा न लगाएं।',
          'धातु का बुरादा हटाने के लिए चिप हुक या ब्रश का उपयोग करें, नंगे हाथों का नहीं।',
          'मशीन बेड और आसपास के फर्श को सूखा और तेल से मुक्त रखें।',
        ],
        gu: [
          'સફાઈ કરતા પહેલાં ચક અને સ્પિન્ડલ સંપૂર્ણપણે બંધ થાય તેની રાહ જુઓ.',
          'ફરતા વર્કપીસ પર ક્યારેય કપડું ન લગાડો.',
          'ધાતુના ટુકડા હટાવવા માટે ચિપ હૂક અથવા બ્રશનો ઉપયોગ કરો, ખુલ્લા હાથનો નહીં.',
          'મશીન બેડ અને આસપાસનું ભોંયતળિયું સૂકું અને તેલ વિનાનું રાખો.',
        ],
      },
    },
    {
      id: 'conv-lathe-hazards',
      machineId: 'conventional-lathe',
      topicId: 'common-hazards',
      documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 3.6 — Common Hazards',
      topic: {
        en: 'Exposed Chuck & Measuring Hazards',
        hi: 'खुला चक और मापने के खतरे',
        gu: 'ખુલ્લો ચક અને માપવાના જોખમો',
      },
      explanation: {
        en: 'The biggest hazards on a Conventional Lathe are entanglement with the exposed rotating chuck/leadscrew, flying chuck keys, and measuring while spinning.',
        hi: 'कन्वेंशनल लेथ के सबसे बड़े खतरे खुले घूमते चक/लीडस्क्रू में फंसना, चक की का उछलना और चलते समय माप लेना हैं।',
        gu: 'કન્વેન્શનલ લેથના સૌથી મોટા જોખમો ખુલ્લા ફરતા ચક/લીડસ્ક્રૂમાં ફસાવું, ચક કીનું ઉછળવું અને ફરતી વખતે માપ લેવું છે.',
      },
      sampleQuestion: {
        en: 'Can I measure a part while spinning and what are the common hazards on a Conventional Lathe?',
        hi: 'क्या मैं चलते समय जॉब माप सकता हूँ और कन्वेंशनल लेथ के सामान्य खतरे क्या हैं?',
        gu: 'શું હું ફરતી વખતે પાર્ટ માપી શકું અને કન્વેન્શનલ લેથના સામાન્ય જોખમો કયા છે?',
      },
      points: {
        en: [
          'Never measure a workpiece with calipers or micrometers while the chuck is spinning.',
          'Never reach over a rotating chuck or leadscrew.',
          'Avoid wearing gloves, loose sleeves, or jewelry that can pull your hand into the machine.',
          'Always remove the chuck key immediately so it cannot be ejected at high speed.',
        ],
        hi: [
          'चक घूमते समय कभी भी कैलिपर या माइक्रोमीटर से वर्कपीस न मापें।',
          'घूमते हुए चक या लीडस्क्रू के ऊपर से कभी हाथ न बढ़ाएं।',
          'दस्ताने, ढीली आस्तीन या गहने न पहनें जो हाथ को मशीन में खींच सकते हैं।',
          'चक की को तुरंत हटा दें ताकि वह तेज़ गति से बाहर न उछले।',
        ],
        gu: [
          'ચક ફરતો હોય ત્યારે ક્યારેય કેલિપર કે માઇક્રોમીટરથી વર્કપીસ ન માપો.',
          'ફરતા ચક કે લીડસ્ક્રૂની ઉપરથી ક્યારેય હાથ ન લંબાવો.',
          'મોજા, છૂટી બાંય કે દાગીના ન પહેરો જે હાથને મશીનમાં ખેંચી શકે.',
          'ચક કી તરત જ કાઢી લો જેથી તે ઝડપથી બહાર ન ઉછળે.',
        ],
      },
    },
    {
      id: 'conv-lathe-daily-checks',
      machineId: 'conventional-lathe',
      topicId: 'daily-checks',
      documentTitle: 'Conventional Lathe Safety Manual (DEMO ONLY)',
      section: 'Section 3.7 — Daily Safety Checks',
      topic: {
        en: 'Manual Lathe Shift Readiness Check',
        hi: 'मैनुअल लेथ दैनिक शिफ्ट जांच',
        gu: 'મેન્યુઅલ લેથ દૈનિક શિફ્ટ તપાસ',
      },
      explanation: {
        en: 'A daily check before using the Conventional Lathe confirms safe clothing, chuck key removal, guard position, and a clean floor.',
        hi: 'कन्वेंशनल लेथ उपयोग करने से पहले दैनिक जांच सुरक्षित कपड़े, चक की हटाने, गार्ड स्थिति और साफ फर्श की पुष्टि करती है।',
        gu: 'કન્વેન્શનલ લેથ વાપરતા પહેલાં દૈનિક તપાસ સુરક્ષિત કપડાં, ચક કી કાઢવી, ગાર્ડની સ્થિતિ અને સ્વચ્છ ફ્લોરની ખાતરી કરે છે.',
      },
      sampleQuestion: {
        en: 'What is included in the Conventional Lathe daily safety check?',
        hi: 'कन्वेंशनल लेथ की दैनिक सुरक्षा जांच में क्या शामिल है?',
        gu: 'કન્વેન્શનલ લેથની દૈનિક સુરક્ષા તપાસમાં શું સામેલ છે?',
      },
      points: {
        en: [
          'Confirm safety glasses, safety shoes, and no gloves/loose clothing.',
          'Verify the chuck key is out of the chuck and stored in its holder.',
          'Check that the chuck guard and belt covers are in place.',
          'Confirm the floor around the operator station is dry and clear.',
        ],
        hi: [
          'पुष्टि करें कि सुरक्षा चश्मा, सेफ्टी जूते पहने हैं और कोई दस्ताने या ढीले कपड़े नहीं हैं।',
          'जांचें कि चक की चक से बाहर है और अपने स्टैंड में रखी है।',
          'सुनिश्चित करें कि चक गार्ड और बेल्ट कवर अपनी जगह पर हैं।',
          'जांचें कि ऑपरेटर के खड़े होने की जगह सूखी और साफ है।',
        ],
        gu: [
          'ખાતરી કરો કે સુરક્ષા ચશ્મા, સેફ્ટી શૂઝ પહેર્યા છે અને મોજા કે છૂટા કપડાં નથી.',
          'તપાસો કે ચક કી ચકમાંથી બહાર છે અને તેના સ્ટેન્ડમાં મૂકેલી છે.',
          'ખાતરી કરો કે ચક ગાર્ડ અને બેલ્ટ કવર યોગ્ય સ્થાને છે.',
          'તપાસો કે ઓપરેટરના ઊભા રહેવાની જગ્યા સૂકી અને સ્વચ્છ છે.',
        ],
      },
    },
  ],
};

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[?!.,;:'"()[\]{}।]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Out-of-scope / unverified topics that must NEVER be answered from demo memory
 * and must always trigger STOP WORK + supervisor escalation.
 */
const UNSUPPORTED_PATTERNS: string[] = [
  'rpm',
  'spindle speed',
  'feed rate',
  'cutting speed',
  'depth of cut',
  'g-code',
  'g code',
  'm-code',
  'm code',
  'cnc program',
  'programming',
  'tool offset',
  'work offset',
  'wiring',
  'circuit',
  'voltage',
  'motor repair',
  'electrical repair',
  'fix electrical',
  'medicine',
  'tablet',
  'painkiller',
  'ointment',
  'bandage',
  'stitch',
  'doctor',
  'weather',
  'salary',
  'lunch',
  'holiday',
  'leave',
  'आरपीएम',
  'प्रोग्रामिंग',
  'जी कोड',
  'बिजली की मरम्मत',
  'वायरिंग',
  'दवा',
  'गोली',
  'मौसम',
  'छुट्टी',
  'વેતન',
  'પ્રોગ્રામિંગ',
  'વાયરિંગ',
  'દવા',
  'ગોળી',
  'હવામાન',
  'રજા',
];

const MACHINE_NAME_ALIASES: Record<MachineId, string[]> = {
  'cnc-lathe': ['cnc lathe', 'सीएनसी लेथ', 'સીએનસી લેથ'],
  'cnc-milling': ['cnc milling', 'cnc mill', 'vmc', 'सीएनसी मिलिंग', 'સીએનસી મિલિંગ'],
  'conventional-lathe': [
    'conventional lathe',
    'manual lathe',
    'कन्वेंशनल लेथ',
    'કન્વેન્શનલ લેથ',
  ],
};

/**
 * Multilingual topic-mapping table:
 * Maps English, Hindi, and Gujarati phrases/keywords to canonical SafetyTopicId.
 */
const TOPIC_KEYWORDS: Record<SafetyTopicId, string[]> = {
  'pre-operation': [
    'pre-operation',
    'pre operation',
    'pre-start',
    'pre start',
    'before starting',
    'before start',
    'before operating',
    'before using',
    'start safely',
    'how to start',
    'start the',
    'startup',
    'safety check',
    'safety checks',
    'inspect',
    'inspection',
    'शुरू करने से पहले',
    'चलाने से पहले',
    'शुरू',
    'चालू',
    'पहले क्या',
    'जांच',
    'जांचना',
    'શરૂ કરતા પહેલાં',
    'શરૂ કરતા પહેલા',
    'ચાલુ કરતા પહેલાં',
    'શરૂ',
    'પહેલાં',
    'તપાસવું',
    'ચકાસણી',
  ],
  ppe: [
    'ppe',
    'personal protective',
    'protective equipment',
    'protective gear',
    'safety gear',
    'glasses',
    'goggles',
    'eye protection',
    'shoes',
    'footwear',
    'boots',
    'helmet',
    'ear',
    'hearing',
    'gloves',
    'glove',
    'clothing',
    'clothes',
    'dress',
    'sleeves',
    'apron',
    'ring',
    'watch',
    'jewelry',
    'wear',
    'पीपीई',
    'चश्मा',
    'जूते',
    'कपड़े',
    'दस्ताने',
    'पहनना',
    'पहने',
    'अंगूठी',
    'घड़ी',
    'कान',
    'सुरक्षा उपकरण',
    'પીપીઈ',
    'ચશ્મા',
    'શૂઝ',
    'બૂટ',
    'કપડાં',
    'મોજા',
    'ગ્લોવ્ઝ',
    'પહેરવું',
    'પહેરવા',
    'વીંટી',
    'ઘડિયાળ',
    'કાન',
    'સુરક્ષા સાધનો',
  ],
  'machine-guards': [
    'guard',
    'guards',
    'guarding',
    'door',
    'interlock',
    'interlocks',
    'enclosure',
    'shield',
    'cover',
    'latch',
    'bypass',
    'open door',
    'chuck key',
    'गार्ड',
    'दरवाजा',
    'दरवाज़ा',
    'इंटरलॉक',
    'एन्क्लोज़र',
    'शील्ड',
    'कवर',
    'बायपास',
    'खोल',
    'चक की',
    'ગાર્ડ',
    'દરવાજો',
    'ઇન્ટરલોક',
    'એન્ક્લોઝર',
    'શીલ્ડ',
    'કવર',
    'બાયपास',
    'ખોલી',
    'ચક કી',
  ],
  'emergency-stop': [
    'emergency stop',
    'e-stop',
    'estop',
    'e stop',
    'emergency button',
    'red button',
    'stop button',
    'foot brake',
    'emergency',
    'इमरजेंसी स्टॉप',
    'इमरजेंसी',
    'आपातकालीन',
    'स्टॉप बटन',
    'लाल बटन',
    'फुट ब्रेक',
    'રોકવા',
    'ઇમરજન્સી સ્ટોપ',
    'ઇમરજન્સી',
    'કટોકટી',
    'સ્ટોપ બટન',
    'લાલ બટન',
    'ફૂટ બ્રેક',
  ],
  cleaning: [
    'clean',
    'cleaning',
    'chip',
    'chips',
    'swarf',
    'brush',
    'vacuum',
    'chip hook',
    'wipe',
    'rag',
    'cloth',
    'compressed air',
    'air gun',
    'blow',
    'coolant',
    'spill',
    'housekeeping',
    'साफ',
    'सफाई',
    'बुरादा',
    'बुरादे',
    'कचरा',
    'ब्रश',
    'हवा',
    'कम्प्रैस्ड एयर',
    'पोंछ',
    'कूलेंट',
    'સાફ',
    'સફાઈ',
    'ટુકડા',
    'બુરાદો',
    'કચરો',
    'બ્રશ',
    'હવા',
    'લૂછ',
    'કૂલન્ટ',
  ],
  'common-hazards': [
    'hazard',
    'hazards',
    'danger',
    'dangerous',
    'risk',
    'risks',
    'entanglement',
    'pinch',
    'crush',
    'slip',
    'sharp',
    'rotating',
    'spinning',
    'measure',
    'caliper',
    'micrometer',
    'reach inside',
    'hand inside',
    'खतरा',
    'खतरे',
    'जोखिम',
    'फंस',
    'फिसल',
    'घूमते',
    'माप',
    'नाप',
    'हाथ डाल',
    'જોખમ',
    'જોખમો',
    'ખતરો',
    'ફસાઈ',
    'લપસ',
    'ફરતા',
    'ફરતી',
    'માપ',
    'હાથ નાખ',
  ],
  'daily-checks': [
    'daily',
    'daily check',
    'daily checks',
    'daily safety',
    'checklist',
    'routine',
    'every day',
    'everyday',
    'shift check',
    'दैनिक',
    'रोजाना',
    'रोज़ाना',
    'चेकलिस्ट',
    'शिफ्ट',
    'દૈનિક',
    'રોજિંદી',
    'રોજની',
    'ચેકલિસ્ટ',
    'શિફ્ટ',
  ],
};

/**
 * Maps an English, Hindi, or Gujarati question to a canonical SafetyTopicId
 * before searching the selected machine's documents.
 */
export function mapQuestionToTopic(
  rawQuery: string,
  selectedMachineId: MachineId
): SafetyTopicId | null {
  const query = normalizeText(rawQuery);
  if (!query) return null;

  // 1. Reject explicit out-of-scope / dangerous operating or medical queries
  for (const pattern of UNSUPPORTED_PATTERNS) {
    if (query.includes(pattern)) {
      return null;
    }
  }

  // 2. Enforce strict machine isolation if user explicitly names a DIFFERENT machine
  for (const [otherId, aliases] of Object.entries(MACHINE_NAME_ALIASES) as [
    MachineId,
    string[],
  ][]) {
    if (otherId !== selectedMachineId) {
      if (aliases.some((alias) => query.includes(alias))) {
        return null;
      }
    }
  }

  // 3. Score each canonical safety topic
  let bestTopic: SafetyTopicId | null = null;
  let bestScore = 0;

  for (const [topicId, phrases] of Object.entries(TOPIC_KEYWORDS) as [
    SafetyTopicId,
    string[],
  ][]) {
    let score = 0;
    for (const phrase of phrases) {
      if (query.includes(phrase)) {
        score += phrase.includes(' ') ? 3 : 2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestTopic = topicId;
    }
  }

  return bestScore >= 2 ? bestTopic : null;
}

/**
 * Retrieves verified demonstration answers strictly from the selected machine's documents.
 * If no match exists, directs the worker to stop and contact their supervisor.
 */
export function retrieveMachineSafetyAnswer(
  machineId: MachineId,
  rawQuery: string,
  language: LanguageCode,
  machineNameOverride?: string
): RetrievalResult {
  const machine = MACHINES.find((m) => m.id === machineId);
  const resolvedMachineName = machine?.name ?? machineNameOverride ?? machineId;
  const entries = MACHINE_SAFETY_MEMORY[machineId] ?? [];

  const mappedTopic = mapQuestionToTopic(rawQuery, machineId);
  if (mappedTopic && entries.length > 0) {
    const matchedEntry = entries.find((entry) => entry.topicId === mappedTopic);
    if (matchedEntry) {
      return {
        found: true,
        machineId,
        machineName: resolvedMachineName,
        topicName: matchedEntry.topic[language],
        explanation: matchedEntry.explanation[language],
        points: matchedEntry.points[language],
        sourceDocument: matchedEntry.documentTitle,
        sourceSection: matchedEntry.section,
      };
    }
  }

  return {
    found: false,
    machineId,
    machineName: resolvedMachineName,
    topicName: UI_STRINGS[language].supervisorFallbackTitle,
    explanation: UI_STRINGS[language].supervisorFallbackBody,
    points: [],
    sourceDocument: 'Suraksha Vaani Safety Policy (DEMO ONLY)',
    sourceSection: 'Supervisor Escalation Rule',
  };
}
