export type Language = 'en' | 'hi' | 'te' | 'pa';

export const languages = {
  en: 'English',
  hi: 'हिंदी',
  te: 'తెలుగు',
  pa: 'ਪੰਜਾਬੀ'
};

// Voice recognition mapping for symptoms in all languages
export const voiceSymptomMapping = {
  en: {
    'fever': ['fever', 'high temperature', 'hot', 'burning up', 'feverish'],
    'cold': ['cold', 'runny nose', 'stuffy nose', 'congestion', 'sniffles', 'blocked nose'],
    'cough': ['cough', 'coughing', 'persistent cough', 'dry cough', 'wet cough'],
    'body-pain': ['body pain', 'body ache', 'muscle pain', 'joint pain', 'aches', 'back pain', 'backache'],
    'headache': ['headache', 'head pain', 'migraine', 'head ache'],
    'stomach-pain': ['stomach pain', 'belly pain', 'tummy ache', 'abdominal pain', 'stomach ache'],
    'nausea': ['nausea', 'feeling sick', 'queasy', 'want to vomit', 'feel like throwing up'],
    'fatigue': ['fatigue', 'tired', 'exhausted', 'weakness', 'feeling weak', 'no energy']
  },
  hi: {
    'fever': ['बुखार', 'तेज बुखार', 'गर्मी', 'जलन'],
    'cold': ['सर्दी', 'जुकाम', 'नाक बंद', 'नाक बहना', 'जुकाम के लक्षण'],
    'cough': ['खांसी', 'सूखी खांसी', 'कफ वाली खांसी', 'लगातार खांसी'],
    'body-pain': ['शरीर दर्द', 'बदन दर्द', 'मांसपेशियों में दर्द', 'जोड़ों का दर्द', 'पीठ दर्द'],
    'headache': ['सिरदर्द', 'सिर में दर्द', 'माइग्रेन', 'सिर की पीड़ा'],
    'stomach-pain': ['पेट दर्द', 'पेट में दर्द', 'पेट की तकलीफ', 'उदर दर्द'],
    'nausea': ['मतली', 'जी मिचलाना', 'उल्टी आना', 'बेचैनी'],
    'fatigue': ['थकान', 'कमजोरी', 'सुस्ती', 'थकावट', 'ताकत नहीं']
  },
  te: {
    'fever': ['జ్వరం', 'వేడిమిన', 'తాపం', 'వేడుక'],
    'cold': ['జలుబు', 'ముక్కు కారడం', 'ముక్కు మూసుకోవడం', 'జలుబు లక్షణాలు'],
    'cough': ['దగ్గు', 'దగ్గు రావడం', 'ఎక్కువ దగ్గు', 'ఎండు దగ్గు'],
    'body-pain': ['శరీర నొప్పి', 'కండరాల నొప్పి', 'కీళ్ల నొప్పి', 'వెన్ను నొప్పి', 'బాధ'],
    'headache': ['తలనొప్పి', 'తల బాధ', 'మైగ్రేన్', 'తల వేదన'],
    'stomach-pain': ['కడుపు నొప్పి', 'కడుపు బాధ', 'పొత్తికడుపు నొప్పి', 'కడుపు వేదన'],
    'nausea': ['వాంతులు', 'వాంతి అనిపించడం', 'మత్తు', 'అసౌకర్యం'],
    'fatigue': ['అలసట', 'బలహీనత', 'శక్తిలేకపోవడం', 'కృంగిపోవడం']
  },
  pa: {
    'fever': ['ਬੁਖ਼ਾਰ', 'ਤੇਜ਼ ਬੁਖ਼ਾਰ', 'ਗਰਮੀ', 'ਤਪਿਸ਼'],
    'cold': ['ਜ਼ੁਕਾਮ', 'ਨੱਕ ਵਗਣਾ', 'ਨੱਕ ਬੰਦ', 'ਸਰਦੀ ਦੇ ਲੱਛਣ'],
    'cough': ['ਖੰਘ', 'ਸੁੱਕੀ ਖੰਘ', 'ਕਫ਼ ਵਾਲੀ ਖੰਘ', 'ਲਗਾਤਾਰ ਖੰਘ'],
    'body-pain': ['ਸਰੀਰ ਦਰਦ', 'ਮਾਸਪੇਸ਼ੀਆਂ ਦਾ ਦਰਦ', 'ਜੋੜਾਂ ਦਾ ਦਰਦ', 'ਪਿੱਠ ਦਰਦ'],
    'headache': ['ਸਿਰ ਦਰਦ', 'ਸਿਰ ਵਿੱਚ ਦਰਦ', 'ਮਾਈਗਰੇਨ', 'ਸਿਰ ਦੀ ਪੀੜ'],
    'stomach-pain': ['ਪੇਟ ਦਰਦ', 'ਪੇਟ ਵਿੱਚ ਦਰਦ', 'ਢਿੱਡ ਦਰਦ', 'ਪੇਟ ਦੀ ਤਕਲੀਫ਼'],
    'nausea': ['ਮਤਲੀ', 'ਜੀ ਮਿਚਲਾਉਣਾ', 'ਉਲਟੀ ਆਉਣੀ', 'ਬੇਚੈਨੀ'],
    'fatigue': ['ਥਕਾਵਟ', 'ਕਮਜ਼ੋਰੀ', 'ਸੁਸਤੀ', 'ਤਾਕਤ ਨਾ ਹੋਣਾ']
  }
};

