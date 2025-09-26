import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, CheckCircle, AlertCircle, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";

interface SymptomAnalysis {
  severity: 'normal' | 'medium' | 'critical';
  suggestions: string[];
  shouldSeeDoctor: boolean;
  urgency: string;
}

// Symptom database for rule-based analysis
const symptomDatabase = {
  critical: [
    'chest pain', 'difficulty breathing', 'severe bleeding', 'unconscious', 
    'severe head injury', 'heart attack', 'stroke', 'seizure', 'severe allergic reaction',
    'heavy bleeding', 'severe burns', 'choking', 'severe chest pain', 'cannot breathe'
  ],
  medium: [
    'high fever', 'persistent vomiting', 'severe headache', 'diarrhea', 'dehydration',
    'persistent cough', 'severe pain', 'swelling', 'infection', 'rash',
    'fever over 101', 'stomach pain', 'back pain', 'joint pain'
  ],
  normal: [
    'mild fever', 'common cold', 'sore throat', 'runny nose', 'slight headache',
    'minor cut', 'bruise', 'mild cough', 'sneeze', 'fatigue', 'muscle ache'
  ]
};

const suggestionDatabase = {
  // Normal suggestions
  fever: [
    "Rest and drink plenty of fluids",
    "Take fever-reducing medication like paracetamol",
    "Use cool compresses on forehead",
    "Wear light clothing and stay in cool environment"
  ],
  cold: [
    "Get plenty of rest",
    "Drink warm liquids like tea or soup",
    "Use saline nasal rinse",
    "Consider over-the-counter cold medications"
  ],
  headache: [
    "Rest in a quiet, dark room",
    "Apply cold or warm compress to head/neck",
    "Stay hydrated",
    "Take pain relievers as needed"
  ],
  cough: [
    "Drink warm liquids with honey",
    "Use a humidifier",
    "Avoid irritants like smoke",
    "Try throat lozenges"
  ],
  // Medium suggestions
  'high fever': [
    "Monitor temperature closely",
    "Take fever reducers regularly",
    "Stay hydrated with electrolyte drinks",
    "If fever persists >3 days, see a doctor"
  ],
  'stomach pain': [
    "Avoid solid foods temporarily",
    "Try clear liquids and bland foods",
    "Use heating pad for comfort",
    "Monitor for worsening symptoms"
  ],
  // Critical - immediate medical attention
  'chest pain': [
    "Call emergency services immediately",
    "Do not drive yourself to hospital",
    "Sit upright and stay calm",
    "Take aspirin if not allergic (chew it)"
  ]
};

export function AISymptomChecker() {
  const [isOpen, setIsOpen] = useState(false);
  const [symptoms, setSymptoms] = useState("");
  const [analysis, setAnalysis] = useState<SymptomAnalysis | null>(null);
  const { t, language } = useLanguage();
  const { toast } = useToast();

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'normal': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'medium': return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'critical': return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default: return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'normal': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const analyzeSymptoms = () => {
    if (!symptoms.trim()) {
      toast({
        title: "Error",
        description: t('enterSymptoms'),
        variant: "destructive"
      });
      return;
    }

    const userSymptoms = symptoms.toLowerCase();
    let severity: 'normal' | 'medium' | 'critical' = 'normal';
    let suggestions: string[] = [];
    let shouldSeeDoctor = false;
    let urgency = '';

    // Check for critical symptoms first
    for (const criticalSymptom of symptomDatabase.critical) {
      if (userSymptoms.includes(criticalSymptom)) {
        severity = 'critical';
        shouldSeeDoctor = true;
        urgency = 'Seek immediate medical attention. Call emergency services if necessary.';
        suggestions = suggestionDatabase[criticalSymptom as keyof typeof suggestionDatabase] || [
          "Call emergency services immediately",
          "Do not wait - get medical help now",
          "Have someone drive you to the nearest emergency room"
        ];
        break;
      }
    }

    // Check for medium symptoms if not critical
    if (severity !== 'critical') {
      for (const mediumSymptom of symptomDatabase.medium) {
        if (userSymptoms.includes(mediumSymptom)) {
          severity = 'medium';
          shouldSeeDoctor = true;
          urgency = 'Monitor symptoms closely and consider seeing a doctor if they worsen.';
          suggestions = suggestionDatabase[mediumSymptom as keyof typeof suggestionDatabase] || [
            "Monitor symptoms closely",
            "Stay hydrated and rest",
            "See a doctor if symptoms persist or worsen",
            "Keep track of symptom changes"
          ];
          break;
        }
      }
    }

    // Check for normal symptoms if not medium or critical
    if (severity === 'normal') {
      for (const normalSymptom of symptomDatabase.normal) {
        if (userSymptoms.includes(normalSymptom)) {
          urgency = 'Self-care measures should help. Monitor for any changes.';
          suggestions = suggestionDatabase[normalSymptom as keyof typeof suggestionDatabase] || [
            "Get plenty of rest",
            "Stay hydrated",
            "Use over-the-counter remedies as appropriate",
            "Monitor symptoms and see doctor if they worsen"
          ];
          break;
        }
      }
    }

    // Default suggestions if no specific matches
    if (suggestions.length === 0) {
      if (severity === 'normal') {
        suggestions = [
          "Rest and stay hydrated",
          "Monitor your symptoms",
          "Use appropriate home remedies",
          "Consult a doctor if symptoms persist"
        ];
        urgency = 'General self-care recommended.';
      }
    }

    setAnalysis({
      severity,
      suggestions,
      shouldSeeDoctor,
      urgency
    });

    if (severity === 'critical') {
      toast({
        title: t('criticalSymptomsDetected'),
        description: t('seekImmediteAttention'),
        variant: "destructive"
      });
    }
  };

  const resetForm = () => {
    setSymptoms("");
    setAnalysis(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex items-center gap-2 text-primary border-primary hover:bg-primary hover:text-primary-foreground"
        >
          {t('aiSymptomChecker')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-primary" />
            {t('aiSymptomChecker')}
          </DialogTitle>
          <DialogDescription>
            {t('healthInsightsDescription')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Symptom Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{t('enterSymptoms')}</label>
            <Textarea
              placeholder={t('describeSymptomsPlaceholder')}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Analyze Button */}
          <Button 
            onClick={analyzeSymptoms}
            className="w-full"
          >
            {t('analyzeSymptoms')}
          </Button>

          {/* Analysis Results */}
          {analysis && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {getSeverityIcon(analysis.severity)}
                  {t('analysisResults')}
                  <Badge className={getSeverityColor(analysis.severity)}>
                    {t(analysis.severity).toUpperCase()}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Urgency Alert */}
                <Alert className={
                  analysis.severity === 'critical' 
                    ? 'border-red-200 bg-red-50' 
                    : analysis.severity === 'medium'
                    ? 'border-yellow-200 bg-yellow-50'
                    : 'border-green-200 bg-green-50'
                }>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>
                    {analysis.severity === 'critical' ? t('urgentMedicalAttention') : 
                     analysis.severity === 'medium' ? t('monitorClosely') : 
                     t('selfCareRecommended')}
                  </AlertTitle>
                  <AlertDescription>{analysis.urgency}</AlertDescription>
                </Alert>

                {/* Suggestions */}
                <div>
                  <h4 className="font-medium mb-2">{t('recommendations')}</h4>
                  <ul className="space-y-1">
                    {analysis.suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                {analysis.shouldSeeDoctor && (
                  <div className="pt-2">
                    <Separator className="mb-4" />
                    <div className="flex gap-3">
                      <Button 
                        className="flex-1"
                        onClick={() => {
                          setIsOpen(false);
                          // Navigate to appointments page
                          window.location.href = '/appointments';
                        }}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        {t('bookAppointment')}
                      </Button>
                      <Button variant="outline" onClick={resetForm}>
                        {t('checkOtherSymptoms')}
                      </Button>
                    </div>
                  </div>
                )}

                {!analysis.shouldSeeDoctor && (
                  <div className="pt-2">
                    <Separator className="mb-4" />
                    <Button variant="outline" onClick={resetForm} className="w-full">
                      {t('checkOtherSymptoms')}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}