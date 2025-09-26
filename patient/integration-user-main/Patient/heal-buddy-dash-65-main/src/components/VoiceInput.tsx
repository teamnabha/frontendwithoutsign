import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getCurrentLanguage, getSymptomTranslation } from "@/lib/symptomTranslations";

interface VoiceInputProps {
  onResult: (text: string) => void;
  className?: string;
}

// Language code mapping for speech recognition
const languageCodeMap: Record<string, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  te: 'te-IN',
  pa: 'pa-IN'
};

export const VoiceInput = ({ onResult, className }: VoiceInputProps) => {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const { t, language } = useLanguage();
  
  const isSupported = typeof window !== 'undefined' && 
    ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);

  const startListening = useCallback(async () => {
    if (!isSupported) {
      setError('Speech recognition not supported in this browser');
      return;
    }

    try {
      // Request microphone permission first
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = languageCodeMap[language] || 'en-US';
      recognition.maxAlternatives = 1;

      console.log(`Setting voice recognition language to: ${recognition.lang} for selected language: ${language}`);

      recognition.onstart = () => {
        console.log('Speech recognition started');
        setIsListening(true);
        setError(null);
      };

      recognition.onresult = (event: any) => {
        console.log('Speech recognition result:', event);
        const current = event.resultIndex;
        const transcript = event.results[current][0].transcript;
        console.log('Transcript:', transcript);
        
        if (transcript && transcript.trim()) {
          onResult(transcript.trim());
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setError(`Speech recognition error: ${event.error}`);
        setIsListening(false);
      };

      recognition.onend = () => {
        console.log('Speech recognition ended');
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      setError('Microphone permission denied or not available');
      setIsListening(false);
    }
  }, [isSupported, onResult, language]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  if (!isSupported) {
    return (
      <Button
        variant="outline"
        size="sm"
        disabled
        className={className}
        title="Voice input not supported in this browser"
      >
        <Mic className="w-4 h-4 mr-2" />
        Voice (Not Supported)
      </Button>
    );
  }

  return (
    <div className="flex flex-col">
      <Button
        variant={isListening ? "destructive" : "outline"}
        size="sm"
        onClick={isListening ? stopListening : startListening}
        className={`${className} ${isListening ? "animate-pulse" : ""}`}
        title={isListening ? 'Click to stop listening' : 'Click to start voice input'}
      >
        {isListening ? (
          <>
            <MicOff className="w-4 h-4 mr-2" />
            {getSymptomTranslation('listening', language as any)}
          </>
        ) : (
          <>
            <Mic className="w-4 h-4 mr-2" />
            {getSymptomTranslation('voiceButton', language as any)}
          </>
        )}
      </Button>
      {error && (
        <span className="text-xs text-red-500 mt-1">{error}</span>
      )}
    </div>
  );
};