"use client";

import React, { useState, useEffect } from "react";

const contacts = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: "sorodieudonne73@gmail.com",
    href: "mailto:sorodieudonne73@gmail.com"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    label: "Portfolio",
    href: "https://www.reallygreatsite.com"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    label: "GitHub",
    href: "https://github.com/Sdkiller12?tab=repositories"
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l.94-.94a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17.9z"/>
      </svg>
    ),
    label: "+225 01 60 66 85 60",
    href: "tel:+2250160668560"
  }
];

export default function ContactSection() {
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
      id="contact" 
      className="py-24 px-6 text-center relative overflow-hidden transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      {/* Glow effect */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: "rgba(0, 229, 192, 0.06)" }}
      ></div>

      <div className="max-w-screen-xl mx-auto relative z-10">
        <div className="text-xs font-medium tracking-[0.12em] uppercase mb-3" style={{ color: "#00E5C0" }}>
          Contact
        </div>
        <h2 
          className="text-4xl md:text-5xl font-bold mb-4 max-w-[600px] mx-auto" 
          style={{ 
            fontFamily: "'Fira Code', monospace", 
            letterSpacing: "-0.03em",
            color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
          }}
        >
          Travaillons ensemble
        </h2>
        <p 
          className="max-w-[520px] mx-auto mb-10 transition-colors" 
          style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
        >
          Je suis ouvert aux opportunités de collaboration, de stage, ou de freelance. N'hésite pas à me contacter.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {contacts.map((contact, index) => (
            <a
              key={index}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 px-7 py-3.5 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-1"
              style={{
                border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                backgroundColor: isDark ? "hsl(0 0% 5%)" : "hsl(0 0% 95%)",
                color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(0, 229, 192, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
              }}
            >
              <span className="opacity-70">{contact.icon}</span>
              {contact.label}
            </a>
          ))}
        </div>

        {/* CV Preview Section */}
        <div className="max-w-4xl mx-auto mb-8">
          <h3 
            className="text-2xl font-bold mb-6" 
            style={{ 
              fontFamily: "'Fira Code', monospace",
              color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
            }}
          >
            Mon CV
          </h3>
          <div 
            className="rounded-xl overflow-hidden transition-all duration-200"
            style={{
              border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
              backgroundColor: isDark ? "hsl(0 0% 5%)" : "hsl(0 0% 95%)",
            }}
          >
            {/* PDF Preview */}
            <div className="relative w-full" style={{ height: "600px" }}>
              <iframe
                src="/CV-Dieudonne-Soro.pdf"
                className="w-full h-full"
                title="CV Preview"
                style={{ border: "none" }}
              />
            </div>
          </div>
        </div>

        <div>
          <a
            href="/CV-Dieudonne-Soro.pdf"
            download="CV-Dieudonne-Soro.pdf"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-lg text-base font-medium transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: "#00E5C0",
              color: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 0%)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 40px rgba(0, 229, 192, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Télécharger mon CV
          </a>
        </div>
      </div>
    </section>
  );
}
