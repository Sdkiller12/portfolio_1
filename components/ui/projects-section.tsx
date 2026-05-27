"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

const projects = [
  {
    featured: true,
    type: "Hackathon · Culture & Patrimoine",
    title: "Moyé Ci — Valorisation de la culture ivoirienne",
    description: "Plateforme web dédiée à la promotion et à la valorisation du patrimoine culturel ivoirien. Développée lors du Technovore Hackathon 2026 organisé par l'ESATIC, cette solution met en lumière les traditions, l'art, la gastronomie et l'histoire de la Côte d'Ivoire à travers une expérience digitale immersive.",
    stack: ["React", "UI/UX Design", "Figma", "Culture Tech", "Web Design"],
    status: "Technovore Hackathon 2026",
    link: "#",
    images: []
  },
  {
    type: "E-Commerce · Mode",
    title: "Luxe Mode",
    description: "Site e-commerce moderne dédié à la mode de luxe. Plateforme complète avec catalogue de produits, panier d'achat, système de paiement sécurisé et interface utilisateur élégante pour une expérience shopping premium.",
    stack: ["React", "Next.js", "E-Commerce", "UI/UX", "Responsive Design"],
    status: "Complété",
    link: "https://luxe-mode.vercel.app/",
    images: [
      "/Ecommerce1.png",
      "/Ecommerce2.png",
      "/Ecommerce3.png",
      "/Ecommerce4.png"
    ]
  },
  {
    type: "IA / Vision",
    title: "Thermal Vision AI",
    description: "Application de vision par ordinateur basée sur Python qui estime la température des objets détectés à l'aide de YOLOv8 et de modèles heuristiques/de régression.",
    stack: ["Python", "YOLOv8", "Vision IA", "Régression"],
    status: "Complété",
    link: "#",
    images: []
  },
  {
    type: "Fintech · Mobile",
    title: "PayFlow CI",
    description: "Application de gestion de paiements mobile money pour l'Afrique de l'Ouest. Suivi et gestion des transactions multi-opérateurs (Orange Money, Wave, MTN MoMo) en un seul endroit.",
    stack: ["React Native", "Expo", "API REST", "Mobile Money"],
    status: "En cours",
    link: "#",
    images: []
  }
];

export default function ProjectsSection() {
  const [isDark, setIsDark] = useState(true);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const openProjectModal = (index: number) => {
    if (projects[index].images.length > 0) {
      setSelectedProject(index);
      setCurrentImageIndex(0);
    }
  };

  const closeModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProject !== null) {
      setCurrentImageIndex((prev) => 
        prev === projects[selectedProject].images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject !== null) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? projects[selectedProject].images.length - 1 : prev - 1
      );
    }
  };

  return (
    <section 
      id="projects" 
      className="py-24 px-6 transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="text-xs font-medium tracking-[0.12em] uppercase mb-3" style={{ color: "#00E5C0" }}>
          Projets
        </div>
        <h2 
          className="text-4xl md:text-5xl font-bold mb-4" 
          style={{ 
            fontFamily: "'Fira Code', monospace", 
            letterSpacing: "-0.03em",
            color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
          }}
        >
          Ce que j'ai construit
        </h2>
        <p 
          className="max-w-[520px] mb-14 transition-colors" 
          style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
        >
          Des projets réels, des problèmes concrets, des solutions fonctionnelles.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-2xl overflow-hidden flex flex-col transition-all duration-250 hover:-translate-y-1.5 cursor-pointer ${
                project.featured ? "lg:col-span-2" : ""
              }`}
              style={{
                backgroundColor: isDark ? "hsl(0 0% 5%)" : "hsl(0 0% 95%)",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(0, 229, 192, 0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
              }}
            >
              {project.images.length > 0 && (
                <div className="relative w-full h-64 overflow-hidden">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className={`p-8 flex-1 ${project.featured ? "lg:flex lg:items-center lg:gap-8" : ""}`}>
                <div className="flex-1">
                  {project.featured && (
                    <div 
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs tracking-wider uppercase font-medium mb-4"
                      style={{
                        backgroundColor: "rgba(0, 102, 255, 0.1)",
                        border: "1px solid rgba(0, 102, 255, 0.3)",
                        color: "#5B9BFF",
                      }}
                    >
                      ★ Projet phare
                    </div>
                  )}
                  <div className="mb-5">
                    <span 
                      className="text-xs font-medium tracking-[0.1em] uppercase px-3 py-1 rounded-full"
                      style={{
                        color: "#00E5C0",
                        backgroundColor: "rgba(0, 229, 192, 0.08)",
                        border: "1px solid rgba(0, 229, 192, 0.2)",
                      }}
                    >
                      {project.type}
                    </span>
                  </div>
                  <h3 
                    className="text-xl md:text-2xl font-bold mb-3" 
                    style={{ 
                      fontFamily: "'Fira Code', monospace", 
                      letterSpacing: "-0.02em",
                      color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p 
                    className="text-sm leading-relaxed mb-5 transition-colors" 
                    style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
                  >
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-xs px-3 py-1 rounded-full transition-colors"
                        style={{
                          backgroundColor: isDark ? "hsl(0 0% 10%)" : "hsl(0 0% 90%)",
                          color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)",
                          border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div 
                className="px-8 py-4 flex items-center justify-between transition-colors"
                style={{
                  borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                }}
              >
                <div className="flex gap-3">
                  {project.images.length > 0 && (
                    <button 
                      onClick={() => openProjectModal(index)}
                      className="text-sm font-medium flex items-center gap-2 transition-all hover:gap-3" 
                      style={{ color: "#00E5C0" }}
                    >
                      Voir les images →
                    </button>
                  )}
                  {project.link !== "#" && (
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium flex items-center gap-2 transition-all hover:gap-3" 
                      style={{ color: "#00E5C0" }}
                    >
                      Visiter le site →
                    </a>
                  )}
                </div>
                <span 
                  className="text-xs flex items-center gap-2 transition-colors" 
                  style={{ color: isDark ? "hsl(0 0% 60%)" : "hsl(0 0% 40%)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#00E5C0" }}></span>
                  {project.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal pour afficher les images */}
        {selectedProject !== null && projects[selectedProject].images.length > 0 && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.9)" }}
            onClick={closeModal}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 z-10"
            >
              ×
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 text-white text-4xl hover:text-gray-300 z-10"
            >
              ‹
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 text-white text-4xl hover:text-gray-300 z-10"
            >
              ›
            </button>

            <div 
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[80vh]">
                <Image
                  src={projects[selectedProject].images[currentImageIndex]}
                  alt={`${projects[selectedProject].title} - Image ${currentImageIndex + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
              
              <div className="text-center mt-4 text-white">
                <h3 className="text-2xl font-bold mb-2">{projects[selectedProject].title}</h3>
                <p className="text-sm text-gray-400">
                  Image {currentImageIndex + 1} / {projects[selectedProject].images.length}
                </p>
              </div>

              {/* Miniatures */}
              <div className="flex justify-center gap-2 mt-4 flex-wrap">
                {projects[selectedProject].images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`relative w-20 h-20 rounded overflow-hidden ${
                      idx === currentImageIndex ? 'ring-2 ring-[#00E5C0]' : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Miniature ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
