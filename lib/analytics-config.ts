export const analyticsConfig = {
  // Google Analytics
  googleAnalytics: {
    enabled: false, // Mettre à true pour activer
    measurementId: "G-XXXXXXXXXX", // Remplacer par votre ID
  },
  
  // Plausible Analytics (Alternative privacy-friendly)
  plausible: {
    enabled: false, // Mettre à true pour activer
    domain: "yourdomain.com", // Remplacer par votre domaine
  },
};

// Fonction pour tracker des événements personnalisés
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  // Google Analytics
  if (analyticsConfig.googleAnalytics.enabled && typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", eventName, properties);
  }
  
  // Plausible Analytics
  if (analyticsConfig.plausible.enabled && typeof window !== "undefined" && (window as any).plausible) {
    (window as any).plausible(eventName, { props: properties });
  }
}

// Événements prédéfinis
export const events = {
  // Contact
  contactFormSubmit: () => trackEvent("contact_form_submit"),
  contactFormError: (error: string) => trackEvent("contact_form_error", { error }),
  
  // Navigation
  menuOpen: () => trackEvent("menu_open"),
  menuClose: () => trackEvent("menu_close"),
  
  // Projets
  projectView: (projectName: string) => trackEvent("project_view", { project: projectName }),
  projectImageView: (projectName: string, imageIndex: number) => 
    trackEvent("project_image_view", { project: projectName, image: imageIndex }),
  projectLinkClick: (projectName: string, url: string) => 
    trackEvent("project_link_click", { project: projectName, url }),
  
  // CV
  cvDownload: () => trackEvent("cv_download"),
  cvView: () => trackEvent("cv_view"),
  
  // Thème
  themeToggle: (theme: "dark" | "light") => trackEvent("theme_toggle", { theme }),
  
  // Scroll
  scrollToTop: () => trackEvent("scroll_to_top"),
  
  // Social
  socialLinkClick: (platform: string) => trackEvent("social_link_click", { platform }),
};
