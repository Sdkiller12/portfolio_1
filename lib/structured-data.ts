import { Person, WithContext } from "schema-dts";

export function getPersonStructuredData(): WithContext<Person> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dieudonne Soro",
    alternateName: "DS",
    jobTitle: "Développeur Web & Intelligence Artificielle",
    description: "Développeur Web & IA spécialisé dans les solutions tech pour l'Afrique. Étudiant en Ingénierie Réseaux & Télécommunications.",
    url: "https://www.dieudonne-soro.com",
    image: "https://www.dieudonne-soro.com/hero-photo.jpg",
    email: "sorodieudonne73@gmail.com",
    telephone: "+2250160668560",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abidjan",
      addressCountry: "CI",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Université Félix Houphouët-Boigny Cocody",
      sameAs: "https://www.univ-fhb.edu.ci",
    },
    knowsAbout: [
      "Développement Web",
      "Intelligence Artificielle",
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "Réseaux & Télécommunications",
      "Cybersécurité",
      "Fintech",
    ],
    knowsLanguage: [
      {
        "@type": "Language",
        name: "Français",
        alternateName: "fr",
      },
      {
        "@type": "Language",
        name: "Anglais",
        alternateName: "en",
      },
    ],
    sameAs: [
      "https://github.com/Sdkiller12",
      "https://www.linkedin.com/in/dieudonne-soro", // À mettre à jour
    ],
    worksFor: {
      "@type": "Organization",
      name: "Cybersquad",
      description: "Initiative étudiante en cybersécurité",
    },
  };
}

export function getWebSiteStructuredData(): WithContext<any> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dieudonne Soro - Portfolio",
    description: "Portfolio professionnel de Dieudonne Soro, Développeur Web & IA",
    url: "https://www.dieudonne-soro.com",
    author: {
      "@type": "Person",
      name: "Dieudonne Soro",
    },
    inLanguage: "fr-FR",
    copyrightYear: 2025,
    copyrightHolder: {
      "@type": "Person",
      name: "Dieudonne Soro",
    },
  };
}

export function getProfilePageStructuredData(): WithContext<any> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: "2025-01-01T00:00:00+00:00",
    dateModified: new Date().toISOString(),
    mainEntity: getPersonStructuredData(),
  };
}

export function getBreadcrumbStructuredData(): WithContext<any> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://www.dieudonne-soro.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "À propos",
        item: "https://www.dieudonne-soro.com#about",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Projets",
        item: "https://www.dieudonne-soro.com#projects",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Contact",
        item: "https://www.dieudonne-soro.com#contact",
      },
    ],
  };
}
