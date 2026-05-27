"use client";

import React, { useState, useEffect } from "react";

const experiences = [
  {
    date: "2026",
    title: "Développeur Web & IA",
    org: "Hackathon ESATIC / TechnoVore",
    description: "Travail en équipe sur un projet technique complexe avec des contraintes fortes. Développement de compétences en rigueur, résolution de problèmes et collaboration avec l'outil Github.",
    tags: ["React", "IA", "GitHub"]
  },
  {
    date: "2025 — Présent",
    title: "Fondateur & Lead",
    org: "Cybersquad — Initiative étudiante",
    description: "Création et animation d'un groupe de cybersécurité étudiant. Organisation de sessions de formation, collaboration technique entre pairs et apprentissage structuré des fondamentaux de la sécurité.",
    tags: ["Cybersécurité", "Leadership", "Formation"]
  },
  {
    date: "2024",
    title: "Développeur Web (Académique)",
    org: "Projets universitaires — UFHB Cocody",
    description: "Développement d'applications web avec HTML, CSS, JavaScript et React. Optimisation des performances et intégration de solutions techniques pour des cas d'usage réels.",
    tags: ["HTML/CSS/JS", "React", "Optimisation"]
  }
];

export default function ExperienceSection() {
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
      id="experience" 
      className="py-24 px-6 transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="text-xs font-medium tracking-[0.12em] uppercase mb-3" style={{ color: "#00E5C0" }}>
          Expérience
        </div>
        <h2 
          className="text-4xl md:text-5xl font-bold mb-14" 
          style={{ 
            fontFamily: "'Fira Code', monospace", 
            letterSpacing: "-0.03em",
            color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
          }}
        >
          Mon parcours
        </h2>

        <div className="max-w-3xl">
          {experiences.map((exp, index) => (
            <div key={index} className="grid grid-cols-[140px_1fr] gap-10 pb-12 relative">
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div 
                  className="absolute left-[139px] top-2 bottom-0 w-px transition-colors"
                  style={{ backgroundColor: isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)" }}
                ></div>
              )}
              
              {/* Date */}
              <div 
                className="text-sm text-right pt-1 pr-4 transition-colors" 
                style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
              >
                {exp.date}
              </div>

              {/* Dot */}
              <div 
                className="absolute left-[131px] top-2 w-4 h-4 rounded-full border-2 transition-colors"
                style={{
                  borderColor: "#00E5C0",
                  backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
                }}
              ></div>

              {/* Content */}
              <div>
                <h3 
                  className="text-lg font-bold mb-1" 
                  style={{ 
                    fontFamily: "'Fira Code', monospace",
                    color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                  }}
                >
                  {exp.title}
                </h3>
                <div className="text-sm mb-3" style={{ color: "#00E5C0" }}>
                  {exp.org}
                </div>
                <p 
                  className="text-sm mb-3 transition-colors" 
                  style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
                >
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 rounded-full text-xs transition-colors"
                      style={{
                        backgroundColor: isDark ? "hsl(0 0% 5%)" : "hsl(0 0% 95%)",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                        color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
