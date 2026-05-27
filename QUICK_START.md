# 🚀 Guide de Démarrage Rapide

## Installation & Lancement

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build de production
npm run build

# Lancer en production
npm start
```

Le site sera accessible sur **http://localhost:3000**

---

## 📁 Structure du Projet

```
portfolio/
├── app/
│   ├── layout.tsx          # Layout principal avec providers
│   ├── page.tsx            # Page d'accueil
│   ├── globals.css         # Styles globaux
│   ├── sitemap.ts          # SEO - Sitemap
│   ├── robots.ts           # SEO - Robots.txt
│   └── manifest.ts         # PWA - Manifest
│
├── components/ui/
│   ├── portfolio-hero.tsx      # Section hero avec menu
│   ├── about-section.tsx       # Section à propos
│   ├── skills-section.tsx      # Compétences
│   ├── projects-section.tsx    # Projets avec galerie
│   ├── experience-section.tsx  # Expériences
│   ├── education-section.tsx   # Formation
│   ├── contact-section.tsx     # Contact avec formulaire
│   ├── footer.tsx              # Footer
│   │
│   ├── contact-form.tsx        # Formulaire de contact
│   ├── mobile-menu.tsx         # Menu mobile
│   ├── blur-text.tsx           # Animation de texte
│   ├── scroll-progress.tsx     # Barre de progression
│   ├── back-to-top.tsx         # Bouton retour en haut
│   ├── toast.tsx               # Notifications
│   ├── section-reveal.tsx      # Animations de sections
│   └── skeleton.tsx            # Loading states
│
├── lib/
│   ├── theme-context.tsx       # Context du thème
│   ├── lazy-components.tsx     # Lazy loading
│   └── utils.ts                # Utilitaires
│
└── public/
    ├── hero-photo.jpg          # Photo hero
    ├── about-photo.jpg         # Photo à propos
    ├── CV-Dieudonne-Soro.pdf   # CV
    └── *.png                   # Images des projets
```

---

## 🎨 Personnalisation

### 1. Modifier les Informations Personnelles

#### Hero Section (`components/ui/portfolio-hero.tsx`)
```tsx
// Ligne 165-175
<BlurText text="VOTRE NOM" />
<BlurText text="VOTRE PRÉNOM" />
```

#### À Propos (`components/ui/about-section.tsx`)
```tsx
// Ligne 50-60
<p>Votre description...</p>
```

### 2. Ajouter/Modifier des Projets

Dans `components/ui/projects-section.tsx` :
```tsx
const projects = [
  {
    featured: true, // Projet mis en avant
    type: "Catégorie",
    title: "Nom du Projet",
    description: "Description...",
    stack: ["Tech1", "Tech2"],
    status: "Statut",
    link: "https://...",
    images: ["/image1.png", "/image2.png"]
  },
  // Ajouter d'autres projets...
];
```

### 3. Modifier les Compétences

Dans `components/ui/skills-section.tsx` :
```tsx
const skills = [
  {
    title: "Catégorie",
    items: ["Compétence 1", "Compétence 2"]
  },
  // Ajouter d'autres catégories...
];
```

### 4. Changer les Couleurs

Dans `app/globals.css` :
```css
/* Couleur principale (turquoise) */
--color-primary: #00E5C0;

/* Modifier dans le code */
style={{ color: "#00E5C0" }}
// Remplacer par votre couleur
```

### 5. Modifier les Polices

Dans `app/layout.tsx` :
```tsx
import { Votre_Police } from "next/font/google";

const votrePolice = Votre_Police({
  variable: "--font-votre-police",
  subsets: ["latin"],
});
```

---

## 🔧 Fonctionnalités Clés

### Formulaire de Contact

Le formulaire est actuellement en mode **simulation**. Pour le connecter à une vraie API :

1. Créer un endpoint API dans `app/api/contact/route.ts` :
```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const data = await request.json();
  
  // Envoyer l'email (exemple avec Resend)
  // await resend.emails.send({...});
  
  return NextResponse.json({ success: true });
}
```

2. Dans `components/ui/contact-form.tsx`, remplacer ligne 70 :
```typescript
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});
```

### Notifications (Toasts)

Utiliser dans n'importe quel composant :
```tsx
import { useToast } from "@/components/ui/toast";

function MonComposant() {
  const { showToast } = useToast();
  
  const handleAction = () => {
    showToast("Action réussie !", "success");
    // ou
    showToast("Erreur survenue", "error");
    // ou
    showToast("Information", "info");
  };
}
```

### Thème Clair/Sombre

Le thème est géré automatiquement. Pour l'utiliser :
```tsx
import { useTheme } from "@/lib/theme-context";

function MonComposant() {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <div style={{ 
      backgroundColor: isDark ? "black" : "white" 
    }}>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}
```

---

## 📸 Ajouter des Images

1. Placer les images dans le dossier `public/`
2. Utiliser le composant Next.js Image :
```tsx
import Image from "next/image";

<Image
  src="/votre-image.jpg"
  alt="Description"
  width={500}
  height={300}
  quality={85}
  loading="lazy"
/>
```

---

## 🌐 Déploiement

### Vercel (Recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Netlify
```bash
# Build
npm run build

# Déployer le dossier .next
```

### Configuration
Mettre à jour l'URL dans :
- `app/sitemap.ts` (ligne 4)
- `app/robots.ts` (ligne 4)
- `app/layout.tsx` (metadata)

---

## 🐛 Dépannage

### Le build échoue
```bash
# Nettoyer le cache
rm -rf .next node_modules
npm install
npm run build
```

### Les images ne s'affichent pas
- Vérifier que les images sont dans `public/`
- Vérifier les chemins (commencer par `/`)
- Vérifier les extensions (jpg, png, webp)

### Le thème ne fonctionne pas
- Vérifier que `ThemeProvider` est dans `layout.tsx`
- Vérifier que `useTheme()` est utilisé dans un composant client

### Le formulaire ne s'envoie pas
- C'est normal, il est en mode simulation
- Suivre les instructions dans "Formulaire de Contact" ci-dessus

---

## 📊 Tester les Performances

### Lighthouse
1. Ouvrir Chrome DevTools (F12)
2. Onglet "Lighthouse"
3. Sélectionner "Desktop" ou "Mobile"
4. Cliquer "Analyze page load"

### Objectifs
- **Performance** : > 90
- **Accessibility** : > 90
- **Best Practices** : > 90
- **SEO** : > 90

---

## 📝 Checklist Avant Déploiement

- [ ] Remplacer toutes les informations personnelles
- [ ] Ajouter vos vrais projets
- [ ] Mettre à jour le CV (`public/CV-Dieudonne-Soro.pdf`)
- [ ] Changer les photos (`hero-photo.jpg`, `about-photo.jpg`)
- [ ] Configurer l'API de contact
- [ ] Mettre à jour l'URL dans sitemap/robots
- [ ] Tester sur mobile
- [ ] Vérifier les performances (Lighthouse)
- [ ] Tester le formulaire de contact
- [ ] Vérifier tous les liens

---

## 🆘 Support

### Documentation
- [Next.js](https://nextjs.org/docs)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Ressources
- `OPTIMIZATIONS.md` - Détails des optimisations
- `UX_IMPROVEMENTS.md` - Détails des améliorations UX

---

## 🎉 C'est Prêt !

Votre portfolio est maintenant :
- ✅ Optimisé pour les performances
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Accessible
- ✅ SEO-friendly
- ✅ Avec formulaire de contact
- ✅ Avec animations fluides
- ✅ Prêt pour la production

**Bon développement ! 🚀**
