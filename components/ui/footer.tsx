"use client";

import React, { useState, useEffect } from "react";

export default function Footer() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <footer 
      className="px-6 py-8 transition-colors"
      style={{
        borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
      }}
    >
      <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div 
          className="font-bold" 
          style={{ 
            fontFamily: "'Fira Code', monospace",
            color: "#00E5C0",
          }}
        >
          DS.
        </div>
        <span 
          className="transition-colors" 
          style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
        >
          © 2025 Dieudonne Soro — Abidjan, Côte d'Ivoire
        </span>
        <span 
          className="transition-colors" 
          style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
        >
          Anglais · Français
        </span>
      </div>
    </footer>
  );
}
