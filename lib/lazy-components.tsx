import dynamic from 'next/dynamic';
import React from 'react';

// Lazy load des composants non critiques pour améliorer le temps de chargement initial
export const AboutSection = dynamic(() => import('@/components/ui/about-section'), {
  loading: () => <div className="min-h-screen" />,
});

export const SkillsSection = dynamic(() => import('@/components/ui/skills-section'), {
  loading: () => <div className="min-h-screen" />,
});

export const ProjectsSection = dynamic(() => import('@/components/ui/projects-section'), {
  loading: () => <div className="min-h-screen" />,
});

export const ExperienceSection = dynamic(() => import('@/components/ui/experience-section'), {
  loading: () => <div className="min-h-screen" />,
});

export const EducationSection = dynamic(() => import('@/components/ui/education-section'), {
  loading: () => <div className="min-h-screen" />,
});

export const ContactSection = dynamic(() => import('@/components/ui/contact-section'), {
  loading: () => <div className="min-h-screen" />,
});

export const Footer = dynamic(() => import('@/components/ui/footer'), {
  loading: () => <div className="h-20" />,
});
