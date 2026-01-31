# 🚀 GUIDE DE DÉPLOIEMENT - ÉTAPE PAR ÉTAPE

Guide complet pour déployer le site de Jonathan Carmona sur Vercel.

---

## ✅ PRÉ-REQUIS

Avant de commencer, assurez-vous d'avoir :
- ✅ Un compte Vercel (gratuit) : https://vercel.com
- ✅ Un compte GitHub (gratuit) : https://github.com
- ✅ Le dossier du projet téléchargé et décompressé

---

## 📦 ÉTAPE 1 : PRÉPARER LE PROJET

### 1.1 Décompresser le ZIP

- Double-cliquer sur `jonathan-carmona-photography.zip`
- Extraire le contenu dans un dossier (ex: `Documents/jonathan-carmona-photography`)

### 1.2 Vérifier le contenu

Le dossier doit contenir :
```
jonathan-carmona-photography/
├── app/
├── components/
├── public/
├── package.json
├── next.config.js
├── tailwind.config.ts
├── README.md
└── ...
```

---

## 🐙 ÉTAPE 2 : CRÉER LE REPOSITORY GITHUB

### 2.1 Se connecter à GitHub

1. Aller sur https://github.com
2. Se connecter (ou créer un compte)

### 2.2 Créer un nouveau repository

1. Cliquer sur le **"+"** en haut à droite
2. Sélectionner **"New repository"**
3. Remplir :
   - **Repository name** : `jonathan-carmona-photography`
   - **Description** : "Site photographe de mariage - Jonathan Carmona"
   - **Public** ou **Private** (peu importe)
   - ❌ NE PAS cocher "Add a README file"
4. Cliquer **"Create repository"**

### 2.3 Uploader les fichiers

**Méthode facile (via interface web) :**

1. Sur la page du repo fraîchement créé, cliquer **"uploading an existing file"**
2. **Glisser-déposer TOUS les fichiers** du dossier `jonathan-carmona-photography`
3. Ajouter un message : `Initial commit - Site Jonathan Carmona`
4. Cliquer **"Commit changes"**

**OU via ligne de commande (pour les pros) :**

```bash
cd /chemin/vers/jonathan-carmona-photography
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/jonathan-carmona-photography.git
git push -u origin main
```

---

## 🚀 ÉTAPE 3 : DÉPLOYER SUR VERCEL

### 3.1 Se connecter à Vercel

1. Aller sur https://vercel.com
2. Cliquer **"Sign Up"** ou **"Log In"**
3. Choisir **"Continue with GitHub"**
4. Autoriser Vercel à accéder à GitHub

### 3.2 Importer le projet

1. Sur le Dashboard Vercel, cliquer **"Add New..."** → **"Project"**
2. Cliquer **"Import Git Repository"**
3. Chercher `jonathan-carmona-photography` dans la liste
4. Cliquer **"Import"**

### 3.3 Configurer le projet

**Configuration automatique :**
- Framework Preset : **Next.js** ✅ (détecté automatiquement)
- Root Directory : `./` ✅
- Build Command : `next build` ✅
- Output Directory : `.next` ✅

**Laisser tout par défaut !**

### 3.4 Ajouter les variables d'environnement

