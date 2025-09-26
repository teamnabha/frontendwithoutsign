import { useState } from "react";
import { BookOpen, Brain, Heart, Pill, Activity, ArrowLeft, ArrowRight, RotateCcw, Home } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface Flashcard {
  id: number;
  category: "First Aid" | "Emergency";
  questionKey?: string;
  answerKey?: string;
  question: string;
  answer: string;
  icon: string;
}

const flashcardsData: Flashcard[] = [
  {
    id: 1,
    category: "First Aid",
    questionKey: "feverTreatment",
    answerKey: "feverAnswer",
    question: "What to do in case of fever?",
    answer: "Rest, drink fluids, monitor temperature, take paracetamol if needed.",
    icon: "🤒"
  },
  {
    id: 2,
    category: "First Aid",
    questionKey: "periodCramps",
    answerKey: "periodCrampsAnswer", 
    question: "How to relieve period cramps at home?",
    answer: "Apply heat pad, gentle massage, drink warm fluids, light exercise.",
    icon: "🩸"
  },
  {
    id: 3,
    category: "Emergency",
    questionKey: "snakeBite",
    answerKey: "snakeBiteAnswer",
    question: "What to do in a snake bite?",
    answer: "Keep patient calm, immobilize limb, do not suck venom, seek medical help immediately.",
    icon: "🐍"
  },
  {
    id: 4,
    category: "Emergency",
    questionKey: "heartAttack",
    answerKey: "heartAttackAnswer",
    question: "How to respond to a heart attack?",
    answer: "Call emergency services, keep patient calm, give aspirin if not allergic, start CPR if unconscious.",
    icon: "❤️"
  },
  {
    id: 5,
    category: "First Aid",
    questionKey: "severeHeadache",
    answerKey: "severeHeadacheAnswer",
    question: "What to do in case of severe headache?",
    answer: "Rest in a quiet, dark place, take pain relievers like paracetamol or ibuprofen.",
    icon: "🤕"
  },
  {
    id: 6,
    category: "First Aid",
    questionKey: "minorBurn",
    answerKey: "minorBurnAnswer",
    question: "How to treat a minor burn?",
    answer: "Cool the burn under running water for 10-15 minutes, do not apply ice or toothpaste.",
    icon: "🔥"
  },
  {
    id: 7,
    category: "Emergency",
    questionKey: "fainting",
    answerKey: "faintingAnswer",
    question: "What to do if someone faints?",
    answer: "Check responsiveness, ensure airway is clear, elevate legs, seek medical help if needed.",
    icon: "💫"
  },
  {
    id: 8,
    category: "First Aid",
    questionKey: "dehydration",
    answerKey: "dehydrationAnswer",
    question: "How to manage dehydration?",
    answer: "Give oral rehydration solution, drink water, avoid sugary or caffeinated drinks.",
    icon: "💧"
  },
  {
    id: 9,
    category: "First Aid",
    questionKey: "foodPoisoning",
    answerKey: "foodPoisoningAnswer",
    question: "What to do in case of food poisoning?",
    answer: "Drink plenty of fluids, rest, avoid solid foods initially, consult doctor if severe.",
    icon: "🤢"
  },
  {
    id: 10,
    category: "Emergency",
    questionKey: "choking",
    answerKey: "chokingAnswer",
    question: "How to help someone choking?",
    answer: "Perform Heimlich maneuver or back blows depending on age and severity.",
    icon: "🫁"
  }
];

type Screen = "categories" | "flashcards" | "complete";

