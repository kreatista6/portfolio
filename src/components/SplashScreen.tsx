"use client";

import { useState, useCallback } from "react";
import LetterGlitch from "./LetterGlitch";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<"glitching" | "revealed" | "splitting">("glitching");

  const handleRevealed = useCallback(() => {
    setPhase("revealed");
    setTimeout(() => setPhase("splitting"), 400);
  }, []);

  const handleSplitEnd = useCallback(() => {
    onComplete();
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0e1510] overflow-hidden splash-screen ${
        phase === "splitting" ? "splitting" : ""
      }`}
      onAnimationEnd={(e) => {
        if (e.animationName === "splitOpen") handleSplitEnd();
      }}
    >
      <LetterGlitch
        targetText="PRAVEEN CHOUDHARY"
        glitchSpeed={40}
        scrambleSpeed={60}
        onRevealed={handleRevealed}
        className="absolute inset-0 w-full h-full"
      />

      <style>{`
        .splash-screen.splitting {
          animation: splitOpen 0.8s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }

        @keyframes splitOpen {
          0% {
            clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
          }
          100% {
            clip-path: polygon(50% 0, 50% 0, 50% 100%, 50% 100%);
          }
        }
      `}</style>
    </div>
  );
}
