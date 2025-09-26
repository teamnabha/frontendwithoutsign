import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Brain, Users, Stethoscope } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: t.feature1Title,
      description: t.feature1Description,
      gradient: "gradient-primary"
    },
    {
      icon: <Stethoscope className="w-6 h-6" />,
      title: t.feature2Title,
      description: t.feature2Description,
      gradient: "gradient-emergency"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: t.feature3Title,
      description: t.feature3Description,
      gradient: "gradient-wellness"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md text-center">
        {/* Hero Section */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="text-6xl mb-4 animate-pulse-gentle">🏥</div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
            {t.welcomeTitle}
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {t.welcomeSubtitle}
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              className="bg-card/80 backdrop-blur-sm rounded-2xl p-4 border border-card-border card-shadow hover:scale-105 transition-smooth"
            >
              <div className={`inline-flex p-3 rounded-xl ${feature.gradient} text-white mb-3`}>
                {feature.icon}
              </div>
              <h3 className="font-display font-semibold text-card-foreground text-sm mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="space-y-4"
        >
          <div className="bg-accent/50 backdrop-blur-sm rounded-2xl p-6 border border-card-border">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-2xl">📚</span>
              <span className="font-display font-semibold text-foreground">
                {t.learnCount}
              </span>
            </div>
          </div>

          <Button
            onClick={onStart}
            size="lg"
            className="w-full gradient-primary text-white font-display font-semibold text-lg py-6 hover:scale-105 transition-smooth"
          >
            <span className="mr-2">🚀</span>
            {t.startLearning}
          </Button>

          <p className="text-xs text-muted-foreground">
            {t.swipeInstructions}
          </p>
        </motion.div>
      </div>
    </div>
  );
};