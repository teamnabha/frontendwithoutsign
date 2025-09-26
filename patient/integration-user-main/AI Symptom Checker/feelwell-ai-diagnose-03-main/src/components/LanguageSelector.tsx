import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language, languages, getTranslation } from "@/lib/translations";

interface LanguageSelectorProps {
  variant?: "select" | "buttons";
  className?: string;
}

export const LanguageSelector = ({ variant = "select", className }: LanguageSelectorProps) => {
  const { language, setLanguage } = useLanguage();

  if (variant === "buttons") {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        <div className="flex items-center text-white/90 mb-2 w-full justify-center">
          <Globe className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">{getTranslation(language, 'selectLanguage')}</span>
        </div>
        {Object.entries(languages).map(([lang, name]) => (
          <Button
            key={lang}
            variant={language === lang ? "default" : "outline"}
            size="sm"
            onClick={() => setLanguage(lang as Language)}
            className={`${
              language === lang 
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
      <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(languages).map(([lang, name]) => (
            <SelectItem key={lang} value={lang}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};