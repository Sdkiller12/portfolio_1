"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, TranslationType, LanguageType } from "./translations";

type LanguageContextType = {
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  t: TranslationType;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageType>("fr");

  useEffect(() => {
    // Try to get saved language on mount
    const saved = localStorage.getItem("portfolio-language") as LanguageType;
    if (saved && (saved === "fr" || saved === "en")) {
      setLanguageState(saved);
    } else {
      // Default to browser language if possible
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === "en") setLanguageState("en");
    }
  }, []);

  const setLanguage = (lang: LanguageType) => {
    setLanguageState(lang);
    localStorage.setItem("portfolio-language", lang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
