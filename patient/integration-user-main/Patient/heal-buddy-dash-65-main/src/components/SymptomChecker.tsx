import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, CheckCircle, AlertTriangle, Stethoscope, Plus, X, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getSymptomTranslation } from "@/lib/symptomTranslations";
import { SymptomLanguageSelector } from "@/components/SymptomLanguageSelector";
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
  const { t } = useLanguage();
  const { isPlaying, speak, stop, isSupported: ttsSupported } = useTextToSpeech();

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
    const matches = Object.entries(conditionDatabase).map(([key, condition]) => {
      // Count predefined symptom matches
      const predefinedMatches = condition.symptoms.filter(symptom => 
        selectedSymptoms.includes(symptom)
      ).length;

      // Basic custom symptom matching (simplified for integration)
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
            <h1 className="text-4xl md:text-6xl font-bold">{getSymptomTranslation('title')}</h1>
          </div>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            {getSymptomTranslation('subtitle')}
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 max-w-md mx-auto">
            <div className="flex items-center text-yellow-200">
              <AlertTriangle className="w-5 h-5 mr-2" />
              <p className="text-sm">{getSymptomTranslation('disclaimer')}</p>
            </div>
          </div>
          
          <div className="mb-8">
            <SymptomLanguageSelector variant="buttons" className="mb-6" />
          </div>
          
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 transition-transform text-lg px-8 py-6 shadow-lg"
            onClick={() => setCurrentScreen("symptoms")}
          >
            {getSymptomTranslation('startButton')}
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
              {getSymptomTranslation('back')}
            </Button>
            
            <SymptomLanguageSelector variant="select" />
          </div>
          
          <h1 className="text-3xl font-bold text-foreground mb-2">{getSymptomTranslation('selectSymptoms')}</h1>
          <p className="text-muted-foreground">{getSymptomTranslation('selectSymptomsDesc')}</p>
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
                      {getSymptomTranslation(`symptoms.${symptom.id}.label`)}
                    </label>
                    <p className="text-sm text-muted-foreground mt-1">
                      {getSymptomTranslation(`symptoms.${symptom.id}.description`)}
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
                <span>{getSymptomTranslation('addCustomSymptom')}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCustomInput(!showCustomInput)}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  {getSymptomTranslation('addSymptom')}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {showCustomInput && (
                <div className="space-y-4 mb-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder={getSymptomTranslation('customSymptomPlaceholder')}
                      value={customSymptomInput}
                      onChange={(e) => setCustomSymptomInput(e.target.value)}
                      className="flex-1"
                    />
                    <VoiceInput
                      onResult={handleVoiceResult}
                    />
                    <Button onClick={handleAddCustomSymptom} disabled={!customSymptomInput.trim()}>
                      {getSymptomTranslation('addSymptom')}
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
              className="bg-primary hover:bg-primary/90 transition-transform px-8"
            >
              {getSymptomTranslation('analyzeSymptoms')} ({selectedSymptoms.length + customSymptoms.length})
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
                {getSymptomTranslation('backToSymptoms')}
              </Button>
              
              <SymptomLanguageSelector variant="select" />
            </div>
            
            <h1 className="text-3xl font-bold text-foreground mb-2">{getSymptomTranslation('analysisResults')}</h1>
            <p className="text-muted-foreground">{getSymptomTranslation('analysisResultsDesc')}</p>
          </div>

          <div className="grid gap-4 mb-8">
            {results.length > 0 ? (
              results.map((result) => (
                <Card key={result.key} className="shadow-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2 text-primary" />
                        {getSymptomTranslation(`conditions.${result.key}.name`)}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        {ttsSupported && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const conditionName = getSymptomTranslation(`conditions.${result.key}.name`);
                              const conditionDescription = getSymptomTranslation(`conditions.${result.key}.description`);
                              const text = `${conditionName}. ${conditionDescription}. ${Math.round(result.matchPercentage)}% ${getSymptomTranslation('match')}.`;
                              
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
                          {Math.round(result.matchPercentage)}% {getSymptomTranslation('match')}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {getSymptomTranslation(`conditions.${result.key}.description`)}
                    </p>
                    <div className="bg-accent/50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-accent-foreground">
                        {getSymptomTranslation('matchedSymptoms')}: {result.matchCount} {getSymptomTranslation('of')} {result.condition.symptoms.length}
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
                  <p className="text-muted-foreground">{getSymptomTranslation('noResults')}</p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 mb-1">{getSymptomTranslation('importantDisclaimer')}</h3>
                <p className="text-yellow-700 text-sm">
                  {getSymptomTranslation('disclaimerText')}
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
              {getSymptomTranslation('checkDifferentSymptoms')}
            </Button>
            <Button 
              onClick={() => {
                setSelectedSymptoms([]);
                setCustomSymptoms([]);
                setCurrentScreen("landing");
              }}
              className="bg-primary"
            >
              {getSymptomTranslation('startOver')}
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