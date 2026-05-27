"use client";

import React, { useState, useEffect } from "react";

const skills = [
  {
    title: "Langages",
    items: ["JavaScript (ES6+)", "Dart", "C", "HTML / CSS"]
  },
  {
    title: "Développement",
    items: ["React / React Native", "Flutter", "Expo", "API REST"]
  },
  {
    title: "Outils",
    items: ["Git / GitHub", "Figma", "Linux / WSL", "Python (bases IA)"]
  },
  {
    title: "Réseaux",
    items: ["IP / Subnetting", "Sécurité réseau", "Architecture système", "Modélisation des flux"]
  }
];

export default function SkillsSection() {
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
      id="skills" 
      className="py-24 px-6 transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="text-xs font-medium tracking-[0.12em] uppercase mb-3" style={{ color: "#00E5C0" }}>
          Compétences
        </div>
        <h2 
          className="text-4xl md:text-5xl font-bold mb-4" 
          style={{ 
            fontFamily: "'Fira Code', monospace", 
            letterSpacing: "-0.03em",
            color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
          }}
        >
          Ce que je maîtrise
        </h2>
        <p 
          className="max-w-[520px] mb-14 transition-colors" 
          style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
        >
          Un stack polyvalent couvrant le frontend, le backend, les réseaux et les outils de design.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="rounded-xl p-6 transition-all duration-200 hover:-translate-y-1"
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
              <h3 
                className="text-sm font-bold tracking-wider uppercase mb-3" 
                style={{ 
                  fontFamily: "'Fira Code', monospace",
                  color: "#00E5C0",
                }}
              >
                {skill.title}
              </h3>
              <ul className="space-y-2">
                {skill.items.map((item) => (
                  <li 
                    key={item} 
                    className="text-sm flex items-center gap-2 transition-colors"
                    style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
                  >
                    <span className="w-1 h-1 rounded-full opacity-50 flex-shrink-0" style={{ backgroundColor: "#00E5C0" }}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
