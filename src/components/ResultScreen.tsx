import { useEffect } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award } from "lucide-react";

interface ResultScreenProps {
  onReplay: () => void;
}

const ResultScreen = ({ onReplay }: ResultScreenProps) => {
  useEffect(() => {
    const fire = () => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#e8a0bf", "#f5c6d0", "#fcead7", "#f9e4c8", "#fdf0e0"],
      });
    };

    fire();
    const timer = setTimeout(fire, 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8 animate-fade-in-up">
        <div className="animate-float">
          <Award className="mx-auto h-20 w-20 text-primary" />
        </div>

        <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-sm opacity-0 animate-fade-in-up animation-delay-200">
          <CardContent className="p-8 sm:p-10 space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Certified Girlfriend
            </h1>
            <p className="text-xl text-primary font-semibold">
              Lifetime Subscription Activated ✨
            </p>
            <p className="text-muted-foreground">
              Relationship Level Up Successful
            </p>
          </CardContent>
        </Card>

        <div className="opacity-0 animate-fade-in-up animation-delay-400">
          <Button
            onClick={onReplay}
            size="lg"
            className="rounded-full px-10 py-6 text-lg animate-glow transition-all duration-300 hover:scale-105"
          >
            Replay
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
