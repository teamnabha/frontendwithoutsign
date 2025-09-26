import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'english' | 'hindi' | 'punjabi' | 'telugu';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  english: {
    // Navigation & Common
    dashboard: "Dashboard",
    profile: "Profile",
    patients: "Patients",
    appointments: "Appointments",
    prescriptions: "Prescriptions",
    settings: "Settings",
    logout: "Logout",
    
    // Login/Auth
    welcomeBack: "Welcome Back",
    signInToDashboard: "Sign in to your medical dashboard",
    joinMedicalNetwork: "Join Our Medical Network",
    createProfessionalAccount: "Create your professional healthcare account",
    emailAddress: "Email Address",
    password: "Password",
    forgotPassword: "Forgot password?",
    signIn: "Sign In",
    dontHaveAccount: "Don't have an account?",
    createAccount: "Create one here",
    alreadyHaveAccount: "Already have an account?",
    signInHere: "Sign in here",
    continueWithGoogle: "Continue with Google",
    orLoginWithEmail: "OR LOGIN WITH EMAIL",
    orSignupWithEmail: "OR SIGNUP WITH EMAIL",
    fullName: "Full Name",
    medicalLicenseNumber: "Medical License Number",
    medicalSpecialization: "Medical Specialization",
    selectSpecialization: "Select your specialization",
    clinicHospitalName: "Clinic/Hospital Name",
    location: "Location",
    autoDetectLocation: "Auto-detect or enter manually",
    createMedicalAccount: "Create Medical Account",
    accountCreatedSuccess: "Account Created Successfully!",
    welcomeToSwasthLink: "Welcome to SwasthLink. Redirecting to dashboard...",
    
    // Dashboard
    todaysAppointments: "Today's Appointments",
    pendingPrescriptions: "Pending Prescriptions",
    newPatients: "New Patients",
    totalPatients: "Total Patients",
    quickActions: "Quick Actions",
    todaysPatients: "Today's Patients",
    scheduleAppointment: "Schedule Appointment",
    createPrescription: "Create E-Prescription",
    recentActivity: "Recent Activity",
    
    // Profile
    personalInformation: "Personal Information",
    contactInformation: "Contact Information",
    professionalInformation: "Professional Information",
    email: "Email",
    phone: "Phone",
    address: "Address",
    specialty: "Specialty",
    medicalLicense: "Medical License",
    experience: "Experience",
    clinicName: "Clinic/Hospital",
    editProfile: "Edit Profile",
    saveChanges: "Save Changes",
    cancel: "Cancel",
    
    // Patients
    searchPatients: "Search patients...",
    addNewPatient: "Add New Patient",
    patientName: "Patient Name",
    age: "Age",
    condition: "Condition",
    lastVisit: "Last Visit",
    nextAppointment: "Next Appointment",
    status: "Status",
    active: "Active",
    inactive: "Inactive",
    viewDetails: "View Details",
    
    // Appointments
    scheduleNew: "Schedule New",
    upcoming: "Upcoming",
    today: "Today",
    thisWeek: "This Week",
    time: "Time",
    patient: "Patient",
    reason: "Reason",
    
    // Prescriptions
    patientInformation: "Patient Information",
    prescriptionDetails: "Prescription Details",
    medicineName: "Medicine Name",
    dosage: "Dosage",
    frequency: "Frequency",
    duration: "Duration",
    instructions: "Instructions",
    doctorsNotes: "Doctor's Notes",
    addMedication: "Add Another Medication",
    generatePrescription: "Generate Prescription",
    
    // Settings
    accountSettings: "Account Settings",
    notificationSettings: "Notification Settings",
    appearanceLanguage: "Appearance & Language",
    securityPrivacy: "Security & Privacy",
    theme: "Theme",
    language: "Language",
    dateFormat: "Date Format",
    timeFormat: "Time Format",
    notifications: "Notifications",
    
    // Common Actions
    save: "Save",
    edit: "Edit",
    delete: "Delete",
    view: "View",
    add: "Add",
    update: "Update",
    search: "Search",
    filter: "Filter",
    loading: "Loading...",
    
    // Status Messages
    profileUpdated: "Profile Updated",
    profileUpdateSuccess: "Your profile has been successfully updated.",
    loginSuccessful: "Login Successful!",
    welcomeBackToSwasthLink: "Welcome back to SwasthLink"
  },
  
  hindi: {
    // Navigation & Common
    dashboard: "डैशबोर्ड",
    profile: "प्रोफाइल",
    patients: "मरीज़",
    appointments: "अपॉइंटमेंट",
    prescriptions: "दवाओं की पर्चियां",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",
    
    // Login/Auth
    welcomeBack: "वापस स्वागत है",
    signInToDashboard: "अपने मेडिकल डैशबोर्ड में साइन इन करें",
    joinMedicalNetwork: "हमारे मेडिकल नेटवर्क में शामिल हों",
    createProfessionalAccount: "अपना व्यावसायिक स्वास्थ्य खाता बनाएं",
    emailAddress: "ईमेल पता",
    password: "पासवर्ड",
    forgotPassword: "पासवर्ड भूल गए?",
    signIn: "साइन इन करें",
    dontHaveAccount: "खाता नहीं है?",
    createAccount: "यहाँ बनाएं",
    alreadyHaveAccount: "पहले से खाता है?",
    signInHere: "यहाँ साइन इन करें",
    continueWithGoogle: "Google के साथ जारी रखें",
    orLoginWithEmail: "या ईमेल के साथ लॉगिन करें",
    orSignupWithEmail: "या ईमेल के साथ साइनअप करें",
    fullName: "पूरा नाम",
    medicalLicenseNumber: "मेडिकल लाइसेंस नंबर",
    medicalSpecialization: "मेडिकल विशेषज्ञता",
    selectSpecialization: "अपनी विशेषज्ञता चुनें",
    clinicHospitalName: "क्लिनिक/अस्पताल का नाम",
    location: "स्थान",
    autoDetectLocation: "स्वतः पहचान या मैन्युअल रूप से दर्ज करें",
    createMedicalAccount: "मेडिकल खाता बनाएं",
    accountCreatedSuccess: "खाता सफलतापूर्वक बनाया गया!",
    welcomeToSwasthLink: "SwasthLink में आपका स्वागत है। डैशबोर्ड पर रीडायरेक्ट कर रहे हैं...",
    
    // Dashboard
    todaysAppointments: "आज की अपॉइंटमेंट्स",
    pendingPrescriptions: "बकाया पर्चियां",
    newPatients: "नए मरीज़",
    totalPatients: "कुल मरीज़",
    quickActions: "त्वरित कार्य",
    todaysPatients: "आज के मरीज़",
    scheduleAppointment: "अपॉइंटमेंट शेड्यूल करें",
    createPrescription: "ई-पर्ची बनाएं",
    recentActivity: "हाल की गतिविधि",
    
    // Profile
    personalInformation: "व्यक्तिगत जानकारी",
    contactInformation: "संपर्क जानकारी",
    professionalInformation: "व्यावसायिक जानकारी",
    email: "ईमेल",
    phone: "फोन",
    address: "पता",
    specialty: "विशेषज्ञता",
    medicalLicense: "मेडिकल लाइसेंस",
    experience: "अनुभव",
    clinicName: "क्लिनिक/अस्पताल",
    editProfile: "प्रोफाइल संपादित करें",
    saveChanges: "परिवर्तन सहेजें",
    cancel: "रद्द करें",
    
    // Common Actions
    save: "सहेजें",
    edit: "संपादित करें",
    delete: "हटाएं",
    view: "देखें",
    add: "जोड़ें",
    update: "अपडेट करें",
    search: "खोजें",
    filter: "फिल्टर",
    loading: "लोड हो रहा है...",
    
    // Status Messages
    profileUpdated: "प्रोफाइल अपडेट हुआ",
    profileUpdateSuccess: "आपकी प्रोफाइल सफलतापूर्वक अपडेट हो गई है।",
    loginSuccessful: "लॉगिन सफल!",
    welcomeBackToSwasthLink: "SwasthLink में वापस स्वागत है"
  },
  
  punjabi: {
    // Navigation & Common
    dashboard: "ਡੈਸ਼ਬੋਰਡ",
    profile: "ਪ੍ਰੋਫਾਈਲ",
    patients: "ਮਰੀਜ਼",
    appointments: "ਮੁਲਾਕਾਤਾਂ",
    prescriptions: "ਦਵਾਈਆਂ ਦੀਆਂ ਪਰਚੀਆਂ",
    settings: "ਸੈਟਿੰਗਾਂ",
    logout: "ਲਾਗਆਉਟ",
    
    // Login/Auth
    welcomeBack: "ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ",
    signInToDashboard: "ਆਪਣੇ ਮੈਡੀਕਲ ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਸਾਇਨ ਇਨ ਕਰੋ",
    joinMedicalNetwork: "ਸਾਡੇ ਮੈਡੀਕਲ ਨੈੱਟਵਰਕ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ",
    createProfessionalAccount: "ਆਪਣਾ ਪੇਸ਼ੇਵਰ ਸਿਹਤ ਖਾਤਾ ਬਣਾਓ",
    emailAddress: "ਈਮੇਲ ਪਤਾ",
    password: "ਪਾਸਵਰਡ",
    forgotPassword: "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?",
    signIn: "ਸਾਇਨ ਇਨ ਕਰੋ",
    dontHaveAccount: "ਖਾਤਾ ਨਹੀਂ ਹੈ?",
    createAccount: "ਇੱਥੇ ਬਣਾਓ",
    alreadyHaveAccount: "ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ?",
    signInHere: "ਇੱਥੇ ਸਾਇਨ ਇਨ ਕਰੋ",
    continueWithGoogle: "Google ਨਾਲ ਜਾਰੀ ਰੱਖੋ",
    orLoginWithEmail: "ਜਾਂ ਈਮੇਲ ਨਾਲ ਲਾਗਇਨ ਕਰੋ",
    orSignupWithEmail: "ਜਾਂ ਈਮੇਲ ਨਾਲ ਸਾਇਨਅੱਪ ਕਰੋ",
    fullName: "ਪੂਰਾ ਨਾਮ",
    medicalLicenseNumber: "ਮੈਡੀਕਲ ਲਾਇਸੈਂਸ ਨੰਬਰ",
    medicalSpecialization: "ਮੈਡੀਕਲ ਸਪੈਸ਼ਲਾਈਜ਼ੇਸ਼ਨ",
    selectSpecialization: "ਆਪਣੀ ਸਪੈਸ਼ਲਾਈਜ਼ੇਸ਼ਨ ਚੁਣੋ",
    clinicHospitalName: "ਕਲੀਨਿਕ/ਹਸਪਤਾਲ ਨਾਮ",
    location: "ਸਥਾਨ",
    autoDetectLocation: "ਆਟੋ-ਡਿਟੈਕਟ ਜਾਂ ਹੱਥੀਂ ਦਰਜ ਕਰੋ",
    createMedicalAccount: "ਮੈਡੀਕਲ ਖਾਤਾ ਬਣਾਓ",
    accountCreatedSuccess: "ਖਾਤਾ ਸਫਲਤਾਪੂਰਵਕ ਬਣਾਇਆ ਗਿਆ!",
    welcomeToSwasthLink: "SwasthLink ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ। ਡੈਸ਼ਬੋਰਡ ਤੇ ਰੀਡਾਇਰੈਕਟ ਕਰ ਰਹੇ ਹਾਂ...",
    
    // Dashboard
    todaysAppointments: "ਅੱਜ ਦੀਆਂ ਮੁਲਾਕਾਤਾਂ",
    pendingPrescriptions: "ਬਕਾਇਆ ਪਰਚੀਆਂ",
    newPatients: "ਨਵੇਂ ਮਰੀਜ਼",
    totalPatients: "ਕੁੱਲ ਮਰੀਜ਼",
    quickActions: "ਤੇਜ਼ ਕਾਰਵਾਈਆਂ",
    todaysPatients: "ਅੱਜ ਦੇ ਮਰੀਜ਼",
    scheduleAppointment: "ਮੁਲਾਕਾਤ ਸ਼ੈਡਿਊਲ ਕਰੋ",
    createPrescription: "ਈ-ਪਰਚੀ ਬਣਾਓ",
    recentActivity: "ਹਾਲ ਦੀ ਗਤੀਵਿਧੀ",
    
    // Profile
    personalInformation: "ਨਿੱਜੀ ਜਾਣਕਾਰੀ",
    contactInformation: "ਸੰਪਰਕ ਜਾਣਕਾਰੀ",
    professionalInformation: "ਪੇਸ਼ੇਵਰ ਜਾਣਕਾਰੀ",
    email: "ਈਮੇਲ",
    phone: "ਫੋਨ",
    address: "ਪਤਾ",
    specialty: "ਵਿਸ਼ੇਸ਼ਤਾ",
    medicalLicense: "ਮੈਡੀਕਲ ਲਾਇਸੈਂਸ",
    experience: "ਤਜਰਬਾ",
    clinicName: "ਕਲੀਨਿਕ/ਹਸਪਤਾਲ",
    editProfile: "ਪ੍ਰੋਫਾਈਲ ਸੰਪਾਦਿਤ ਕਰੋ",
    saveChanges: "ਬਦਲਾਅ ਸੇਵ ਕਰੋ",
    cancel: "ਰੱਦ ਕਰੋ",
    
    // Common Actions
    save: "ਸੇਵ ਕਰੋ",
    edit: "ਸੰਪਾਦਿਤ ਕਰੋ",
    delete: "ਮਿਟਾਓ",
    view: "ਦੇਖੋ",
    add: "ਜੋੜੋ",
    update: "ਅੱਪਡੇਟ ਕਰੋ",
    search: "ਖੋਜ",
    filter: "ਫਿਲਟਰ",
    loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
    
    // Status Messages
    profileUpdated: "ਪ੍ਰੋਫਾਈਲ ਅੱਪਡੇਟ ਹੋਇਆ",
    profileUpdateSuccess: "ਤੁਹਾਡਾ ਪ੍ਰੋਫਾਈਲ ਸਫਲਤਾਪੂਰਵਕ ਅੱਪਡੇਟ ਹੋ ਗਿਆ ਹੈ।",
    loginSuccessful: "ਲਾਗਇਨ ਸਫਲ!",
    welcomeBackToSwasthLink: "SwasthLink ਵਿੱਚ ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ"
  },
  
  telugu: {
    // Navigation & Common
    dashboard: "డ్యాష్‌బోర్డ్",
    profile: "ప్రొఫైల్",
    patients: "రోగులు",
    appointments: "అపాయింట్మెంట్లు",
    prescriptions: "మందుల ప్రిస్క్రిప్షన్లు",
    settings: "సెట్టింగులు",
    logout: "లాగౌట్",
    
    // Login/Auth
    welcomeBack: "తిరిగి స్వాగతం",
    signInToDashboard: "మీ మెడికల్ డ్యాష్‌బోర్డ్‌లోకి సైన్ ఇన్ చేయండి",
    joinMedicalNetwork: "మా మెడికల్ నెట్‌వర్క్‌లో చేరండి",
    createProfessionalAccount: "మీ వృత్తిపరమైన ఆరోగ్య ఖాతాను సృష్టించండి",
    emailAddress: "ఇమెయిల్ చిరునామా",
    password: "పాస్‌వర్డ్",
    forgotPassword: "పాస్వర్డ్ మర్చిపోయారా?",
    signIn: "సైన్ ఇన్",
    dontHaveAccount: "ఖాతా లేదా?",
    createAccount: "ఇక్కడ సృష్టించండి",
    alreadyHaveAccount: "ఇప్పటికే ఖాతా ఉందా?",
    signInHere: "ఇక్కడ సైన్ ఇన్ చేయండి",
    continueWithGoogle: "Google తో కొనసాగించండి",
    orLoginWithEmail: "లేదా ఇమెయిల్ తో లాగిన్ చేయండి",
    orSignupWithEmail: "లేదా ఇమెయిల్ తో సైన్అప్ చేయండి",
    fullName: "పూర్తి పేరు",
    medicalLicenseNumber: "మెడికల్ లైసెన్స్ నంబర్",
    medicalSpecialization: "మెడికల్ స్పెషలైజేషన్",
    selectSpecialization: "మీ స్పెషలైజేషన్‌ను ఎంచుకోండి",
    clinicHospitalName: "క్లినిక్/హాస్పిటల్ పేరు",
    location: "ప్రాంతం",
    autoDetectLocation: "ఆటో-డిటెక్ట్ లేదా మాన్యువల్‌గా నమోదు చేయండి",
    createMedicalAccount: "మెడికల్ ఖాతా సృష్టించండి",
    accountCreatedSuccess: "ఖాతా విజయవంతంగా సృష్టించబడింది!",
    welcomeToSwasthLink: "SwasthLink కు స్వాగతం। డ్యాష్‌బోర్డ్‌కు రీడైరెక్ట్ చేస్తున్నాం...",
    
    // Dashboard
    todaysAppointments: "నేటి అపాయింట్‌మెంట్లు",
    pendingPrescriptions: "పెండింగ్ ప్రిస్క్రిప్షన్లు",
    newPatients: "కొత్త రోగులు",
    totalPatients: "మొత్తం రోగులు",
    quickActions: "త్వరిత చర్యలు",
    todaysPatients: "నేటి రోగులు",
    scheduleAppointment: "అపాయింట్‌మెంట్ షెడ్యూల్ చేయండి",
    createPrescription: "ఇ-ప్రిస్క్రిప్షన్ సృష్టించండి",
    recentActivity: "ఇటీవలి కార్యాచరణ",
    
    // Profile
    personalInformation: "వ్యక్తిగత సమాచారం",
    contactInformation: "సంప్రదింపు సమాచారం",
    professionalInformation: "వృత్తిపరమైన సమాచారం",
    email: "ఇమెయిల్",
    phone: "ఫోన్",
    address: "చిరునామా",
    specialty: "స్పెషాలిటీ",
    medicalLicense: "మెడికల్ లైసెన్స్",
    experience: "అనుభవం",
    clinicName: "క్లినిక్/హాస్పిటల్",
    editProfile: "ప్రొఫైల్ ఎడిట్ చేయండి",
    saveChanges: "మార్పులు సేవ్ చేయండి",
    cancel: "రద్దు చేయండి",
    
    // Common Actions
    save: "సేవ్ చేయండి",
    edit: "ఎడిట్ చేయండి",
    delete: "తొలగించండి",
    view: "చూడండి",
    add: "జోడించండి",
    update: "అప్‌డేట్ చేయండి",
    search: "వెతకండి",
    filter: "ఫిల్టర్",
    loading: "లోడ్ అవుతోంది...",
    
    // Status Messages
    profileUpdated: "ప్రొఫైల్ అప్‌డేట్ అయింది",
    profileUpdateSuccess: "మీ ప్రొఫైల్ విజయవంతంగా అప్‌డేట్ అయింది.",
    loginSuccessful: "లాగిన్ విజయవంతం!",
    welcomeBackToSwasthLink: "SwasthLink కు తిరిగి స్వాగతం"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem("doctorLanguage");
    return (savedLanguage as Language) || 'english';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("doctorLanguage", lang);
  };

  const t = (key: string): string => {
    const translationSet = translations[language];
    if (translationSet && translationSet[key as keyof typeof translationSet]) {
      return translationSet[key as keyof typeof translationSet];
    }
    return key;
  };

  useEffect(() => {
    // Listen for storage changes
    const handleStorageChange = () => {
      const savedLanguage = localStorage.getItem("doctorLanguage");
      if (savedLanguage && savedLanguage !== language) {
        setLanguageState(savedLanguage as Language);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [language]);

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