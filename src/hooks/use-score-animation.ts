import { useState, useEffect } from "react";
import { ANIMATION_CONFIG } from "@/lib/constants";
import type { ScoreAnimationState } from "@/types";

interface UseScoreAnimationProps {
  originalScore: number;
  optimizedScore: number;
  enabled?: boolean;
}

export const useScoreAnimation = ({
  originalScore,
  optimizedScore,
  enabled = true,
}: UseScoreAnimationProps): ScoreAnimationState => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [animatedOriginalScore, setAnimatedOriginalScore] = useState(0);

  useEffect(() => {
    if (!enabled || optimizedScore === 0) return;

    const animateOriginal = () => {
      let current = 0;
      const increment = originalScore / ANIMATION_CONFIG.originalScoreSteps;
      const interval = setInterval(() => {
        current += increment;
        if (current >= originalScore) {
          setAnimatedOriginalScore(originalScore);
          clearInterval(interval);
          animateOptimized();
        } else {
          setAnimatedOriginalScore(Math.round(current));
        }
      }, ANIMATION_CONFIG.stepInterval);
    };

    const animateOptimized = () => {
      let current = originalScore;
      const increment = (optimizedScore - originalScore) / ANIMATION_CONFIG.optimizedScoreSteps;
      const interval = setInterval(() => {
        current += increment;
        if (current >= optimizedScore) {
          setAnimatedScore(optimizedScore);
          clearInterval(interval);
        } else {
          setAnimatedScore(Math.round(current));
        }
      }, ANIMATION_CONFIG.stepInterval);
    };

    animateOriginal();
  }, [originalScore, optimizedScore, enabled]);

  return { animatedScore, animatedOriginalScore };
};

