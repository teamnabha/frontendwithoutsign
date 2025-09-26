import { useState, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getCurrentLanguage } from '@/lib/symptomTranslations';

interface TextToSpeechResult {
  isPlaying: boolean;
  speak: (text: string) => Promise<void>;
  stop: () => void;
  isSupported: boolean;
}

// Language code mapping for speech synthesis
const languageCodeMap: Record<string, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  te: 'te-IN',
  pa: 'pa-IN'
};

export const useTextToSpeech = (): TextToSpeechResult => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { t, language } = useLanguage();
  
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = useCallback(async (text: string) => {
    if (!isSupported || !text.trim()) {
      console.warn('Text-to-speech not supported or empty text');
      return;
    }

    // Stop any ongoing speech
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setIsPlaying(true);

    try {
      console.log('Starting text-to-speech:', text);
      
      const utterance = new SpeechSynthesisUtterance(text);
      const currentLang = language; // Use language from context instead of getCurrentLanguage
      utterance.lang = languageCodeMap[currentLang] || 'en-US';
      // Language-specific speech rate and settings for better clarity
      if (currentLang === 'te' || currentLang === 'pa') {
        utterance.rate = 0.35; // Very slow for Telugu and Punjabi
        utterance.pitch = 0.8;
        utterance.volume = 1.0;
      } else if (currentLang === 'hi') {
        utterance.rate = 0.5; // Slower for Hindi
        utterance.pitch = 0.9;
        utterance.volume = 1.0;
      } else {
        utterance.rate = 0.8; // Normal speed for English
        utterance.pitch = 1;
        utterance.volume = 1;
      }
      
      console.log(`Setting TTS language to: ${utterance.lang} for selected language: ${currentLang}`);
      
      const setVoiceAndSpeak = () => {
        const voices = speechSynthesis.getVoices();
        console.log('Available voices:', voices.length);
        
        const targetLang = languageCodeMap[currentLang] || 'en-US';
        
        // Find best voice for the language
        let voice = voices.find(v => v.lang.includes(targetLang.split('-')[0]));
        
        // Enhanced voice selection logic for better language support
        if (!voice && (currentLang === 'hi' || currentLang === 'te' || currentLang === 'pa')) {
          // For Indian languages, try to find the best available voices
          if (currentLang === 'te' || currentLang === 'pa') {
            // For Telugu and Punjabi, use much slower English voice with better settings
            voice = voices.find(v => v.name.includes('Google') && v.lang.includes('en')) ||
                    voices.find(v => v.lang.includes('en-US')) ||
                    voices.find(v => v.lang.includes('en'));
            
            if (voice) {
              utterance.rate = 0.4; // Much slower for Telugu/Punjabi
              utterance.pitch = 0.8; // Lower pitch for clarity
              utterance.volume = 0.9;
              console.log(`Using optimized English voice for ${currentLang} with enhanced clarity settings`);
            }
          } else {
            // For Hindi, try native voice first
            voice = voices.find(v => v.name.includes('Google') && v.lang.includes('hi')) ||
                    voices.find(v => v.lang.includes('hi-IN')) ||
                    voices.find(v => v.name.includes('Google') && v.lang.includes('en')) ||
                    voices.find(v => v.lang.includes('en'));
            
            if (voice && voice.lang.includes('en')) {
              utterance.rate = 0.6; // Slower for better pronunciation
              utterance.pitch = 0.9;
              console.log(`Using English voice with slower rate for Hindi text`);
            }
          }
        }
        
        if (!voice) {
          voice = voices.find(v => v.lang.includes('en'));
        }
        
        if (voice) {
          utterance.voice = voice;
          console.log('Using voice:', voice.name, voice.lang, 'for language:', currentLang);
        } else {
          console.log('No suitable voice found, using default voice for:', currentLang);
        }
        
        utterance.onstart = () => {
          console.log('Speech started');
          setIsPlaying(true);
        };
        
        utterance.onend = () => {
          console.log('Speech ended');
          setIsPlaying(false);
        };
        
        utterance.onerror = (e) => {
          console.error('Speech synthesis error:', e);
          setIsPlaying(false);
        };
        
        speechSynthesis.speak(utterance);
      };
      
      // Load voices if not already loaded
      if (speechSynthesis.getVoices().length > 0) {
        setVoiceAndSpeak();
      } else {
        speechSynthesis.onvoiceschanged = setVoiceAndSpeak;
        // Fallback timeout
        setTimeout(() => {
          if (speechSynthesis.getVoices().length === 0) {
            console.warn('No voices loaded, speaking without voice selection');
            speechSynthesis.speak(utterance);
          }
        }, 100);
      }
    } catch (error) {
      console.error('Text-to-speech error:', error);
      setIsPlaying(false);
    }
  }, [isSupported, language]);

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  return {
    isPlaying,
    speak,
    stop,
    isSupported
  };
};