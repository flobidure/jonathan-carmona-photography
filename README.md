# 📸 Jonathan Carmona - Site Photographe de Mariage

Site web professionnel pour Jonathan Carmona, photographe de mariage en Aveyron.

## 🚀 Stack Technique

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **CMS**: Sanity (à configurer)
- **Hébergement**: Vercel
- **Langue**: TypeScript

## 📦 Installation

### 1. Cloner le projet

Si vous avez reçu ce projet en ZIP :
```bash
# Décompresser le ZIP
# Ouvrir un terminal dans le dossier
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env.local` à la racine :

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=votre_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-31
NEXT_PUBLIC_SITE_URL=https://jonathan-carmona.fr
```

### 4. Lancer en développement

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:3000`

## 🌐 Déploiement sur Vercel

### Option A : Via GitHub (recommandé)

1. **Créer un repository GitHub**
   - Aller sur https://github.com
   - Cliquer sur "New repository"
   - Nommer : `jonathan-carmona-photography`
   - Créer le repo

2. **Pousser le code**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/VOTRE-USERNAME/jonathan-carmona-photography.git
   git push -u origin main
   ```

3. **Connecter à Vercel**
   - Aller sur https://vercel.com
   - Cliquer "Add New Project"
   - Importer votre repo GitHub
   - Ajouter les variables d'environnement
   - Déployer !

### Option B : Via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 🎨 Configuration Sanity CMS

### 1. Créer un projet Sanity

```bash
npm install -g @sanity/cli
sanity init
```

### 2. Configurer le schéma

Le schéma pour les photos de mariage sera à créer dans Sanity Studio.

### 3. Déployer Sanity Studio

```bash
sanity deploy
```

## 📁 Structure du projet

```
jonathan-carmona-photography/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   ├── globals.css         # Styles globaux
│   ├── portfolio/          # Page portfolio
│   ├── services/           # Page services
│   ├── a-propos/           # Page à propos
│   └── contact/            # Page contact
├── components/
│   ├── Header.tsx          # Header de navigation
│   ├── Footer.tsx          # Footer
│   ├── Hero.tsx            # Section hero
│   ├── PortfolioGrid.tsx   # Grille de photos
│   ├── Services.tsx        # Section services
│   ├── Testimonials.tsx    # Témoignages
│   └── ContactForm.tsx     # Formulaire de contact
├── public/                 # Fichiers statiques
├── tailwind.config.ts      # Configuration Tailwind
├── next.config.js          # Configuration Next.js
└── package.json            # Dépendances
```

## 🎯 Prochaines étapes après déploiement

### 1. Uploader les photos

Via Sanity Studio :
- Créer des collections de galeries
- Uploader les photos de Jonathan
- Ajouter titres, descriptions, catégories

### 2. Connecter le domaine

Dans Vercel Dashboard :
- Aller dans "Settings" > "Domains"
- Ajouter `jonathan-carmona.fr`
- Configurer les DNS

### 3. Configurer le formulaire de contact

Options :
- **Vercel Forms** (gratuit, simple)
- **Formspree** (5€/mois)
- **SendGrid API** (gratuit jusqu'à 100 emails/jour)

### 4. Analytics

Ajouter Google Analytics :
```bash
npm install @next/third-parties
```

## 🔧 Personnalisation

### Couleurs

Les couleurs sont définies dans `tailwind.config.ts` :
- **Primary** : Tons terracotta (#b08968)
- **Accent** : Tons or doux (#d4a574)
- **Neutral** : Gris chauds

### Typographie

- **Titres** : Playfair Display (serif)
- **Texte** : Inter (sans-serif)

## 📞 Support

Pour toute question :
- Email : jonathan.carmona@gmail.com
- Téléphone : 06 59 44 84 54

## 📄 Licence

© 2026 Jonathan Carmona Photographie. Tous droits réservés.
