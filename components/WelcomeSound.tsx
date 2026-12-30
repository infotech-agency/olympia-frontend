"use client";

import { useEffect } from "react";

export default function WelcomeSound() {
  useEffect(() => {
    const stop = () => {
      window.removeEventListener("click", play);
      window.removeEventListener("keydown", play);
    };

    const play = () => {
      stop();
      if (!("speechSynthesis" in window)) return;
      const speech = new SpeechSynthesisUtterance(
        "Welcome to Olympia Relocare",
      );
      speech.lang = "en-IN";
      speech.rate = 0.95;
      window.speechSynthesis.speak(speech);
    };

    window.addEventListener("click", play);
    window.addEventListener("keydown", play);
    return stop;
  }, []);

  return null;
}