import { useState } from "react";
import { LanguageSelection } from "@/components/LanguageSelection";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { FlashcardStack } from "@/components/FlashcardStack";
import { LanguageProvider } from "@/hooks/useLanguage";

const Index = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [showFlashcards, setShowFlashcards] = useState(false);

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
  };

  const handleStart = () => {
    setShowFlashcards(true);
  };

  const handleComplete = () => {
    setShowFlashcards(false);
  };

  const IndexContent = () => (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 w-32 h-32 gradient-wellness rounded-full blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 gradient-secondary rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 gradient-primary rounded-full blur-3xl opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {!selectedLanguage ? (
        <LanguageSelection onLanguageSelect={handleLanguageSelect} />
      ) : showFlashcards ? (
        <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
          <FlashcardStack onComplete={handleComplete} onGoHome={() => {
            setSelectedLanguage(null);
            setShowFlashcards(false);
          }} />
        </div>
      ) : (
        <WelcomeScreen onStart={handleStart} />
      )}
    </main>
  );

  return selectedLanguage ? (
    <LanguageProvider initialLanguage={selectedLanguage}>
      <IndexContent />
    </LanguageProvider>
  ) : (
    <IndexContent />
  );
};

export default Index;