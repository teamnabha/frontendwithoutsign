
export type Language = "en" | "hi" | "te" | "pa";

export const languages: Record<Language, string> = {
  en: "English",
  hi: "हिंदी",
  te: "తెలుగు",
  pa: "ਪੰਜਾਬੀ",
};

export const voiceSymptomMapping: Record<
  Language,
  Record<string, string[]>
> = {
  en: {
    fever: ["fever", "temperature", "hot body"],
    "stomach-pain": ["stomach pain", "stomach ache", "abdominal pain"],
    cold: ["cold", "runny nose", "blocked nose", "sneezing"],
    cough: ["cough", "coughing"],
    "body-pain": ["body pain", "body ache", "muscle pain"],
    headache: ["headache", "head pain"],
    nausea: ["nausea", "vomiting", "feeling sick"],
    fatigue: ["fatigue", "tired", "weakness", "exhaustion"],
  },
  hi: {
    fever: ["बुखार", "तेज बुखार", "तापमान"],
    "stomach-pain": ["पेट दर्द", "पेट में दर्द", "पेट की तकलीफ"],
    cold: ["सर्दी", "नाक बहना", "छींक", "नाक बंद"],
    cough: ["खांसी", "खाँसी"],
    "body-pain": ["शरीर में दर्द", "बदन दर्द", "मांसपेशियों में दर्द"],
    headache: ["सिर दर्द", "सिर में दर्द"],
    nausea: ["जी मिचलाना", "उल्टी", "मतली"],
    fatigue: ["थकान", "कमजोरी", "थका हुआ"],
  },
  te: {
    fever: ["జ్వరం", "ఒళ్ళు వేడిగా ఉంది", "వేడి"],
    "stomach-pain": ["కడుపు నొప్పి", "పొట్ట నొప్పి", "కడుపులో నొప్పి"],
    cold: ["జలుబు", "ముక్కు కారడం", "తుమ్ములు", "ముక్కు దిబ్బడ"],
    cough: ["దగ్గు", "దగ్గుతున్నాను"],
    "body-pain": ["ఒళ్ళు నొప్పులు", "శరీర నొప్పులు", "కండరాల నొప్పి"],
    headache: ["తలనొప్పి", "తల నొప్పి"],
    nausea: ["వాంతి", "వాంతులు", "వికారం"],
    fatigue: ["అలసట", "నీరసం", "బలహీనత", "చాలా అలసిపోయాను"],
  },
  pa: {
    fever: ["ਬੁਖਾਰ", "ਤੇਜ਼ ਬੁਖਾਰ", "ਤਾਪਮਾਨ"],
    "stomach-pain": ["ਪੇਟ ਦਰਦ", "ਪੇਟ ਵਿੱਚ ਦਰਦ"],
    cold: ["ਜ਼ੁਕਾਮ", "ਨੱਕ ਵਗਣਾ", "ਛਿੱਕਾਂ", "ਨੱਕ ਬੰਦ"],
    cough: ["ਖੰਘ", "ਖੰਘਣਾ"],
    "body-pain": ["ਸਰੀਰ ਵਿੱਚ ਦਰਦ", "ਮਾਸਪੇਸ਼ੀਆਂ ਵਿੱਚ ਦਰਦ"],
    headache: ["ਸਿਰ ਦਰਦ", "ਸਿਰ ਵਿੱਚ ਦਰਦ"],
    nausea: ["ਮਤਲੀ", "ਉਲਟੀ", "ਜੀ ਕੱਚਾ ਹੋਣਾ"],
    fatigue: ["ਥਕਾਵਟ", "ਕਮਜ਼ੋਰੀ", "ਥੱਕਿਆ ਹੋਇਆ"],
  },
};

export const detectSymptomFromVoice = (
  voiceText: string,
  language: Language
): string[] => {
  const detectedSymptoms: string[] = [];
  const lowerVoiceText = voiceText.toLowerCase();

  const mapping = voiceSymptomMapping[language] || voiceSymptomMapping.en;

  Object.entries(mapping).forEach(([symptomId, keywords]) => {
    const found = keywords.some((keyword) =>
      lowerVoiceText.includes(keyword.toLowerCase())
    );

    if (found) {
      detectedSymptoms.push(symptomId);
    }
  });

  return detectedSymptoms;
};

