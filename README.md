# KOTA — Site Vitrine Officiel (ERP BTP Nouvelle Génération)

Site vitrine marketing et démonstration produit interactive pour **KOTA** (*Technology & Design*), la plateforme SaaS tout-en-un destinée aux artisans et PME du bâtiment.

## Architecture éditoriale organisée (5 sections)

1. **Hero Split Asymétrique (5 / 7 colonnes)** : proposition de valeur alignée à gauche + fenêtre produit interactive en direct à droite (*Dashboard KPI*, *Devis IA*, *Workflow DAG*, *Factur-X EN 16931*) et bandeau de métriques pleine largeur.
2. **01 / Explorateur des 12 modules natifs (`#fonctionnalites`)** : barre latérale sticky à gauche par pôle métier (*Commercial & IA*, *Chantiers & Marges*, *Terrain & Mobile*, *Bibliothèque & Équipe*) et fiches détaillées à droite.
3. **02 / Vos applications en vrai (`#ecrans`)** : espace unifié en 3 onglets présentant les **5 captures réelles KOTA Mobile** (Planning 7j + GPS, Devis Photo IA, Dépôt Photos 6 catégories, Connexion, Liaison Cloud), les **2 captures réelles KOTA Web** avec visionneuse Lightbox HD, et le **bac à sable Workflow DAG interactif** (`Si/Sinon` + Portail Client HMAC).
4. **03 / Conformité 2026 & Gouvernance (`#conformite`)** : bandeau conformité 4 piliers (*Factur-X EN 16931*, *SHA-256 + OTP*, *CERFA TVA & FEC*, *Multi-Tenant RLS*), matrice interactive des 6 rôles RBAC et comparatif Avant / Avec KOTA.
5. **04–05 / Plan de vente 3 niveaux, ROI & FAQ (`#tarifs`, `#faq`)** : `Artisan Solo 39€`, `PME BTP 79€`, `Entreprise 149€` (bascule Mensuel / Annuel -20 % + tableau comparatif complet dépliable), suivi du split Simulateur ROI + Questions Fréquentes.

## Stack technique

- **Next.js 16** (App Router + pré-rendu statique SSG, `robots.ts`, `sitemap.ts`, JSON-LD `SoftwareApplication` & `FAQPage`)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**, **Framer Motion** & **Lucide React**

## Démarrage local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrez ensuite [http://localhost:3005](http://localhost:3005).
