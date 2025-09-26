import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { FlashcardComponent } from "@/components/ui/flashcard";
import { Flashcard } from "@/data/flashcards";
import { flashcardsTranslations } from "@/data/flashcardsTranslations";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, RotateCcw, Home } from "lucide-react";

interface FlashcardStackProps {
  onComplete?: () => void;
  onGoHome?: () => void;
}

export const FlashcardStack = ({ onComplete, onGoHome }: FlashcardStackProps) => {
  const { language, t } = useLanguage();
  const flashcards = flashcardsTranslations[language] || flashcardsTranslations.en;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);
  const constraintsRef = useRef<HTMLDivElement>(null);

  const currentCard = flashcards[currentIndex];
  const isLastCard = currentIndex >= flashcards.length - 1;

  const handleNext = (direction: "left" | "right" = "right") => {
    if (isLastCard && onComplete) {
      onComplete();
      return;
    }

    setExitDirection(direction);
    setTimeout(() => {
      setCurrentIndex(prev => Math.min(prev + 1, flashcards.length));
      setExitDirection(null);
    }, 300);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setExitDirection(null);
  };

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 100;
    const velocity = info.velocity.x;
    const offset = info.offset.x;

    if (Math.abs(velocity) > 500 || Math.abs(offset) > threshold) {
      handleNext(offset > 0 ? "right" : "left");
    }
  };

  if (currentIndex >= flashcards.length) {
    return (
      <div className="w-full max-w-md mx-auto h-[600px] flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="mb-8"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-display font-bold text-foreground mb-2">
            {t.congratulations}
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            {t.completedMessage}
          </p>
        </motion.div>
        <Button 
          onClick={handleReset}
          size="lg"
          className="gradient-primary text-white font-semibold"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          {t.startAgain}
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Home Button */}
      <div className="mb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onGoHome}
          className="hover:bg-primary/10"
        >
          <Home className="w-4 h-4 mr-2" />
          Home
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            {t.progress}
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            {currentIndex + 1} / {flashcards.length}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <motion.div
            className="h-2 rounded-full gradient-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / flashcards.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Card Stack */}
      <div ref={constraintsRef} className="relative h-[500px] mb-6">
        {/* Background Cards */}
        {flashcards.slice(currentIndex + 1, currentIndex + 3).map((card, index) => (
          <FlashcardComponent
            key={card.id}
            flashcard={card}
            style={{
              zIndex: 2 - index,
              transform: `scale(${0.95 - index * 0.05}) translateY(${10 + index * 10}px)`,
            }}
          />
        ))}

        {/* Current Card */}
        {currentCard && (
          <motion.div
            key={currentCard.id}
            style={{ zIndex: 10 }}
            drag="x"
            dragConstraints={constraintsRef}
            dragElastic={0.7}
            onDragEnd={handleDragEnd}
            animate={{
              x: exitDirection === "left" ? -400 : exitDirection === "right" ? 400 : 0,
              rotate: exitDirection === "left" ? -15 : exitDirection === "right" ? 15 : 0,
              opacity: exitDirection ? 0 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="absolute w-full h-full"
          >
            <FlashcardComponent 
              flashcard={currentCard} 
              isActive 
              onTap={() => handleNext()}
              onNext={() => handleNext()}
              onPrevious={handlePrevious}
            />
          </motion.div>
        )}
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          size="lg"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="border-primary/20 hover:bg-primary/10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Previous
        </Button>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {t.swipeInstructions}
          </p>
        </div>

        <Button
          size="lg"
          onClick={() => handleNext()}
          className="gradient-primary text-white"
        >
          {isLastCard ? "Finish" : "Next"}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
};