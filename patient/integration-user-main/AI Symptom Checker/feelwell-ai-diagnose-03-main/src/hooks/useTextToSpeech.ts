import { useState, useCallback } from 'react';
import { Language } from '@/lib/translations';

interface UseTextToSpeechProps {
  language: Language;
}

interface TextToSpeechResult {
  isPlaying: boolean;
  speak: (text: string) => Promise<void>;
  stop: () => void;
  isSupported: boolean;
}

// Voice ID mapping for different languages - using multilingual voices
const voiceIdMap: Record<Language, string> = {
  en: '9BWtsMINqrJLrRacOk9x', // Aria - English
  hi: '9BWtsMINqrJLrRacOk9x', // Aria - multilingual, good for Hindi
  te: '9BWtsMINqrJLrRacOk9x', // Aria - multilingual, supports Telugu
  pa: '9BWtsMINqrJLrRacOk9x'  // Aria - multilingual, supports Punjabi
};

export const useTextToSpeech = ({ language }: UseTextToSpeechProps): TextToSpeechResult => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  const isSupported = typeof window !== 'undefined' && 'Audio' in window;

  const speak = useCallback(async (text: string) => {
    if (!isSupported || !text.trim()) return;

    // Stop any currently playing audio
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    setIsPlaying(true);

    try {
      const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
      if (!apiKey) {
        console.warn('ElevenLabs API key not found, falling back to browser TTS');
        // Fallback to browser's speech synthesis
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(text);
          const languageMap = {
            'en': 'en-US',
            'hi': 'hi-IN', 
            'te': 'te-IN',
            'pa': 'pa-IN'
          };
          utterance.lang = languageMap[language] || 'en-US';
          utterance.rate = 0.7; // Slower speech for better pronunciation
          utterance.pitch = 1;
          utterance.volume = 1;
          
          // Wait for voices to be loaded
          const setVoiceAndSpeak = () => {
            const voices = speechSynthesis.getVoices();
            const targetLang = languageMap[language] || 'en-US';
            
            // For Telugu and Punjabi, if no native voice is found, use English with slower rate
            let voice = voices.find(v => v.lang.includes(targetLang.split('-')[0]));
            
            if (!voice && (language === 'te' || language === 'pa')) {
              // Use Google voices if available, they have better multilingual support
              voice = voices.find(v => v.name.includes('Google') && v.lang.includes('en')) ||
                     voices.find(v => v.lang.includes('en'));
              utterance.rate = 0.5; // Much slower for better pronunciation of non-English text
              utterance.pitch = 0.9;
              console.log(`No native ${language} voice found, using English voice with slower rate for better pronunciation`);
            }
            
            if (!voice) {
              voice = voices.find(v => v.lang.includes('en'));
            }
            
            if (voice) {
              utterance.voice = voice;
            }
            
            console.log(`Using voice: ${utterance.voice?.name || 'default'} for language: ${targetLang}`);
            console.log(`Available voices:`, voices.map(v => `${v.name} (${v.lang})`));
            
            utterance.onend = () => setIsPlaying(false);
            utterance.onerror = (e) => {
              console.error('Speech synthesis error:', e);
              setIsPlaying(false);
            };
            
            speechSynthesis.speak(utterance);
          };
          
          // If voices are already loaded, use them immediately
          if (speechSynthesis.getVoices().length > 0) {
            setVoiceAndSpeak();
          } else {
            // Wait for voices to be loaded
            speechSynthesis.onvoiceschanged = setVoiceAndSpeak;
          }
        } else {
          console.warn('Speech synthesis not supported');
          setIsPlaying(false);
        }
        return;
      }

      const voiceId = voiceIdMap[language];
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': apiKey
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.5
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate speech');
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      audio.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };

      audio.onerror = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };

      setCurrentAudio(audio);
      await audio.play();

    } catch (error) {
      console.error('Text-to-speech error:', error);
      setIsPlaying(false);
      
      // Fallback to browser TTS
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        const languageMap = {
          'en': 'en-US',
          'hi': 'hi-IN', 
          'te': 'te-IN',
          'pa': 'pa-IN'
        };
        utterance.lang = languageMap[language] || 'en-US';
        utterance.rate = 0.7; // Slower speech for better pronunciation
        utterance.pitch = 1;
        utterance.volume = 1;
        
        // Wait for voices to be loaded
        const setVoiceAndSpeak = () => {
          const voices = speechSynthesis.getVoices();
          const targetLang = languageMap[language] || 'en-US';
          
          // For Telugu and Punjabi, if no native voice is found, use English with slower rate
          let voice = voices.find(v => v.lang.includes(targetLang.split('-')[0]));
          
          if (!voice && (language === 'te' || language === 'pa')) {
            // Use Google voices if available, they have better multilingual support
            voice = voices.find(v => v.name.includes('Google') && v.lang.includes('en')) ||
                   voices.find(v => v.lang.includes('en'));
            utterance.rate = 0.5; // Much slower for better pronunciation of non-English text
            utterance.pitch = 0.9;
            console.log(`Fallback - No native ${language} voice found, using English voice with slower rate`);
          }
          
          if (!voice) {
            voice = voices.find(v => v.lang.includes('en'));
          }
          
          if (voice) {
            utterance.voice = voice;
          }
          
          console.log(`Fallback - Using voice: ${utterance.voice?.name || 'default'} for language: ${targetLang}`);
          
          utterance.onend = () => setIsPlaying(false);
          utterance.onerror = (e) => {
            console.error('Fallback speech synthesis error:', e);
            setIsPlaying(false);
          };
          
          speechSynthesis.speak(utterance);
        };
        
        // If voices are already loaded, use them immediately
        if (speechSynthesis.getVoices().length > 0) {
          setVoiceAndSpeak();
        } else {
          // Wait for voices to be loaded
          speechSynthesis.onvoiceschanged = setVoiceAndSpeak;
        }
      }
    }
  }, [isSupported, language, currentAudio]);

  const stop = useCallback(() => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    
    setIsPlaying(false);
  }, [currentAudio]);

  return {
    isPlaying,
    speak,
    stop,
    isSupported
  };
};