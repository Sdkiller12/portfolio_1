"use client";

import React, { useState, useEffect } from "react";

export default function AboutSection() {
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
      id="about" 
      className="py-24 px-6 transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="relative">
            <div 
              className="w-full max-w-[380px] aspect-[3/4] rounded-2xl overflow-hidden transition-colors"
              style={{
                backgroundColor: isDark ? "hsl(0 0% 5%)" : "hsl(0 0% 95%)",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
              }}
            >
              <img
                src="/about-photo.jpg"
                alt="Dieudonne Soro"
                className="w-full h-full object-cover"
              />
            </div>
            <div 
              className="absolute bottom-[-20px] right-[-20px] rounded-xl p-4 transition-colors"
              style={{
                backgroundColor: "#00E5C0",
                color: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 0%)",
              }}
            >
              <div className="text-3xl font-bold leading-none" style={{ fontFamily: "'Fira Code', monospace" }}>2+</div>
              <div className="text-xs font-medium opacity-80">ans d'expérience</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="text-xs font-medium tracking-[0.12em] uppercase mb-3" style={{ color: "#00E5C0" }}>
              À propos
            </div>
            <h2 
              className="text-4xl md:text-5xl font-bold mb-6 leading-tight" 
              style={{ 
                fontFamily: "'Fira Code', monospace", 
                letterSpacing: "-0.03em",
                color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
              }}
            >
              Animé par la tech,<br/>guidé par l'impact.
            </h2>
            <div 
              className="space-y-5 transition-colors" 
              style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
            >
              <p>Étudiant en Ingénierie Réseaux & Télécommunications à l'Université Félix Houphouët-Boigny Cocody, j'associe des compétences réseau solides à une forte orientation développement web et intelligence artificielle.</p>
              <p>Je conçois des applications du design à l'architecture, en passant par le prototype fonctionnel. Mon ambition : résoudre des problèmes réels avec des solutions tech adaptées au contexte africain.</p>
              <p>Fondateur de <strong style={{ color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)" }}>Cybersquad</strong>, une initiative étudiante en cybersécurité. Participant actif à des hackathons Fintech/InsurTech.</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-8">
              {["Résolution de problèmes", "IA & Data", "Cybersécurité", "Fintech Africa", "UI/UX"].map((tag) => (
                <span 
                  key={tag} 
                  className="px-4 py-2 rounded-full text-sm transition-colors"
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
      </div>
    </section>
  );
}
