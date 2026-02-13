import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface LetterScreenProps {
  onContinue: () => void;
}

const LetterScreen = ({ onContinue }: LetterScreenProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="max-w-lg w-full space-y-6 animate-fade-in-up">
        <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm">
          <CardContent className="p-8 sm:p-10">
            <div className="space-y-4 text-foreground leading-relaxed">
              <p className="text-lg italic text-muted-foreground">My dearest,</p>

              <p>
                I didn't have much planned, but I knew I wanted to do something for you. Something a little different. Something that would surprise you… and maybe give us something to laugh about later.
              </p>

              <p>
                It's been three years since I've known you. Somehow it doesn't feel that long, because time moves differently when I'm around you. And after all this time, the fact that we're finally stepping into something more feels special — not dramatic, not rushed — just right.
              </p>

              <p>
                What I love most is that we didn't start as strangers. We built this slowly. We already know each other's flaws, moods, and chaos… and still chose this.
              </p>

              <p>
                I know I can be overwhelming sometimes. Thank you for being patient with me when I am. I'm learning, growing — and I want to keep doing that with you.
              </p>

              <p>
                I've been holding this back all week because I wanted to say it properly.
              </p>

              <p className="font-medium">
                I love you.
              </p>

              <p>
                And I'm really glad it's you.
              </p>

              <p className="text-right italic text-muted-foreground pt-2">
                Forever yours ❤️
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center opacity-0 animate-fade-in-up animation-delay-300">
          <Button
            onClick={onContinue}
            size="lg"
            className="rounded-full px-8 py-6 text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Prove you know us
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LetterScreen;
