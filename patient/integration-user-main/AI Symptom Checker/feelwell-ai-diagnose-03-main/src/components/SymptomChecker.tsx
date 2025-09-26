import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, CheckCircle, AlertTriangle, Stethoscope, Plus, X, Volume2, VolumeX } from "lucide-react";
import heroImage from "@/assets/medical-hero.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/lib/translations";
import { LanguageSelector } from "@/components/LanguageSelector";
import { VoiceInput } from "@/components/VoiceInput";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";

const symptoms = [
  { id: "fever", label: "Fever", description: "Body temperature above normal" },
  { id: "stomach-pain", label: "Stomach Pain", description: "Abdominal discomfort or pain" },
  { id: "cold", label: "Cold Symptoms", description: "Runny nose, congestion" },
  { id: "cough", label: "Cough", description: "Persistent coughing" },
  { id: "body-pain", label: "Body Aches", description: "General muscle or joint pain" },
  { id: "headache", label: "Headache", description: "Head or facial pain" },
  { id: "nausea", label: "Nausea", description: "Feeling of sickness or urge to vomit" },
  { id: "fatigue", label: "Fatigue", description: "Extreme tiredness or exhaustion" },
];

const conditionDatabase = {
  "common-cold": {
    name: "Common Cold",
    symptoms: ["cold", "cough", "headache", "fatigue"],
    description: "A viral infection affecting the upper respiratory tract",
    severity: "low"
  },
  "flu": {
    name: "Influenza (Flu)",
    symptoms: ["fever", "body-pain", "cough", "fatigue", "headache"],
    description: "A viral infection that affects the respiratory system",
    severity: "medium"
  },
  "gastroenteritis": {
    name: "Gastroenteritis",
    symptoms: ["stomach-pain", "nausea", "fever"],
    description: "Inflammation of the stomach and intestines",
    severity: "medium"
  },
  "viral-infection": {
    name: "Viral Infection",
    symptoms: ["fever", "body-pain", "fatigue"],
    description: "General viral infection affecting the immune system",
    severity: "low"
  }
};

type Screen = "landing" | "symptoms" | "results";

