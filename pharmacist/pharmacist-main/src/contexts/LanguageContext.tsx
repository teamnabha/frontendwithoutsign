import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'te' | 'pa';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Login/Auth
    welcomeBack: "Welcome Back",
    createAccount: "Create Account",
    emailAddress: "Email Address",
    password: "Password",
    phoneNumber: "Phone Number",
    pharmacyName: "Pharmacy Name",
    address: "Address",
    licenseNumber: "License Number",
    preferredLanguage: "Preferred Language",
    signIn: "Sign In",
    alreadyHaveAccount: "Already have an account? Sign In",
    dontHaveAccount: "Don't have an account? Sign Up",
    
    // Dashboard
    dashboard: "Dashboard",
    searchMedicines: "Search medicines...",
    addNewMedicine: "Add New Medicine",
    medicineInventory: "Medicine Inventory",
    inStock: "In Stock",
    lowStock: "Low Stock",
    outOfStock: "Out of Stock",
    expiring: "Expiring",
    expires: "Expires",
    stock: "Stock",
    dosage: "Dosage",
    
    // Profile
    profile: "Profile",
    editProfile: "Edit Profile",
    saveChanges: "Save Changes",
    cancel: "Cancel",
    
    // Add Medicine
    addMedicine: "Add Medicine",
    medicineName: "Medicine Name",
    expiryDate: "Expiry Date",
    enterMedicineName: "Enter medicine name",
    enterDosage: "Enter dosage (e.g., 500mg)",
    enterStock: "Enter stock quantity",
    selectExpiryDate: "Select expiry date",
    addMedicineBtn: "Add Medicine",
    
    // Common
    notifications: "Notifications",
    logout: "Logout",
    backToDashboard: "Back to Dashboard",
    
    // Dashboard additional
    managePharma: "Manage your pharmacy stock efficiently",
    dosageLabel: "Dosage:",
    stockLabel: "Stock:",
    expiresLabel: "Expires:",
    enterUpdatedMeds: "Enter updated number of medicines",
    quantityToAdd: "Quantity to add",
    refillStock: "Refill Stock",
    lowStockAlert: "Low Stock Alert",
    noMedicinesFound: "No medicines found",
    tryAdjustingSearch: "Try adjusting your search terms",
    
    // Profile additional
    profileSettings: "Profile Settings",
    pharmacyProfile: "Pharmacy Profile",
    managePharmaInfo: "Manage your pharmacy information",
    accountInfo: "Account Information",
    accountStatus: "Account Status:",
    active: "Active",
    memberSince: "Member Since:",
    lastLogin: "Last Login:",
    today: "Today",
    plan: "Plan:",
    professional: "Professional",
    
    // Add Medicine additional
    addNewMed: "Add New Medicine",
    enterMedDetails: "Enter medicine details to add to inventory",
    enterMedName: "Enter medicine name (e.g., Paracetamol 500mg)",
    enterDosageExample: "Enter dosage (e.g., 500mg, 250ml)",
    stockQuantity: "Stock Quantity",
    enterUnits: "Enter number of units",
    toInventory: " to Inventory",
    fillAllFields: "Please fill in all fields to add the medicine",
    
    // Notifications
    markAllRead: "Mark All Read",
    noNotifications: "No notifications",
    allCaughtUp: "You're all caught up!",
    newBadge: "NEW",
    markAsRead: "Mark as Read",
    viewMedicine: "View Medicine",
    lowStockAlertTitle: "Low Stock Alert",
    expiryWarning: "Expiry Warning",
    criticalStock: "Critical Stock Level",
    stockUpdated: "Stock Updated",
    systemUpdate: "System Update",
    related: "Related:",
    
    // 404 Page
    pageNotFound: "Oops! Page not found",
    returnHome: "Return to Home",
    
    // Medicine names
    paracetamol500mg: "Paracetamol 500mg",
    amoxicillin250mg: "Amoxicillin 250mg", 
    ibuprofen400mg: "Ibuprofen 400mg",
    cetirizine10mg: "Cetirizine 10mg",
    
    // Time expressions
    hoursAgo: "hours ago",
    dayAgo: "day ago", 
    daysAgo: "days ago",
    units: "units",
    
    // Profile names
    drTitle: "Dr.",
    
    // Login placeholders
    enterEmailPlaceholder: "Enter your email",
    enterPasswordPlaceholder: "Enter your password", 
    enterPhonePlaceholder: "Enter phone number",
    enterPharmacyNamePlaceholder: "Enter pharmacy name",
    enterPharmacyAddressPlaceholder: "Enter pharmacy address", 
    enterLicenseNumberPlaceholder: "Enter license number",
    selectLanguagePlaceholder: "Select your language",
    
    // Default profile values
    defaultPharmacyName: "MediCare Pharmacy",
    defaultAddress: "123 Health Street",
    defaultPhone: "+1234567890", 
    defaultLicense: "PH123456",
    defaultMemberSince: "January 2024",
    
    // System messages
    systemUpdateMessage: "MediTrack system has been updated with new features",
    
    // Common messages
    successfullyAdded: "Successfully added",
    of: "of",
    
    // Notification templates
    isRunningLow: "is running low",
    remaining: "remaining",
    expiresIn: "expires in",
    days: "days",
    hasReachedCritical: "has reached critical stock level"
  },
  
  hi: {
    // Login/Auth
    welcomeBack: "वापस स्वागत है",
    createAccount: "खाता बनाएं",
    emailAddress: "ईमेल पता",
    password: "पासवर्ड",
    phoneNumber: "फोन नंबर",
    pharmacyName: "फार्मेसी का नाम",
    address: "पता",
    licenseNumber: "लाइसेंस नंबर",
    preferredLanguage: "पसंदीदा भाषा",
    signIn: "साइन इन करें",
    alreadyHaveAccount: "पहले से खाता है? साइन इन करें",
    dontHaveAccount: "खाता नहीं है? साइन अप करें",
    
    // Dashboard
    dashboard: "डैशबोर्ड",
    searchMedicines: "दवाइयां खोजें...",
    addNewMedicine: "नई दवा जोड़ें",
    medicineInventory: "दवा इन्वेंट्री",
    inStock: "स्टॉक में",
    lowStock: "कम स्टॉक",
    outOfStock: "स्टॉक खत्म",
    expiring: "समाप्त हो रही",
    expires: "समाप्त होती है",
    stock: "स्टॉक",
    dosage: "खुराक",
    
    // Profile
    profile: "प्रोफाइल",
    editProfile: "प्रोफाइल संपादित करें",
    saveChanges: "परिवर्तन सहेजें",
    cancel: "रद्द करें",
    
    // Add Medicine
    addMedicine: "दवा जोड़ें",
    medicineName: "दवा का नाम",
    expiryDate: "समाप्ति दिनांक",
    enterMedicineName: "दवा का नाम दर्ज करें",
    enterDosage: "खुराक दर्ज करें (जैसे 500mg)",
    enterStock: "स्टॉक मात्रा दर्ज करें",
    selectExpiryDate: "समाप्ति दिनांक चुनें",
    addMedicineBtn: "दवा जोड़ें",
    
    // Common
    notifications: "सूचनाएं",
    logout: "लॉग आउट",
    backToDashboard: "डैशबोर्ड पर वापस",
    
    // Dashboard additional
    managePharma: "अपनी फार्मेसी स्टॉक को कुशलतापूर्वक प्रबंधित करें",
    dosageLabel: "खुराक:",
    stockLabel: "स्टॉक:",
    expiresLabel: "समाप्त होती है:",
    enterUpdatedMeds: "दवाओं की अपडेट संख्या दर्ज करें",
    quantityToAdd: "जोड़ने की मात्रा",
    refillStock: "स्टॉक भरें",
    lowStockAlert: "कम स्टॉक अलर्ट",
    noMedicinesFound: "कोई दवाएं नहीं मिलीं",
    tryAdjustingSearch: "अपनी खोज शर्तों को समायोजित करने का प्रयास करें",
    
    // Profile additional
    profileSettings: "प्रोफाइल सेटिंग्स",
    pharmacyProfile: "फार्मेसी प्रोफाइल",
    managePharmaInfo: "अपनी फार्मेसी जानकारी प्रबंधित करें",
    accountInfo: "खाता जानकारी",
    accountStatus: "खाता स्थिति:",
    active: "सक्रिय",
    memberSince: "सदस्य बने:",
    lastLogin: "अंतिम लॉगिन:",
    today: "आज",
    plan: "योजना:",
    professional: "व्यावसायिक",
    
    // Add Medicine additional
    addNewMed: "नई दवा जोड़ें",
    enterMedDetails: "इन्वेंट्री में जोड़ने के लिए दवा विवरण दर्ज करें",
    enterMedName: "दवा का नाम दर्ज करें (जैसे पैरासिटामोल 500mg)",
    enterDosageExample: "खुराक दर्ज करें (जैसे 500mg, 250ml)",
    stockQuantity: "स्टॉक मात्रा",
    enterUnits: "यूनिट्स की संख्या दर्ज करें",
    toInventory: " इन्वेंट्री में",
    fillAllFields: "दवा जोड़ने के लिए कृपया सभी फ़ील्ड भरें",
    
    // Notifications
    markAllRead: "सभी को पढ़ा हुआ चिह्नित करें",
    noNotifications: "कोई सूचना नहीं",
    allCaughtUp: "आप सभी के साथ हैं!",
    newBadge: "नया",
    markAsRead: "पढ़ा हुआ चिह्नित करें",
    viewMedicine: "दवा देखें",
    lowStockAlertTitle: "कम स्टॉक अलर्ट",
    expiryWarning: "समाप्ति चेतावनी",
    criticalStock: "महत्वपूर्ण स्टॉक स्तर",
    stockUpdated: "स्टॉक अपडेट किया गया",
    systemUpdate: "सिस्टम अपडेट",
    related: "संबंधित:",
    
    // 404 Page
    pageNotFound: "ओह! पेज नहीं मिला",
    returnHome: "होम पर वापस जाएं",
    
    // Medicine names
    paracetamol500mg: "पैरासिटामोल 500mg",
    amoxicillin250mg: "एमोक्सिसिलिन 250mg",
    ibuprofen400mg: "इबुप्रोफेन 400mg", 
    cetirizine10mg: "सेटिरिज़ाइन 10mg",
    
    // Time expressions
    hoursAgo: "घंटे पहले",
    dayAgo: "दिन पहले",
    daysAgo: "दिन पहले", 
    units: "यूनिट्स",
    
    // Profile names
    drTitle: "डॉ.",
    
    // Login placeholders
    enterEmailPlaceholder: "अपना ईमेल दर्ज करें",
    enterPasswordPlaceholder: "अपना पासवर्ड दर्ज करें",
    enterPhonePlaceholder: "फोन नंबर दर्ज करें", 
    enterPharmacyNamePlaceholder: "फार्मेसी का नाम दर्ज करें",
    enterPharmacyAddressPlaceholder: "फार्मेसी का पता दर्ज करें",
    enterLicenseNumberPlaceholder: "लाइसेंस नंबर दर्ज करें",
    selectLanguagePlaceholder: "अपनी भाषा चुनें",
    
    // Default profile values
    defaultPharmacyName: "मेडिकेयर फार्मेसी",
    defaultAddress: "123 हेल्थ स्ट्रीट",
    defaultPhone: "+1234567890",
    defaultLicense: "PH123456", 
    defaultMemberSince: "जनवरी 2024",
    
    // System messages
    systemUpdateMessage: "MediTrack सिस्टम को नई सुविधाओं के साथ अपडेट किया गया है",
    
    // Common messages
    successfullyAdded: "सफलतापूर्वक जोड़ा गया",
    of: "का",
    
    // Notification templates
    isRunningLow: "कम चल रहा है",
    remaining: "बचे हुए",
    expiresIn: "में समाप्त होती है",
    days: "दिन",
    hasReachedCritical: "महत्वपूर्ण स्टॉक स्तर तक पहुंच गया है"
  },
  
  te: {
    // Login/Auth
    welcomeBack: "తిరిగి స్వాగతం",
    createAccount: "ఖాతా సృష్టించండి",
    emailAddress: "ఇమెయిల్ చిరునామా",
    password: "పాస్‌వర్డ్",
    phoneNumber: "ఫోన్ నంబర్",
    pharmacyName: "ఫార్మసీ పేరు",
    address: "చిరునామా",
    licenseNumber: "లైసెన్స్ నంబర్",
    preferredLanguage: "ప్రాధాన్య భాష",
    signIn: "సైన్ ఇన్",
    alreadyHaveAccount: "ఇప్పటికే ఖాతా ఉందా? సైన్ ఇన్",
    dontHaveAccount: "ఖాతా లేదా? సైన్ అప్",
    
    // Dashboard
    dashboard: "డాష్‌బోర్డ్",
    searchMedicines: "మందులను వెతకండి...",
    addNewMedicine: "కొత్త మందు జోడించండి",
    medicineInventory: "మందుల జాబితా",
    inStock: "స్టాక్‌లో ఉంది",
    lowStock: "తక్కువ స్టాక్",
    outOfStock: "స్టాక్ అయిపోయింది",
    expiring: "గడువు అవుతోంది",
    expires: "గడువు అవుతుంది",
    stock: "స్టాక్",
    dosage: "మోతాదు",
    
    // Profile
    profile: "ప్రొఫైల్",
    editProfile: "ప్రొఫైల్ సవరించండి",
    saveChanges: "మార్పులను సేవ్ చేయండి",
    cancel: "రద్దు చేయండి",
    
    // Add Medicine
    addMedicine: "మందు జోడించండి",
    medicineName: "మందు పేరు",
    expiryDate: "గడువు తేదీ",
    enterMedicineName: "మందు పేరు నమోదు చేయండి",
    enterDosage: "మోతాదు నమోదు చేయండి (ఉదా: 500mg)",
    enterStock: "స్టాక్ పరిమాణం నమోదు చేయండి",
    selectExpiryDate: "గడువు తేదీని ఎంచుకోండి",
    addMedicineBtn: "మందు జోడించండి",
    
    // Common
    notifications: "నోటిఫికేషన్లు",
    logout: "లాగ్ అవుట్",
    backToDashboard: "డాష్‌బోర్డ్‌కు తిరిగి",
    
    // Dashboard additional
    managePharma: "మీ ఫార్మసీ స్టాక్‌ను సమర్థవంతంగా నిర్వహించండి",
    dosageLabel: "మోతాదు:",
    stockLabel: "స్టాక్:",
    expiresLabel: "గడువు అవుతుంది:",
    enterUpdatedMeds: "మందుల అప్‌డేట్ సంఖ్యను నమోదు చేయండి",
    quantityToAdd: "జోడించాల్సిన పరిమాణం",
    refillStock: "స్టాక్ రీఫిల్ చేయండి",
    lowStockAlert: "తక్కువ స్టాక్ అలర్ట్",
    noMedicinesFound: "మందులు కనుగొనబడలేదు",
    tryAdjustingSearch: "మీ శోధన నిబంధనలను సర్దుబాటు చేయడానికి ప్రయత్నించండి",
    
    // Profile additional
    profileSettings: "ప్రొఫైల్ సెట్టింగ్‌లు",
    pharmacyProfile: "ఫార్మసీ ప్రొఫైల్",
    managePharmaInfo: "మీ ఫార్మసీ సమాచారాన్ని నిర్వహించండి",
    accountInfo: "ఖాతా సమాచారం",
    accountStatus: "ఖాతా స్థితి:",
    active: "చురుకుగా",
    memberSince: "సభ్యుడు అయినప్పటి నుండి:",
    lastLogin: "చివరి లాగిన్:",
    today: "ఈరోజు",
    plan: "ప్లాన్:",
    professional: "వృత్తిపరమైన",
    
    // Add Medicine additional
    addNewMed: "కొత్త మందు జోడించండి",
    enterMedDetails: "ఇన్వెంటరీకి జోడింचడానికి మందు వివరాలను నమోదు చేయండి",
    enterMedName: "మందు పేరు నమోదు చేయండి (ఉదా: పారాసిటమాల్ 500mg)",
    enterDosageExample: "మోతాదు నమోదు చేయండి (ఉదా: 500mg, 250ml)",
    stockQuantity: "స్టాక్ పరిమాణం",
    enterUnits: "యూనిట్ల సంఖ్యను నమోదు చేయండి",
    toInventory: " ఇన్వెంటరీకి",
    fillAllFields: "మందు జోడించడానికి దయచేసి అన్ని ఫీల్డ్‌లను పూరించండి",
    
    // Notifications
    markAllRead: "అన్నింటినీ చదివినట్లు గుర్తించండి",
    noNotifications: "నోటిఫికేషన్లు లేవు",
    allCaughtUp: "మీరు అన్నింటితో అప్‌డేట్‌గా ఉన్నారు!",
    newBadge: "కొత్తది",
    markAsRead: "చదివినట్లు గుర్తించండి",
    viewMedicine: "మందు చూడండి",
    lowStockAlertTitle: "తక్కువ స్టాక్ అలర్ట్",
    expiryWarning: "గడువు హెచ్చరిక",
    criticalStock: "క్రిటికల్ స్టాక్ స్థాయి",
    stockUpdated: "స్టాక్ అప్‌డేట్ చేయబడింది",
    systemUpdate: "సిస్టమ్ అప్‌డేట్",
    related: "సంబంధిత:",
    
    // 404 Page
    pageNotFound: "ఓహ్! పేజీ కనుగొనబడలేదు",
    returnHome: "హోమ్‌కు తిరిగి వెళ్లండి",
    
    // Medicine names
    paracetamol500mg: "పారాసిటమాల్ 500mg",
    amoxicillin250mg: "అమోక్సిసిలిన్ 250mg",
    ibuprofen400mg: "ఇబుప్రోఫెన్ 400mg",
    cetirizine10mg: "సెటిరిజైన్ 10mg",
    
    // Time expressions  
    hoursAgo: "గంటల క్రితం",
    dayAgo: "రోజు క్రితం",
    daysAgo: "రోజుల క్రితం",
    units: "యూనిట్లు",
    
    // Profile names
    drTitle: "డాక్టర్",
    
    // Login placeholders
    enterEmailPlaceholder: "మీ ఇమెయిల్ నమోదు చేయండి",
    enterPasswordPlaceholder: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
    enterPhonePlaceholder: "ఫోన్ నంబర్ నమోదు చేయండి",
    enterPharmacyNamePlaceholder: "ఫార్మసీ పేరు నమోదు చేయండి", 
    enterPharmacyAddressPlaceholder: "ఫార్మసీ చిరునామా నమోదు చేయండి",
    enterLicenseNumberPlaceholder: "లైసెన్స్ నంబర్ నమోదు చేయండి",
    selectLanguagePlaceholder: "మీ భాషను ఎంచుకోండి",
    
    // Default profile values
    defaultPharmacyName: "మెడికేర్ ఫార్మసీ", 
    defaultAddress: "123 హెల్త్ స్ట్రీట్",
    defaultPhone: "+1234567890",
    defaultLicense: "PH123456",
    defaultMemberSince: "జనవరి 2024",
    
    // System messages
    systemUpdateMessage: "MediTrack సిస్టమ్ కొత్త ఫీచర్లతో అప్‌డేట్ చేయబడింది",
    
    // Common messages
    successfullyAdded: "విజయవంతంగా జోడించబడింది",
    of: "యొక్క",
    
    // Notification templates
    isRunningLow: "తక్కువగా నడుస్తోంది",
    remaining: "మిగిలి ఉంది",
    expiresIn: "లో గడువు అవుతుంది",
    days: "రోజులు",
    hasReachedCritical: "క్రిటికల్ స్టాక్ స్థాయికి చేరుకుంది"
  },
  
  pa: {
    // Login/Auth
    welcomeBack: "ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ",
    createAccount: "ਖਾਤਾ ਬਣਾਓ",
    emailAddress: "ਈਮੇਲ ਪਤਾ",
    password: "ਪਾਸਵਰਡ",
    phoneNumber: "ਫੋਨ ਨੰਬਰ",
    pharmacyName: "ਫਾਰਮੇਸੀ ਦਾ ਨਾਮ",
    address: "ਪਤਾ",
    licenseNumber: "ਲਾਇਸੈਂਸ ਨੰਬਰ",
    preferredLanguage: "ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ",
    signIn: "ਸਾਈਨ ਇਨ ਕਰੋ",
    alreadyHaveAccount: "ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ? ਸਾਈਨ ਇਨ ਕਰੋ",
    dontHaveAccount: "ਖਾਤਾ ਨਹੀਂ ਹੈ? ਸਾਈਨ ਅੱਪ ਕਰੋ",
    
    // Dashboard
    dashboard: "ਡੈਸ਼ਬੋਰਡ",
    searchMedicines: "ਦਵਾਈਆਂ ਖੋਜੋ...",
    addNewMedicine: "ਨਵੀਂ ਦਵਾਈ ਸ਼ਾਮਲ ਕਰੋ",
    medicineInventory: "ਦਵਾਈਆਂ ਦੀ ਸੂਚੀ",
    inStock: "ਸਟਾਕ ਵਿੱਚ",
    lowStock: "ਘੱਟ ਸਟਾਕ",
    outOfStock: "ਸਟਾਕ ਖਤਮ",
    expiring: "ਮਿਆਦ ਪੁੱਗਣ ਵਾਲੀ",
    expires: "ਮਿਆਦ ਪੁੱਗਦੀ ਹੈ",
    stock: "ਸਟਾਕ",
    dosage: "ਖੁਰਾਕ",
    
    // Profile
    profile: "ਪ੍ਰੋਫਾਈਲ",
    editProfile: "ਪ੍ਰੋਫਾਈਲ ਸੰਪਾਦਿਤ ਕਰੋ",
    saveChanges: "ਤਬਦੀਲੀਆਂ ਸੇਵ ਕਰੋ",
    cancel: "ਰੱਦ ਕਰੋ",
    
    // Add Medicine
    addMedicine: "ਦਵਾਈ ਸ਼ਾਮਲ ਕਰੋ",
    medicineName: "ਦਵਾਈ ਦਾ ਨਾਮ",
    expiryDate: "ਮਿਆਦ ਦੀ ਤਾਰੀਖ",
    enterMedicineName: "ਦਵਾਈ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ",
    enterDosage: "ਖੁਰਾਕ ਦਰਜ ਕਰੋ (ਜਿਵੇਂ 500mg)",
    enterStock: "ਸਟਾਕ ਦੀ ਮਾਤਰਾ ਦਰਜ ਕਰੋ",
    selectExpiryDate: "ਮਿਆਦ ਦੀ ਤਾਰੀਖ ਚੁਣੋ",
    addMedicineBtn: "ਦਵਾਈ ਸ਼ਾਮਲ ਕਰੋ",
    
    // Common
    notifications: "ਸੂਚਨਾਵਾਂ",
    logout: "ਲਾਗ ਆਉਟ",
    backToDashboard: "ਡੈਸ਼ਬੋਰਡ ਤੇ ਵਾਪਸ",
    
    // Dashboard additional
    managePharma: "ਆਪਣੇ ਫਾਰਮੇਸੀ ਸਟਾਕ ਨੂੰ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਢੰਗ ਨਾਲ ਪ੍ਰਬੰਧਿਤ ਕਰੋ",
    dosageLabel: "ਖੁਰਾਕ:",
    stockLabel: "ਸਟਾਕ:",
    expiresLabel: "ਮਿਆਦ ਪੁੱਗਦੀ ਹੈ:",
    enterUpdatedMeds: "ਦਵਾਈਆਂ ਦੀ ਅਪਡੇਟ ਸੰਖਿਆ ਦਰਜ ਕਰੋ",
    quantityToAdd: "ਸ਼ਾਮਲ ਕਰਨ ਲਈ ਮਾਤਰਾ",
    refillStock: "ਸਟਾਕ ਰੀਫਿਲ ਕਰੋ",
    lowStockAlert: "ਘੱਟ ਸਟਾਕ ਅਲਰਟ",
    noMedicinesFound: "ਕੋਈ ਦਵਾਈਆਂ ਨਹੀਂ ਮਿਲੀਆਂ",
    tryAdjustingSearch: "ਆਪਣੇ ਖੋਜ ਸ਼ਬਦਾਂ ਨੂੰ ਠੀਕ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
    
    // Profile additional
    profileSettings: "ਪ੍ਰੋਫਾਈਲ ਸੈਟਿੰਗਜ਼",
    pharmacyProfile: "ਫਾਰਮੇਸੀ ਪ੍ਰੋਫਾਈਲ",
    managePharmaInfo: "ਆਪਣੀ ਫਾਰਮੇਸੀ ਜਾਣਕਾਰੀ ਨੂੰ ਪ੍ਰਬੰਧਿਤ ਕਰੋ",
    accountInfo: "ਖਾਤਾ ਜਾਣਕਾਰੀ",
    accountStatus: "ਖਾਤਾ ਸਥਿਤੀ:",
    active: "ਸਰਗਰਮ",
    memberSince: "ਸਦੱਸ ਬਣਿਆ:",
    lastLogin: "ਅਖੀਰੀ ਲਾਗਿਨ:",
    today: "ਅੱਜ",
    plan: "ਯੋਜਨਾ:",
    professional: "ਪੇਸ਼ੇਵਰ",
    
    // Add Medicine additional
    addNewMed: "ਨਵੀਂ ਦਵਾਈ ਸ਼ਾਮਲ ਕਰੋ",
    enterMedDetails: "ਇਨਵੈਂਟਰੀ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰਨ ਲਈ ਦਵਾਈ ਦੇ ਵੇਰਵੇ ਦਰਜ ਕਰੋ",
    enterMedName: "ਦਵਾਈ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ (ਜਿਵੇਂ ਪੈਰਾਸਿਟਾਮੋਲ 500mg)",
    enterDosageExample: "ਖੁਰਾਕ ਦਰਜ ਕਰੋ (ਜਿਵੇਂ 500mg, 250ml)",
    stockQuantity: "ਸਟਾਕ ਮਾਤਰਾ",
    enterUnits: "ਯੂਨਿਟਾਂ ਦੀ ਸੰਖਿਆ ਦਰਜ ਕਰੋ",
    toInventory: " ਇਨਵੈਂਟਰੀ ਵਿੱਚ",
    fillAllFields: "ਦਵਾਈ ਸ਼ਾਮਲ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਖੇਤਰ ਭਰੋ",
    
    // Notifications
    markAllRead: "ਸਭ ਨੂੰ ਪੜ੍ਹਿਆ ਚਿੰਨ੍ਹਿਤ ਕਰੋ",
    noNotifications: "ਕੋਈ ਸੂਚਨਾਵਾਂ ਨਹੀਂ",
    allCaughtUp: "ਤੁਸੀਂ ਸਭ ਦੇ ਨਾਲ ਅਪਡੇਟ ਹੋ!",
    newBadge: "ਨਵਾਂ",
    markAsRead: "ਪੜ੍ਹਿਆ ਚਿੰਨ੍ਹਿਤ ਕਰੋ",
    viewMedicine: "ਦਵਾਈ ਦੇਖੋ",
    lowStockAlertTitle: "ਘੱਟ ਸਟਾਕ ਅਲਰਟ",
    expiryWarning: "ਮਿਆਦ ਦੀ ਚੇਤਾਵਨੀ",
    criticalStock: "ਨਾਜ਼ੁਕ ਸਟਾਕ ਪੱਧਰ",
    stockUpdated: "ਸਟਾਕ ਅਪਡੇਟ ਕੀਤਾ ਗਿਆ",
    systemUpdate: "ਸਿਸਟਮ ਅਪਡੇਟ",
    related: "ਸੰਬੰਧਿਤ:",
    
    // 404 Page
    pageNotFound: "ਓਹ! ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ",
    returnHome: "ਘਰ ਵਾਪਸ ਜਾਓ",
    
    // Medicine names
    paracetamol500mg: "ਪੈਰਾਸਿਟਾਮੋਲ 500mg",
    amoxicillin250mg: "ਅਮੋਕਸਿਸਿਲਿਨ 250mg",
    ibuprofen400mg: "ਇਬੁਪ੍ਰੋਫੇਨ 400mg",
    cetirizine10mg: "ਸੈਟੀਰਿਜ਼ਾਈਨ 10mg",
    
    // Time expressions
    hoursAgo: "ਘੰਟੇ ਪਹਿਲਾਂ",
    dayAgo: "ਦਿਨ ਪਹਿਲਾਂ", 
    daysAgo: "ਦਿਨ ਪਹਿਲਾਂ",
    units: "ਯੂਨਿਟਸ",
    
    // Profile names
    drTitle: "ਡਾ.",
    
    // Login placeholders
    enterEmailPlaceholder: "ਆਪਣਾ ਈਮੇਲ ਦਰਜ ਕਰੋ",
    enterPasswordPlaceholder: "ਆਪਣਾ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ",
    enterPhonePlaceholder: "ਫੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ",
    enterPharmacyNamePlaceholder: "ਫਾਰਮੇਸੀ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ",
    enterPharmacyAddressPlaceholder: "ਫਾਰਮੇਸੀ ਦਾ ਪਤਾ ਦਰਜ ਕਰੋ", 
    enterLicenseNumberPlaceholder: "ਲਾਇਸੈਂਸ ਨੰਬਰ ਦਰਜ ਕਰੋ",
    selectLanguagePlaceholder: "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    
    // Default profile values  
    defaultPharmacyName: "ਮੈਡੀਕੇਅਰ ਫਾਰਮੇਸੀ",
    defaultAddress: "123 ਹੈਲਥ ਸਟਰੀਟ", 
    defaultPhone: "+1234567890",
    defaultLicense: "PH123456",
    defaultMemberSince: "ਜਨਵਰੀ 2024",
    
    // System messages
    systemUpdateMessage: "MediTrack ਸਿਸਟਮ ਨੂੰ ਨਵੀਂ ਸੁਵਿਧਾਵਾਂ ਨਾਲ ਅਪਡੇਟ ਕੀਤਾ ਗਿਆ ਹੈ",
    
    // Common messages
    successfullyAdded: "ਸਫਲਤਾਪੂਰਵਕ ਸ਼ਾਮਲ ਕੀਤਾ ਗਿਆ",
    of: "ਦਾ",
    
    // Notification templates
    isRunningLow: "ਘੱਟ ਚੱਲ ਰਿਹਾ ਹੈ",
    remaining: "ਬਾਕੀ",
    expiresIn: "ਵਿੱਚ ਮਿਆਦ ਪੁੱਗਦੀ ਹੈ",
    days: "ਦਿਨ",
    hasReachedCritical: "ਨਾਜ਼ੁਕ ਸਟਾਕ ਪੱਧਰ ਤੱਕ ਪਹੁੰਚ ਗਿਆ ਹੈ"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const userProfile = localStorage.getItem("userProfile");
    if (userProfile) {
      const profile = JSON.parse(userProfile);
      return profile.language || 'en';
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    
    // Update localStorage
    const userProfile = localStorage.getItem("userProfile");
    if (userProfile) {
      const profile = JSON.parse(userProfile);
      profile.language = lang;
      localStorage.setItem("userProfile", JSON.stringify(profile));
    }
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  useEffect(() => {
    // Listen for storage changes
    const handleStorageChange = () => {
      const userProfile = localStorage.getItem("userProfile");
      if (userProfile) {
        const profile = JSON.parse(userProfile);
        if (profile.language && profile.language !== language && (profile.language === 'en' || profile.language === 'hi' || profile.language === 'pa' || profile.language === 'te')) {
          setLanguageState(profile.language as Language);
        }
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