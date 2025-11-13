import { useState, useEffect } from "react";
import { ANIMATION_CONFIG } from "../data/constants";

export const useTypingAnimation = (text: string) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, ANIMATION_CONFIG.TYPING_DELAY);

    return () => clearInterval(typingInterval);
  }, [text]);

  return { displayText };
};
