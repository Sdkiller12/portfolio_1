"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useTheme } from "@/lib/theme-context";
import { events } from "@/lib/analytics-config";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    events.scrollToTop();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-primary/30 animate-in fade-in slide-in-from-bottom-5"
      aria-label="Back to top"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
}