// Function to detect symptom from voice input
export const detectSymptomFromVoice = (voiceText: string, language: Language): string[] => {
  const detectedSymptoms: string[] = [];
  const lowerVoiceText = voiceText.toLowerCase();
  const mapping = voiceSymptomMapping[language] || voiceSymptomMapping.en;
  
  Object.entries(mapping).forEach(([symptomId, keywords]) => {
    const found = keywords.some(keyword => 
      lowerVoiceText.includes(keyword.toLowerCase())
    );
    if (found) {
      detectedSymptoms.push(symptomId);
    }
  });
  
  return detectedSymptoms;
};

// Global state for current language
let currentLanguage: Language = 'en';

export const setCurrentLanguage = (lang: Language) => {
  currentLanguage = lang;
};

export const getCurrentLanguage = (): Language => {
  return currentLanguage;
};

const translations = {
  en: {
    title: "AI Symptom Checker",
    subtitle: "Get AI-powered insights about your symptoms. Answer a few questions and receive preliminary guidance for your health concerns.",
    disclaimer: "This tool is for informational purposes only and not a substitute for professional medical advice.",
    startButton: "Start AI Symptom Checker",
    selectLanguage: "Select Language",
    selectSymptoms: "Select Your Symptoms",
    selectSymptomsDesc: "Choose all symptoms that apply to your current condition.",
    addCustomSymptom: "Add Custom Symptom",
    customSymptomPlaceholder: "Describe your symptom...",
    addSymptom: "Add Symptom",
    analyzeSymptoms: "Analyze Symptoms",
    back: "Back",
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
    voiceButton: "Voice Input",
    listening: "Listening...",
    stopListening: "Stop Listening",
    voiceDetected: "Voice Detected",
    voiceTip: "Voice Tip:",
    voiceTipText: "Try saying symptoms like \"I have fever and headache\" or \"My stomach hurts and I feel nauseous\" in your selected language.",
    customSymptoms: "Custom Symptoms:",
    includingCustomMatches: "Including",
    customSymptomMatches: "custom symptom matches",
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
  hi: {
    title: "एआई लक्षण जांचकर्ता",
    subtitle: "अपने लक्षणों के बारे में एआई-संचालित जानकारी प्राप्त करें।",
    disclaimer: "यह उपकरण केवल जानकारी के उद्देश्यों के लिए है।",
    startButton: "एआई लक्षण जांचकर्ता शुरू करें",
    selectLanguage: "भाषा चुनें",
    selectSymptoms: "अपने लक्षण चुनें",
    selectSymptomsDesc: "अपनी वर्तमान स्थिति पर लागू होने वाले सभी लक्षण चुनें।",
    addCustomSymptom: "कस्टम लक्षण जोड़ें",
    customSymptomPlaceholder: "अपने लक्षण का वर्णन करें...",
    addSymptom: "लक्षण जोड़ें",
    analyzeSymptoms: "लक्षणों का विश्लेषण करें",
    back: "वापस",
    analysisResults: "विश्लेषण परिणाम",
    analysisResultsDesc: "आपके चुने गए लक्षणों के आधार पर संभावित स्थितियां:",
    backToSymptoms: "लक्षणों पर वापस जाएं",
    match: "मैच",
    matchedSymptoms: "मैच किए गए लक्षण",
    of: "का",
    noResults: "कोई विशिष्ट स्थिति मेल नहीं खाती।",
    importantDisclaimer: "महत्वपूर्ण अस्वीकरण",
    disclaimerText: "यह केवल जानकारी के उद्देश्यों के लिए है।",
    checkDifferentSymptoms: "अलग लक्षण जांचें",
    startOver: "फिर से शुरू करें",
    voiceButton: "वॉइस इनपुट",
    listening: "सुन रहा है...",
    stopListening: "सुनना बंद करें",
    voiceDetected: "वॉइस से पहचाना गया",
    voiceTip: "वॉइस टिप:",
    voiceTipText: "\"मुझे बुखार और सिरदर्द है\" या \"मेरे पेट में दर्द है और मतली आ रही है\" जैसे लक्षण कहने की कोशिश करें।",
    customSymptoms: "कस्टम लक्षण:",
    includingCustomMatches: "शामिल है",
    customSymptomMatches: "कस्टम लक्षण मैच",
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
    conditions: {
      "common-cold": { name: "सामान्य सर्दी", description: "ऊपरी श्वसन पथ का वायरल संक्रमण" },
      flu: { name: "इन्फ्लूएंजा (फ्लू)", description: "श्वसन प्रणाली का वायरल संक्रमण" },
      gastroenteritis: { name: "गैस्ट्रोएंटेराइटिस", description: "पेट और आंतों की सूजन" },
      migraine: { name: "माइग्रेन", description: "गंभीर सिरदर्द अक्सर मतली और प्रकाश संवेदनशीलता के साथ" },
      "viral-infection": { name: "वायरल संक्रमण", description: "सामान्य वायरल संक्रमण" },
      "food-poisoning": { name: "फूड पॉइजनिंग", description: "दूषित भोजन या पेय पदार्थों के सेवन से होने वाली बीमारी" }
    }
  },
  te: {
    title: "AI లక్షణ పరీక్షకం",
    subtitle: "మీ లక్షణాల గురించి AI అంతర్దృష్టులను పొందండి।",
    disclaimer: "ఈ సాధనం కేవలం సమాచార ప్రయోజనాల కోసం మాత్రమే.",
    startButton: "AI లక్షణ పరీక్షకం ప్రారంభించండి",
    selectLanguage: "భాష ఎంచుకోండి",
    selectSymptoms: "మీ లక్షణాలను ఎంచుకోండి",
    selectSymptomsDesc: "మీ ప్రస్తుత పరిస్థితికి వర్తించే అన్ని లక్షణాలను ఎంచుకోండి।",
    addCustomSymptom: "కస్టమ్ లక్షణం జోడించండి",
    customSymptomPlaceholder: "మీ లక్షణాన్ని వివరించండి...",
    addSymptom: "లక్షణం జోడించండి",
    analyzeSymptoms: "లక్షణాలను విశ్లేషించండి",
    back: "వెనుకకు",
    analysisResults: "విశ్లేషణ ఫలితాలు",
    analysisResultsDesc: "మీ లక్షణాల ఆధారంగా సంభావ్య పరిస్థితులు:",
    backToSymptoms: "లక్షణాలకు తిరిగి వెళ్లండి",
    match: "మ్యాచ్",
    matchedSymptoms: "మ్యాచ్ అయిన లక్షణాలు",
    of: "లో",
    noResults: "సరిపోలిన నిర్దిష్ట పరిస్థితులు లేవు।",
    importantDisclaimer: "ముఖ్యమైన నిరాకరణ",
    disclaimerText: "ఈ AI లక్షణ పరీక్షకం కేవలం సమాచార ప్రయోజనాల కోసం మాత్రమే.",
    checkDifferentSymptoms: "వేరే లక్షణాలను పరీక్షించండి",
    startOver: "మళ్లీ ప్రారంభించండి",
    voiceButton: "వాయిస్ ఇన్‌పుట్",
    listening: "వింటున్నది...",
    stopListening: "వినడం ఆపండి",
    voiceDetected: "వాయిస్ గుర్తించబడింది",
    voiceTip: "వాయిస్ చిట్కా:",
    voiceTipText: "\"నాకు జ్వరం మరియు తలనొప్పి ఉంది\" లేదా \"నా కడుపు నొప్పిస్తుంది మరియు వాంతులు అనిపిస్తున్నాయి\" వంటి లక్షణాలను చెప్పడానికి ప్రయత్నించండి.",
    customSymptoms: "కస్టమ్ లక్షణాలు:",
    includingCustomMatches: "కలుపుకొని",
    customSymptomMatches: "కస్టమ్ లక్షణ మ్యాచ్‌లు",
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
    conditions: {
      "common-cold": { name: "సాధారణ జలుబు", description: "ఎగువ శ్వాసకోశ మార్గం వైరల్ సంక్రమణ" },
      flu: { name: "ఇన్ఫ్లుఎంజా (ఫ్లూ)", description: "శ్వాసకోశ వ్యవస్థ వైరల్ సంక్రమణ" },
      gastroenteritis: { name: "గ్యాస్ట్రోఎంటెరైటిస్", description: "కడుపు మరియు పేగుల వాపు" },
      migraine: { name: "మైగ్రేన్", description: "తీవ్రమైన తలనొప్పి తరచుగా వాంతులు మరియు కాంతి సున్నితత్వంతో" },
      "viral-infection": { name: "వైరల్ సంక్రమణ", description: "సాధారణ వైరల్ సంక్రమణ" },
      "food-poisoning": { name: "ఫుడ్ పాయిజనింగ్", description: "కలుషితమైన ఆహారం లేదా పానీయాలు తీసుకోవడం వల్ల కలిగే అనారోగ్యం" }
    }
  },
  pa: {
    title: "AI ਲੱਛਣ ਜਾਂਚਕਰਤਾ",
    subtitle: "ਆਪਣੇ ਲੱਛਣਾਂ ਬਾਰੇ AI ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰੋ।",
    disclaimer: "ਇਹ ਸਾਧਨ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਦੇ ਮਕਸਦਾਂ ਲਈ ਹੈ।",
    startButton: "AI ਲੱਛਣ ਜਾਂਚਕਰਤਾ ਸ਼ੁਰੂ ਕਰੋ",
    selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
    selectSymptoms: "ਆਪਣੇ ਲੱਛਣ ਚੁਣੋ",
    selectSymptomsDesc: "ਆਪਣੀ ਮੌਜੂਦਾ ਸਥਿਤੀ ਲਈ ਲਾਗੂ ਸਾਰੇ ਲੱਛਣ ਚੁਣੋ।",
    addCustomSymptom: "ਕਸਟਮ ਲੱਛਣ ਜੋੜੋ",
    customSymptomPlaceholder: "ਆਪਣੇ ਲੱਛਣ ਦਾ ਵਰਣਨ ਕਰੋ...",
    addSymptom: "ਲੱਛਣ ਜੋੜੋ",
    analyzeSymptoms: "ਲੱਛਣਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ",
    back: "ਵਾਪਸ",
    analysisResults: "ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜੇ",
    analysisResultsDesc: "ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਦੇ ਆਧਾਰ ਸੰਭਾਵਿਤ ਸਥਿਤੀਆਂ:",
    backToSymptoms: "ਲੱਛਣਾਂ ਵਾਪਸ ਜਾਓ",
    match: "ਮੈਚ",
    matchedSymptoms: "ਮੈਚ ਕੀਤੇ ਲੱਛਣ",
    of: "ਦੇ",
    noResults: "ਕੋਈ ਖਾਸ ਸਥਿਤੀਆਂ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀਆਂ।",
    importantDisclaimer: "ਮਹੱਤਵਪੂਰਨ ਅਸਵੀਕਰਨ",
    disclaimerText: "ਇਹ AI ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਦੇ ਮਕਸਦਾਂ ਲਈ ਹੈ।",
    checkDifferentSymptoms: "ਵੱਖਰੇ ਲੱਛਣ ਜਾਂਚੋ",
    startOver: "ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ",
    voiceButton: "ਆਵਾਜ਼ ਇਨਪੁੱਟ",
    listening: "ਸੁਣ ਰਿਹਾ ਹੈ...",
    stopListening: "ਸੁਣਨਾ ਬੰਦ ਕਰੋ",
    voiceDetected: "ਆਵਾਜ਼ ਪਛਾਣੀ ਗਈ",
    voiceTip: "ਆਵਾਜ਼ ਟਿੱਪ:",
    voiceTipText: "\"ਮੈਨੂੰ ਬੁਖ਼ਾਰ ਅਤੇ ਸਿਰ ਦਰਦ ਹੈ\" ਜਾਂ \"ਮੇਰੇ ਪੇਟ ਵਿੱਚ ਦਰਦ ਹੈ ਅਤੇ ਮਤਲੀ ਆ ਰਹੀ ਹੈ\" ਵਰਗੇ ਲੱਛਣ ਕਹਿਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    customSymptoms: "ਕਸਟਮ ਲੱਛਣ:",
    includingCustomMatches: "ਸ਼ਾਮਲ ਕਰਕੇ",
    customSymptomMatches: "ਕਸਟਮ ਲੱਛਣ ਮੈਚ",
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
    conditions: {
      "common-cold": { name: "ਆਮ ਜ਼ੁਕਾਮ", description: "ਉਪਰਲੇ ਸਾਹ ਮਾਰਗ ਵਾਈਰਲ ਲਾਗ" },
      flu: { name: "ਇਨਫਲੂਐਂਜ਼ਾ (ਫਲੂ)", description: "ਸਾਹ ਪ੍ਰਣਾਲੀ ਵਾਈਰਲ ਲਾਗ" },
      gastroenteritis: { name: "ਗੈਸਟ੍ਰੋਐਂਟਰਾਈਟਿਸ", description: "ਪੇਟ ਅਤੇ ਆਂਦਰਾਂ ਦੀ ਸੋਜ" },
      migraine: { name: "ਮਾਈਗਰੇਨ", description: "ਗੰਭੀਰ ਸਿਰ ਦਰਦ ਅਕਸਰ ਮਤਲੀ ਅਤੇ ਰੋਸ਼ਨੀ ਸੰਵੇਦਨਾ ਨਾਲ" },
      "viral-infection": { name: "ਵਾਈਰਲ ਲਾਗ", description: "ਸਧਾਰਨ ਵਾਈਰਲ ਲਾਗ" },
      "food-poisoning": { name: "ਫੂਡ ਪਾਇਜ਼ਨਿੰਗ", description: "ਗੰਦੇ ਭੋਜਨ ਜਾਂ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥਾਂ ਦੇ ਸੇਵਨ ਨਾਲ ਹੋਣ ਵਾਲੀ ਬਿਮਾਰੀ" }
    }
  }
};

export const getSymptomTranslation = (key: string, language?: Language): string => {
  const keys = key.split('.');
  const targetLanguage = language || currentLanguage;
  let translation: any = translations[targetLanguage] || translations.en;
  
  for (const k of keys) {
    translation = translation?.[k];
  }
  
  return translation || key;
};