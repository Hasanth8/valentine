import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { quizQuestions } from "@/data/quizQuestions";

interface QuizScreenProps {
  onComplete: () => void;
}

const QuizScreen = ({ onComplete }: QuizScreenProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [shakingIndex, setShakingIndex] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const question = quizQuestions[currentIndex];
  const isLastQuestion = currentIndex === quizQuestions.length - 1;
  const progressPercent = ((currentIndex) / quizQuestions.length) * 100;

  const handleLoadingScreen = useCallback(() => {
    setShowLoading(true);
    setLoadingProgress(0);

    const duration = 2000;
    const interval = 50;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setLoadingProgress(Math.min((step / steps) * 100, 100));
      if (step >= steps) {
        clearInterval(timer);
        setTimeout(() => onComplete(), 300);
      }
    }, interval);
  }, [onComplete]);

  const handleOptionClick = (optionIndex: number) => {
    if (optionIndex === question.correctIndex) {
      if (isLastQuestion) {
        handleLoadingScreen();
      } else {
        setCurrentIndex((prev) => prev + 1);
        setAttemptCount(0);
      }
    } else {
      setShakingIndex(optionIndex);
      setTimeout(() => setShakingIndex(null), 500);

      const message =
        question.wrongResponseByOption?.[optionIndex] ??
        question.wrongResponses[Math.min(attemptCount, question.wrongResponses.length - 1)];
      setPopupMessage(message);
      setShowPopup(true);
      setAttemptCount((prev) => prev + 1);
    }
  };

  if (showLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="max-w-sm w-full text-center space-y-6 animate-fade-in-up">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">
              Calculating girlfriend eligibility...
            </h2>
            <p className="text-muted-foreground text-sm">Please wait while we process your results</p>
          </div>
          <Progress value={loadingProgress} className="h-3 rounded-full" />
          <p className="text-sm text-muted-foreground">{Math.round(loadingProgress)}%</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        {/* Progress */}
        <div className="space-y-2 animate-fade-in-up">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Question {currentIndex + 1} / {quizQuestions.length}</span>
          </div>
          <Progress value={progressPercent} className="h-2 rounded-full" />
        </div>

        {/* Question */}
        <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm animate-fade-in-up animation-delay-100">
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(index)}
                  className={`w-full text-left p-4 rounded-xl border border-border bg-background
                    hover:bg-accent hover:border-primary/30 transition-all duration-200
                    text-foreground text-sm sm:text-base
                    ${shakingIndex === index ? "animate-shake border-destructive bg-destructive/5" : ""}
                  `}
                >
                  {option}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Wrong answer popup */}
        <Dialog open={showPopup} onOpenChange={setShowPopup}>
          <DialogContent className="rounded-2xl border-none shadow-2xl max-w-sm">
            <DialogHeader>
              <DialogTitle className="text-center text-lg">Nope! {question.wrongPopupEmoji ?? "😂"}</DialogTitle>
              <DialogDescription className="text-center text-base pt-2">
                {popupMessage}
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center pt-2">
              <Button
                onClick={() => setShowPopup(false)}
                className="rounded-full px-8"
              >
                Try Again
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default QuizScreen;
