import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'pa' | 'te';

interface Translations {
  appName: string;
  tagline: string;
  description: string;
  patient: {
    title: string;
    description: string;
  };
  doctor: {
    title: string;
    description: string;
  };
  pharmacist: {
    title: string;
    description: string;
  };
  official: {
    title: string;
    description: string;
  };
  footer: string;
  loginToast: {
    title: string;
    description: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    appName: 'SwasthLink',
    tagline: 'Your Gateway to Healthcare Management',
    description: 'Choose your role to access the SwasthLink platform and manage healthcare services efficiently',
    patient: {
      title: 'Patient',
      description: 'Access your health records and appointments'
    },
    doctor: {
      title: 'Doctor', 
      description: 'Manage patient care and medical records'
    },
    pharmacist: {
      title: 'Pharmacist',
      description: 'Handle prescriptions and medication inventory'
    },
    official: {
      title: 'Official',
      description: 'Administrative oversight and system management'
    },
    footer: 'Secure healthcare management platform powered by SwasthLink',
    loginToast: {
      title: 'Login',
      description: 'Redirecting to portal...'
    }
  },
  hi: {
    appName: 'स्वास्थ्य लिंक',
    tagline: 'स्वास्थ्य सेवा प्रबंधन का आपका प्रवेश द्वार',
    description: 'स्वास्थ्य लिंक प्लेटफॉर्म तक पहुंचने और स्वास्थ्य सेवाओं को कुशलतापूर्वक प्रबंधित करने के लिए अपनी भूमिका चुनें',
    patient: {
      title: 'मरीज़',
      description: 'अपने स्वास्थ्य रिकॉर्ड और अपॉइंटमेंट तक पहुंचें'
    },
    doctor: {
      title: 'डॉक्टर',
      description: 'मरीज़ की देखभाल और मेडिकल रिकॉर्ड का प्रबंधन करें'
    },
    pharmacist: {
      title: 'फार्मासिस्ट',
      description: 'नुस्खे और दवा की सूची का प्रबंधन करें'
    },
    official: {
      title: 'अधिकारी',
      description: 'प्रशासनिक निरीक्षण और सिस्टम प्रबंधन'
    },
    footer: 'स्वास्थ्य लिंक द्वारा संचालित सुरक्षित स्वास्थ्य सेवा प्रबंधन प्लेटफॉर्म',
    loginToast: {
      title: 'लॉगिन',
      description: 'पोर्टल पर भेजा जा रहा है...'
    }
  },
  pa: {
    appName: 'ਸਵਾਸਥ ਲਿੰਕ',
    tagline: 'ਸਿਹਤ ਸੇਵਾ ਪ੍ਰਬੰਧਨ ਲਈ ਤੁਹਾਡਾ ਗੇਟਵੇਅ',
    description: 'ਸਵਾਸਥ ਲਿੰਕ ਪਲੇਟਫਾਰਮ ਤੱਕ ਪਹੁੰਚ ਕਰਨ ਅਤੇ ਸਿਹਤ ਸੇਵਾਵਾਂ ਨੂੰ ਕੁਸ਼ਲਤਾ ਨਾਲ ਪ੍ਰਬੰਧਿਤ ਕਰਨ ਲਈ ਆਪਣੀ ਭੂਮਿਕਾ ਚੁਣੋ',
    patient: {
      title: 'ਮਰੀਜ਼',
      description: 'ਆਪਣੇ ਸਿਹਤ ਰਿਕਾਰਡ ਅਤੇ ਮੁਲਾਕਾਤਾਂ ਤੱਕ ਪਹੁੰਚ ਕਰੋ'
    },
    doctor: {
      title: 'ਡਾਕਟਰ',
      description: 'ਮਰੀਜ਼ ਦੀ ਦੇਖਭਾਲ ਅਤੇ ਮੈਡੀਕਲ ਰਿਕਾਰਡ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ'
    },
    pharmacist: {
      title: 'ਫਾਰਮਾਸਿਸਟ',
      description: 'ਨੁਸਖ਼ੇ ਅਤੇ ਦਵਾਈ ਦੀ ਸੂਚੀ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ'
    },
    official: {
      title: 'ਅਧਿਕਾਰੀ',
      description: 'ਪ੍ਰਸ਼ਾਸਨਿਕ ਨਿਗਰਾਨੀ ਅਤੇ ਸਿਸਟਮ ਪ੍ਰਬੰਧਨ'
    },
    footer: 'ਸਵਾਸਥ ਲਿੰਕ ਦੁਆਰਾ ਸੰਚਾਲਿਤ ਸੁਰੱਖਿਅਤ ਸਿਹਤ ਸੇਵਾ ਪ੍ਰਬੰਧਨ ਪਲੇਟਫਾਰਮ',
    loginToast: {
      title: 'ਲਾਗਇਨ',
      description: 'ਪੋਰਟਲ ਤੇ ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...'
    }
  },
  te: {
    appName: 'స్వాస్థ్య లింక్',
    tagline: 'ఆరోగ్య సేవల నిర్వహణకు మీ గేట్‌వే',
    description: 'స్వాస్థ్య లింక్ ప్లాట్‌ఫారమ్‌ను యాక్సెస్ చేయడానికి మరియు ఆరోగ్య సేవలను సమర్థవంతంగా నిర్వహించడానికి మీ పాత్రను ఎంచుకోండి',
    patient: {
      title: 'రోగి',
      description: 'మీ ఆరోగ్య రికార్డులు మరియు అపాయింట్‌మెంట్‌లను యాక్సెస్ చేయండి'
    },
    doctor: {
      title: 'వైద్యుడు',
      description: 'రోగుల సంరక్షణ మరియు వైద్య రికార్డులను నిర్వహించండి'
    },
    pharmacist: {
      title: 'ఫార్మసిస్ట్',
      description: 'ప్రిస్క్రిప్షన్లు మరియు మందుల జాబితాను నిర్వహించండి'
    },
    official: {
      title: 'అధికారి',
      description: 'పరిపాలనా పర్యవేక్షణ మరియు వ్యవస్థ నిర్వహణ'
    },
    footer: 'స్వాస్థ్య లింక్ ద్వారా నడపబడే సురక్షిత ఆరోగ్య సేవల నిర్వహణ వేదిక',
    loginToast: {
      title: 'లాగిన్',
      description: 'పోర్టల్‌కు దారి మళ్లిస్తోంది...'
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};