const SymptomChecker = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptoms, setCustomSymptoms] = useState<string[]>([]);
  const [customSymptomInput, setCustomSymptomInput] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const { language } = useLanguage();
  const { isPlaying, speak, stop, isSupported: ttsSupported } = useTextToSpeech({ language });

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const handleAddCustomSymptom = () => {
    if (customSymptomInput.trim()) {
      setCustomSymptoms(prev => [...prev, customSymptomInput.trim()]);
      setCustomSymptomInput("");
      setShowCustomInput(false);
    }
  };

  const handleRemoveCustomSymptom = (index: number) => {
    setCustomSymptoms(prev => prev.filter((_, i) => i !== index));
  };

  const handleVoiceResult = (text: string) => {
    setCustomSymptomInput(text);
  };

  const analyzeSymptoms = () => {
    // Multilingual symptom keywords
    const symptomKeywords: Record<string, Record<string, string[]>> = {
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
    };

    const currentLanguageKeywords = symptomKeywords[language] || symptomKeywords.en;

    const matches = Object.entries(conditionDatabase).map(([key, condition]) => {
      // Count predefined symptom matches
      const predefinedMatches = condition.symptoms.filter(symptom => 
        selectedSymptoms.includes(symptom)
      ).length;

      // Count custom symptom matches
      let customMatches = 0;
      customSymptoms.forEach(customSymptom => {
        const lowerCustom = customSymptom.toLowerCase();
        
        // Check if custom symptom matches any known symptom keywords
        Object.entries(currentLanguageKeywords).forEach(([knownSymptom, keywords]) => {
          if (condition.symptoms.includes(knownSymptom)) {
            const matches = keywords.some((keyword: string) => 
              lowerCustom.includes(keyword.toLowerCase()) || 
              keyword.toLowerCase().includes(lowerCustom)
            );
            if (matches) {
              customMatches += 0.8; // Weight custom matches slightly less than exact matches
            }
          }
        });

        // Also check against condition description for broader matching
        const conditionDesc = condition.description.toLowerCase();
        if (conditionDesc.includes(lowerCustom) || lowerCustom.length > 3 && conditionDesc.includes(lowerCustom.substring(0, lowerCustom.length - 1))) {
          customMatches += 0.5;
        }
      });

      const totalMatches = predefinedMatches + customMatches;
      const matchPercentage = (totalMatches / condition.symptoms.length) * 100;
      
      return {
        key,
        condition,
        matchPercentage,
        matchCount: Math.round(totalMatches * 10) / 10, // Round to 1 decimal
        predefinedMatches,
        customMatches: Math.round(customMatches * 10) / 10
      };
    }).filter(match => match.matchCount > 0)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return matches;
  };

  const renderLandingScreen = () => (
    <div className="min-h-screen bg-gradient-medical flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center text-white">
        <div className="mb-8">
          <img 
            src={heroImage} 
            alt={getTranslation(language, 'title')}
            className="mx-auto rounded-lg shadow-medical mb-8 max-w-2xl w-full"
          />
        </div>
        
        <div className="space-y-6">
          <div className="flex items-center justify-center mb-4">
            <Stethoscope className="w-12 h-12 mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold">{getTranslation(language, 'title')}</h1>
          </div>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            {getTranslation(language, 'subtitle')}
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 max-w-md mx-auto">
            <div className="flex items-center text-yellow-200">
              <AlertTriangle className="w-5 h-5 mr-2" />
              <p className="text-sm">{getTranslation(language, 'disclaimer')}</p>
            </div>
          </div>
          
          <div className="mb-8">
            <LanguageSelector variant="buttons" className="mb-6" />
          </div>
          
          <Button 
            size="lg" 
            className="bg-gradient-success hover:scale-105 transition-transform text-lg px-8 py-6 shadow-lg"
            onClick={() => setCurrentScreen("symptoms")}
          >
            {getTranslation(language, 'startButton')}
          </Button>
        </div>
      </div>
    </div>
  );

  const renderSymptomsScreen = () => (
    <div className="min-h-screen bg-gradient-subtle p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Button 
              variant="ghost" 
              onClick={() => setCurrentScreen("landing")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {getTranslation(language, 'back')}
            </Button>
            
            <LanguageSelector variant="select" />
          </div>
          
          <h1 className="text-3xl font-bold text-foreground mb-2">{getTranslation(language, 'selectSymptoms')}</h1>
          <p className="text-muted-foreground">{getTranslation(language, 'selectSymptomsDesc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {symptoms.map((symptom) => (
            <Card key={symptom.id} className="shadow-card hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id={symptom.id}
                    checked={selectedSymptoms.includes(symptom.id)}
                    onCheckedChange={() => handleSymptomToggle(symptom.id)}
                  />
                  <div className="flex-1">
                    <label htmlFor={symptom.id} className="font-semibold text-card-foreground cursor-pointer">
                      {getTranslation(language, `symptoms.${symptom.id}.label`)}
                    </label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {getTranslation(language, `symptoms.${symptom.id}.description`)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Symptoms Section */}
        <div className="mb-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{getTranslation(language, 'addCustomSymptom')}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCustomInput(!showCustomInput)}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  {getTranslation(language, 'addSymptom')}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {showCustomInput && (
                <div className="space-y-4 mb-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder={getTranslation(language, 'customSymptomPlaceholder')}
                      value={customSymptomInput}
                      onChange={(e) => setCustomSymptomInput(e.target.value)}
                      className="flex-1"
                    />
                    <VoiceInput
                      onResult={handleVoiceResult}
                    />
                    <Button onClick={handleAddCustomSymptom} disabled={!customSymptomInput.trim()}>
                      {getTranslation(language, 'addSymptom')}
                    </Button>
                  </div>
                </div>
              )}
              
              {customSymptoms.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">Custom Symptoms:</h4>
                  <div className="flex flex-wrap gap-2">
                    {customSymptoms.map((symptom, index) => (
                      <div key={index} className="flex items-center bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                        <span>{symptom}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-2 h-4 w-4 p-0"
                          onClick={() => handleRemoveCustomSymptom(index)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {(selectedSymptoms.length > 0 || customSymptoms.length > 0) && (
          <div className="text-center">
            <Button 
              size="lg" 
              onClick={() => setCurrentScreen("results")}
              className="bg-gradient-success hover:scale-105 transition-transform px-8"
            >
              {getTranslation(language, 'analyzeSymptoms')} ({selectedSymptoms.length + customSymptoms.length})
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  const renderResultsScreen = () => {
    const results = analyzeSymptoms();
    
    return (
      <div className="min-h-screen bg-gradient-subtle p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 space-y-4">
            <div className="flex items-center justify-between">
              <Button 
                variant="ghost" 
                onClick={() => setCurrentScreen("symptoms")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {getTranslation(language, 'backToSymptoms')}
              </Button>
              
              <LanguageSelector variant="select" />
            </div>
            
            <h1 className="text-3xl font-bold text-foreground mb-2">{getTranslation(language, 'analysisResults')}</h1>
            <p className="text-muted-foreground">{getTranslation(language, 'analysisResultsDesc')}</p>
          </div>

          <div className="grid gap-4 mb-8">
            {results.length > 0 ? (
              results.map((result) => (
                <Card key={result.key} className="shadow-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2 text-primary" />
                        {getTranslation(language, `conditions.${result.key}.name`)}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        {ttsSupported && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const conditionName = getTranslation(language, `conditions.${result.key}.name`);
                              const conditionDescription = getTranslation(language, `conditions.${result.key}.description`);
                              
                              // Construct text based on language - for Telugu and Punjabi, only read name and description
                              let text = '';
                              if (language === 'te' || language === 'pa') {
                                text = `${conditionName}. ${conditionDescription}.`;
                              } else {
                                // For English and Hindi, include match percentage
                                const matchText = getTranslation(language, 'match');
                                if (language === 'hi') {
                                  const percentText = getTranslation(language, 'percent');
                                  text = `${conditionName}. ${conditionDescription}. ${Math.round(result.matchPercentage)} ${percentText} ${matchText}.`;
                                } else {
                                  text = `${conditionName}. ${conditionDescription}. ${Math.round(result.matchPercentage)}% ${matchText}.`;
                                }
                              }
                              
                              if (isPlaying) {
                                stop();
                              } else {
                                speak(text);
                              }
                            }}
                            className="h-8 w-8 p-0"
                          >
                            {isPlaying ? (
                              <VolumeX className="h-4 w-4" />
                            ) : (
                              <Volume2 className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          result.condition.severity === 'high' ? 'bg-red-100 text-red-800' :
                          result.condition.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {Math.round(result.matchPercentage)}% {getTranslation(language, 'match')}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {getTranslation(language, `conditions.${result.key}.description`)}
                    </p>
                    <div className="bg-accent/50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-accent-foreground">
                        {getTranslation(language, 'matchedSymptoms')}: {result.matchCount} {getTranslation(language, 'of')} {result.condition.symptoms.length}
                      </p>
                      {result.customMatches > 0 && (
                        <p className="text-xs text-accent-foreground/80 mt-1">
                          Including {result.customMatches} custom symptom matches
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="shadow-card">
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">{getTranslation(language, 'noResults')}</p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">{getTranslation(language, 'importantDisclaimer')}</h3>
                <p className="text-yellow-700 text-sm">
                  {getTranslation(language, 'disclaimerText')}
                </p>
              </div>
            </div>
          </div>

          <div className="text-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => {
                setSelectedSymptoms([]);
                setCustomSymptoms([]);
                setCurrentScreen("symptoms");
              }}
            >
              {getTranslation(language, 'checkDifferentSymptoms')}
            </Button>
            <Button 
              onClick={() => {
                setSelectedSymptoms([]);
                setCustomSymptoms([]);
                setCurrentScreen("landing");
              }}
              className="bg-gradient-success"
            >
              {getTranslation(language, 'startOver')}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {currentScreen === "landing" && renderLandingScreen()}
      {currentScreen === "symptoms" && renderSymptomsScreen()}
      {currentScreen === "results" && renderResultsScreen()}
    </div>
  );
};

export default SymptomChecker;