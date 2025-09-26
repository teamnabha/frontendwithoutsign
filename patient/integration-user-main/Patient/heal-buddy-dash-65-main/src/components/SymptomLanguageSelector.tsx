import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { setCurrentLanguage } from "@/lib/symptomTranslations";

interface LanguageSelectorProps {
  variant?: "select" | "buttons";
  className?: string;
  onLanguageChange?: () => void;
}

export const SymptomLanguageSelector = ({ variant = "select", className, onLanguageChange }: LanguageSelectorProps) => {
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageChange = (newLang: string) => {
    // Update main application language globally
    setLanguage(newLang as any);
    // Also update symptom translations for voice features
    setCurrentLanguage(newLang as any);
    
    // Force a complete re-render of the entire app by updating localStorage
    localStorage.setItem('selectedLanguage', newLang);
    
    // Force component re-render
    setTimeout(() => {
      if (onLanguageChange) {
        onLanguageChange();
      }
    }, 0);
  };

  if (variant === "buttons") {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        <div className="flex items-center text-white/90 mb-2 w-full justify-center">
          <Globe className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Select Language</span>
        </div>
        {[
          { code: 'en', name: 'English' },
          { code: 'hi', name: 'हिंदी' },
          { code: 'pa', name: 'ਪੰਜਾਬੀ' },
          { code: 'te', name: 'తెలుగు' }
        ].map(({ code, name }) => (
          <Button
            key={code}
            variant={language === code ? "default" : "outline"}
            size="sm"
            onClick={() => handleLanguageChange(code)}
            className={`${
              language === code 
                ? "bg-white text-primary hover:bg-white/90" 
                : "bg-white/10 text-white border-white/20 hover:bg-white/20"
            }`}
          >
            {name}
          </Button>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Globe className="w-4 h-4" />
      <Select value={language} onValueChange={handleLanguageChange}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {[
            { code: 'en', name: 'English' },
            { code: 'hi', name: 'हिंदी' },
            { code: 'pa', name: 'ਪੰਜਾਬੀ' },
            { code: 'te', name: 'తెలుగు' }
          ].map(({ code, name }) => (
            <SelectItem key={code} value={code}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};