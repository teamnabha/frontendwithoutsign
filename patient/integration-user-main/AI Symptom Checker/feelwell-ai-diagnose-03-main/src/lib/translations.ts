export type Language = 'en' | 'hi' | 'te' | 'pa';

export const languages = {
  en: 'English',
  hi: 'हिंदी',
  te: 'తెలుగు',
  pa: 'ਪੰਜਾਬੀ'
};

export const translations = {
  en: {
    // Landing Page
    title: "AI Symptom Checker",
    subtitle: "Get AI-powered insights about your symptoms. Answer a few questions and receive preliminary guidance for your health concerns.",
    disclaimer: "This tool is for informational purposes only and not a substitute for professional medical advice.",
    startButton: "Start AI Symptom Checker",
    selectLanguage: "Select Language",
    
    // Symptoms Page
    selectSymptoms: "Select Your Symptoms",
    selectSymptomsDesc: "Choose all symptoms that apply to your current condition.",
    addCustomSymptom: "Add Custom Symptom",
    customSymptomPlaceholder: "Describe your symptom...",
    addSymptom: "Add Symptom",
    analyzeSymptoms: "Analyze Symptoms",
    back: "Back",
    
    // Results Page
    analysisResults: "Analysis Results",
    analysisResultsDesc: "Based on your selected symptoms, here are potential conditions:",
    backToSymptoms: "Back to Symptoms",
    match: "match",
    matchedSymptoms: "Matched symptoms",
    of: "of",
    noResults: "No specific conditions match your selected symptoms. Consider consulting a healthcare provider for personalized advice.",
    importantDisclaimer: "Important Disclaimer",
    disclaimerText: "This AI symptom checker is for informational purposes only and should not replace professional medical advice. Please consult with a qualified healthcare provider for proper diagnosis and treatment.",
    checkDifferentSymptoms: "Check Different Symptoms",
    startOver: "Start Over",
    
    // Voice
    voiceButton: "Voice Input",
    listening: "Listening...",
    stopListening: "Stop Listening",
    
    // Symptoms
    symptoms: {
      fever: { label: "Fever", description: "Body temperature above normal" },
      "stomach-pain": { label: "Stomach Pain", description: "Abdominal discomfort or pain" },
      cold: { label: "Cold Symptoms", description: "Runny nose, congestion" },
      cough: { label: "Cough", description: "Persistent coughing" },
      "body-pain": { label: "Body Aches", description: "General muscle or joint pain" },
      headache: { label: "Headache", description: "Head or facial pain" },
      nausea: { label: "Nausea", description: "Feeling of sickness or urge to vomit" },
      fatigue: { label: "Fatigue", description: "Extreme tiredness or exhaustion" }
    },
    
    // Conditions
    conditions: {
      "common-cold": {
        name: "Common Cold",
        description: "A viral infection affecting the upper respiratory tract"
      },
      flu: {
        name: "Influenza (Flu)",
        description: "A viral infection that affects the respiratory system"
      },
      gastroenteritis: {
        name: "Gastroenteritis",
        description: "Inflammation of the stomach and intestines"
      },
      "viral-infection": {
        name: "Viral Infection",
        description: "General viral infection affecting the immune system"
      }
    }
  },

  // Symptom keywords for multilingual analysis
  symptomKeywords: {
    en: {
      "fever": ["fever", "temperature", "hot", "burning", "heat", "feverish"],
      "stomach-pain": ["stomach", "abdominal", "belly", "tummy", "gut", "abdomen", "pain", "ache", "cramp"],
      "cold": ["runny nose", "congestion", "stuffy", "blocked nose", "sinus", "nasal", "sniffles"],
      "cough": ["cough", "coughing", "hack", "wheeze", "phlegm"],
      "body-pain": ["body ache", "muscle pain", "joint pain", "soreness", "stiffness", "aching"],
      "headache": ["headache", "head pain", "migraine", "head", "temple", "forehead"],
      "nausea": ["nausea", "sick", "queasy", "vomit", "throw up", "nauseated"],
      "fatigue": ["tired", "exhausted", "fatigue", "weakness", "weary", "drained", "sleepy"]
    },
    hi: {
      "fever": ["बुखार", "तापमान", "गर्म", "जलन", "गर्मी", "बुखारी"],
      "stomach-pain": ["पेट", "पेट दर्द", "पेट में दर्द", "पेट की समस्या", "उदर", "दर्द", "ऐंठन"],
      "cold": ["नाक बहना", "जुकाम", "नाक बंद", "कफ", "नाक की समस्या"],
      "cough": ["खांसी", "कफ", "गले की समस्या"],
      "body-pain": ["शरीर दर्द", "मांसपेशियों में दर्द", "जोड़ों का दर्द", "अकड़न"],
      "headache": ["सिरदर्द", "सिर में दर्द", "माइग्रेन", "सिर"],
      "nausea": ["मतली", "उल्टी", "जी मिचलाना", "बीमार"],
      "fatigue": ["थकान", "कमजोरी", "सुस्ती", "आलस"]
    },
    te: {
      "fever": ["జ్వరం", "వేడిమి", "వేడుకలు", "వేడిమికలు"],
      "stomach-pain": ["కడుపు నొప్పి", "కడుపు", "పొత్తికడుపు", "నొప్పి", "నేమి"],
      "cold": ["జలుబు", "ముక్కు కారడం", "ముక్కు మూసుకోవడం", "కఫం"],
      "cough": ["దగ్గు", "దగ్గుకలు", "గొంతు సమస్య"],
      "body-pain": ["శరీర నొప్పులు", "కండరాల నొప్పి", "కీళ్ల నొప్పి", "బిగుసు"],
      "headache": ["తలనొప్పి", "తలలో నొప్పి", "మైగ్రేన", "తల"],
      "nausea": ["వాంతులు", "అసహ్యం", "అనారోగ్యం"],
      "fatigue": ["అలసట", "బలహీనత", "నిస్సహాయత"]
    },
    pa: {
      "fever": ["ਬੁਖ਼ਾਰ", "ਤਾਪਮਾਨ", "ਗਰਮੀ", "ਜਲਨ"],
      "stomach-pain": ["ਪੇਟ ਦਰਦ", "ਪੇਟ", "ਪੇਟ ਵਿੱਚ ਦਰਦ", "ਦਰਦ", "ਐਂਠਨ"],
      "cold": ["ਜ਼ੁਕਾਮ", "ਨੱਕ ਵਗਣਾ", "ਨੱਕ ਬੰਦ", "ਕਫ਼"],
      "cough": ["ਖੰਘ", "ਖੰਘਣਾ", "ਗਲੇ ਦੀ ਸਮੱਸਿਆ"],
      "body-pain": ["ਸਰੀਰ ਦਰਦ", "ਮਾਸਪੇਸ਼ੀਆਂ ਦਾ ਦਰਦ", "ਜੋੜਾਂ ਦਾ ਦਰਦ", "ਅਕੜਾਹਟ"],
      "headache": ["ਸਿਰ ਦਰਦ", "ਸਿਰ ਵਿੱਚ ਦਰਦ", "ਮਾਈਗ੍ਰੇਨ", "ਸਿਰ"],
      "nausea": ["ਮਤਲੀ", "ਉਲਟੀ", "ਬਿਮਾਰ"],
      "fatigue": ["ਥਕਾਵਟ", "ਕਮਜ਼ੋਰੀ", "ਸੁਸਤੀ"]
    }
  },
  
  hi: {
    // Landing Page
    title: "एआई लक्षण जांचकर्ता",
    subtitle: "अपने लक्षणों के बारे में एआई-संचालित जानकारी प्राप्त करें। कुछ प्रश्नों के उत्तर दें और अपनी स्वास्थ्य चिंताओं के लिए प्रारंभिक मार्गदर्शन प्राप्त करें।",
    disclaimer: "यह उपकरण केवल जानकारी के उद्देश्यों के लिए है और पेशेवर चिकित्सा सलाह का विकल्प नहीं है।",
    startButton: "एआई लक्षण जांचकर्ता शुरू करें",
    selectLanguage: "भाषा चुनें",
    
    // Symptoms Page
    selectSymptoms: "अपने लक्षण चुनें",
    selectSymptomsDesc: "अपनी वर्तमान स्थिति पर लागू होने वाले सभी लक्षण चुनें।",
    addCustomSymptom: "कस्टम लक्षण जोड़ें",
    customSymptomPlaceholder: "अपने लक्षण का वर्णन करें...",
    addSymptom: "लक्षण जोड़ें",
    analyzeSymptoms: "लक्षणों का विश्लेषण करें",
    back: "वापस",
    
    // Results Page
    analysisResults: "विश्लेषण परिणाम",
    analysisResultsDesc: "आपके चुने गए लक्षणों के आधार पर, यहां संभावित स्थितियां हैं:",
    backToSymptoms: "लक्षणों पर वापस जाएं",
    match: "मैच",
    matchedSymptoms: "मैच किए गए लक्षण",
    of: "का",
    noResults: "कोई विशिष्ट स्थिति आपके चुने गए लक्षणों से मेल नहीं खाती। व्यक्तिगत सलाह के लिए स्वास्थ्य सेवा प्रदाता से सलाह लेने पर विचार करें।",
    importantDisclaimer: "महत्वपूर्ण अस्वीकरण",
    disclaimerText: "यह एआई लक्षण जांचकर्ता केवल जानकारी के उद्देश्यों के लिए है और पेशेवर चिकित्सा सलाह की जगह नहीं ले सकता। उचित निदान और उपचार के लिए कृपया योग्य स्वास्थ्य सेवा प्रदाता से सलाह लें।",
    checkDifferentSymptoms: "अलग लक्षण जांचें",
    startOver: "फिर से शुरू करें",
    
    // Voice
    voiceButton: "वॉइस इनपुट",
    listening: "सुन रहा है...",
    stopListening: "सुनना बंद करें",
    
    // Percentage
    percent: "प्रतिशत",
    
    // Symptoms
    symptoms: {
      fever: { label: "बुखार", description: "सामान्य से अधिक शरीर का तापमान" },
      "stomach-pain": { label: "पेट दर्द", description: "पेट में असुविधा या दर्द" },
      cold: { label: "सर्दी के लक्षण", description: "नाक बहना, बंद नाक" },
      cough: { label: "खांसी", description: "लगातार खांसी" },
      "body-pain": { label: "शरीर में दर्द", description: "सामान्य मांसपेशियों या जोड़ों में दर्द" },
      headache: { label: "सिरदर्द", description: "सिर या चेहरे में दर्द" },
      nausea: { label: "मतली", description: "बीमारी की भावना या उल्टी का एहसास" },
      fatigue: { label: "थकान", description: "अत्यधिक थकान या कमजोरी" }
    },
    
    // Conditions
    conditions: {
      "common-cold": {
        name: "सामान्य सर्दी",
        description: "ऊपरी श्वसन पथ को प्रभावित करने वाला वायरल संक्रमण"
      },
      flu: {
        name: "इन्फ्लूएंजा (फ्लू)",
        description: "श्वसन प्रणाली को प्रभावित करने वाला वायरल संक्रमण"
      },
      gastroenteritis: {
        name: "गैस्ट्रोएंटेराइटिस",
        description: "पेट और आंतों की सूजन"
      },
      "viral-infection": {
        name: "वायरल संक्रमण",
        description: "प्रतिरक्षा प्रणाली को प्रभावित करने वाला सामान्य वायरल संक्रमण"
      }
    }
  },
  
  te: {
    // Landing Page
    title: "AI లక్షణ పరీక్షకం",
    subtitle: "మీ లక్షణాల గురించి AI-శక్తిగల అంతర్దృష్టులను పొందండి. కొన్ని ప్రశ్నలకు సమాధానం ఇవ్వండి మరియు మీ ఆరోగ్య సమస్యలకు ప్రాథమిక మార్గదర్శకత్వం పొందండి.",
    disclaimer: "ఈ సాధనం కేవలం సమాచార ప్రయోజనాల కోసం మాత్రమే మరియు వృత్తిపరమైన వైద్య సలహాకు ప్రత్యామ్నాయం కాదు.",
    startButton: "AI లక్షణ పరీక్షకం ప్రారంభించండి",
    selectLanguage: "భాష ఎంచుకోండి",
    
    // Symptoms Page
    selectSymptoms: "మీ లక్షణాలను ఎంచుకోండి",
    selectSymptomsDesc: "మీ ప్రస్తుత పరిస్థితికి వర్తించే అన్ని లక్షణాలను ఎంచుకోండి.",
    addCustomSymptom: "కస్టమ్ లక్షణం జోడించండి",
    customSymptomPlaceholder: "మీ లక్షణాన్ని వివరించండి...",
    addSymptom: "లక్షణం జోడించండి",
    analyzeSymptoms: "లక్షణాలను విశ్లేషించండి",
    back: "వెనుకకు",
    
    // Results Page
    analysisResults: "విశ్లేషణ ఫలితాలు",
    analysisResultsDesc: "మీ ఎంచుకున్న లక్షణాల ఆధారంగా, ఇక్కడ సంభావ్య పరిస్థితులు ఉన్నాయి:",
    backToSymptoms: "లక్షణాలకు తిరిగి వెళ్లండి",
    match: "మ్యాచ్",
    matchedSymptoms: "మ్యాచ్ అయిన లక్షణాలు",
    of: "లో",
    noResults: "మీ ఎంచుకున్న లక్షణాలకు సరిపోలిన నిర్దిష్ట పరిస్థితులు లేవు. వ్యక్తిగత సలహా కోసం ఆరోగ్య సేవా ప్రదాతను సంప్రదించడాన్ని పరిగణించండి.",
    importantDisclaimer: "ముఖ్యమైన నిరాకరణ",
    disclaimerText: "ఈ AI లక్షణ పరీక్షకం కేవలం సమాచార ప్రయోజనాల కోసం మాత్రమే మరియు వృత్తిపరమైన వైద్య సలహాను భర్తీ చేయకూడదు. సరైన నిర్ధారణ మరియు చికిత్స కోసం దయచేసి అర్హత కలిగిన ఆరోగ్య సేవా ప్రదాతతో సంప్రదించండి.",
    checkDifferentSymptoms: "వేరే లక్షణాలను పరీక్షించండి",
    startOver: "మళ్లీ ప్రారంభించండి",
    
    // Voice
    voiceButton: "వాయిస్ ఇన్‌పుట్",
    listening: "వింటున్నది...",
    stopListening: "వినడం ఆపండి",
    
    // Percentage
    percent: "శాతం",
    
    // Symptoms
    symptoms: {
      fever: { label: "జ్వరం", description: "సాధారణ కంటే ఎక్కువ శరీర ఉష్ణోగ్రత" },
      "stomach-pain": { label: "కడుపు నొప్పి", description: "పొత్తికడుపు అసౌకర్యం లేదా నొప్పి" },
      cold: { label: "జలుబు లక్షణాలు", description: "ముక్కు కారడం, మూసుకోవడం" },
      cough: { label: "దగ్గు", description: "నిరంతర దగ్గు" },
      "body-pain": { label: "శరీర నొప్పులు", description: "సాధారణ కండరాలు లేదా కీళ్ల నొప్పి" },
      headache: { label: "తలనొప్పి", description: "తల లేదా ముఖ నొప్పి" },
      nausea: { label: "వాంతులు", description: "అనారోగ్య భావన లేదా వాంతి కోరిక" },
      fatigue: { label: "అలసట", description: "అధిక అలసట లేదా అలసట" }
    },
    
    // Conditions
    conditions: {
      "common-cold": {
        name: "సాధారణ జలుబు",
        description: "ఎగువ శ్వాసకోశ మార్గాన్ని ప్రభావితం చేసే వైరల్ సంక్రమణ"
      },
      flu: {
        name: "ఇన్ఫ్లుఎంజా (ఫ్లూ)",
        description: "శ్వాసకోశ వ్యవస్థను ప్రభావితం చేసే వైరల్ సంక్రమణ"
      },
      gastroenteritis: {
        name: "గ్యాస్ట్రోఎంటెరైటిస్",
        description: "కడుపు మరియు పేగుల వాపు"
      },
      "viral-infection": {
        name: "వైరల్ సంక్రమణ",
        description: "రోగనిరోధక వ్యవస్థను ప్రభావితం చేసే సాధారణ వైరల్ సంక్రమణ"
      }
    }
  },
  
  pa: {
    // Landing Page
    title: "AI ਲੱਛਣ ਜਾਂਚਕਰਤਾ",
    subtitle: "ਆਪਣੇ ਲੱਛਣਾਂ ਬਾਰੇ AI-ਸੰਚਾਲਿਤ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰੋ। ਕੁਝ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦਿਓ ਅਤੇ ਆਪਣੀ ਸਿਹਤ ਦੀਆਂ ਚਿੰਤਾਵਾਂ ਲਈ ਸ਼ੁਰੂਆਤੀ ਮਾਰਗਦਰਸ਼ਨ ਪ੍ਰਾਪਤ ਕਰੋ।",
    disclaimer: "ਇਹ ਸਾਧਨ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਦੇ ਮਕਸਦਾਂ ਲਈ ਹੈ ਅਤੇ ਪੇਸ਼ੇਵਰ ਮੈਡੀਕਲ ਸਲਾਹ ਦਾ ਵਿਕਲਪ ਨਹੀਂ ਹੈ।",
    startButton: "AI ਲੱਛਣ ਜਾਂਚਕਰਤਾ ਸ਼ੁਰੂ ਕਰੋ",
    selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
    
    // Symptoms Page
    selectSymptoms: "ਆਪਣੇ ਲੱਛਣ ਚੁਣੋ",
    selectSymptomsDesc: "ਆਪਣੀ ਮੌਜੂਦਾ ਸਥਿਤੀ 'ਤੇ ਲਾਗੂ ਹੋਣ ਵਾਲੇ ਸਾਰੇ ਲੱਛਣ ਚੁਣੋ।",
    addCustomSymptom: "ਕਸਟਮ ਲੱਛਣ ਜੋੜੋ",
    customSymptomPlaceholder: "ਆਪਣੇ ਲੱਛਣ ਦਾ ਵਰਣਨ ਕਰੋ...",
    addSymptom: "ਲੱਛਣ ਜੋੜੋ",
    analyzeSymptoms: "ਲੱਛਣਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ",
    back: "ਵਾਪਸ",
    
    // Results Page
    analysisResults: "ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜੇ",
    analysisResultsDesc: "ਤੁਹਾਡੇ ਚੁਣੇ ਗਏ ਲੱਛਣਾਂ ਦੇ ਆਧਾਰ 'ਤੇ, ਇੱਥੇ ਸੰਭਾਵਿਤ ਸਥਿਤੀਆਂ ਹਨ:",
    backToSymptoms: "ਲੱਛਣਾਂ 'ਤੇ ਵਾਪਸ ਜਾਓ",
    match: "ਮੈਚ",
    matchedSymptoms: "ਮੈਚ ਕੀਤੇ ਲੱਛਣ",
    of: "ਦੇ",
    noResults: "ਤੁਹਾਡੇ ਚੁਣੇ ਗਏ ਲੱਛਣਾਂ ਨਾਲ ਕੋਈ ਖਾਸ ਸਥਿਤੀਆਂ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀਆਂ। ਵਿਅਕਤੀਗਤ ਸਲਾਹ ਲਈ ਸਿਹਤ ਦੇਖਭਾਲ ਪ੍ਰਦਾਤਾ ਨਾਲ ਸਲਾਹ ਕਰਨ 'ਤੇ ਵਿਚਾਰ ਕਰੋ।",
    importantDisclaimer: "ਮਹੱਤਵਪੂਰਨ ਅਸਵੀਕਰਨ",
    disclaimerText: "ਇਹ AI ਲੱਛਣ ਜਾਂਚਕਰਤਾ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਦੇ ਮਕਸਦਾਂ ਲਈ ਹੈ ਅਤੇ ਪੇਸ਼ੇਵਰ ਮੈਡੀਕਲ ਸਲਾਹ ਦੀ ਥਾਂ ਨਹੀਂ ਲੈ ਸਕਦਾ। ਸਹੀ ਨਿਦਾਨ ਅਤੇ ਇਲਾਜ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਕਿਸੇ ਯੋਗ ਸਿਹਤ ਦੇਖਭਾਲ ਪ੍ਰਦਾਤਾ ਨਾਲ ਸਲਾਹ ਕਰੋ।",
    checkDifferentSymptoms: "ਵੱਖਰੇ ਲੱਛਣ ਜਾਂਚੋ",
    startOver: "ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ",
    
    // Voice
    voiceButton: "ਆਵਾਜ਼ ਇਨਪੁੱਟ",
    listening: "ਸੁਣ ਰਿਹਾ ਹੈ...",
    stopListening: "ਸੁਣਨਾ ਬੰਦ ਕਰੋ",
    
    // Percentage
    percent: "ਪ੍ਰਤੀਸ਼ਤ",
    
    // Symptoms
    symptoms: {
      fever: { label: "ਬੁਖ਼ਾਰ", description: "ਸਧਾਰਨ ਨਾਲੋਂ ਜ਼ਿਆਦਾ ਸਰੀਰ ਦਾ ਤਾਪਮਾਨ" },
      "stomach-pain": { label: "ਪੇਟ ਦਰਦ", description: "ਪੇਟ ਵਿੱਚ ਬੇਅਰਾਮੀ ਜਾਂ ਦਰਦ" },
      cold: { label: "ਜ਼ੁਕਾਮ ਦੇ ਲੱਛਣ", description: "ਨੱਕ ਵਗਣਾ, ਬੰਦ ਹੋਣਾ" },
      cough: { label: "ਖੰਘ", description: "ਲਗਾਤਾਰ ਖੰਘ" },
      "body-pain": { label: "ਸਰੀਰ ਦਰਦ", description: "ਸਧਾਰਨ ਮਾਸਪੇਸ਼ੀਆਂ ਜਾਂ ਜੋੜਾਂ ਦਾ ਦਰਦ" },
      headache: { label: "ਸਿਰ ਦਰਦ", description: "ਸਿਰ ਜਾਂ ਚਿਹਰੇ ਦਾ ਦਰਦ" },
      nausea: { label: "ਮਤਲੀ", description: "ਬਿਮਾਰੀ ਦੀ ਭਾਵਨਾ ਜਾਂ ਉਲਟੀ ਦਾ ਅਹਿਸਾਸ" },
      fatigue: { label: "ਥਕਾਵਟ", description: "ਬਹੁਤ ਜ਼ਿਆਦਾ ਥਕਾਵਟ ਜਾਂ ਕਮਜ਼ੋਰੀ" }
    },
    
    // Conditions
    conditions: {
      "common-cold": {
        name: "ਆਮ ਜ਼ੁਕਾਮ",
        description: "ਉਪਰਲੇ ਸਾਹ ਮਾਰਗ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਨ ਵਾਲੀ ਵਾਈਰਲ ਲਾਗ"
      },
      flu: {
        name: "ਇਨਫਲੂਐਂਜ਼ਾ (ਫਲੂ)",
        description: "ਸਾਹ ਪ੍ਰਣਾਲੀ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਨ ਵਾਲੀ ਵਾਈਰਲ ਲਾਗ"
      },
      gastroenteritis: {
        name: "ਗੈਸਟ੍ਰੋਐਂਟਰਾਈਟਿਸ",
        description: "ਪੇਟ ਅਤੇ ਆਂਦਰਾਂ ਦੀ ਸੋਜ"
      },
      "viral-infection": {
        name: "ਵਾਈਰਲ ਲਾਗ",
        description: "ਰੋਗ ਪ੍ਰਤੀਰੋਧਕ ਪ੍ਰਣਾਲੀ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਨ ਵਾਲੀ ਆਮ ਵਾਈਰਲ ਲਾਗ"
      }
    }
  }
};

export const getTranslation = (language: Language, key: string): string => {
  const keys = key.split('.');
  let translation: any = translations[language];
  
  for (const k of keys) {
    translation = translation?.[k];
  }
  
  return translation || key;
};