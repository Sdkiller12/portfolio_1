# 🚀 Portfolio Dieudonne Soro

Portfolio professionnel moderne développé avec Next.js 16, React 19, TypeScript et Tailwind CSS.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Fonctionnalités

### 🎨 Design & UX
- ✅ Design moderne et épuré avec mode sombre par défaut
- ✅ Animations fluides et transitions élégantes
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Menu mobile avec panneau latéral
- ✅ Galerie d'images interactive avec navigation clavier
- ✅ Barre de progression de scroll
- ✅ Bouton "Back to Top"

### 📧 Fonctionnalités Interactives
- ✅ Formulaire de contact avec validation en temps réel
- ✅ Système de notifications (toasts)
- ✅ Thème clair/sombre avec sauvegarde de préférence
- ✅ Téléchargement de CV
- ✅ Liens vers réseaux sociaux

### ⚡ Performance
- ✅ Optimisation des images (AVIF, WebP)
- ✅ Lazy loading des composants
- ✅ Polices Google optimisées
- ✅ Code splitting automatique
- ✅ Score Lighthouse > 90

### 🔍 SEO
- ✅ Métadonnées complètes (Open Graph, Twitter Cards)
- ✅ Sitemap.xml automatique
- ✅ Robots.txt configuré
- ✅ Manifest PWA
- ✅ Structured data ready

## 🛠️ Technologies

- **Framework** : Next.js 16.2.4 (App Router)
- **UI Library** : React 19
- **Language** : TypeScript 5
- **Styling** : Tailwind CSS
- **Icons** : Lucide React
- **Fonts** : Google Fonts (Fira Code, DM Sans, Geist)
- **Image Optimization** : Next.js Image
- **Deployment** : Vercel (recommandé)

## 📦 Installation

```bash
# Cloner le repository
git clone https://github.com/votre-username/portfolio.git

# Installer les dépendances
cd portfolio
npm install

# Lancer en développement
npm run dev
```

Le site sera accessible sur **http://localhost:3000**

## 🚀 Scripts Disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm start

# Linter
npm run lint
```

## 📁 Structure du Projet

```
portfolio/
├── app/                    # App Router Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── globals.css        # Styles globaux
│   ├── sitemap.ts         # SEO
│   ├── robots.ts          # SEO
│   └── manifest.ts        # PWA
│
├── components/ui/         # Composants UI
│   ├── portfolio-hero.tsx
│   ├── about-section.tsx
│   ├── skills-section.tsx
│   ├── projects-section.tsx
│   ├── experience-section.tsx
│   ├── education-section.tsx
│   ├── contact-section.tsx
│   ├── contact-form.tsx
│   ├── mobile-menu.tsx
│   ├── toast.tsx
│   └── ...
│
├── lib/                   # Utilitaires
│   ├── theme-context.tsx
│   ├── lazy-components.tsx
│   └── utils.ts
│
└── public/               # Assets statiques
    ├── hero-photo.jpg
    ├── about-photo.jpg
    ├── CV-Dieudonne-Soro.pdf
    └── *.png
```

## 🎨 Personnalisation

### Modifier les Informations

1. **Informations personnelles** : `components/ui/portfolio-hero.tsx`
2. **À propos** : `components/ui/about-section.tsx`
3. **Projets** : `components/ui/projects-section.tsx`
4. **Compétences** : `components/ui/skills-section.tsx`
5. **Expériences** : `components/ui/experience-section.tsx`
6. **Formation** : `components/ui/education-section.tsx`

### Changer les Couleurs

La couleur principale est `#00E5C0` (turquoise). Pour la changer :
- Rechercher `#00E5C0` dans tous les fichiers
- Remplacer par votre couleur

### Ajouter des Projets

Dans `components/ui/projects-section.tsx` :
```tsx
const projects = [
  {
    featured: true,
    type: "Catégorie",
    title: "Nom du Projet",
    description: "Description...",
    stack: ["Tech1", "Tech2"],
    status: "Statut",
    link: "https://...",
    images: ["/image1.png"]
  }
];
```

## 📧 Configuration du Formulaire de Contact

Le formulaire est actuellement en mode simulation. Pour le connecter à une API :

1. Créer `app/api/contact/route.ts`
2. Implémenter l'envoi d'email (SendGrid, Resend, etc.)
3. Mettre à jour `components/ui/contact-form.tsx`

Voir `QUICK_START.md` pour plus de détails.

## 🌐 Déploiement

### Vercel (Recommandé)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# Déployer le dossier .next
```

### Configuration Avant Déploiement

- [ ] Mettre à jour l'URL dans `app/sitemap.ts`
- [ ] Mettre à jour l'URL dans `app/robots.ts`
- [ ] Configurer l'API de contact
- [ ] Ajouter vos vraies informations
- [ ] Remplacer les photos

## 📊 Performance

### Scores Lighthouse (Objectifs)
- **Performance** : > 90
- **Accessibility** : > 90
- **Best Practices** : > 90
- **SEO** : > 90

### Optimisations Implémentées
- Images optimisées (AVIF, WebP)
- Lazy loading
- Code splitting
- Polices optimisées
- Compression activée
- Cache stratégies

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Guide de démarrage rapide
- **[OPTIMIZATIONS.md](./OPTIMIZATIONS.md)** - Détails des optimisations de performance
- **[UX_IMPROVEMENTS.md](./UX_IMPROVEMENTS.md)** - Détails des améliorations UX

## 🐛 Problèmes Connus

Aucun problème connu pour le moment.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 License

MIT License - voir le fichier [LICENSE](./LICENSE) pour plus de détails.

## 👤 Auteur

**Dieudonne Soro**
- Email: sorodieudonne73@gmail.com
- GitHub: [@Sdkiller12](https://github.com/Sdkiller12)
- Portfolio: [www.dieudonne-soro.com](https://www.dieudonne-soro.com)

## 🙏 Remerciements

- Next.js Team pour le framework
- Vercel pour l'hébergement
- Lucide pour les icônes
- Google Fonts pour les polices

---

**Développé avec ❤️ par Dieudonne Soro**

**Optimisé par Kiro AI Assistant** 🤖
