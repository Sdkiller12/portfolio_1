# ⚙️ Guide de Configuration - Portfolio

## 🚀 Configuration Rapide (5 minutes)

### 1. Informations Personnelles

#### `lib/structured-data.ts`
```typescript
// Ligne 5-30
name: "VOTRE NOM",
email: "votre@email.com",
telephone: "+225XXXXXXXXXX",
url: "https://votre-domaine.com",
```

#### `app/layout.tsx`
```typescript
// Ligne 40-50
metadataBase: new URL('https://votre-domaine.com'),
title: "Votre Nom — Votre Titre",
description: "Votre description...",
```

---

### 2. URLs du Site

**Fichiers à mettre à jour** :
- `app/layout.tsx` (ligne 40)
- `app/sitemap.ts` (ligne 4)
- `app/robots.ts` (ligne 4)
- `lib/structured-data.ts` (ligne 13, 48, 60, 75)

**Remplacer** : `https://www.dieudonne-soro.com`  
**Par** : `https://votre-domaine.com`

---

### 3. Analytics

#### Option A : Google Analytics

1. Créer un compte sur [analytics.google.com](https://analytics.google.com)
2. Obtenir votre Measurement ID (format : `G-XXXXXXXXXX`)
3. Dans `lib/analytics-config.ts` :
```typescript
googleAnalytics: {
  enabled: true, // Activer
  measurementId: "G-XXXXXXXXXX", // Votre ID
}
```

#### Option B : Plausible (Recommandé)

1. Créer un compte sur [plausible.io](https://plausible.io)
2. Ajouter votre domaine
3. Dans `lib/analytics-config.ts` :
```typescript
plausible: {
  enabled: true, // Activer
  domain: "votre-domaine.com", // Votre domaine
}
```

---

### 4. Images SEO

#### Créer ces images :

**`/public/og-image.jpg`** (1200x630px)
- Image pour les partages sociaux
- Contenu : Votre photo + nom + titre
- Outils : Canva, Figma, Photoshop

**`/public/apple-touch-icon.png`** (180x180px)
- Icône pour iOS
- Contenu : Logo ou initiales
- Format : PNG avec fond

---

### 5. Réseaux Sociaux

#### `lib/structured-data.ts` (ligne 42-45)
```typescript
sameAs: [
  "https://github.com/votre-username",
  "https://www.linkedin.com/in/votre-profil",
  "https://twitter.com/votre-handle",
]
```

#### `app/layout.tsx` (ligne 85)
```typescript
twitter: {
  creator: "@votre_twitter",
}
```

---

### 6. Google Search Console

1. Aller sur [search.google.com/search-console](https://search.google.com/search-console)
2. Ajouter votre site
3. Choisir "Balise HTML" pour la vérification
4. Copier le code (format : `google-site-verification=XXXXX`)
5. Dans `app/layout.tsx` (ligne 95) :
```typescript
verification: {
  google: "votre-code-google",
}
```

---

## 📋 Checklist Complète

### Avant le Premier Déploiement

#### Informations Personnelles
- [ ] Nom complet
- [ ] Email
- [ ] Téléphone
- [ ] Adresse (ville, pays)
- [ ] Description professionnelle

#### URLs & Domaine
- [ ] Acheter un nom de domaine
- [ ] Configurer le DNS
- [ ] Mettre à jour toutes les URLs dans le code
- [ ] Vérifier les liens internes

#### Contenu
- [ ] Remplacer les textes de démonstration
- [ ] Ajouter vos vrais projets
- [ ] Mettre à jour les compétences
- [ ] Ajouter vos expériences
- [ ] Mettre à jour la formation
- [ ] Remplacer les photos

#### Images
- [ ] Photo hero (`/public/hero-photo.jpg`)
- [ ] Photo about (`/public/about-photo.jpg`)
- [ ] Images des projets
- [ ] CV PDF (`/public/CV-Votre-Nom.pdf`)
- [ ] Open Graph image (`/public/og-image.jpg`)
- [ ] Apple touch icon (`/public/apple-touch-icon.png`)
- [ ] Favicon (`/public/favicon.ico`)

#### SEO
- [ ] Métadonnées (titre, description)
- [ ] Mots-clés pertinents
- [ ] Structured data (informations personnelles)
- [ ] Sitemap configuré
- [ ] Robots.txt configuré

#### Analytics
- [ ] Choisir Google Analytics OU Plausible
- [ ] Créer le compte
- [ ] Obtenir l'ID/domaine
- [ ] Configurer dans le code
- [ ] Activer (`enabled: true`)

#### Vérifications
- [ ] Google Search Console configuré
- [ ] Code de vérification ajouté
- [ ] Sitemap soumis
- [ ] Tester sur mobile
- [ ] Tester sur différents navigateurs
- [ ] Vérifier les performances (Lighthouse)

---

## 🔧 Configuration Avancée

### Formulaire de Contact

#### Option 1 : SendGrid
```bash
npm install @sendgrid/mail
```

Créer `app/api/contact/route.ts` :
```typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function POST(request: Request) {
  const { name, email, subject, message } = await request.json();
  
  await sgMail.send({
    to: 'votre@email.com',
    from: 'noreply@votre-domaine.com',
    subject: `Contact: ${subject}`,
    text: `De: ${name} (${email})\n\n${message}`,
  });
  
  return Response.json({ success: true });
}
```

#### Option 2 : Resend
```bash
npm install resend
```

```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { name, email, subject, message } = await request.json();
  
  await resend.emails.send({
    from: 'contact@votre-domaine.com',
    to: 'votre@email.com',
    subject: `Contact: ${subject}`,
    text: `De: ${name} (${email})\n\n${message}`,
  });
  
  return Response.json({ success: true });
}
```

### Variables d'Environnement

Créer `.env.local` :
```env
# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=votre-domaine.com

# Email
SENDGRID_API_KEY=SG.xxxxx
# OU
RESEND_API_KEY=re_xxxxx

# Site
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
```

---

## 🎨 Personnalisation du Design

### Couleurs

**Couleur principale** : `#00E5C0` (Turquoise)

Pour changer :
1. Rechercher `#00E5C0` dans tous les fichiers
2. Remplacer par votre couleur
3. Mettre à jour dans `app/manifest.ts` (ligne 10)

### Polices

Dans `app/layout.tsx` :
```typescript
import { Votre_Police } from "next/font/google";

const votrePolice = Votre_Police({
  variable: "--font-votre-police",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
```

---

## 📱 Configuration PWA

### Icônes

Créer ces fichiers dans `/public/` :
- `icon-192x192.png` (192x192px)
- `icon-512x512.png` (512x512px)
- `apple-touch-icon.png` (180x180px)

### Manifest

Dans `app/manifest.ts` :
```typescript
icons: [
  {
    src: '/icon-192x192.png',
    sizes: '192x192',
    type: 'image/png',
  },
  {
    src: '/icon-512x512.png',
    sizes: '512x512',
    type: 'image/png',
  },
]
```

---

## 🚀 Déploiement

### Vercel (Recommandé)

1. Push sur GitHub
2. Aller sur [vercel.com](https://vercel.com)
3. Importer le repository
4. Configurer les variables d'environnement
5. Déployer

### Netlify

1. Build : `npm run build`
2. Dossier de sortie : `.next`
3. Configurer les variables d'environnement
4. Déployer

### Configuration DNS

Après déploiement :
1. Obtenir l'adresse IP ou CNAME
2. Configurer chez votre registrar :
   - Type A : `@` → IP
   - Type CNAME : `www` → domaine.vercel.app

---

## 🐛 Dépannage

### Le build échoue
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Analytics ne fonctionne pas
- Vérifier que `enabled: true`
- Vérifier l'ID/domaine
- Vérifier la console du navigateur
- Attendre 24-48h pour les premières données

### Images ne s'affichent pas
- Vérifier les chemins (commencer par `/`)
- Vérifier les extensions
- Vérifier que les fichiers existent dans `/public/`

### Formulaire ne s'envoie pas
- C'est normal, il est en mode simulation
- Suivre les instructions "Formulaire de Contact" ci-dessus
- Configurer une API d'envoi d'emails

---

## 📞 Support

### Documentation
- [Next.js](https://nextjs.org/docs)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Fichiers de Référence
- `README.md` - Vue d'ensemble
- `QUICK_START.md` - Démarrage rapide
- `OPTIMIZATIONS.md` - Optimisations
- `UX_IMPROVEMENTS.md` - Améliorations UX
- `SEO_ANALYTICS.md` - SEO & Analytics

---

**Bon développement ! 🚀**
