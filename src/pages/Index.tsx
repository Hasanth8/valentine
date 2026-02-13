import { useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import LetterScreen from "@/components/LetterScreen";
import QuizScreen from "@/components/QuizScreen";
import ResultScreen from "@/components/ResultScreen";

type Screen = "welcome" | "letter" | "quiz" | "result";

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");

  const handleReplay = () => setCurrentScreen("welcome");

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === "welcome" && (
        <WelcomeScreen onStart={() => setCurrentScreen("letter")} />
      )}
      {currentScreen === "letter" && (
        <LetterScreen onContinue={() => setCurrentScreen("quiz")} />
      )}
      {currentScreen === "quiz" && (
        <QuizScreen onComplete={() => setCurrentScreen("result")} />
      )}
      {currentScreen === "result" && (
        <ResultScreen onReplay={handleReplay} />
      )}
    </div>
  );
};

export default Index;