1. Cliquer sur **"Environment Variables"**
2. Ajouter ces variables (SANS valeurs pour l'instant) :

```
NEXT_PUBLIC_SANITY_PROJECT_ID = (laisser vide pour l'instant)
NEXT_PUBLIC_SANITY_DATASET = production
NEXT_PUBLIC_SITE_URL = (laisser vide pour l'instant)
```

3. Cliquer **"Deploy"** 🚀

### 3.5 Attendre le déploiement (2-3 min)

Vercel va :
- ✅ Cloner le code depuis GitHub
- ✅ Installer les dépendances
- ✅ Builder le site Next.js
- ✅ Déployer sur le CDN global

**Progress bar :**
```
Building... ████████████████░░░░ 80%
```

---

## 🎉 ÉTAPE 4 : SITE EN LIGNE !

### 4.1 Récupérer l'URL temporaire

Une fois le déploiement terminé, vous verrez :

```
🎉 Your project is deployed!
https://jonathan-carmona-photography-xyz123.vercel.app
```

### 4.2 Visiter le site

1. Cliquer sur **"Visit"**
2. Le site de Jonathan est LIVE ! 🚀

**Domaine temporaire gratuit :**
- Format : `jonathan-carmona-photography-[code].vercel.app`
- SSL automatique (https)
- Performance maximale
- Hébergement gratuit à vie

---

## 🎨 ÉTAPE 5 : AJOUTER LES PHOTOS (VIA SANITY)

### 5.1 Créer un compte Sanity

1. Aller sur https://www.sanity.io
2. Cliquer **"Get Started"**
3. Se connecter avec **le même compte GitHub**

### 5.2 Créer un projet

1. Cliquer **"Create new project"**
2. Project Name : `jonathan-carmona-cms`
3. Dataset : `production`
4. Cliquer **"Create project"**

### 5.3 Récupérer le Project ID

Copier le **Project ID** affiché (ex: `abc12345`)

### 5.4 Ajouter le Project ID dans Vercel

1. Retourner sur **Vercel Dashboard**
2. Cliquer sur votre projet `jonathan-carmona-photography`
3. Aller dans **"Settings"** → **"Environment Variables"**
4. Modifier `NEXT_PUBLIC_SANITY_PROJECT_ID` :
   - Cliquer sur l'icône "Edit"
   - Coller votre Project ID
   - Sauvegarder

### 5.5 Redéployer

1. Aller dans **"Deployments"**
2. Cliquer sur les **3 points** du dernier déploiement
3. Cliquer **"Redeploy"**
4. Attendre 1-2 minutes

✅ Sanity est maintenant connecté !

---

## 🌐 ÉTAPE 6 : CONNECTER LE DOMAINE (DEMAIN)

### Option A : Acheter via Vercel

1. Dans Vercel Dashboard → **"Domains"**
2. Cliquer **"Buy a domain"**
3. Rechercher `jonathan-carmona.fr`
4. Acheter (~15€/an)
5. Configuration automatique ✅

### Option B : Acheter via Hostinger

1. Acheter `jonathan-carmona.fr` sur Hostinger
2. Dans Vercel Dashboard → **"Domains"**
3. Cliquer **"Add"**
4. Entrer `jonathan-carmona.fr`
5. Suivre les instructions DNS

**Configuration DNS (Hostinger) :**

Ajouter ces enregistrements :
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## 📸 ÉTAPE 7 : UPLOADER LES PHOTOS

### 7.1 Accéder à Sanity Studio

**Option 1 : Studio Cloud**
- Aller sur https://www.sanity.io/manage
- Cliquer sur votre projet
- Utiliser l'interface web

**Option 2 : Studio Local (plus puissant)**

```bash
cd jonathan-carmona-photography
npm install -g @sanity/cli
sanity init
sanity start
```

Ouvrir http://localhost:3333

### 7.2 Uploader les photos

1. Dans Sanity Studio, créer une nouvelle collection
2. Glisser-déposer les photos de Jonathan
3. Ajouter pour chaque photo :
   - Titre
   - Description
   - Catégorie (Rodez / Millau / Château / etc.)
   - Alt text (pour le SEO)

Les photos apparaissent **instantanément** sur le site !

---

## ✅ CHECKLIST FINALE

```
✅ Projet créé sur GitHub
✅ Déployé sur Vercel
✅ Site accessible sur .vercel.app
✅ Sanity configuré
✅ Variables d'environnement ajoutées
🔜 Domaine jonathan-carmona.fr (demain)
🔜 Photos uploadées via Sanity
🔜 Formulaire de contact configuré
🔜 Google Analytics ajouté
```

---

## 🆘 AIDE EN CAS DE PROBLÈME

### Le site ne build pas

**Erreur commune :** "Module not found"

**Solution :**
```bash
npm install
npm run build
```

### Les images ne s'affichent pas

**Cause :** Sanity pas configuré

**Solution :** Vérifier que `NEXT_PUBLIC_SANITY_PROJECT_ID` est bien ajouté dans Vercel

### Le formulaire ne fonctionne pas

**Cause :** Pas d'API backend configurée

**Solution :** Utiliser Vercel Forms ou Formspree (voir README.md)

---

## 📞 SUPPORT

Si vous êtes bloqué(e) :
- Email : jonathan.carmona@gmail.com
- Tél : 06 59 44 84 54

---

## 🎯 RÉSULTAT FINAL

Après toutes ces étapes, vous aurez :

✅ Un site professionnel Next.js ultra-rapide
✅ Hébergé gratuitement sur Vercel
✅ SSL automatique (https)
✅ Interface Sanity pour gérer les photos
✅ Prêt pour le domaine jonathan-carmona.fr

**Temps total : 30-45 minutes maximum**

**Let's go ! 🚀📸**