export default function Flashcards() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("categories");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { t, language } = useLanguage();
  
  const filteredCards = selectedCategory 
    ? flashcardsData.filter(card => card.category === selectedCategory)
    : flashcardsData;

  const currentCard = filteredCards[currentIndex];
  const isLastCard = currentIndex >= filteredCards.length - 1;

  const handleNext = () => {
    if (isLastCard) {
      setCurrentScreen("complete");
      return;
    }
    setCurrentIndex(prev => prev + 1);
    setIsFlipped(false);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setCurrentScreen("categories");
    setSelectedCategory(null);
  };

  const startCategory = (category: string) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setIsFlipped(false);
    setCurrentScreen("flashcards");
  };

  const renderCategories = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 rounded-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{t('healthFlashcards')}</h2>
        <p className="text-primary-foreground/80">
          {t('learnHealthTopics')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card 
          className="shadow-lg cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105"
          onClick={() => startCategory("First Aid")}
        >
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mb-2">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <CardTitle className="text-lg">{t('firstAidBasics')}</CardTitle>
            <CardDescription>
              {t('essentialFirstAid')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {flashcardsData.filter(card => card.category === "First Aid").length} {t('cards')}
              </span>
              <Button size="sm" variant="outline">
                {t('startLearning')}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="shadow-lg cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105"
          onClick={() => startCategory("Emergency")}
        >
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center mb-2">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <CardTitle className="text-lg">{t('emergencyProcedures')}</CardTitle>
            <CardDescription>
              {t('criticalEmergency')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {flashcardsData.filter(card => card.category === "Emergency").length} {t('cards')}
              </span>
              <Button size="sm" variant="outline">
                {t('startLearning')}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="shadow-lg cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-105"
          onClick={() => {
            setSelectedCategory(null);
            setCurrentScreen("flashcards");
          }}
        >
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mb-2">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <CardTitle className="text-lg">{t('allTopics')}</CardTitle>
            <CardDescription>
              {t('comprehensiveSession')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {flashcardsData.length} {t('cardsTotal')}
              </span>
              <Button size="sm" variant="outline">
                {t('startAll')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderFlashcards = () => (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentScreen("categories")}
          className="hover:bg-primary/10"
        >
          <Home className="w-4 h-4 mr-2" />
          {t('backToCategories')}
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            {t('progress')}
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            {currentIndex + 1} / {filteredCards.length}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / filteredCards.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Flashcard */}
      {currentCard && (
        <Card className="h-96 mb-6 cursor-pointer transition-all duration-300 hover:shadow-lg">
          <CardContent 
            className="h-full flex flex-col justify-center items-center p-8 text-center"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div className="text-4xl mb-4">{currentCard.icon}</div>
            <div className="mb-4">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                currentCard.category === 'Emergency' 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {t(currentCard.category === 'Emergency' ? 'emergency' : 'firstAid')}
              </span>
            </div>
            {!isFlipped ? (
              <div>
                <h3 className="text-xl font-semibold mb-4">{currentCard.questionKey ? t(currentCard.questionKey) : currentCard.question}</h3>
                <p className="text-sm text-muted-foreground">{t('clickCardAnswer')}</p>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-medium mb-4 text-muted-foreground">{currentCard.questionKey ? t(currentCard.questionKey) : currentCard.question}</h3>
                <p className="text-lg">{currentCard.answerKey ? t(currentCard.answerKey) : currentCard.answer}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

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
          {t('previous')}
        </Button>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {isFlipped ? t('clickCardQuestion') : t('clickCardForAnswer')}
          </p>
        </div>

        <Button
          size="lg"
          onClick={handleNext}
          className="bg-gradient-to-r from-primary to-accent text-white"
        >
          {isLastCard ? t('finish') : t('next')}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );

  const renderComplete = () => (
    <div className="max-w-md mx-auto h-96 flex flex-col items-center justify-center text-center">
      <div className="text-6xl mb-4">🎉</div>
      <h2 className="text-3xl font-bold text-foreground mb-2">
        {t('congratulations')}
      </h2>
      <p className="text-lg text-muted-foreground mb-6">
        {t('completedFlashcards')}
      </p>
      <Button 
        onClick={handleReset}
        size="lg"
        className="bg-gradient-to-r from-primary to-accent text-white font-semibold"
      >
        <RotateCcw className="w-5 h-5 mr-2" />
        {t('startAgain')}
      </Button>
    </div>
  );

  return (
    <div>
      {currentScreen === "categories" && renderCategories()}
      {currentScreen === "flashcards" && renderFlashcards()}
      {currentScreen === "complete" && renderComplete()}
    </div>
  );
}