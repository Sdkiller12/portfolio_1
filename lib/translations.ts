export type LanguageType = "fr" | "en";

export const translations = {
  fr: {
    nav: {
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Parcours",
      contact: "Contact",
    },
    hero: {
      bio: "Développeur Web & IA — Solutions tech pour l'Afrique",
      ctaContact: "Me Contacter",
      ctaProjects: "Voir mes Projets",
    },
    about: {
      title: "À propos",
      heading: "Transformer des idées en",
      headingHighlight: "solutions performantes",
      description1: "Je suis un développeur passionné avec une forte appétence pour l'architecture web et les réseaux. Mon objectif est de créer des solutions techniques robustes et scalables, particulièrement adaptées aux défis du continent africain.",
      description2: "Mon approche combine rigueur académique et innovation continue, en m'appuyant sur des technologies modernes pour résoudre des problèmes concrets.",
      tags: ["Rigueur", "Innovation", "Problem Solving", "Scalability"],
      experienceLabel: "ans d'expérience",
    },
    skills: {
      title: "Compétences",
      heading: "Expertise",
      headingHighlight: "technique",
      data: [
        {
          title: "Langages",
          items: ["JavaScript (ES6+)", "TypeScript", "Dart", "C", "HTML / CSS"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
        },
        {
          title: "Développement Frontend & Mobile",
          items: ["React / Next.js", "React Native", "Flutter", "Tailwind CSS", "Framer Motion"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
        },
        {
          title: "Backend & IA",
          items: ["Node.js", "API REST", "Python (Bases IA)", "Bases de données SQL/NoSQL"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
        },
        {
          title: "Réseaux & Système",
          items: ["IP / Subnetting", "Sécurité réseau", "Architecture système", "Linux / WSL", "Modélisation des flux"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
        },
        {
          title: "Outils & Workflow",
          items: ["Git / GitHub", "Figma", "VS Code", "Vercel"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-3"
        }
      ]
    },
    projects: {
      title: "Projets",
      heading: "Réalisations",
      headingHighlight: "récentes",
      galleryBtn: "Galerie",
      visitBtn: "Visiter",
      data: [
        {
          title: "ArtisanCI (Ex-LocalNova)",
          type: "Plateforme E-commerce",
          description: "Une plateforme innovante mettant en relation les artisans locaux avec des acheteurs à la recherche de produits uniques. Intégration de paiements sécurisés et d'un tableau de bord personnalisé pour la gestion des stocks.",
          stack: ["Next.js", "TypeScript", "Tailwind CSS"],
          status: "En développement",
          link: "https://artisanci.example.com",
          images: [
            "/projects/project1-a.jpg",
            "/projects/project1-b.jpg",
            "/projects/project1-c.jpg"
          ]
        },
        {
          title: "Smart Network Manager",
          type: "Outil d'Administration",
          description: "Dashboard analytique pour la surveillance de trafic réseau en temps réel. Permet de visualiser les flux de données et d'alerter sur les anomalies potentielles.",
          stack: ["React", "Node.js", "WebSocket"],
          status: "Projet Académique",
          link: "#",
          images: [
            "/projects/project2-a.jpg",
            "/projects/project2-b.jpg",
          ]
        },
        {
          title: "Ivorian Youth Employment Data",
          type: "Hackathon Data Science",
          description: "Analyse prédictive de l'emploi des jeunes en Côte d'Ivoire. Modélisation de scénarios politiques à l'aide de données macro-économiques.",
          stack: ["Python", "Pandas", "Jupyter"],
          status: "Hackathon",
          link: "#",
          images: [
            "/projects/project3-a.jpg",
          ]
        }
      ]
    },
    experience: {
      title: "Expérience",
      heading: "Mon",
      headingHighlight: "parcours",
      data: [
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
      ]
    },
    education: {
      title: "Formation",
      heading: "Mon",
      headingHighlight: "éducation",
      data: [
        {
          date: "2023 — Présent",
          degree: "Licence en Ingénierie Réseaux & Télécommunications",
          school: "Université Félix Houphouët-Boigny, Cocody",
          description: "Formation approfondie en réseaux informatiques, télécommunications, systèmes et sécurité. Projets pratiques en administration système (Linux) et modélisation de flux réseau."
        },
        {
          date: "2022",
          degree: "Baccalauréat Scientifique (Série D)",
          school: "Lycée d'Excellence",
          description: "Mention Bien. Focus sur les mathématiques et les sciences physiques, posant les bases d'un raisonnement analytique rigoureux."
        }
      ]
    },
    contact: {
      title: "Contact",
      heading: "Travaillons",
      headingHighlight: "ensemble",
      description: "Je suis ouvert aux opportunités de collaboration, de stage, ou de freelance. N'hésitez pas à me contacter.",
      formHeading: "Ou envoyez-moi un message",
      cvHeading: "Mon CV",
      cvBtn: "Télécharger mon CV",
      cvPreviewBtn: "Afficher l'aperçu du CV",
      cvHideBtn: "Masquer l'aperçu du CV",
      form: {
        name: "Nom complet",
        email: "Adresse email",
        subject: "Sujet",
        message: "Message",
        submit: "Envoyer le message",
        sending: "Envoi en cours...",
        success: "Message envoyé !",
      }
    },
    footer: {
      location: "Abidjan, Côte d'Ivoire",
      langs: "Anglais · Français"
    }
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      bio: "Web & AI Developer — Tech solutions for Africa",
      ctaContact: "Contact Me",
      ctaProjects: "View Projects",
    },
    about: {
      title: "About",
      heading: "Transforming ideas into",
      headingHighlight: "high-performance solutions",
      description1: "I am a passionate developer with a strong focus on web architecture and networking. My goal is to build robust and scalable technical solutions, particularly tailored to the challenges of the African continent.",
      description2: "My approach combines academic rigor with continuous innovation, relying on modern technologies to solve real-world problems.",
      tags: ["Rigor", "Innovation", "Problem Solving", "Scalability"],
      experienceLabel: "years of experience",
    },
    skills: {
      title: "Skills",
      heading: "Technical",
      headingHighlight: "expertise",
      data: [
        {
          title: "Languages",
          items: ["JavaScript (ES6+)", "TypeScript", "Dart", "C", "HTML / CSS"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
        },
        {
          title: "Frontend & Mobile Development",
          items: ["React / Next.js", "React Native", "Flutter", "Tailwind CSS", "Framer Motion"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
        },
        {
          title: "Backend & AI",
          items: ["Node.js", "REST API", "Python (AI Basics)", "SQL/NoSQL Databases"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
        },
        {
          title: "Networking & Systems",
          items: ["IP / Subnetting", "Network Security", "System Architecture", "Linux / WSL", "Flow Modeling"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
        },
        {
          title: "Tools & Workflow",
          items: ["Git / GitHub", "Figma", "VS Code", "Vercel"],
          colSpan: "col-span-1 md:col-span-2 lg:col-span-3"
        }
      ]
    },
    projects: {
      title: "Projects",
      heading: "Recent",
      headingHighlight: "works",
      galleryBtn: "Gallery",
      visitBtn: "Visit",
      data: [
        {
          title: "ArtisanCI (Ex-LocalNova)",
          type: "E-commerce Platform",
          description: "An innovative platform connecting local artisans with buyers looking for unique products. Integration of secure payments and a customized dashboard for inventory management.",
          stack: ["Next.js", "TypeScript", "Tailwind CSS"],
          status: "In development",
          link: "https://artisanci.example.com",
          images: [
            "/projects/project1-a.jpg",
            "/projects/project1-b.jpg",
            "/projects/project1-c.jpg"
          ]
        },
        {
          title: "Smart Network Manager",
          type: "Administration Tool",
          description: "Analytical dashboard for real-time network traffic monitoring. Allows visualizing data flows and alerting on potential anomalies.",
          stack: ["React", "Node.js", "WebSocket"],
          status: "Academic Project",
          link: "#",
          images: [
            "/projects/project2-a.jpg",
            "/projects/project2-b.jpg",
          ]
        },
        {
          title: "Ivorian Youth Employment Data",
          type: "Data Science Hackathon",
          description: "Predictive analysis of youth employment in Côte d'Ivoire. Modeling policy scenarios using macroeconomic data.",
          stack: ["Python", "Pandas", "Jupyter"],
          status: "Hackathon",
          link: "#",
          images: [
            "/projects/project3-a.jpg",
          ]
        }
      ]
    },
    experience: {
      title: "Experience",
      heading: "My",
      headingHighlight: "journey",
      data: [
        {
          date: "2026",
          title: "Web & AI Developer",
          org: "ESATIC / TechnoVore Hackathon",
          description: "Teamwork on a complex technical project with tight constraints. Development of skills in rigor, problem solving, and collaboration using Github.",
          tags: ["React", "AI", "GitHub"]
        },
        {
          date: "2025 — Present",
          title: "Founder & Lead",
          org: "Cybersquad — Student Initiative",
          description: "Creation and leadership of a student cybersecurity group. Organization of training sessions, technical collaboration among peers, and structured learning of security fundamentals.",
          tags: ["Cybersecurity", "Leadership", "Training"]
        },
        {
          date: "2024",
          title: "Web Developer (Academic)",
          org: "University Projects — UFHB Cocody",
          description: "Development of web applications using HTML, CSS, JavaScript, and React. Performance optimization and integration of technical solutions for real-world use cases.",
          tags: ["HTML/CSS/JS", "React", "Optimization"]
        }
      ]
    },
    education: {
      title: "Education",
      heading: "My",
      headingHighlight: "education",
      data: [
        {
          date: "2023 — Present",
          degree: "Bachelor's Degree in Network & Telecommunications Engineering",
          school: "Félix Houphouët-Boigny University, Cocody",
          description: "In-depth training in computer networks, telecommunications, systems, and security. Practical projects in system administration (Linux) and network flow modeling."
        },
        {
          date: "2022",
          degree: "Scientific Baccalaureate (Series D)",
          school: "Lycée d'Excellence",
          description: "Honors. Focus on mathematics and physical sciences, laying the foundation for rigorous analytical reasoning."
        }
      ]
    },
    contact: {
      title: "Contact",
      heading: "Let's work",
      headingHighlight: "together",
      description: "I am open to collaboration opportunities, internships, or freelance work. Don't hesitate to reach out.",
      formHeading: "Or send me a message",
      cvHeading: "My Resume",
      cvBtn: "Download my Resume",
      cvPreviewBtn: "Show Resume preview",
      cvHideBtn: "Hide Resume preview",
      form: {
        name: "Full Name",
        email: "Email Address",
        subject: "Subject",
        message: "Message",
        submit: "Send Message",
        sending: "Sending...",
        success: "Message sent!",
      }
    },
    footer: {
      location: "Abidjan, Ivory Coast",
      langs: "English · French"
    }
  }
};

export type TranslationType = typeof translations.fr;
