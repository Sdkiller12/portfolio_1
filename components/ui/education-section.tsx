"use client";

import React, { useState, useEffect } from "react";

const education = [
  {
    badge: "En cours · 2025–2026",
    degree: "Licence 2 — Ingénierie Réseaux & Télécommunications",
    school: "Université Félix Houphouët-Boigny Cocody — Formation Pro IMERTEL",
    modules: ["Réseaux avancés", "Sécurité", "Programmation C", "Systèmes"]
  },
  {
    badge: "Obtenu · 2024–2025",
    degree: "Licence 1 — Ingénierie Réseaux & Télécommunications",
    school: "Université Félix Houphouët-Boigny Cocody — Formation Pro IMERTEL",
    modules: ["Réseaux IP", "Algorithmique", "Architecture", "Maths"]
  }
];

export default function EducationSection() {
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
    <section 
      id="education" 
      className="py-24 px-6 transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="text-xs font-medium tracking-[0.12em] uppercase mb-3" style={{ color: "#00E5C0" }}>
          Formation
        </div>
        <h2 
          className="text-4xl md:text-5xl font-bold mb-14" 
          style={{ 
            fontFamily: "'Fira Code', monospace", 
            letterSpacing: "-0.03em",
            color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
          }}
        >
          Parcours académique
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="rounded-xl p-7 transition-all duration-200 hover:-translate-y-1"
              style={{
                backgroundColor: isDark ? "hsl(0 0% 5%)" : "hsl(0 0% 95%)",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(0, 229, 192, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
              }}
            >
              <span 
                className="inline-block px-3 py-1 rounded-full text-xs tracking-wider uppercase mb-4"
                style={{
                  backgroundColor: "rgba(0, 229, 192, 0.08)",
                  border: "1px solid rgba(0, 229, 192, 0.2)",
                  color: "#00E5C0",
                }}
              >
                {edu.badge}
              </span>
              <h3 
                className="text-base font-bold mb-2" 
                style={{ 
                  fontFamily: "'Fira Code', monospace",
                  color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                }}
              >
                {edu.degree}
              </h3>
              <div 
                className="text-sm mb-3 transition-colors" 
                style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
              >
                {edu.school}
              </div>
              <div className="flex flex-wrap gap-2">
                {edu.modules.map((module) => (
                  <span 
                    key={module} 
                    className="px-3 py-1 rounded-full text-xs transition-colors"
                    style={{
                      backgroundColor: isDark ? "hsl(0 0% 10%)" : "hsl(0 0% 90%)",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                      color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)",
                    }}
                  >
                    {module}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
