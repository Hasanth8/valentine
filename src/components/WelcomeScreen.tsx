import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="animate-fade-in-up max-w-md w-full text-center space-y-8">
        <div className="animate-float">
          <Heart className="mx-auto h-16 w-16 text-primary fill-primary opacity-80" />
        </div>

        <div className="space-y-3 opacity-0 animate-fade-in-up animation-delay-200">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
            Happy Valentine's Day
          </h1>
          <p className="text-lg text-muted-foreground">
            A small interactive experience for you
          </p>
        </div>

        <div className="opacity-0 animate-fade-in-up animation-delay-400">
          <Button
            onClick={onStart}
            size="lg"
            className="rounded-full px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Start
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
