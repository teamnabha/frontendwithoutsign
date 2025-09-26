import { useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage, Language } from "@/contexts/LanguageContext";

const languages = [
  { code: "en" as Language, name: "English", native: "English" },
  { code: "hi" as Language, name: "Hindi", native: "हिंदी" },
  { code: "pa" as Language, name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "te" as Language, name: "Telugu", native: "తెలుగు" },
];

const LanguageDropdown = () => {
  const { language, setLanguage } = useLanguage();
  const selectedLanguage = languages.find(lang => lang.code === language) || languages[0];

  const handleLanguageChange = (langCode: Language) => {
    setLanguage(langCode);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="bg-card/80 backdrop-blur-sm hover:bg-card border-healthcare-primary/20 hover:border-healthcare-primary/40 transition-colors"
        >
          <Globe size={16} className="mr-2 text-healthcare-primary" />
          <span className="hidden sm:inline">{selectedLanguage.native}</span>
          <span className="sm:hidden">{selectedLanguage.code.toUpperCase()}</span>
          <ChevronDown size={14} className="ml-1" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="w-48 bg-card border-healthcare-primary/20 shadow-lg z-50"
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className="cursor-pointer hover:bg-healthcare-light/50 focus:bg-healthcare-light/50 transition-colors"
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-medium">{lang.native}</span>
              <span className="text-sm text-muted-foreground">{lang.name}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageDropdown;