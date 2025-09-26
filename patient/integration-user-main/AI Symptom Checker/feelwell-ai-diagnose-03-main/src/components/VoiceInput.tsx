import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { useVoiceRecognition } from "@/hooks/useVoiceRecognition";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/lib/translations";

interface VoiceInputProps {
  onResult: (text: string) => void;
  className?: string;
}

export const VoiceInput = ({ onResult, className }: VoiceInputProps) => {
  const { language } = useLanguage();
  const { isListening, startListening, stopListening, isSupported } = useVoiceRecognition({
    onResult,
    language
  });

  if (!isSupported) {
    return null;
  }

  return (
    <Button
      variant={isListening ? "destructive" : "outline"}
      size="sm"
      onClick={isListening ? stopListening : startListening}
      className={`${className} ${isListening ? "animate-pulse" : ""}`}
      title={getTranslation(language, isListening ? 'stopListening' : 'voiceButton')}
    >
      {isListening ? (
        <>
          <MicOff className="w-4 h-4 mr-2" />
          {getTranslation(language, 'listening')}
        </>
      ) : (
        <>
          <Mic className="w-4 h-4 mr-2" />
          {getTranslation(language, 'voiceButton')}
        </>
      )}
    </Button>
  );
};