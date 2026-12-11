import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ArrowLeft, CheckCircle, AlertTriangle, Stethoscope, Plus, X, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { VoiceInput } from "@/components/VoiceInput";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { SymptomLanguageSelector } from "@/components/SymptomLanguageSelector";
import { detectSymptomFromVoice, getSymptomTranslation } from "@/lib/symptomTranslations";

// Symptoms with translations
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

// Enhanced condition database with more comprehensive mappings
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
  "migraine": {
    name: "Migraine",
    symptoms: ["headache", "nausea", "fatigue"],
    description: "Severe headache often accompanied by nausea and sensitivity to light",
    severity: "medium"
  },
  "viral-infection": {
    name: "Viral Infection",
    symptoms: ["fever", "body-pain", "fatigue"],
    description: "General viral infection affecting the immune system",
    severity: "low"
  },
  "food-poisoning": {
    name: "Food Poisoning",
    symptoms: ["stomach-pain", "nausea", "fatigue"],
    description: "Illness caused by consuming contaminated food or beverages",
    severity: "medium"
  }
};

type Screen = "landing" | "symptoms" | "results";

export default function AISymptomChecker() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptoms, setCustomSymptoms] = useState<string[]>([]);
  const [customSymptomInput, setCustomSymptomInput] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [voiceDetectedSymptoms, setVoiceDetectedSymptoms] = useState<string[]>([]);
  const { t, language } = useLanguage();
  const { isPlaying, speak, stop, isSupported: ttsSupported } = useTextToSpeech();

  const handleLanguageChange = () => {
    // Language change is now handled globally, no need for local refresh
  };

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
    console.log('Voice input received:', text);
    
    // Detect symptoms from voice input
    const detectedSymptoms = detectSymptomFromVoice(text, language as any);
    console.log('Detected symptoms:', detectedSymptoms);
    
    if (detectedSymptoms.length > 0) {
      // Add detected symptoms to selected symptoms (avoid duplicates)
      setSelectedSymptoms(prev => {
        const newSymptoms = detectedSymptoms.filter(symptom => !prev.includes(symptom));
        return [...prev, ...newSymptoms];
      });
      
      // Track voice detected symptoms for user feedback
      setVoiceDetectedSymptoms(prev => [...prev, ...detectedSymptoms]);
      
      // Show success message
      const symptomNames = detectedSymptoms.map(id => {
        const symptom = symptoms.find(s => s.id === id);
        return getSymptomTranslation(`symptoms.${id}.label`, language as any) || symptom?.label || id;
      }).join(', ');
      
      // You could add a toast notification here
      console.log(`Added symptoms: ${symptomNames}`);
    } else {
      // If no symptoms detected, add as custom symptom
      setCustomSymptomInput(text);
    }
  };

  const analyzeSymptoms = () => {
    const matches = Object.entries(conditionDatabase).map(([key, condition]) => {
      const predefinedMatches = condition.symptoms.filter(symptom => 
        selectedSymptoms.includes(symptom)
      ).length;

      let customMatches = 0;
      customSymptoms.forEach(customSymptom => {
        const lowerCustom = customSymptom.toLowerCase();
        if (condition.description.toLowerCase().includes(lowerCustom)) {
          customMatches += 0.5;
        }
      });

      const totalMatches = predefinedMatches + customMatches;
      const matchPercentage = (totalMatches / condition.symptoms.length) * 100;
      
      return {
        key,
        condition,
        matchPercentage,
        matchCount: Math.round(totalMatches * 10) / 10,
        predefinedMatches,
        customMatches: Math.round(customMatches * 10) / 10
      };
    }).filter(match => match.matchCount > 0)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return matches;
  };

  const renderLandingScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center text-white">
        <div className="space-y-6">
          <div className="flex items-center justify-center mb-4">
            <Stethoscope className="w-12 h-12 mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold">{t('aiSymptomChecker')}</h1>
          </div>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            {getSymptomTranslation('subtitle', language as any)}
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 max-w-md mx-auto">
            <div className="flex items-center text-yellow-200">
              <AlertTriangle className="w-5 h-5 mr-2" />
              <p className="text-sm">{getSymptomTranslation('disclaimer', language as any)}</p>
            </div>
          </div>
          
          <div className="mb-8">
            <SymptomLanguageSelector variant="buttons" className="mb-6" onLanguageChange={handleLanguageChange} />
          </div>
          
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 transition-transform text-lg px-8 py-6 shadow-lg"
            onClick={() => setCurrentScreen("symptoms")}
          >
            {getSymptomTranslation('startButton', language as any)}
          </Button>
        </div>
      </div>
    </div>
  );

  const renderSymptomsScreen = () => (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Button 
              variant="ghost" 
              onClick={() => setCurrentScreen("landing")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {getSymptomTranslation('back', language as any)}
            </Button>
            
            <SymptomLanguageSelector variant="select" onLanguageChange={handleLanguageChange} />
          </div>
          
          <h1 className="text-3xl font-bold text-foreground mb-2">{getSymptomTranslation('selectSymptoms', language as any)}</h1>
          <p className="text-muted-foreground">{getSymptomTranslation('selectSymptomsDesc', language as any)}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {symptoms.map((symptom) => {
            const isVoiceDetected = voiceDetectedSymptoms.includes(symptom.id);
            return (
              <Card key={symptom.id} className={`shadow-card hover:shadow-lg transition-shadow cursor-pointer ${
                isVoiceDetected ? 'ring-2 ring-primary ring-opacity-50 bg-primary/5' : ''
              }`}>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id={symptom.id}
                      checked={selectedSymptoms.includes(symptom.id)}
                      onCheckedChange={() => handleSymptomToggle(symptom.id)}
                    />
                    <div className="flex-1">
                      <label htmlFor={symptom.id} className="font-semibold text-card-foreground cursor-pointer flex items-center">
                        {getSymptomTranslation(`symptoms.${symptom.id}.label`, language as any) || symptom.label}
                        {isVoiceDetected && (
                          <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                            {getSymptomTranslation('voiceDetected', language as any)}
                          </span>
                        )}
                      </label>
                      <p className="text-sm text-muted-foreground mt-1">
                        {getSymptomTranslation(`symptoms.${symptom.id}.description`, language as any) || symptom.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Custom Symptoms Section */}
        <div className="mb-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{getSymptomTranslation('addCustomSymptom', language as any)}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCustomInput(!showCustomInput)}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  {getSymptomTranslation('addCustomSymptom', language as any)}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {showCustomInput && (
                  <div className="space-y-4 mb-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <p className="text-sm text-blue-800">
                        <strong>{getSymptomTranslation('voiceTip', language as any)}</strong> {getSymptomTranslation('voiceTipText', language as any)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder={getSymptomTranslation('customSymptomPlaceholder', language as any)}
                        value={customSymptomInput}
                        onChange={(e) => setCustomSymptomInput(e.target.value)}
                        className="flex-1"
                      />
                      <VoiceInput
                        onResult={handleVoiceResult}
                      />
                      <Button onClick={handleAddCustomSymptom} disabled={!customSymptomInput.trim()}>
                        {getSymptomTranslation('addSymptom', language as any)}
                      </Button>
                    </div>
                  </div>
              )}
              
              {customSymptoms.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">{getSymptomTranslation('customSymptoms', language as any)}</h4>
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
              className="bg-primary hover:bg-primary/90 transition-transform px-8"
            >
              {getSymptomTranslation('analyzeSymptoms', language as any)} ({selectedSymptoms.length + customSymptoms.length})
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  const renderResultsScreen = () => {
    const results = analyzeSymptoms();
    
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 space-y-4">
            <div className="flex items-center justify-between">
              <Button 
                variant="ghost" 
                onClick={() => setCurrentScreen("symptoms")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {getSymptomTranslation('back', language as any)}
              </Button>
              
              <SymptomLanguageSelector variant="select" onLanguageChange={handleLanguageChange} />
            </div>
            
            <h1 className="text-3xl font-bold text-foreground mb-2">{getSymptomTranslation('analysisResults', language as any)}</h1>
            <p className="text-muted-foreground">{getSymptomTranslation('analysisResultsDesc', language as any)}</p>
          </div>

          <div className="grid gap-4 mb-8">
            {results.length > 0 ? (
              results.map((result) => (
                <Card key={result.key} className="shadow-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2 text-primary" />
                        {getSymptomTranslation(`conditions.${result.key}.name`, language as any) || result.condition.name}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        {ttsSupported && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const conditionName = getSymptomTranslation(`conditions.${result.key}.name`, language as any) || result.condition.name;
                              const conditionDescription = getSymptomTranslation(`conditions.${result.key}.description`, language as any) || result.condition.description;
                              
                              // Construct language-appropriate text for TTS
                              let text = '';
                              if (language === 'hi') {
                                text = `${conditionName}। ${conditionDescription}। ${Math.round(result.matchPercentage)} प्रतिशत मैच।`;
                              } else if (language === 'te') {
                                text = `${conditionName}। ${conditionDescription}। ${Math.round(result.matchPercentage)} శాతం మ్యాచ్।`;
                              } else if (language === 'pa') {
                                text = `${conditionName}। ${conditionDescription}। ${Math.round(result.matchPercentage)} ਪ੍ਰਤੀਸ਼ਤ ਮੈਚ।`;
                              } else {
                                text = `${conditionName}. ${conditionDescription}. ${Math.round(result.matchPercentage)} percent match.`;
                              }
                              
                              // Add pauses for better clarity in non-English languages
                              if (language !== 'en') {
                                text = text.replace(/।/g, '। '); // Add space after devanagari full stop
                                text = text.replace(/\./g, '. '); // Add space after period
                              }
                              
                              console.log('TTS button clicked, text:', text, 'language:', language);
                              console.log('Current playing state:', isPlaying);
                              
                              if (isPlaying) {
                                console.log('Stopping speech');
                                stop();
                              } else {
                                console.log('Starting speech with proper language support');
                                speak(text);
                              }
                            }}
                            className="h-8 w-8 p-0"
                            title={isPlaying ? 'Stop reading' : 'Read result aloud'}
                          >
                            {isPlaying ? (
                              <VolumeX className="h-4 w-4" />
                            ) : (
                              <Volume2 className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                        {!ttsSupported && (
                          <span className="text-xs text-muted-foreground" title="Text-to-speech not available in this browser">
                            🔇
                          </span>
                        )}
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          result.condition.severity === 'high' ? 'bg-red-100 text-red-800' :
                          result.condition.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {Math.round(result.matchPercentage)}% {getSymptomTranslation('match', language as any)}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {getSymptomTranslation(`conditions.${result.key}.description`, language as any) || result.condition.description}
                    </p>
                    <div className="bg-accent/50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-accent-foreground">
                        {getSymptomTranslation('matchedSymptoms', language as any)}: {result.matchCount} {getSymptomTranslation('of', language as any)} {result.condition.symptoms.length}
                      </p>
                      {result.customMatches > 0 && (
                        <p className="text-xs text-accent-foreground/80 mt-1">
                          {getSymptomTranslation('includingCustomMatches', language as any)} {result.customMatches} {getSymptomTranslation('customSymptomMatches', language as any)}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="shadow-card">
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">{getSymptomTranslation('noResults', language as any)}</p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">{getSymptomTranslation('importantDisclaimer', language as any)}</h3>
                <p className="text-yellow-700 text-sm">
                  {getSymptomTranslation('disclaimerText', language as any)}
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
              {getSymptomTranslation('checkDifferentSymptoms', language as any)}
            </Button>
            <Button 
              onClick={() => {
                setSelectedSymptoms([]);
                setCustomSymptoms([]);
                setCurrentScreen("landing");
              }}
              className="bg-primary"
            >
              {getSymptomTranslation('startOver', language as any)}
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
}