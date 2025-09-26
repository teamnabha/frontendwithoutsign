export interface Translation {
  // Language Selection
  selectLanguage: string;
  chooseLanguage: string;
  
  // Welcome Screen
  welcomeTitle: string;
  welcomeSubtitle: string;
  feature1Title: string;
  feature1Description: string;
  feature2Title: string;
  feature2Description: string;
  feature3Title: string;
  feature3Description: string;
  learnCount: string;
  startLearning: string;
  
  // Flashcard Stack
  progress: string;
  swipeInstructions: string;
  congratulations: string;
  completedMessage: string;
  startAgain: string;
  
  // Categories
  firstAid: string;
  emergency: string;
}

export const translations: Record<string, Translation> = {
  en: {
    selectLanguage: "Select Language",
    chooseLanguage: "Choose your preferred language to continue",
    
    welcomeTitle: "Healthcare Awareness",
    welcomeSubtitle: "Learn essential health tips and emergency responses through interactive flashcards",
    feature1Title: "Essential Health Tips",
    feature1Description: "Learn basic first aid and health management techniques",
    feature2Title: "Emergency Response",
    feature2Description: "Know how to respond in critical health situations",
    feature3Title: "Interactive Learning",
    feature3Description: "Swipe through cards at your own pace",
    learnCount: "Learn 20+ essential health tips",
    startLearning: "Start Learning Now",
    
    progress: "Progress",
    swipeInstructions: "Swipe left/right or tap to navigate",
    congratulations: "Congratulations!",
    completedMessage: "You've completed all flashcards. Great job learning these essential health tips!",
    startAgain: "Start Again",
    
    firstAid: "First Aid",
    emergency: "Emergency"
  },
  
  hi: {
    selectLanguage: "भाषा चुनें",
    chooseLanguage: "जारी रखने के लिए अपनी पसंदीदा भाषा चुनें",
    
    welcomeTitle: "स्वास्थ्य जागरूकता",
    welcomeSubtitle: "इंटरैक्टिव फ्लैशकार्ड्स के माध्यम से आवश्यक स्वास्थ्य युक्तियां और आपातकालीन प्रतिक्रियाएं सीखें",
    feature1Title: "आवश्यक स्वास्थ्य युक्तियां",
    feature1Description: "बुनियादी प्राथमिक चिकित्सा और स्वास्थ्य प्रबंधन तकनीकें सीखें",
    feature2Title: "आपातकालीन प्रतिक्रिया",
    feature2Description: "महत्वपूर्ण स्वास्थ्य स्थितियों में प्रतिक्रिया करना जानें",
    feature3Title: "इंटरैक्टिव लर्निंग",
    feature3Description: "अपनी गति से कार्डों को स्वाइप करें",
    learnCount: "20+ आवश्यक स्वास्थ्य युक्तियां सीखें",
    startLearning: "अब सीखना शुरू करें",
    
    progress: "प्रगति",
    swipeInstructions: "नेविगेट करने के लिए बाएं/दाएं स्वाइप करें या टैप करें",
    congratulations: "बधाई हो!",
    completedMessage: "आपने सभी फ्लैशकार्ड पूरे कर लिए हैं। इन आवश्यक स्वास्थ्य युक्तियों को सीखने के लिए बहुत बढ़िया!",
    startAgain: "फिर से शुरू करें",
    
    firstAid: "प्राथमिक चिकित्सा",
    emergency: "आपातकाल"
  },
  
  pa: {
    selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
    chooseLanguage: "ਜਾਰੀ ਰੱਖਣ ਲਈ ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ",
    
    welcomeTitle: "ਸਿਹਤ ਜਾਗਰੂਕਤਾ",
    welcomeSubtitle: "ਇੰਟਰਐਕਟਿਵ ਫਲੈਸ਼ਕਾਰਡਾਂ ਰਾਹੀਂ ਜ਼ਰੂਰੀ ਸਿਹਤ ਸੁਝਾਅ ਅਤੇ ਐਮਰਜੈਂਸੀ ਜਵਾਬ ਸਿੱਖੋ",
    feature1Title: "ਜ਼ਰੂਰੀ ਸਿਹਤ ਸੁਝਾਅ",
    feature1Description: "ਬੁਨਿਆਦੀ ਪਹਿਲੀ ਸਹਾਇਤਾ ਅਤੇ ਸਿਹਤ ਪ੍ਰਬੰਧਨ ਤਕਨੀਕਾਂ ਸਿੱਖੋ",
    feature2Title: "ਐਮਰਜੈਂਸੀ ਜਵਾਬ",
    feature2Description: "ਨਾਜ਼ੁਕ ਸਿਹਤ ਸਥਿਤੀਆਂ ਵਿੱਚ ਜਵਾਬ ਦੇਣਾ ਜਾਣੋ",
    feature3Title: "ਇੰਟਰਐਕਟਿਵ ਸਿੱਖਣਾ",
    feature3Description: "ਆਪਣੀ ਗਤੀ ਨਾਲ ਕਾਰਡਾਂ ਨੂੰ ਸਵਾਈਪ ਕਰੋ",
    learnCount: "20+ ਜ਼ਰੂਰੀ ਸਿਹਤ ਸੁਝਾਅ ਸਿੱਖੋ",
    startLearning: "ਹੁਣ ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰੋ",
    
    progress: "ਤਰੱਕੀ",
    swipeInstructions: "ਨੈਵੀਗੇਟ ਕਰਨ ਲਈ ਖੱਬੇ/ਸੱਜੇ ਸਵਾਈਪ ਕਰੋ ਜਾਂ ਟੈਪ ਕਰੋ",
    congratulations: "ਵਧਾਈ ਹੋ!",
    completedMessage: "ਤੁਸੀਂ ਸਾਰੇ ਫਲੈਸ਼ਕਾਰਡ ਪੂਰੇ ਕਰ ਲਿਏ ਹਨ। ਇਹਨਾਂ ਜ਼ਰੂਰੀ ਸਿਹਤ ਸੁਝਾਵਾਂ ਨੂੰ ਸਿੱਖਣ ਲਈ ਬਹੁਤ ਵਧੀਆ!",
    startAgain: "ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ",
    
    firstAid: "ਪਹਿਲੀ ਸਹਾਇਤਾ",
    emergency: "ਐਮਰਜੈਂਸੀ"
  },
  
  te: {
    selectLanguage: "భాషను ఎంచుకోండి",
    chooseLanguage: "కొనసాగించడానికి మీ ఇష్టమైన భాషను ఎంచుకోండి",
    
    welcomeTitle: "ఆరోగ్య అవగాహన",
    welcomeSubtitle: "ఇంటరాక్టివ్ ఫ్లాష్‌కార్డ్స్ ద్వారా అవసరమైన ఆరోగ్య చిట్కాలు మరియు అత్యవసర ప్రతిస్పందనలను తెలుసుకోండి",
    feature1Title: "అవసరమైన ఆరోగ్య చిట్కాలు",
    feature1Description: "ప్రాథమిక ప్రథమ చికిత్స మరియు ఆరోగ్య నిర్వహణ పద్ధతులను తెలుసుకోండి",
    feature2Title: "అత్యవసర ప్రతిస్పందన",
    feature2Description: "క్లిష్టమైన ఆరోగ్య పరిస్థితులలో ఎలా స్పందించాలో తెలుసుకోండి",
    feature3Title: "ఇంటరాక్టివ్ లెర్నింగ్",
    feature3Description: "మీ వేగంతో కార్డ్‌లను స్వైప్ చేయండి",
    learnCount: "20+ అవసరమైన ఆరోగ్య చిట్కాలను తెలుసుకోండి",
    startLearning: "ఇప్పుడు నేర్చుకోవడం ప్రారంభించండి",
    
    progress: "పురోగతి",
    swipeInstructions: "నావిగేట్ చేయడానికి ఎడమ/కుడి స్వైప్ చేయండి లేదా ట్యాప్ చేయండి",
    congratulations: "అభినందనలు!",
    completedMessage: "మీరు అన్ని ఫ్లాష్‌కార్డ్‌లను పూర్తి చేసారు. ఈ అవసరమైన ఆరోగ్య చిట్కాలను నేర్చుకున్నందుకు గొప్ప పని!",
    startAgain: "మళ్లీ ప్రారంభించండి",
    
    firstAid: "ప్రథమ చికిత్స",
    emergency: "అత్యవసరం"
  }
};

export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' }
];