(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/analytics-config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyticsConfig",
    ()=>analyticsConfig,
    "events",
    ()=>events,
    "trackEvent",
    ()=>trackEvent
]);
const analyticsConfig = {
    // Google Analytics
    googleAnalytics: {
        enabled: false,
        measurementId: "G-XXXXXXXXXX"
    },
    // Plausible Analytics (Alternative privacy-friendly)
    plausible: {
        enabled: false,
        domain: "yourdomain.com"
    }
};
function trackEvent(eventName, properties) {
    // Google Analytics
    if (analyticsConfig.googleAnalytics.enabled && ("TURBOPACK compile-time value", "object") !== "undefined" && window.gtag) {
        window.gtag("event", eventName, properties);
    }
    // Plausible Analytics
    if (analyticsConfig.plausible.enabled && ("TURBOPACK compile-time value", "object") !== "undefined" && window.plausible) {
        window.plausible(eventName, {
            props: properties
        });
    }
}
const events = {
    // Contact
    contactFormSubmit: ()=>trackEvent("contact_form_submit"),
    contactFormError: (error)=>trackEvent("contact_form_error", {
            error
        }),
    // Navigation
    menuOpen: ()=>trackEvent("menu_open"),
    menuClose: ()=>trackEvent("menu_close"),
    // Projets
    projectView: (projectName)=>trackEvent("project_view", {
            project: projectName
        }),
    projectImageView: (projectName, imageIndex)=>trackEvent("project_image_view", {
            project: projectName,
            image: imageIndex
        }),
    projectLinkClick: (projectName, url)=>trackEvent("project_link_click", {
            project: projectName,
            url
        }),
    // CV
    cvDownload: ()=>trackEvent("cv_download"),
    cvView: ()=>trackEvent("cv_view"),
    // Thème
    themeToggle: (theme)=>trackEvent("theme_toggle", {
            theme
        }),
    // Scroll
    scrollToTop: ()=>trackEvent("scroll_to_top"),
    // Social
    socialLinkClick: (platform)=>trackEvent("social_link_click", {
            platform
        })
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/theme-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$analytics$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/analytics-config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function ThemeProvider({ children }) {
    _s();
    const [isDark, setIsDark] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            setMounted(true);
            // Check if user has a preference in localStorage
            const savedTheme = localStorage.getItem("theme");
            if (savedTheme === "light") {
                setIsDark(false);
                document.documentElement.classList.remove("dark");
            } else {
                setIsDark(true);
                document.documentElement.classList.add("dark");
            }
        }
    }["ThemeProvider.useEffect"], []);
    const toggleTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ThemeProvider.useCallback[toggleTheme]": ()=>{
            setIsDark({
                "ThemeProvider.useCallback[toggleTheme]": (prev)=>{
                    const newTheme = !prev;
                    if (newTheme) {
                        document.documentElement.classList.add("dark");
                        localStorage.setItem("theme", "dark");
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$analytics$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["events"].themeToggle("dark");
                    } else {
                        document.documentElement.classList.remove("dark");
                        localStorage.setItem("theme", "light");
                        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$analytics$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["events"].themeToggle("light");
                    }
                    return newTheme;
                }
            }["ThemeProvider.useCallback[toggleTheme]"]);
        }
    }["ThemeProvider.useCallback[toggleTheme]"], []);
    // Prevent flash of unstyled content
    if (!mounted) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: {
            isDark,
            toggleTheme
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/theme-context.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_s(ThemeProvider, "Abw5mvi1SidXXiBQecaj/69ytxk=");
_c = ThemeProvider;
function useTheme() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
_s1(useTheme, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/translations.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "translations",
    ()=>translations
]);
const translations = {
    fr: {
        nav: {
            about: "À propos",
            skills: "Compétences",
            projects: "Projets",
            experience: "Parcours",
            contact: "Contact"
        },
        hero: {
            bio: "Développeur Web & IA — Solutions tech pour l'Afrique",
            ctaContact: "Me Contacter",
            ctaProjects: "Voir mes Projets"
        },
        about: {
            title: "À propos",
            heading: "Transformer des idées en",
            headingHighlight: "solutions performantes",
            description1: "Je suis un développeur passionné avec une forte appétence pour l'architecture web et les réseaux. Mon objectif est de créer des solutions techniques robustes et scalables, particulièrement adaptées aux défis du continent africain.",
            description2: "Mon approche combine rigueur académique et innovation continue, en m'appuyant sur des technologies modernes pour résoudre des problèmes concrets.",
            tags: [
                "Rigueur",
                "Innovation",
                "Problem Solving",
                "Scalability"
            ],
            experienceLabel: "ans d'expérience"
        },
        skills: {
            title: "Compétences",
            heading: "Expertise",
            headingHighlight: "technique",
            data: [
                {
                    title: "Langages",
                    items: [
                        "JavaScript (ES6+)",
                        "TypeScript",
                        "Dart",
                        "C",
                        "HTML / CSS"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
                },
                {
                    title: "Développement Frontend & Mobile",
                    items: [
                        "React / Next.js",
                        "React Native",
                        "Flutter",
                        "Tailwind CSS",
                        "Framer Motion"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
                },
                {
                    title: "Backend & IA",
                    items: [
                        "Node.js",
                        "API REST",
                        "Python (Bases IA)",
                        "Bases de données SQL/NoSQL"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
                },
                {
                    title: "Réseaux & Système",
                    items: [
                        "IP / Subnetting",
                        "Sécurité réseau",
                        "Architecture système",
                        "Linux / WSL",
                        "Modélisation des flux"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
                },
                {
                    title: "Outils & Workflow",
                    items: [
                        "Git / GitHub",
                        "Figma",
                        "VS Code",
                        "Vercel"
                    ],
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
                    stack: [
                        "Next.js",
                        "TypeScript",
                        "Tailwind CSS"
                    ],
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
                    stack: [
                        "React",
                        "Node.js",
                        "WebSocket"
                    ],
                    status: "Projet Académique",
                    link: "#",
                    images: [
                        "/projects/project2-a.jpg",
                        "/projects/project2-b.jpg"
                    ]
                },
                {
                    title: "Ivorian Youth Employment Data",
                    type: "Hackathon Data Science",
                    description: "Analyse prédictive de l'emploi des jeunes en Côte d'Ivoire. Modélisation de scénarios politiques à l'aide de données macro-économiques.",
                    stack: [
                        "Python",
                        "Pandas",
                        "Jupyter"
                    ],
                    status: "Hackathon",
                    link: "#",
                    images: [
                        "/projects/project3-a.jpg"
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
                    tags: [
                        "React",
                        "IA",
                        "GitHub"
                    ]
                },
                {
                    date: "2025 — Présent",
                    title: "Fondateur & Lead",
                    org: "Cybersquad — Initiative étudiante",
                    description: "Création et animation d'un groupe de cybersécurité étudiant. Organisation de sessions de formation, collaboration technique entre pairs et apprentissage structuré des fondamentaux de la sécurité.",
                    tags: [
                        "Cybersécurité",
                        "Leadership",
                        "Formation"
                    ]
                },
                {
                    date: "2024",
                    title: "Développeur Web (Académique)",
                    org: "Projets universitaires — UFHB Cocody",
                    description: "Développement d'applications web avec HTML, CSS, JavaScript et React. Optimisation des performances et intégration de solutions techniques pour des cas d'usage réels.",
                    tags: [
                        "HTML/CSS/JS",
                        "React",
                        "Optimisation"
                    ]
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
                success: "Message envoyé !"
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
            contact: "Contact"
        },
        hero: {
            bio: "Web & AI Developer — Tech solutions for Africa",
            ctaContact: "Contact Me",
            ctaProjects: "View Projects"
        },
        about: {
            title: "About",
            heading: "Transforming ideas into",
            headingHighlight: "high-performance solutions",
            description1: "I am a passionate developer with a strong focus on web architecture and networking. My goal is to build robust and scalable technical solutions, particularly tailored to the challenges of the African continent.",
            description2: "My approach combines academic rigor with continuous innovation, relying on modern technologies to solve real-world problems.",
            tags: [
                "Rigor",
                "Innovation",
                "Problem Solving",
                "Scalability"
            ],
            experienceLabel: "years of experience"
        },
        skills: {
            title: "Skills",
            heading: "Technical",
            headingHighlight: "expertise",
            data: [
                {
                    title: "Languages",
                    items: [
                        "JavaScript (ES6+)",
                        "TypeScript",
                        "Dart",
                        "C",
                        "HTML / CSS"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
                },
                {
                    title: "Frontend & Mobile Development",
                    items: [
                        "React / Next.js",
                        "React Native",
                        "Flutter",
                        "Tailwind CSS",
                        "Framer Motion"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
                },
                {
                    title: "Backend & AI",
                    items: [
                        "Node.js",
                        "REST API",
                        "Python (AI Basics)",
                        "SQL/NoSQL Databases"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-2"
                },
                {
                    title: "Networking & Systems",
                    items: [
                        "IP / Subnetting",
                        "Network Security",
                        "System Architecture",
                        "Linux / WSL",
                        "Flow Modeling"
                    ],
                    colSpan: "col-span-1 md:col-span-2 lg:col-span-1"
                },
                {
                    title: "Tools & Workflow",
                    items: [
                        "Git / GitHub",
                        "Figma",
                        "VS Code",
                        "Vercel"
                    ],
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
                    stack: [
                        "Next.js",
                        "TypeScript",
                        "Tailwind CSS"
                    ],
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
                    stack: [
                        "React",
                        "Node.js",
                        "WebSocket"
                    ],
                    status: "Academic Project",
                    link: "#",
                    images: [
                        "/projects/project2-a.jpg",
                        "/projects/project2-b.jpg"
                    ]
                },
                {
                    title: "Ivorian Youth Employment Data",
                    type: "Data Science Hackathon",
                    description: "Predictive analysis of youth employment in Côte d'Ivoire. Modeling policy scenarios using macroeconomic data.",
                    stack: [
                        "Python",
                        "Pandas",
                        "Jupyter"
                    ],
                    status: "Hackathon",
                    link: "#",
                    images: [
                        "/projects/project3-a.jpg"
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
                    tags: [
                        "React",
                        "AI",
                        "GitHub"
                    ]
                },
                {
                    date: "2025 — Present",
                    title: "Founder & Lead",
                    org: "Cybersquad — Student Initiative",
                    description: "Creation and leadership of a student cybersecurity group. Organization of training sessions, technical collaboration among peers, and structured learning of security fundamentals.",
                    tags: [
                        "Cybersecurity",
                        "Leadership",
                        "Training"
                    ]
                },
                {
                    date: "2024",
                    title: "Web Developer (Academic)",
                    org: "University Projects — UFHB Cocody",
                    description: "Development of web applications using HTML, CSS, JavaScript, and React. Performance optimization and integration of technical solutions for real-world use cases.",
                    tags: [
                        "HTML/CSS/JS",
                        "React",
                        "Optimization"
                    ]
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
                success: "Message sent!"
            }
        },
        footer: {
            location: "Abidjan, Ivory Coast",
            langs: "English · French"
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/language-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$translations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/translations.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function LanguageProvider({ children }) {
    _s();
    const [language, setLanguageState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("fr");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            // Try to get saved language on mount
            const saved = localStorage.getItem("portfolio-language");
            if (saved && (saved === "fr" || saved === "en")) {
                setLanguageState(saved);
            } else {
                // Default to browser language if possible
                const browserLang = navigator.language.split('-')[0];
                if (browserLang === "en") setLanguageState("en");
            }
        }
    }["LanguageProvider.useEffect"], []);
    const setLanguage = (lang)=>{
        setLanguageState(lang);
        localStorage.setItem("portfolio-language", lang);
    };
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$translations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["translations"][language];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            language,
            setLanguage,
            t
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/language-context.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(LanguageProvider, "rdV1oSBdvbad+NxO6J3kuZGxsjE=");
_c = LanguageProvider;
function useLanguage() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
_s1(useLanguage, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ToastProvider",
    ()=>ToastProvider,
    "useToast",
    ()=>useToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const ToastContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function ToastProvider({ children }) {
    _s();
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const showToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ToastProvider.useCallback[showToast]": (message, type)=>{
            const id = Math.random().toString(36).substring(7);
            setToasts({
                "ToastProvider.useCallback[showToast]": (prev)=>[
                        ...prev,
                        {
                            id,
                            message,
                            type
                        }
                    ]
            }["ToastProvider.useCallback[showToast]"]);
            setTimeout({
                "ToastProvider.useCallback[showToast]": ()=>{
                    setToasts({
                        "ToastProvider.useCallback[showToast]": (prev)=>prev.filter({
                                "ToastProvider.useCallback[showToast]": (toast)=>toast.id !== id
                            }["ToastProvider.useCallback[showToast]"])
                    }["ToastProvider.useCallback[showToast]"]);
                }
            }["ToastProvider.useCallback[showToast]"], 5000);
        }
    }["ToastProvider.useCallback[showToast]"], []);
    const removeToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ToastProvider.useCallback[removeToast]": (id)=>{
            setToasts({
                "ToastProvider.useCallback[removeToast]": (prev)=>prev.filter({
                        "ToastProvider.useCallback[removeToast]": (toast)=>toast.id !== id
                    }["ToastProvider.useCallback[removeToast]"])
            }["ToastProvider.useCallback[removeToast]"]);
        }
    }["ToastProvider.useCallback[removeToast]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToastContext.Provider, {
        value: {
            showToast
        },
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-6 right-6 z-[70] flex flex-col gap-3 max-w-md",
                children: toasts.map((toast)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start gap-3 p-4 rounded-lg shadow-2xl backdrop-blur-sm animate-in slide-in-from-right-5 duration-300",
                        style: {
                            backgroundColor: "rgba(0, 0, 0, 0.9)",
                            border: `1px solid ${toast.type === "success" ? "#00E5C0" : toast.type === "error" ? "#ef4444" : "#3b82f6"}`
                        },
                        children: [
                            toast.type === "success" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                className: "w-5 h-5 flex-shrink-0",
                                style: {
                                    color: "#00E5C0"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/ui/toast.tsx",
                                lineNumber: 54,
                                columnNumber: 15
                            }, this),
                            toast.type === "error" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                className: "w-5 h-5 flex-shrink-0",
                                style: {
                                    color: "#ef4444"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/ui/toast.tsx",
                                lineNumber: 57,
                                columnNumber: 15
                            }, this),
                            toast.type === "info" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                className: "w-5 h-5 flex-shrink-0",
                                style: {
                                    color: "#3b82f6"
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/ui/toast.tsx",
                                lineNumber: 60,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-white flex-1",
                                children: toast.message
                            }, void 0, false, {
                                fileName: "[project]/components/ui/toast.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>removeToast(toast.id),
                                className: "text-gray-400 hover:text-white transition-colors",
                                "aria-label": "Close notification",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/ui/toast.tsx",
                                    lineNumber: 68,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/ui/toast.tsx",
                                lineNumber: 63,
                                columnNumber: 13
                            }, this)
                        ]
                    }, toast.id, true, {
                        fileName: "[project]/components/ui/toast.tsx",
                        lineNumber: 39,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/ui/toast.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui/toast.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(ToastProvider, "pXAZjnBFZY5Qx0ETgnygSV3ABdc=");
_c = ToastProvider;
function useToast() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ToastContext);
    if (context === undefined) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}
_s1(useToast, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ToastProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/scroll-progress.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function ScrollProgress() {
    _s();
    const [scrollProgress, setScrollProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollProgress.useEffect": ()=>{
            const updateScrollProgress = {
                "ScrollProgress.useEffect.updateScrollProgress": ()=>{
                    const scrollPx = document.documentElement.scrollTop;
                    const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                    const scrolled = scrollPx / winHeightPx * 100;
                    setScrollProgress(scrolled);
                }
            }["ScrollProgress.useEffect.updateScrollProgress"];
            window.addEventListener("scroll", updateScrollProgress, {
                passive: true
            });
            updateScrollProgress();
            return ({
                "ScrollProgress.useEffect": ()=>window.removeEventListener("scroll", updateScrollProgress)
            })["ScrollProgress.useEffect"];
        }
    }["ScrollProgress.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed top-0 left-0 right-0 h-1 z-[60] transition-opacity bg-primary",
        style: {
            width: `${scrollProgress}%`,
            opacity: scrollProgress > 0 ? 1 : 0
        }
    }, void 0, false, {
        fileName: "[project]/components/ui/scroll-progress.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(ScrollProgress, "mI/zHsdmTwVZEMJ2l0wkvaaiYnI=");
_c = ScrollProgress;
var _c;
__turbopack_context__.k.register(_c, "ScrollProgress");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/back-to-top.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BackToTop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-client] (ecmascript) <export default as ArrowUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme-context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$analytics$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/analytics-config.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function BackToTop() {
    _s();
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const { isDark } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BackToTop.useEffect": ()=>{
            const toggleVisibility = {
                "BackToTop.useEffect.toggleVisibility": ()=>{
                    if (window.scrollY > 500) {
                        setIsVisible(true);
                    } else {
                        setIsVisible(false);
                    }
                }
            }["BackToTop.useEffect.toggleVisibility"];
            window.addEventListener("scroll", toggleVisibility, {
                passive: true
            });
            return ({
                "BackToTop.useEffect": ()=>window.removeEventListener("scroll", toggleVisibility)
            })["BackToTop.useEffect"];
        }
    }["BackToTop.useEffect"], []);
    const scrollToTop = ()=>{
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$analytics$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["events"].scrollToTop();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    if (!isVisible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: scrollToTop,
        className: "fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-primary/30 animate-in fade-in slide-in-from-bottom-5",
        "aria-label": "Back to top",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
            className: "w-6 h-6"
        }, void 0, false, {
            fileName: "[project]/components/ui/back-to-top.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/back-to-top.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_s(BackToTop, "SoMtw1NfK2EmTqnBYJH69X2Cm2g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2d$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = BackToTop;
var _c;
__turbopack_context__.k.register(_c, "BackToTop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/analytics/google-analytics.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GoogleAnalytics
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/script.js [app-client] (ecmascript)");
"use client";
;
;
function GoogleAnalytics({ measurementId }) {
    if (!measurementId || measurementId === "G-XXXXXXXXXX") {
        // Ne pas charger en développement ou si l'ID n'est pas configuré
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                src: `https://www.googletagmanager.com/gtag/js?id=${measurementId}`,
                strategy: "afterInteractive"
            }, void 0, false, {
                fileName: "[project]/components/analytics/google-analytics.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "google-analytics",
                strategy: "afterInteractive",
                children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname,
          });
        `
            }, void 0, false, {
                fileName: "[project]/components/analytics/google-analytics.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_c = GoogleAnalytics;
var _c;
__turbopack_context__.k.register(_c, "GoogleAnalytics");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/analytics/plausible-analytics.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PlausibleAnalytics
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/script.js [app-client] (ecmascript)");
"use client";
;
;
function PlausibleAnalytics({ domain }) {
    if (!domain || domain === "yourdomain.com") {
        // Ne pas charger si le domaine n'est pas configuré
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        defer: true,
        "data-domain": domain,
        src: "https://plausible.io/js/script.js",
        strategy: "afterInteractive"
    }, void 0, false, {
        fileName: "[project]/components/analytics/plausible-analytics.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = PlausibleAnalytics;
var _c;
__turbopack_context__.k.register(_c, "PlausibleAnalytics");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_061zn0g._.js.map