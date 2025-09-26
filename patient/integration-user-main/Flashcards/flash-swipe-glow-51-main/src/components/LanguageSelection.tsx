import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { languages, translations } from "@/data/translations";

interface LanguageSelectionProps {
  onLanguageSelect: (languageCode: string) => void;
}

export const LanguageSelection = ({ onLanguageSelect }: LanguageSelectionProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-40 h-40 gradient-wellness rounded-full blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-32 right-32 w-32 h-32 gradient-secondary rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 gradient-primary rounded-full blur-3xl opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-md w-full mx-auto text-center space-y-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="space-y-4"
        >
          <div className="text-6xl mb-4">🌐</div>
          <h1 className="text-4xl font-bold gradient-text bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {translations.en.selectLanguage}
          </h1>
          <p className="text-muted-foreground text-lg">
            {translations.en.chooseLanguage}
          </p>
        </motion.div>

        {/* Language Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid gap-4"
        >
          {languages.map((language, index) => (
            <motion.div
              key={language.code}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                delay: 0.6 + index * 0.1, 
                duration: 0.6,
                ease: "easeOut"
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                size="lg"
                onClick={() => onLanguageSelect(language.code)}
                className="w-full h-16 text-lg font-medium border-2 border-border/20 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <div className="flex items-center justify-center gap-4 relative z-10">
                  <span className="text-2xl">{language.flag}</span>
                  <span className="font-semibold">{language.name}</span>
                </div>
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-sm text-muted-foreground/70"
        >
          🏥 Healthcare Awareness Platform
        </motion.p>
      </motion.div>
    </div>
  );
};