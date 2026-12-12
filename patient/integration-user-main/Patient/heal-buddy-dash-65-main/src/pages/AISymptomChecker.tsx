
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  AlertTriangle,
  Stethoscope,
  Plus,
  X,
  Volume2,
  VolumeX,
  Loader2,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/contexts/LanguageContext";
import { VoiceInput } from "@/components/VoiceInput";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { SymptomLanguageSelector } from "@/components/SymptomLanguageSelector";
import {
  detectSymptomFromVoice,
  getSymptomTranslation,
} from "@/lib/symptomTranslations";
import { supabase } from "@/lib/supabase";

const symptoms = [
  { id: "fever", label: "Fever" },
  { id: "stomach-pain", label: "Stomach Pain" },
  { id: "cold", label: "Cold Symptoms" },
  { id: "cough", label: "Cough" },
  { id: "body-pain", label: "Body Aches" },
  { id: "headache", label: "Headache" },
  { id: "nausea", label: "Nausea" },
  { id: "fatigue", label: "Fatigue" },
];

type Screen = "landing" | "symptoms" | "results";

type Recommendation = {
  recommendedSpecialty: string;
  urgency: "routine" | "soon" | "emergency";
  consultationSuggested: boolean;
};

export default function AISymptomChecker() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptoms, setCustomSymptoms] = useState<string[]>([]);
  const [customSymptomInput, setCustomSymptomInput] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [voiceDetectedSymptoms, setVoiceDetectedSymptoms] = useState<string[]>([]);
  const [duration, setDuration] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [recommendation, setRecommendation] =
    useState<Recommendation | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { t, language } = useLanguage();

  const {
    isPlaying,
    speak,
    stop,
    isSupported: ttsSupported,
  } = useTextToSpeech();

  const lang = String(language).toLowerCase() as "en" | "hi" | "te" | "pa";

  const tr = (key: string) => getSymptomTranslation(key, lang);

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId)
        ? prev.filter((id) => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const handleAddCustomSymptom = () => {
    const value = customSymptomInput.trim();

    if (!value) return;

    setCustomSymptoms((prev) => [...prev, value]);
    setCustomSymptomInput("");
    setShowCustomInput(false);
  };

  const handleRemoveCustomSymptom = (index: number) => {
    setCustomSymptoms((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVoiceResult = (text: string) => {
    const detected = detectSymptomFromVoice(text, lang);

    if (detected.length > 0) {
      setSelectedSymptoms((prev) => [
        ...prev,
        ...detected.filter((id) => !prev.includes(id)),
      ]);

      setVoiceDetectedSymptoms((prev) => [
        ...prev,
        ...detected.filter((id) => !prev.includes(id)),
      ]);
    } else {
      setCustomSymptomInput(text);
      setShowCustomInput(true);
    }
  };

  const analyzeSymptoms = async () => {
    const symptomNames = [
      ...selectedSymptoms.map((id) => {
        const item = symptoms.find((s) => s.id === id);
        return item?.label || id;
      }),
      ...customSymptoms,
    ];

    if (symptomNames.length === 0) {
      setErrorMessage(tr("selectAtLeastOneSymptom"));
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setAiReply("");
    setRecommendation(null);
    setCurrentScreen("results");

    try {
      const { data, error } = await supabase.functions.invoke(
        "symptom-assistant",
        {
          body: {
            symptoms: symptomNames.join(", "),
            duration,
            additionalInfo,
            language:
              ({
                en: "English",
                hi: "Hindi",
                pa: "Punjabi",
                te: "Telugu",
              } as Record<string, string>)[lang] || "English",
          },
        }
      );

      if (error) {
        throw new Error(
          error.message || "Unable to connect to the AI assistant."
        );
      }

      if (!data?.success || !data?.reply) {
        throw new Error(
          data?.error || "The AI assistant returned no response."
        );
      }

      setAiReply(data.reply);

      if (
        data.recommendation &&
        typeof data.recommendation.recommendedSpecialty === "string" &&
        ["routine", "soon", "emergency"].includes(
          data.recommendation.urgency
        )
      ) {
        setRecommendation(data.recommendation);
      } else {
        setRecommendation(null);
      }
    } catch (error: any) {
      console.error("Symptom assistant error:", error);

      setErrorMessage(
        error?.message || tr("unableToAnalyze")
      );
    } finally {
      setLoading(false);
    }
  };

  const resetChecker = (screen: Screen) => {
    stop();
    setSelectedSymptoms([]);
    setCustomSymptoms([]);
    setCustomSymptomInput("");
    setShowCustomInput(false);
    setVoiceDetectedSymptoms([]);
    setDuration("");
    setAdditionalInfo("");
    setAiReply("");
    setRecommendation(null);
    setErrorMessage("");
    setCurrentScreen(screen);
  };

  const renderLandingScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-primary to-accent flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center text-white">
        <div className="space-y-6">
          <div className="flex items-center justify-center mb-4">
            <Stethoscope className="w-12 h-12 mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold">
              {tr("title")}
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            {tr("subtitle")}
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 max-w-md mx-auto">
            <div className="flex items-center text-yellow-200">
              <AlertTriangle className="w-5 h-5 mr-2 shrink-0" />
              <p className="text-sm">{tr("disclaimer")}</p>
            </div>
          </div>

          <SymptomLanguageSelector
            variant="buttons"
            className="mb-6"
            onLanguageChange={() => {}}
          />

          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 shadow-lg"
            onClick={() => setCurrentScreen("symptoms")}
          >
            {tr("startButton")}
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
              {tr("back")}
            </Button>

            <SymptomLanguageSelector
              variant="select"
              onLanguageChange={() => {}}
            />
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-2">
            {tr("selectSymptoms")}
          </h1>

          <p className="text-muted-foreground">
            {tr("selectSymptomsDesc")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {symptoms.map((symptom) => {
            const isVoiceDetected = voiceDetectedSymptoms.includes(symptom.id);

            return (
              <Card
                key={symptom.id}
                className={`shadow-card hover:shadow-lg transition-shadow ${
                  isVoiceDetected ? "ring-2 ring-primary bg-primary/5" : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id={symptom.id}
                      checked={selectedSymptoms.includes(symptom.id)}
                      onCheckedChange={() =>
                        handleSymptomToggle(symptom.id)
                      }
                    />

                    <div className="flex-1">
                      <label
                        htmlFor={symptom.id}
                        className="font-semibold text-card-foreground cursor-pointer"
                      >
                        {tr(`symptoms.${symptom.id}.label`)}
                      </label>

                      {isVoiceDetected && (
                        <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                          {tr("voiceDetected")}
                        </span>
                      )}

                      <p className="text-sm text-muted-foreground mt-1">
                        {tr(`symptoms.${symptom.id}.description`)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="shadow-card mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{tr("addCustomSymptom")}</span>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCustomInput((prev) => !prev)}
              >
                <Plus className="w-4 h-4 mr-1" />
                {tr("add")}
              </Button>
            </CardTitle>
          </CardHeader>

          <CardContent>
            {showCustomInput && (
              <div className="space-y-3 mb-4">
                <div className="flex gap-2">
                  <Input
                    placeholder={tr("customSymptomPlaceholder")}
                    value={customSymptomInput}
                    onChange={(e) =>
                      setCustomSymptomInput(e.target.value)
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddCustomSymptom();
                    }}
                  />

                  <VoiceInput onResult={handleVoiceResult} />

                  <Button
                    onClick={handleAddCustomSymptom}
                    disabled={!customSymptomInput.trim()}
                  >
                    {tr("add")}
                  </Button>
                </div>
              </div>
            )}

            {customSymptoms.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {customSymptoms.map((symptom, index) => (
                  <div
                    key={`${symptom}-${index}`}
                    className="flex items-center bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                  >
                    <span>{symptom}</span>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-2 h-5 w-5 p-0"
                      onClick={() => handleRemoveCustomSymptom(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-card mb-6">
          <CardHeader>
            <CardTitle>{tr("tellUsMore")}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium block mb-2">
                {tr("durationQuestion")}
              </label>

              <Input
                placeholder={tr("durationPlaceholder")}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                maxLength={200}
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">
                {tr("additionalInfoLabel")}
              </label>

              <textarea
                className="w-full min-h-24 rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder={tr("additionalInfoPlaceholder")}
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                maxLength={1000}
              />
            </div>
          </CardContent>
        </Card>

        {errorMessage && (
          <p className="text-sm text-red-600 mb-4">
            {errorMessage}
          </p>
        )}

        <div className="text-center">
          <Button
            size="lg"
            onClick={analyzeSymptoms}
            disabled={
              loading ||
              (selectedSymptoms.length === 0 &&
                customSymptoms.length === 0)
            }
            className="bg-primary hover:bg-primary/90 px-8"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {tr("analyzeWithAI")} (
              {selectedSymptoms.length + customSymptoms.length}
            )
          </Button>
        </div>
      </div>
    </div>
  );

  const renderResultsScreen = () => (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            onClick={() => setCurrentScreen("symptoms")}
            disabled={loading}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {tr("back")}
          </Button>

          <SymptomLanguageSelector
            variant="select"
            onLanguageChange={() => {}}
          />
        </div>

        <h1 className="text-3xl font-bold mb-2">
          {tr("assessmentTitle")}
        </h1>

        <p className="text-muted-foreground mb-6">
          {tr("assessmentDescription")}
        </p>

        {loading && (
          <Card className="mb-6">
            <CardContent className="p-8 text-center">
              <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4 text-primary" />

              <p className="font-medium">{tr("aiReviewing")}</p>

              <p className="text-sm text-muted-foreground mt-2">
                {tr("waitMessage")}
              </p>
            </CardContent>
          </Card>
        )}

        {errorMessage && !loading && (
          <Card className="mb-6 border-red-300">
            <CardContent className="p-6">
              <div className="flex items-start gap-3 text-red-700">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-1" />

                <div>
                  <p className="font-semibold">
                    {tr("analysisErrorTitle")}
                  </p>

                  <p className="text-sm mt-1">{errorMessage}</p>
                </div>
              </div>

              <Button className="mt-4" onClick={analyzeSymptoms}>
                {tr("tryAgain")}
              </Button>
            </CardContent>
          </Card>
        )}

        {recommendation && !loading && (
          <Card className="shadow-card mb-6 border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-primary" />
                Recommended Consultation
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">
                  Suggested medical specialty
                </p>

                <p className="text-lg font-semibold">
                  {recommendation.recommendedSpecialty}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Suggested urgency
                </p>

                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    recommendation.urgency === "emergency"
                      ? "bg-red-100 text-red-700"
                      : recommendation.urgency === "soon"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {recommendation.urgency.toUpperCase()}
                </span>
              </div>

              {recommendation.urgency === "emergency" && (
                <div className="p-3 rounded-md bg-red-50 text-red-700 text-sm">
                  Seek immediate emergency medical care. Do not wait for an online appointment.
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {aiReply && !loading && (
          <Card className="shadow-card mb-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  {tr("assessmentTitle")}
                </span>

                {ttsSupported && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (isPlaying) {
                        stop();
                      } else {
                        speak(aiReply);
                      }
                    }}
                  >
                    {isPlaying ? (
                      <VolumeX className="w-5 h-5" />
                    ) : (
                      <Volume2 className="w-5 h-5" />
                    )}
                  </Button>
                )}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="whitespace-pre-wrap leading-7 text-foreground">
                {aiReply}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 shrink-0" />

            <div>
              <h3 className="font-semibold text-yellow-800 mb-1">
                {tr("medicalNoticeTitle")}
              </h3>

              <p className="text-yellow-700 text-sm">
                {tr("medicalNoticeText")}
              </p>
            </div>
          </div>
        </div>

        <div className="text-center flex flex-wrap justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => resetChecker("symptoms")}
            disabled={loading}
          >
            {tr("checkDifferentSymptoms")}
          </Button>

          <Button
            onClick={() => resetChecker("landing")}
            disabled={loading}
            className="bg-primary"
          >
            {tr("startOver")}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {currentScreen === "landing" && renderLandingScreen()}
      {currentScreen === "symptoms" && renderSymptomsScreen()}
      {currentScreen === "results" && renderResultsScreen()}
    </div>
  );
}
