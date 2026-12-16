# KOTA — Site Vitrine Officiel (ERP BTP Nouvelle Génération)

Site vitrine marketing et démonstration produit interactive pour **KOTA** (*Technology & Design*), la plateforme SaaS tout-en-un destinée aux artisans et PME du bâtiment.

## Ce que présente le site vitrine

- **Hero avec aperçu live cliquable** : basculez directement entre le Dashboard KPI Bento, le Devis IA & Aperçu PDF, le Workflow Chantier DAG et la Facturation Factur-X EN 16931.
- **Visite Guidée Produit animée (5 chapitres)** : lecteur cinématique interactif (lecture/pause, progression par chapitre, sous-titres FR) présentant Devis Photo IA, Workflow Collaboratif, Signature SHA-256 + OTP, Factur-X 2026 et KOTA Mobile.
- **Explorateur des 12 modules natifs** : inventaire complet filtrable (Devis IA Gemini, Signature électronique & PV de réception, Factur-X EN 16931 & FEC, Workflow DAG & Automatisations, Portail Client Public HMAC-SHA256, Rentabilité réelle, KOTA Mobile Terrain, Dépôt Photos 6 catégories, Planning & Relances Post-RDV, Bibliothèque d'ouvrages & CRM, Organigramme & 6 rôles RBAC, Recherche `Ctrl+K` & Multi-Tenant RLS).
- **Bac à sable Workflow DAG interactif** : testez en direct les conditions `Si/Sinon` (signature OTP, rupture de stock) et la mise à jour du Portail Client Public.
- **Démonstration KOTA Mobile** : mockup iPhone interactif (`Devis Photo IA`, `Planning GPS`, `Dépôt Photos`).
- **Matrice des 6 rôles RBAC & Conformité 2026** + comparateur Avant / Après KOTA.
- **Simulateur de gain de temps (ROI)**, **Tarifs Mensuel/Annuel** (`Artisan Solo 39€`, `PME BTP 79€`, `Entreprise 149€`), **FAQ** et **modale de demande de démo**.

## Stack technique

- **Next.js 16** (App Router) & **React 19**
- **TypeScript** & **Tailwind CSS v4**
- **Framer Motion** & **Lucide React**

## Démarrage local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrez ensuite [http://localhost:3005](http://localhost:3005).

## Configuration

| Variable | Description | Valeur par défaut |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | URL de votre instance SaaS KOTA (utilisée pour les boutons *Connexion*, *Essai gratuit 14 jours* et les liens légaux) | `https://trame-kohl.vercel.app` |

## Déploiement Vercel

Connectez directement ce dépôt GitHub sur [Vercel](https://vercel.com/), définissez `NEXT_PUBLIC_APP_URL` si vous utilisez un domaine personnalisé (ex. `https://app.kota-btp.fr`), et déployez.