let currentLanguage: Language = "en";

export const setCurrentLanguage = (lang: Language) => {
  currentLanguage = lang;
};

export const getCurrentLanguage = (): Language => currentLanguage;

const translations: Record<Language, Record<string, any>> = {
  en: {
    title: "AI Symptom Checker",
    subtitle: "Understand your symptoms with AI-powered health guidance",
    disclaimer: "This tool provides general health information, not a medical diagnosis.",
    startButton: "Get Started",
    selectLanguage: "Select your language",
    selectSymptoms: "Select Your Symptoms",
    selectSymptomsDesc: "Choose all the symptoms you are currently experiencing.",
    addCustomSymptom: "Add a custom symptom",
    customSymptomPlaceholder: "Enter another symptom",
    addSymptom: "Add",
    add: "Add",
    analyzeSymptoms: "Analyze Symptoms",
    analyzeWithAI: "Analyze with AI",
    back: "Back",
    analysisResults: "AI Symptom Assessment",
    assessmentTitle: "AI Symptom Assessment",
    analysisResultsDesc: "Your symptoms have been sent to the AI assistant for general health guidance.",
    assessmentDescription: "Your symptoms have been sent to the AI assistant for general health guidance.",
    backToSymptoms: "Back to Symptoms",
    match: "Match",
    matchedSymptoms: "Matched Symptoms",
    of: "of",
    noResults: "No results found",
    importantDisclaimer: "Important Medical Notice",
    medicalNoticeTitle: "Important Medical Notice",
    disclaimerText: "This information is for general guidance only and is not a substitute for professional medical advice, diagnosis, or treatment. If you experience severe symptoms or a medical emergency, seek immediate medical attention.",
    medicalNoticeText: "This information is for general guidance only and is not a substitute for professional medical advice, diagnosis, or treatment. If you experience severe symptoms or a medical emergency, seek immediate medical attention.",
    checkDifferentSymptoms: "Check Different Symptoms",
    startOver: "Start Over",
    voiceButton: "Speak Your Symptoms",
    listening: "Listening...",
    stopListening: "Stop Listening",
    voiceDetected: "Detected Symptoms",
    voiceTip: "Voice Input Tip",
    voiceTipText: "Speak clearly and describe your symptoms.",
    customSymptoms: "Custom Symptoms",
    includingCustomMatches: "Including custom symptom matches",
    customSymptomMatches: "Custom symptom matches",
    tellUsMore: "Tell Us a Little More",
    durationQuestion: "How long have you had these symptoms?",
    durationPlaceholder: "For example: 2 days, since yesterday",
    additionalInfoLabel: "Any Other Relevant Information? (Optional)",
    additionalInfoPlaceholder: "For example: Symptoms are getting worse, or I have difficulty sleeping...",
    aiReviewing: "AI is reviewing your symptoms...",
    waitMessage: "This may take a few moments.",
    analysisErrorTitle: "Unable to Get AI Analysis",
    unableToAnalyze: "Unable to analyze your symptoms. Please try again.",
    tryAgain: "Try Again",
    selectAtLeastOneSymptom: "Please select at least one symptom.",
    symptoms: {
      fever: {
        label: "Fever",
        description: "Body temperature above normal",
      },
      "stomach-pain": {
        label: "Stomach Pain",
        description: "Abdominal discomfort or pain",
      },
      cold: {
        label: "Cold Symptoms",
        description: "Runny nose, congestion",
      },
      cough: {
        label: "Cough",
        description: "Persistent coughing",
      },
      "body-pain": {
        label: "Body Aches",
        description: "General muscle or joint pain",
      },
      headache: {
        label: "Headache",
        description: "Head or facial pain",
      },
      nausea: {
        label: "Nausea",
        description: "Feeling of sickness or urge to vomit",
      },
      fatigue: {
        label: "Fatigue",
        description: "Extreme tiredness or exhaustion",
      },
    },
    conditions: {
      "common-cold": "Common Cold",
      flu: "Flu",
      gastroenteritis: "Gastroenteritis",
      "viral-infection": "Viral Infection",
    },
  },

  hi: {
    title: "एआई लक्षण जाँच",
    subtitle: "एआई की मदद से अपने लक्षणों के बारे में स्वास्थ्य संबंधी जानकारी प्राप्त करें",
    disclaimer: "यह टूल सामान्य स्वास्थ्य जानकारी देता है, चिकित्सा निदान नहीं।",
    startButton: "शुरू करें",
    selectLanguage: "अपनी भाषा चुनें",
    selectSymptoms: "अपने लक्षण चुनें",
    selectSymptomsDesc: "आपको अभी जो भी लक्षण महसूस हो रहे हैं, उन्हें चुनें।",
    addCustomSymptom: "अन्य लक्षण जोड़ें",
    customSymptomPlaceholder: "दूसरा लक्षण लिखें",
    addSymptom: "जोड़ें",
    add: "जोड़ें",
    analyzeSymptoms: "लक्षणों का विश्लेषण करें",
    analyzeWithAI: "एआई से विश्लेषण करें",
    back: "वापस",
    analysisResults: "एआई लक्षण मूल्यांकन",
    assessmentTitle: "एआई लक्षण मूल्यांकन",
    analysisResultsDesc: "आपके लक्षण सामान्य स्वास्थ्य जानकारी के लिए एआई सहायक को भेजे गए हैं।",
    assessmentDescription: "आपके लक्षण सामान्य स्वास्थ्य जानकारी के लिए एआई सहायक को भेजे गए हैं।",
    backToSymptoms: "लक्षणों पर वापस जाएँ",
    match: "मिलान",
    matchedSymptoms: "मिले हुए लक्षण",
    of: "में से",
    noResults: "कोई परिणाम नहीं मिला",
    importantDisclaimer: "महत्वपूर्ण चिकित्सा सूचना",
    medicalNoticeTitle: "महत्वपूर्ण चिकित्सा सूचना",
    disclaimerText: "यह जानकारी केवल सामान्य मार्गदर्शन के लिए है। यह डॉक्टर की सलाह, निदान या उपचार का विकल्प नहीं है। गंभीर लक्षण या आपातकालीन स्थिति होने पर तुरंत चिकित्सा सहायता लें।",
    medicalNoticeText: "यह जानकारी केवल सामान्य मार्गदर्शन के लिए है। यह डॉक्टर की सलाह, निदान या उपचार का विकल्प नहीं है। गंभीर लक्षण या आपातकालीन स्थिति होने पर तुरंत चिकित्सा सहायता लें।",
    checkDifferentSymptoms: "अन्य लक्षण जाँचें",
    startOver: "फिर से शुरू करें",
    voiceButton: "अपने लक्षण बोलें",
    listening: "सुन रहा है...",
    stopListening: "सुनना बंद करें",
    voiceDetected: "पहचाने गए लक्षण",
    voiceTip: "आवाज़ से जानकारी देने का सुझाव",
    voiceTipText: "स्पष्ट रूप से बोलें और अपने लक्षण बताएँ।",
    customSymptoms: "अन्य लक्षण",
    includingCustomMatches: "अन्य लक्षणों का मिलान भी शामिल है",
    customSymptomMatches: "अन्य लक्षणों का मिलान",
    tellUsMore: "हमें थोड़ा और बताएँ",
    durationQuestion: "आपको ये लक्षण कब से हैं?",
    durationPlaceholder: "उदाहरण: 2 दिन से, कल से",
    additionalInfoLabel: "क्या कोई अन्य ज़रूरी जानकारी है? (वैकल्पिक)",
    additionalInfoPlaceholder: "उदाहरण: लक्षण बढ़ रहे हैं या मुझे सोने में परेशानी हो रही है...",
    aiReviewing: "एआई आपके लक्षणों की जाँच कर रहा है...",
    waitMessage: "इसमें कुछ क्षण लग सकते हैं।",
    analysisErrorTitle: "एआई विश्लेषण प्राप्त नहीं हो सका",
    unableToAnalyze: "आपके लक्षणों का विश्लेषण नहीं हो सका। कृपया फिर से कोशिश करें।",
    tryAgain: "फिर से कोशिश करें",
    selectAtLeastOneSymptom: "कृपया कम से कम एक लक्षण चुनें।",
    symptoms: {
      fever: { label: "बुखार", description: "शरीर का सामान्य से अधिक गर्म होना" },
      "stomach-pain": { label: "पेट दर्द", description: "पेट में असहजता या दर्द" },
      cold: { label: "सर्दी के लक्षण", description: "नाक बहना या नाक बंद होना" },
      cough: { label: "खाँसी", description: "लगातार खाँसी आना" },
      "body-pain": { label: "शरीर में दर्द", description: "मांसपेशियों या जोड़ों में दर्द" },
      headache: { label: "सिरदर्द", description: "सिर या चेहरे में दर्द" },
      nausea: { label: "जी मिचलाना", description: "उल्टी जैसा महसूस होना" },
      fatigue: { label: "थकान", description: "बहुत अधिक थकान या कमजोरी" },
    },
    conditions: {
      "common-cold": "सामान्य सर्दी",
      flu: "फ्लू",
      gastroenteritis: "पेट और आँतों का संक्रमण",
      "viral-infection": "वायरल संक्रमण",
    },
  },

  te: {
    title: "ఏఐ లక్షణాల పరిశీలన",
    subtitle: "ఏఐ సహాయంతో మీ లక్షణాల గురించి ఆరోగ్య సమాచారాన్ని తెలుసుకోండి",
    disclaimer: "ఈ సాధనం సాధారణ ఆరోగ్య సమాచారాన్ని మాత్రమే అందిస్తుంది. ఇది వైద్య నిర్ధారణ కాదు.",
    startButton: "ప్రారంభించండి",
    selectLanguage: "మీ భాషను ఎంచుకోండి",
    selectSymptoms: "మీ లక్షణాలను ఎంచుకోండి",
    selectSymptomsDesc: "ప్రస్తుతం మీకు ఉన్న అన్ని లక్షణాలను ఎంచుకోండి.",
    addCustomSymptom: "మరొక లక్షణాన్ని జోడించండి",
    customSymptomPlaceholder: "మరొక లక్షణాన్ని నమోదు చేయండి",
    addSymptom: "జోడించు",
    add: "జోడించు",
    analyzeSymptoms: "లక్షణాలను విశ్లేషించండి",
    analyzeWithAI: "ఏఐతో విశ్లేషించండి",
    back: "వెనక్కి",
    analysisResults: "ఏఐ లక్షణాల అంచనా",
    assessmentTitle: "ఏఐ లక్షణాల అంచనా",
    analysisResultsDesc: "సాధారణ ఆరోగ్య సమాచారం కోసం మీ లక్షణాలు ఏఐ సహాయకుడికి పంపబడ్డాయి.",
    assessmentDescription: "సాధారణ ఆరోగ్య సమాచారం కోసం మీ లక్షణాలు ఏఐ సహాయకుడికి పంపబడ్డాయి.",
    backToSymptoms: "లక్షణాల వద్దకు వెళ్ళండి",
    match: "సరిపోలిక",
    matchedSymptoms: "సరిపోలిన లక్షణాలు",
    of: "లో",
    noResults: "ఫలితాలు ఏవీ కనుగొనబడలేదు",
    importantDisclaimer: "ముఖ్యమైన వైద్య సూచన",
    medicalNoticeTitle: "ముఖ్యమైన వైద్య సూచన",
    disclaimerText: "ఈ సమాచారం సాధారణ మార్గదర్శకత్వం కోసం మాత్రమే. ఇది వైద్యుల సలహా, నిర్ధారణ లేదా చికిత్సకు ప్రత్యామ్నాయం కాదు. తీవ్రమైన లక్షణాలు లేదా అత్యవసర పరిస్థితి ఉంటే వెంటనే వైద్య సహాయం పొందండి.",
    medicalNoticeText: "ఈ సమాచారం సాధారణ మార్గదర్శకత్వం కోసం మాత్రమే. ఇది వైద్యుల సలహా, నిర్ధారణ లేదా చికిత్సకు ప్రత్యామ్నాయం కాదు. తీవ్రమైన లక్షణాలు లేదా అత్యవసర పరిస్థితి ఉంటే వెంటనే వైద్య సహాయం పొందండి.",
    checkDifferentSymptoms: "వేరే లక్షణాలను పరిశీలించండి",
    startOver: "మళ్లీ ప్రారంభించండి",
    voiceButton: "మీ లక్షణాలను మాట్లాడండి",
    listening: "వింటోంది...",
    stopListening: "వినడం ఆపండి",
    voiceDetected: "గుర్తించిన లక్షణాలు",
    voiceTip: "వాయిస్ ఇన్‌పుట్ సూచన",
    voiceTipText: "స్పష్టంగా మాట్లాడి మీ లక్షణాలను వివరించండి.",
    customSymptoms: "అదనపు లక్షణాలు",
    includingCustomMatches: "అదనపు లక్షణాల సరిపోలికలు కూడా ఉన్నాయి",
    customSymptomMatches: "అదనపు లక్షణాల సరిపోలికలు",
    tellUsMore: "మరింత సమాచారం ఇవ్వండి",
    durationQuestion: "ఈ లక్షణాలు మీకు ఎప్పటి నుంచి ఉన్నాయి?",
    durationPlaceholder: "ఉదాహరణకు: 2 రోజుల నుంచి, నిన్నటి నుంచి",
    additionalInfoLabel: "ఇతర ముఖ్యమైన సమాచారం ఏదైనా ఉందా? (ఐచ్ఛికం)",
    additionalInfoPlaceholder: "ఉదాహరణకు: లక్షణాలు ఎక్కువవుతున్నాయి లేదా నిద్రపోవడంలో ఇబ్బంది ఉంది...",
    aiReviewing: "ఏఐ మీ లక్షణాలను పరిశీలిస్తోంది...",
    waitMessage: "దీనికి కొన్ని క్షణాలు పట్టవచ్చు.",
    analysisErrorTitle: "ఏఐ విశ్లేషణ పొందలేకపోయాము",
    unableToAnalyze: "మీ లక్షణాలను విశ్లేషించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.",
    tryAgain: "మళ్లీ ప్రయత్నించండి",
    selectAtLeastOneSymptom: "దయచేసి కనీసం ఒక లక్షణాన్ని ఎంచుకోండి.",
    symptoms: {
      fever: { label: "జ్వరం", description: "శరీర ఉష్ణోగ్రత సాధారణం కంటే ఎక్కువగా ఉండటం" },
      "stomach-pain": { label: "కడుపు నొప్పి", description: "కడుపులో అసౌకర్యం లేదా నొప్పి" },
      cold: { label: "జలుబు లక్షణాలు", description: "ముక్కు కారడం లేదా ముక్కు దిబ్బడ" },
      cough: { label: "దగ్గు", description: "తరచుగా దగ్గు రావడం" },
      "body-pain": { label: "ఒళ్ళు నొప్పులు", description: "కండరాలు లేదా కీళ్లలో నొప్పి" },
      headache: { label: "తలనొప్పి", description: "తల లేదా ముఖంలో నొప్పి" },
      nausea: { label: "వికారం", description: "వాంతి వచ్చినట్లు అనిపించడం" },
      fatigue: { label: "అలసట", description: "తీవ్రమైన అలసట లేదా నీరసం" },
    },
    conditions: {
      "common-cold": "సాధారణ జలుబు",
      flu: "ఫ్లూ",
      gastroenteritis: "కడుపు మరియు పేగుల ఇన్ఫెక్షన్",
      "viral-infection": "వైరల్ ఇన్ఫెక్షన్",
    },
  },

  pa: {
    title: "ਏਆਈ ਲੱਛਣ ਜਾਂਚ",
    subtitle: "ਏਆਈ ਦੀ ਮਦਦ ਨਾਲ ਆਪਣੇ ਲੱਛਣਾਂ ਬਾਰੇ ਸਿਹਤ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰੋ",
    disclaimer: "ਇਹ ਸਾਧਨ ਸਿਰਫ਼ ਆਮ ਸਿਹਤ ਜਾਣਕਾਰੀ ਦਿੰਦਾ ਹੈ, ਡਾਕਟਰੀ ਜਾਂਚ ਨਹੀਂ।",
    startButton: "ਸ਼ੁਰੂ ਕਰੋ",
    selectLanguage: "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    selectSymptoms: "ਆਪਣੇ ਲੱਛਣ ਚੁਣੋ",
    selectSymptomsDesc: "ਇਸ ਸਮੇਂ ਤੁਹਾਨੂੰ ਜੋ ਵੀ ਲੱਛਣ ਹਨ, ਉਹ ਸਾਰੇ ਚੁਣੋ।",
    addCustomSymptom: "ਹੋਰ ਲੱਛਣ ਸ਼ਾਮਲ ਕਰੋ",
    customSymptomPlaceholder: "ਕੋਈ ਹੋਰ ਲੱਛਣ ਲਿਖੋ",
    addSymptom: "ਸ਼ਾਮਲ ਕਰੋ",
    add: "ਸ਼ਾਮਲ ਕਰੋ",
    analyzeSymptoms: "ਲੱਛਣਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ",
    analyzeWithAI: "ਏਆਈ ਨਾਲ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ",
    back: "ਵਾਪਸ",
    analysisResults: "ਏਆਈ ਲੱਛਣ ਮੁਲਾਂਕਣ",
    assessmentTitle: "ਏਆਈ ਲੱਛਣ ਮੁਲਾਂਕਣ",
    analysisResultsDesc: "ਤੁਹਾਡੇ ਲੱਛਣ ਆਮ ਸਿਹਤ ਜਾਣਕਾਰੀ ਲਈ ਏਆਈ ਸਹਾਇਕ ਨੂੰ ਭੇਜੇ ਗਏ ਹਨ।",
    assessmentDescription: "ਤੁਹਾਡੇ ਲੱਛਣ ਆਮ ਸਿਹਤ ਜਾਣਕਾਰੀ ਲਈ ਏਆਈ ਸਹਾਇਕ ਨੂੰ ਭੇਜੇ ਗਏ ਹਨ।",
    backToSymptoms: "ਲੱਛਣਾਂ ਵੱਲ ਵਾਪਸ ਜਾਓ",
    match: "ਮੇਲ",
    matchedSymptoms: "ਮਿਲਦੇ ਲੱਛਣ",
    of: "ਵਿੱਚੋਂ",
    noResults: "ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ",
    importantDisclaimer: "ਮਹੱਤਵਪੂਰਨ ਡਾਕਟਰੀ ਸੂਚਨਾ",
    medicalNoticeTitle: "ਮਹੱਤਵਪੂਰਨ ਡਾਕਟਰੀ ਸੂਚਨਾ",
    disclaimerText: "ਇਹ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਆਮ ਮਾਰਗਦਰਸ਼ਨ ਲਈ ਹੈ। ਇਹ ਡਾਕਟਰੀ ਸਲਾਹ, ਜਾਂਚ ਜਾਂ ਇਲਾਜ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ। ਗੰਭੀਰ ਲੱਛਣ ਜਾਂ ਐਮਰਜੈਂਸੀ ਹੋਣ 'ਤੇ ਤੁਰੰਤ ਡਾਕਟਰੀ ਸਹਾਇਤਾ ਲਵੋ।",
    medicalNoticeText: "ਇਹ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਆਮ ਮਾਰਗਦਰਸ਼ਨ ਲਈ ਹੈ। ਇਹ ਡਾਕਟਰੀ ਸਲਾਹ, ਜਾਂਚ ਜਾਂ ਇਲਾਜ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ। ਗੰਭੀਰ ਲੱਛਣ ਜਾਂ ਐਮਰਜੈਂਸੀ ਹੋਣ 'ਤੇ ਤੁਰੰਤ ਡਾਕਟਰੀ ਸਹਾਇਤਾ ਲਵੋ।",
    checkDifferentSymptoms: "ਹੋਰ ਲੱਛਣਾਂ ਦੀ ਜਾਂਚ ਕਰੋ",
    startOver: "ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ",
    voiceButton: "ਆਪਣੇ ਲੱਛਣ ਬੋਲੋ",
    listening: "ਸੁਣ ਰਿਹਾ ਹੈ...",
    stopListening: "ਸੁਣਨਾ ਬੰਦ ਕਰੋ",
    voiceDetected: "ਪਛਾਣੇ ਗਏ ਲੱਛਣ",
    voiceTip: "ਆਵਾਜ਼ ਰਾਹੀਂ ਜਾਣਕਾਰੀ ਦੇਣ ਲਈ ਸੁਝਾਅ",
    voiceTipText: "ਸਾਫ਼ ਬੋਲੋ ਅਤੇ ਆਪਣੇ ਲੱਛਣ ਦੱਸੋ।",
    customSymptoms: "ਹੋਰ ਲੱਛਣ",
    includingCustomMatches: "ਹੋਰ ਲੱਛਣਾਂ ਦੇ ਮੇਲ ਵੀ ਸ਼ਾਮਲ ਹਨ",
    customSymptomMatches: "ਹੋਰ ਲੱਛਣਾਂ ਦੇ ਮੇਲ",
    tellUsMore: "ਸਾਨੂੰ ਥੋੜ੍ਹਾ ਹੋਰ ਦੱਸੋ",
    durationQuestion: "ਤੁਹਾਨੂੰ ਇਹ ਲੱਛਣ ਕਿੰਨੇ ਸਮੇਂ ਤੋਂ ਹਨ?",
    durationPlaceholder: "ਉਦਾਹਰਨ: 2 ਦਿਨਾਂ ਤੋਂ, ਕੱਲ੍ਹ ਤੋਂ",
    additionalInfoLabel: "ਕੀ ਕੋਈ ਹੋਰ ਜ਼ਰੂਰੀ ਜਾਣਕਾਰੀ ਹੈ? (ਵਿਕਲਪਿਕ)",
    additionalInfoPlaceholder: "ਉਦਾਹਰਨ: ਲੱਛਣ ਵੱਧ ਰਹੇ ਹਨ ਜਾਂ ਮੈਨੂੰ ਸੌਣ ਵਿੱਚ ਮੁਸ਼ਕਲ ਆ ਰਹੀ ਹੈ...",
    aiReviewing: "ਏਆਈ ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਦੀ ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ...",
    waitMessage: "ਇਸ ਵਿੱਚ ਕੁਝ ਪਲ ਲੱਗ ਸਕਦੇ ਹਨ।",
    analysisErrorTitle: "ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋ ਸਕਿਆ",
    unableToAnalyze: "ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    tryAgain: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
    selectAtLeastOneSymptom: "ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ ਇੱਕ ਲੱਛਣ ਚੁਣੋ।",
    symptoms: {
      fever: { label: "ਬੁਖਾਰ", description: "ਸਰੀਰ ਦਾ ਤਾਪਮਾਨ ਆਮ ਨਾਲੋਂ ਵੱਧ ਹੋਣਾ" },
      "stomach-pain": { label: "ਪੇਟ ਦਰਦ", description: "ਪੇਟ ਵਿੱਚ ਬੇਆਰਾਮੀ ਜਾਂ ਦਰਦ" },
      cold: { label: "ਜ਼ੁਕਾਮ ਦੇ ਲੱਛਣ", description: "ਨੱਕ ਵਗਣਾ ਜਾਂ ਨੱਕ ਬੰਦ ਹੋਣਾ" },
      cough: { label: "ਖੰਘ", description: "ਲਗਾਤਾਰ ਖੰਘ ਆਉਣਾ" },
      "body-pain": { label: "ਸਰੀਰ ਵਿੱਚ ਦਰਦ", description: "ਮਾਸਪੇਸ਼ੀਆਂ ਜਾਂ ਜੋੜਾਂ ਵਿੱਚ ਦਰਦ" },
      headache: { label: "ਸਿਰ ਦਰਦ", description: "ਸਿਰ ਜਾਂ ਚਿਹਰੇ ਵਿੱਚ ਦਰਦ" },
      nausea: { label: "ਮਤਲੀ", description: "ਉਲਟੀ ਆਉਣ ਵਰਗਾ ਮਹਿਸੂਸ ਹੋਣਾ" },
      fatigue: { label: "ਥਕਾਵਟ", description: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਥਕਾਵਟ ਜਾਂ ਕਮਜ਼ੋਰੀ" },
    },
    conditions: {
      "common-cold": "ਆਮ ਜ਼ੁਕਾਮ",
      flu: "ਫਲੂ",
      gastroenteritis: "ਪੇਟ ਅਤੇ ਆਂਦਰਾਂ ਦੀ ਲਾਗ",
      "viral-infection": "ਵਾਇਰਲ ਇਨਫੈਕਸ਼ਨ",
    },
  },
};

export const getSymptomTranslation = (
  key: string,
  language?: Language
): string => {
  const keys = key.split(".");
  const targetLanguage = language || currentLanguage;

  let translation: any =
    translations[targetLanguage] || translations.en;

  for (const k of keys) {
    translation = translation?.[k];
  }

  return typeof translation === "string" ? translation : key;
};
