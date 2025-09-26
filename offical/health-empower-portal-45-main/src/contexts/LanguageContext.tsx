import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'te' | 'pa';

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
  officialPortal: {
    en: 'Official Portal',
    hi: 'आधिकारिक पोर्टल',
    te: 'అధికారిక పోర్టల్',
    pa: 'ਅਧਿਕਾਰਤ ਪੋਰਟਲ'
  },
  overview: {
    en: 'Overview',
    hi: 'अवलोकन',
    te: 'అవలోకనం',
    pa: 'ਸਾਰ'
  },
  consultationByVillages: {
    en: 'Consultation by Villages',
    hi: 'गांवों द्वारा परामर्श',
    te: 'గ్రామాల వారీ సంప్రదింపు',
    pa: 'ਪਿੰਡਾਂ ਦੁਆਰਾ ਸਲਾਹ'
  },
  medicineStockLevels: {
    en: 'Medicine Stock Levels',
    hi: 'दवा स्टॉक स्तर',
    te: 'ఔషధ స్టాక్ స్థాయిలు',
    pa: 'ਦਵਾਈ ਸਟਾਕ ਪੱਧਰ'
  },
  diseaseSymptomTrends: {
    en: 'Disease & Symptom Trends',
    hi: 'रोग और लक्षण रुझान',
    te: 'వ్యాధి మరియు లక్షణ ధోరణులు',
    pa: 'ਰੋਗ ਅਤੇ ਲੱਛਣ ਰੁਝਾਨ'
  },
  notifications: {
    en: 'Notifications',
    hi: 'सूचनाएं',
    te: 'నోటిఫికేషన్లు',
    pa: 'ਸੂਚਨਾਵਾਂ'
  },
  logout: {
    en: 'Logout',
    hi: 'लॉगआउट',
    te: 'లాగౌట్',
    pa: 'ਲਾਗਆਉਟ'
  },
  myAccount: {
    en: 'My Account',
    hi: 'मेरा खाता',
    te: 'నా ఖాతా',
    pa: 'ਮੇਰਾ ਖਾਤਾ'
  },
  // Authentication
  signUp: {
    en: 'Sign Up',
    hi: 'साइन अप',
    te: 'సైన్ అప్',
    pa: 'ਸਾਇਨ ਅਪ'
  },
  login: {
    en: 'Login',
    hi: 'लॉगिन',
    te: 'లాగిన్',
    pa: 'ਲਾਗਇਨ'
  },
  fullName: {
    en: 'Full Name',
    hi: 'पूरा नाम',
    te: 'పూర్తి పేరు',
    pa: 'ਪੂਰਾ ਨਾਮ'
  },
  email: {
    en: 'Email',
    hi: 'ईमेल',
    te: 'ఇమెయిల్',
    pa: 'ਈਮੇਲ'
  },
  designation: {
    en: 'Designation',
    hi: 'पदनाम',
    te: 'హోదా',
    pa: 'ਅਹੁਦਾ'
  },
  address: {
    en: 'Address',
    hi: 'पता',
    te: 'చిరునామా',
    pa: 'ਪਤਾ'
  },
  password: {
    en: 'Password',
    hi: 'पासवर्ड',
    te: 'పాస్‌వర్డ్',
    pa: 'ਪਾਸਵਰਡ'
  },
  confirmPassword: {
    en: 'Confirm Password',
    hi: 'पासवर्ड की पुष्टि करें',
    te: 'పాస్‌వర్డ్ నిర్ధారించండి',
    pa: 'ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ'
  },
  // Search and filters
  searchPlaceholder: {
    en: 'Search by village, doctor, pharmacy...',
    hi: 'गांव, डॉक्टर, फार्मेसी से खोजें...',
    te: 'గ్రామం, డాక్టర్, ఫార్మసీ ద్వారా శోధించండి...',
    pa: 'ਪਿੰਡ, ਡਾਕਟਰ, ਫਾਰਮੇਸੀ ਦੁਆਰਾ ਖੋਜੋ...'
  },
  village: {
    en: 'Village',
    hi: 'गांव',
    te: 'గ్రామం',
    pa: 'ਪਿੰਡ'
  },
  doctor: {
    en: 'Doctor',
    hi: 'डॉक्टर',
    te: 'డాక్టర్',
    pa: 'ਡਾਕਟਰ'
  },
  pharmacy: {
    en: 'Pharmacy',
    hi: 'फार्मेसी',
    te: 'ఫార్మసీ',
    pa: 'ਫਾਰਮੇਸੀ'
  },
  dateRange: {
    en: 'Date Range',
    hi: 'दिनांक सीमा',
    te: 'తేదీ పరిధి',
    pa: 'ਮਿਤੀ ਸੀਮਾ'
  },
  // Dashboard content
  recentConsultations: {
    en: 'Recent Consultations',
    hi: 'हाल की परामर्श',
    te: 'ఇటీవలి సంప్రదింపులు',
    pa: 'ਹਾਲ ਦੀਆਂ ਸਲਾਹਾਂ'
  },
  prescriptions: {
    en: 'Prescriptions',
    hi: 'नुस्खे',
    te: 'ప్రిస్క్రిప్షన్లు',
    pa: 'ਦਵਾਈਆਂ ਦੇ ਨੁਸਖੇ'
  },
  changeLanguage: {
    en: 'Change Language',
    hi: 'भाषा बदलें',
    te: 'భాష మార్చండి',
    pa: 'ਭਾਸ਼ਾ ਬਦਲੋ'
  },
  // Dashboard Statistics
  totalConsultations: {
    en: 'Total Consultations',
    hi: 'कुल परामर्श',
    te: 'మొత్తం సంప్రదింపులు',
    pa: 'ਕੁੱਲ ਸਲਾਹਾਂ'
  },
  activeVillages: {
    en: 'Active Villages',
    hi: 'सक्रिय गांव',
    te: 'క్రియాశీల గ్రామాలు',
    pa: 'ਸਰਗਰਮ ਪਿੰਡ'
  },
  medicineStock: {
    en: 'Medicine Stock',
    hi: 'दवा भंडार',
    te: 'ఔషధ స్టాక్',
    pa: 'ਦਵਾਈ ਸਟਾਕ'
  },
  criticalAlerts: {
    en: 'Critical Alerts',
    hi: 'महत्वपूर्ण अलर्ट',
    te: 'క్రిటికల్ అలర్ట్‌లు',
    pa: 'ਗੰਭੀਰ ਚੇਤਾਵਨੀਆਂ'
  },
  // Villages
  rajapuram: {
    en: 'Rajapuram',
    hi: 'राजापुरम',
    te: 'రాజాపురం',
    pa: 'ਰਾਜਾਪੁਰਮ'
  },
  srikakulam: {
    en: 'Srikakulam',
    hi: 'श्रीकाकुलम',
    te: 'శ్రీకాకుళం',
    pa: 'ਸ਼੍ਰੀਕਾਕੁਲਮ'
  },
  narsinghpur: {
    en: 'Narsinghpur',
    hi: 'नरसिंहपुर',
    te: 'నరసింహపుర్',
    pa: 'ਨਰਸਿੰਘਪੁਰ'
  },
  bhimavaram: {
    en: 'Bhimavaram',
    hi: 'भीमावरम',
    te: 'భీమావరం',
    pa: 'ਭੀਮਾਵਰਮ'
  },
  // Status
  completed: {
    en: 'Completed',
    hi: 'पूर्ण',
    te: 'పూర్తయింది',
    pa: 'ਪੂਰਾ'
  },
  pending: {
    en: 'Pending',
    hi: 'लंबित',
    te: 'పెండింగ్',
    pa: 'ਬਕਾਇਆ'
  },
  total: {
    en: 'Total',
    hi: 'कुल',
    te: 'మొత్తం',
    pa: 'ਕੁੱਲ'
  },
  normal: {
    en: 'Normal',
    hi: 'सामान्य',
    te: 'సాధారణ',
    pa: 'ਆਮ'
  },
  low: {
    en: 'Low',
    hi: 'कम',
    te: 'తక్కువ',
    pa: 'ਘੱਟ'
  },
  critical: {
    en: 'Critical',
    hi: 'गंभीर',
    te: 'క్రిటికల్',
    pa: 'ਗੰభੀਰ'
  },
  // Medicines
  paracetamol: {
    en: 'Paracetamol',
    hi: 'पैरासिटामोल',
    te: 'పారాసిటమాల్',
    pa: 'ਪੈਰਾਸੀਟਾਮੋਲ'
  },
  amoxicillin: {
    en: 'Amoxicillin',
    hi: 'एमोक्सिसिलिन',
    te: 'అమాక్సిసిలిన్',
    pa: 'ਐਮੋਕਸਿਸਿਲਿਨ'
  },
  orsPackets: {
    en: 'ORS Packets',
    hi: 'ओआरएस पैकेट',
    te: 'ORS ప్యాకెట్లు',
    pa: 'ORS ਪੈਕੇਟ'
  },
  // Quick Actions
  viewReports: {
    en: 'View Reports',
    hi: 'रिपोर्ट देखें',
    te: 'నివేదికలను చూడండి',
    pa: 'ਰਿਪੋਰਟਾਂ ਦੇਖੋ'
  },
  manageDoctors: {
    en: 'Manage Doctors',
    hi: 'डॉक्टरों का प्रबंधन',
    te: 'డాక్టర్లను నిర్వహించండి',
    pa: 'ਡਾਕਟਰਾਂ ਦਾ ਪ੍ਰਬੰਧਨ'
  },
  stockManagement: {
    en: 'Stock Management',
    hi: 'स्टॉक प्रबंधन',
    te: 'స్టాక్ నిర్వహణ',
    pa: 'ਸਟਾਕ ਪ੍ਰਬੰਧਨ'
  },
  emergencyAlerts: {
    en: 'Emergency Alerts',
    hi: 'आपातकालीन अलर्ट',
    te: 'ఎమర్జెన్సీ అలర్ట్‌లు',
    pa: 'ਐਮਰਜੈਂਸੀ ਅਲਰਟ'
  },
  quickActions: {
    en: 'Quick Actions',
    hi: 'त्वरित क्रियाएं',
    te: 'శీఘ్ర చర్యలు',
    pa: 'ਤੇਜ਼ ਕਾਰਵਾਈਆਂ'
  },
  // Additional translations
  medicineStockAlerts: {
    en: 'Medicine Stock Alerts',
    hi: 'दवा भंडार अलर्ट',
    te: 'ఔషధ స్టాక్ అలర్ట్‌లు',
    pa: 'ਦਵਾਈ ਸਟਾਕ ਅਲਰਟ'
  },
  currentStockLevels: {
    en: 'Current stock levels and critical alerts',
    hi: 'वर्तमान स्टॉक स्तर और महत्वपूर्ण अलर्ट',
    te: 'ప్రస్తుత స్టాక్ స్థాయిలు మరియు క్రిటికల్ అలర్ట్‌లు',
    pa: 'ਮੌਜੂਦਾ ਸਟਾਕ ਪੱਧਰ ਅਤੇ ਗੰਭੀਰ ਚੇਤਾਵਨੀਆਂ'
  },
  consultationDescription: {
    en: 'Completed vs Pending consultations across villages',
    hi: 'गांवों में पूर्ण बनाम लंबित परामर्श',
    te: 'గ్రామాలలో పూర్తయిన వర్సెస్ పెండింగ్ సంప్రదింపులు',
    pa: 'ਪਿੰਡਾਂ ਵਿੱਚ ਪੂਰੇ ਬਨਾਮ ਬਕਾਇਆ ਸਲਾਹਾਂ'
  },
  frequentlyUsed: {
    en: 'Frequently used administrative functions',
    hi: 'अक्सर उपयोग किए जाने वाले प्रशासनिक कार्य',
    te: 'తరచుగా ఉపయోగించే పరిపాలనా విధులు',
    pa: 'ਅਕਸਰ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਪ੍ਰਸ਼ਾਸਨਿਕ ਕੰਮ'
  },
  fromLastMonth: {
    en: 'from last month',
    hi: 'पिछले महीने से',
    te: 'గత నెల నుండి',
    pa: 'ਪਿਛਲੇ ਮਹੀਨੇ ਤੋਂ'
  },
  acrossDistricts: {
    en: 'Across 5 districts',
    hi: '5 जिलों में',
    te: '5 జిల్లాలలో',
    pa: '5 ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ'
  },
  requireAttention: {
    en: 'Require immediate attention',
    hi: 'तत्काल ध्यान देने की आवश्यकता',
    te: 'తక్షణ దృష్టి అవసరం',
    pa: 'ਤੁਰੰਤ ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ'
  },
  current: {
    en: 'Current',
    hi: 'वर्तमान',
    te: 'ప్రస్తుతం',
    pa: 'ਮੌਜੂਦਾ'
  },
  threshold: {
    en: 'Threshold',
    hi: 'सीमा',
    te: 'థ్రెషోల్డ్',
    pa: 'ਸੀਮਾ'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};