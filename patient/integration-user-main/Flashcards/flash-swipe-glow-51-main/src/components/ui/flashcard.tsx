import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Flashcard } from "@/data/flashcards";
import { useLanguage } from "@/hooks/useLanguage";

interface FlashcardProps {
  flashcard: Flashcard;
  isActive?: boolean;
  style?: React.CSSProperties;
  className?: string;
  onTap?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

export const FlashcardComponent = ({ 
  flashcard, 
  isActive = false, 
  style,
  className,
  onTap,
  onNext,
  onPrevious
}: FlashcardProps) => {
  const { t } = useLanguage();
  const gradientClass = flashcard.category === "Emergency" 
    ? "gradient-emergency" 
    : "gradient-primary";
  
  const categoryText = flashcard.category === "Emergency" ? t.emergency : t.firstAid;

  return (
    <motion.div
      style={style}
      className={cn(
        "absolute w-full h-full rounded-3xl card-shadow cursor-grab active:cursor-grabbing",
        "select-none touch-none",
        gradientClass,
        className
      )}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ 
        scale: isActive ? 1 : 0.95, 
        opacity: isActive ? 1 : 0.8,
        y: isActive ? 0 : 20
      }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 30 
      }}
      whileHover={{ scale: isActive ? 1.02 : 0.95 }}
      whileTap={{ scale: 0.98 }}
      onClick={isActive ? onTap : undefined}
    >
      <div className="relative h-full p-8 flex flex-col justify-between text-white">
        {/* Category Badge */}
        <div className="flex justify-between items-start">
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="text-sm font-medium text-white/90">
              {categoryText}
            </span>
          </div>
          <div className="text-4xl medical-icon animate-float">
            {flashcard.icon}
          </div>
        </div>

        {/* Question */}
        <div className="flex-1 flex items-center justify-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-center leading-tight">
            {flashcard.question}
          </h2>
        </div>

        {/* Answer */}
        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-white/60 mt-2 flex-shrink-0"></div>
            <p className="text-lg font-medium leading-relaxed text-white/95">
              {flashcard.answer}
            </p>
          </div>
        </div>

        {/* Click Zones */}
        {isActive && (
          <>
            {/* Left Click Zone */}
            <div 
              className="absolute left-0 top-0 w-1/3 h-full z-10 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onPrevious?.();
              }}
            />
            {/* Right Click Zone */}
            <div 
              className="absolute right-0 top-0 w-1/3 h-full z-10 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onNext?.();
              }}
            />
          </>
        )}

        {/* Swipe Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <span>←</span>
            <span>Swipe to continue</span>
            <span>→</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};