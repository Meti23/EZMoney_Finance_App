import { ChevronRight, Sparkles, PieChart, Target } from "lucide-react";
import { Button } from "./ui/button";

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const slides = [
    {
      icon: Sparkles,
      title: "Track Automatically",
      description: "Connect your accounts and let EZMoney do the heavy lifting. No manual entry needed!",
      color: "#6C5CE7",
      bgColor: "#F0EDFF",
    },
    {
      icon: PieChart,
      title: "See Where Your Money Goes",
      description: "Beautiful charts and insights show exactly how you spend, in seconds.",
      color: "#00D4AA",
      bgColor: "#E9F9F5",
    },
    {
      icon: Target,
      title: "Set Simple Goals",
      description: "Save for what matters. We'll help you get there, one step at a time.",
      color: "#FFB84D",
      bgColor: "#FFF5E6",
    },
  ];

  const [currentSlide, setCurrentSlide] = React.useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between p-6 max-w-md mx-auto">
      {/* Skip button */}
      <div className="w-full flex justify-end">
        <Button variant="ghost" onClick={onComplete} className="text-muted-foreground">
          Skip
        </Button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
        <div 
          className="w-32 h-32 rounded-[2rem] flex items-center justify-center"
          style={{ backgroundColor: slide.bgColor }}
        >
          <Icon size={64} style={{ color: slide.color }} strokeWidth={2} />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl">{slide.title}</h1>
          <p className="text-muted-foreground max-w-sm mx-auto">
            {slide.description}
          </p>
        </div>
      </div>

      {/* Bottom section */}
      <div className="w-full space-y-6">
        {/* Dots indicator */}
        <div className="flex items-center justify-center gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? "w-8 bg-primary" 
                  : "w-2 bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Next button */}
        <Button 
          onClick={handleNext}
          size="lg"
          className="w-full rounded-2xl h-14"
        >
          {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
          <ChevronRight className="ml-2" size={20} />
        </Button>
      </div>
    </div>
  );
}

import * as React from "react";
