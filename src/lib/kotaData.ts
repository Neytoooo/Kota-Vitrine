export const KOTA_APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://trame-kohl.vercel.app";

export const KOTA_SIGNUP_URL = `${KOTA_APP_URL}/signup`;
export const KOTA_LOGIN_URL = KOTA_APP_URL;

export interface FeatureModule {
  id: string;
  category: "commercial" | "chantier" | "terrain" | "pilotage";
  badge: string;
  title: string;
  subtitle: string;
  highlights: string[];
  metric: string;
  metricLabel: string;
  accent: "gold" | "indigo" | "emerald" | "sky" | "amber" | "violet";
}

export const ALL_FEATURE_MODULES: FeatureModule[] = [
  {
    id: "devis-ia",
    category: "commercial",
    badge: "IA Gemini Vision & Texte",
    title: "Devis IA & Chiffrage BTP Haute Précision",
    subtitle:
      "Collez un email client ou photographiez vos notes manuscrites sur chantier : KOTA puise dans votre bibliothèque d'ouvrages pour bâtir un devis pré-chiffré en quelques secondes.",
    highlights: [
      "Génération par IA depuis un email client ou une photo de carnet de métrés",
      "Éditeur structuré : chapitres, sous-sections, ouvrages composés & photos légendées",
      "Calculatrice de métrés intégrée par ligne & déboursé sec complet (matériaux, MO, frais généraux, marge nette)",
      "Aperçu PDF temps réel & 3 presets d'export : Architecte/MOE, Client Particulier, Équipe Chantier (sans prix)",
      "Génération des attestations CERFA TVA réduite (5,5% et 10%)",
    ],
    metric: "3×",
    metricLabel: "plus rapide au chiffrage",
    accent: "indigo",
  },
  {
    id: "signature-pv",
    category: "commercial",
    badge: "Preuve Cryptographique",
    title: "Signature Électronique SHA-256 + OTP & PV de Réception",
    subtitle:
      "Faites signer vos devis et vos procès-verbaux de réception à distance depuis n'importe quel smartphone avec preuve juridique horodatée.",
    highlights: [
      "Lien public sécurisé expirant avec vérification par code OTP 6 chiffres envoyé par email",
      "Empreinte SHA-256 canonique du document et de ses lignes, horodatage IP & User-Agent",
      "Pad de signature manuscrite incrusté automatiquement dans le PDF officiel",
      "PV de réception électronique avec saisie des réserves, délais de levée et observations",
      "Déclenchement automatique du workflow chantier dès la signature validée",
    ],
    metric: "SHA-256",
    metricLabel: "+ vérification OTP 6 chiffres",
    accent: "gold",
  },
  {
    id: "facturx",
    category: "commercial",
    badge: "Réforme 2026 Prête",
    title: "Facturation BTP, Situations de Travaux & Factur-X EN 16931",
    subtitle:
      "Convertissez vos devis en factures, acomptes ou situations d'avancement en un clic, conformes à la facturation électronique européenne.",
    highlights: [
      "Factures classiques, factures d'acompte, situations de travaux (% d'avancement par ligne) et avoirs",
      "Standard Factur-X EN 16931 natif (PDF/A-3 + XML structuré, codes unités BTP UN/ECE, score de conformité)",
      "Ventilation multi-TVA (5,5%, 10%, 20%), mentions légales BTP (SIRET, assurance décennale, autoliquidation)",
      "Suivi des règlements partiels, envoi par email avec PDF joint via Resend en 1 clic",
      "Exports comptables FEC et CSV français prêts pour votre expert-comptable",
    ],
    metric: "EN 16931",
    metricLabel: "Factur-X & Export FEC",
    accent: "emerald",
  },
  {
    id: "workflow-dag",
    category: "chantier",
    badge: "Moteur DAG Temps Réel",
    title: "Workflow Visuel Collaboratif & Automatisations",
    subtitle:
      "Modélisez le cycle complet de chaque chantier sous forme de graphe visuel interactif et laissez KOTA exécuter les tâches répétitives.",
    highlights: [
      "Studio visuel en graphe avec auto-layout, pan/zoom et 16 types d'étapes métier BTP",
      "Collaboration temps réel multi-utilisateurs avec curseurs en direct et indicateurs de présence",
      "Branches conditionnelles Si/Sinon (montant devis, stock disponible, facture payée) & délais temporisés",
      "Envoi d'emails à variables dynamiques, invitations calendrier .ics, alertes stock et webhooks Slack/Trello",
      "Sauvegarde et réutilisation de modèles de workflows types (Rénovation, Gros œuvre, Dépannage)",
    ],
    metric: "16",
    metricLabel: "types d'étapes automatisées",
    accent: "violet",
  },
  {
    id: "portail-client",
    category: "chantier",
    badge: "Expérience Client Premium",
    title: "Portail de Suivi Client Public Sans Compte",
    subtitle:
      "Offrez à vos clients finaux une transparence irréprochable sur l'avancement de leurs travaux et réduisez les appels entrants de 70%.",
    highlights: [
      "Lien public unique sécurisé par signature cryptographique HMAC-SHA256 révocable à tout moment",
      "Choix précis des étapes visibles ou masquées (client_visible) directement depuis votre graphe",
      "Suivi en temps réel de l'avancement du chantier, sans création de compte ni mot de passe",
      "Valorise votre image d'entreprise moderne auprès des particuliers, architectes et syndics",
    ],
    metric: "HMAC",
    metricLabel: "lien sécurisé révocable",
    accent: "sky",
  },
  {
    id: "rentabilite",
    category: "chantier",
    badge: "Contrôle Financier",
    title: "Rentabilité Réelle & Pilotage de Chantier",
    subtitle:
      "Ne découvrez plus vos pertes à la fin de l'exercice : suivez vos dépenses réelles face au chiffrage initial chantier par chantier.",
    highlights: [
      "KPIs financiers consolidés par chantier : Total Devis TTC, Facturé, Encaissé et taux de conversion",
      "Suivi des dépenses réelles (achats matériaux, sous-traitance) comparées au devis initial",
      "Tableau de bord Bento temps réel : CA encaissé mensuel vs M-1, portefeuille devis, impayés",
      "Suivi en direct des automatisations actives et flux chronologique unifié des documents",
    ],
    metric: "100%",
    metricLabel: "visibilité sur vos marges",
    accent: "gold",
  },
  {
    id: "kota-mobile",
    category: "terrain",
    badge: "iOS & Android Natif",
    title: "Application Compagnon KOTA Mobile Terrain",
    subtitle:
      "Conçue pour les conducteurs de travaux et chefs de chantier : rapide, lisible en plein soleil, fonctionnelle même hors-ligne.",
    highlights: [
      "Devis Photo IA depuis le chantier : photographiez vos cotes manuscrites → devis synchronisé sur le Web",
      "Planning terrain 7 jours glissants, statut en 1 tap (Planifié → En cours → Terminé) et lancement GPS natif",
      "Dépôt Photos terrain avec rattachement automatique au devis et historique local embarqué",
      "Mode hors-ligne intelligent avec cache local & connexion sécurisée Google OAuth / Email JWT",
    ],
    metric: "5 onglets",
    metricLabel: "Web ↔ Mobile en direct",
    accent: "sky",
  },
  {
    id: "depot-photos",
    category: "terrain",
    badge: "Synchronisation Cloud",
    title: "Dépôt Photos Chantier & Liaison Devis / Factures",
    subtitle:
      "Fini les photos perdues dans WhatsApp. Centralisez, classez et réutilisez vos clichés terrain directement dans vos devis et rapports.",
    highlights: [
      "6 catégories métier BTP : Constat, Avant travaux, En cours, Après travaux / Réception, Relevé cotes, Autre",
      "Résolution automatique du devis, chantier et client par référence avec suggestions en 1 clic",
      "Galerie Bento, recherche multi-critères et visionneuse Lightbox HD",
      "Copie autonome dans les devis PDF : supprimer une photo du dépôt ne casse jamais un devis envoyé",
    ],
    metric: "6",
    metricLabel: "catégories métier BTP",
    accent: "amber",
  },
  {
    id: "planning-kanban",
    category: "terrain",
    badge: "Zéro Oubli Commercial",
    title: "Planning Hebdomadaire, Relances Post-RDV & Kanban",
    subtitle:
      "Coordonnez vos techniciens, transformez vos visites techniques en devis signés et centralisez les tâches de tous vos chantiers.",
    highlights: [
      "Agenda hebdomadaire interactif (08h–17h) par collaborateur/zone avec missions rapides BTP",
      "Relances automatiques post-RDV : alerte et email automatiques si aucun devis n'est créé sous 48h après une visite",
      "Extinction automatique de la relance dès qu'un devis est rattaché au chantier",
      "Tableau Kanban multi-chantiers connecté au moteur de workflow : valider une carte avance le chantier",
    ],
    metric: "48h",
    metricLabel: "relance auto post-RDV",
    accent: "emerald",
  },
  {
    id: "bibliotheque-crm",
    category: "pilotage",
    badge: "Base Métier & Stocks",
    title: "Bibliothèque d'Ouvrages Composés, Stocks & CRM",
    subtitle:
      "Structurez votre savoir-faire tarifaire et votre base clients professionnels et particuliers sans repartir de zéro.",
    highlights: [
      "Catalogue BTP pré-rempli prêt à l'emploi + ouvrages composés multi-composants avec coût de revient automatique",
      "Gestion des stocks avec seuils d'alerte (min_stock) et confirmation de réapprovisionnement en 1 clic",
      "CRM complet Particuliers & Professionnels : SIRET, TVA intracommunautaire, IBAN, email facturation",
      "Import massif Excel & CSV intelligent avec mappage automatique et résolution des doublons",
    ],
    metric: "Excel/CSV",
    metricLabel: "import anti-doublons",
    accent: "amber",
  },
  {
    id: "equipe-rbac",
    category: "pilotage",
    badge: "Gouvernance & 3D",
    title: "Organigramme Interactif, Performances & 6 Rôles RBAC",
    subtitle:
      "Pilotez la performance de vos équipes commerciales et protégez vos marges grâce à un contrôle d'accès granulaire par métier.",
    highlights: [
      "Organigramme hiérarchique interactif basé sur les pôles métier (Direction, Travaux, Affaires, Études, Finance)",
      "Suivi des performances par collaborateur : CA encaissé, devis en attente, chantiers et clients gérés",
      "6 rôles métier stricts : Admin, Chargé d'affaires, Métreur, Conducteur de travaux, Chef de chantier, Comptabilité",
      "Confidentialité financière intégrée : masquez les marges et le CA global aux rôles terrain",
    ],
    metric: "6 rôles",
    metricLabel: "permissions granulaires",
    accent: "violet",
  },
  {
    id: "securite-ux",
    category: "pilotage",
    badge: "SaaS Multi-Tenant",
    title: "Recherche Ctrl+K, Sécurité Multi-Tenant & Onboarding",
    subtitle:
      "Une expérience logicielle ultra-fluide pensée pour durer, avec une isolation étanche de vos données d'entreprise.",
    highlights: [
      "Recherche globale instantanée (Ctrl+K) dans tous vos chantiers, clients, devis, factures et articles",
      "Centre d'annonces & notifications unifié (ruptures de stock, relances RDV, devis IA mobile, photos terrain)",
      "Architecture Multi-Tenant stricte (isolation PostgreSQL RLS par entreprise) + contrôle par liste blanche",
      "Inscription autonome en 2 minutes avec code OTP, 14 jours d'essai gratuit et gestion d'abonnement Stripe",
    ],
    metric: "Ctrl+K",
    metricLabel: "navigation instantanée",
    accent: "indigo",
  },
];

export interface AppScreenshotItem {
  id: string;
  platform: "web" | "mobile";
  badge: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  highlights: string[];
}

export const APP_SCREENSHOTS: AppScreenshotItem[] = [
  {
    id: "mobile-planning",
    platform: "mobile",
    badge: "KOTA Mobile · Terrain",
    title: "Planning 7 jours & GPS natif",
    description:
      "Vue journalière des interventions chantier avec horaires, adresse cliquable GPS (Google Maps / Waze / Apple Maps), consignes terrain et changement de statut en 1 tap.",
    src: "/screenshots/kota-mobile-planning.png",
    alt: "Capture réelle de l'écran Planning de KOTA Mobile avec interventions BTP et boutons GPS",
    highlights: ["Bandes 7 jours", "Lancement GPS 1-tap", "Mode hors-ligne résilient"],
  },
  {
    id: "mobile-devis-ia",
    platform: "mobile",
    badge: "KOTA Mobile · Gemini Vision",
    title: "Devis Photo IA depuis le chantier",
    description:
      "Photographiez votre carnet de métrés manuscrit ou dictez vos travaux : l'IA Gemini 2.5 Flash identifie les surfaces et ouvrages pour créer le devis directement sur KOTA Web.",
    src: "/screenshots/kota-mobile-devis-ia.png",
    alt: "Capture réelle de l'écran Devis Photo IA dans KOTA Mobile",
    highlights: ["Appareil photo & Galerie", "Matching catalogue BTP", "Synchro Web instantanée"],
  },
  {
    id: "mobile-depot",
    platform: "mobile",
    badge: "KOTA Mobile · Galerie BTP",
    title: "Dépôt Photos classé par devis",
    description:
      "Classez vos clichés terrain dans les 6 catégories métier (Constat, Avant travaux, En cours, Réception, Relevé technique, Autre) et rattachez-les à une référence devis.",
    src: "/screenshots/kota-mobile-depot.png",
    alt: "Capture réelle de l'écran Dépôt Photos de KOTA Mobile avec les 6 catégories BTP",
    highlights: ["6 catégories métier", "Liaison auto DEV-2026", "Transfert HD vers le bureau"],
  },
  {
    id: "mobile-login",
    platform: "mobile",
    badge: "KOTA Mobile · Sécurité",
    title: "Connexion unifiée Google & Multi-Tenant",
    description:
      "Les équipes terrain utilisent les mêmes identifiants que KOTA Web avec isolation stricte des données par entreprise (JWT + RLS) et accès hors-ligne.",
    src: "/screenshots/kota-mobile-login.png",
    alt: "Capture réelle de l'écran de connexion KOTA Mobile",
    highlights: ["Google OAuth natif", "Isolation entreprise", "Accès hors-ligne"],
  },
  {
    id: "mobile-settings",
    platform: "mobile",
    badge: "KOTA Mobile · Cloud",
    title: "Supervision liaison KOTA Cloud",
    description:
      "Contrôle en un coup d'œil de la synchronisation Wi-Fi/5G avec KOTA Web et statut en temps réel des services IA, Dépôt Photos et Planning.",
    src: "/screenshots/kota-mobile-settings.png",
    alt: "Capture réelle de l'écran Réglages et Services KOTA Cloud dans KOTA Mobile",
    highlights: ["Reconnexion auto", "Services IA & Cloud", "Zéro configuration manuelle"],
  },
  {
    id: "web-login",
    platform: "web",
    badge: "KOTA Web · Portail SaaS",
    title: "Portail d'accès KOTA Web Multi-Entreprise",
    description:
      "Interface sombre haute lisibilité avec grille architecturale interactive, authentification Google OAuth ou email professionnel et isolation PostgreSQL RLS par société.",
    src: "/screenshots/kota-web-login.png",
    alt: "Capture réelle de la page de connexion KOTA Web SaaS",
    highlights: ["Design Obsidian & Or", "SSO Google OAuth", "Multi-Tenant étanche"],
  },
  {
    id: "web-signup",
    platform: "web",
    badge: "KOTA Web · Onboarding",
    title: "Création d'espace & Essai gratuit 14 jours",
    description:
      "Parcours autonome en 3 étapes rapides : compte dirigeant, profil société BTP et validation email par code OTP 6 chiffres — sans carte bancaire requise.",
    src: "/screenshots/kota-web-signup.png",
    alt: "Capture réelle de la page d'inscription autonome KOTA Web avec essai 14 jours",
    highlights: ["Prêt en 2 minutes", "Validation OTP Resend", "14 jours gratuits sans CB"],
  },
];

export interface RbacRoleInfo {
  id: string;
  label: string;
  department: string;
  summary: string;
  permissions: {
    financials: boolean;
    margins: boolean;
    devis: "edit" | "read" | "none";
    factures: "edit" | "read" | "none";
    chantiers: boolean;
    admin: boolean;
  };
}

export const RBAC_ROLES: RbacRoleInfo[] = [
  {
    id: "admin",
    label: "Dirigeant / Admin",
    department: "Direction",
    summary:
      "Pilotage complet : trésorerie, marges, paramètres légaux, gestion des accès, abonnement et supervision de tous les chantiers.",
    permissions: {
      financials: true,
      margins: true,
      devis: "edit",
      factures: "edit",
      chantiers: true,
      admin: true,
    },
  },
  {
    id: "charge_affaires",
    label: "Chargé d'Affaires",
    department: "Affaires & Commerce",
    summary:
      "Gère son portefeuille clients, chiffre ses devis IA, envoie les signatures électroniques et suit la facturation de ses affaires.",
    permissions: {
      financials: true,
      margins: true,
      devis: "edit",
      factures: "edit",
      chantiers: true,
      admin: false,
    },
  },
  {
    id: "metreur",
    label: "Métreur / Chiffreur",
    department: "Études & Métré",
    summary:
      "Conçoit les devis techniques, compose les ouvrages, optimise les déboursés secs et calcule la rentabilité sans exposer la trésorerie globale.",
    permissions: {
      financials: false,
      margins: true,
      devis: "edit",
      factures: "none",
      chantiers: true,
      admin: false,
    },
  },
  {
    id: "conducteur_travaux",
    label: "Conducteur de Travaux",
    department: "Travaux & Chantiers",
    summary:
      "Consulte les devis, orchestre les workflows, planifie les interventions, suit les photos terrain et prépare les PV de réception.",
    permissions: {
      financials: false,
      margins: false,
      devis: "read",
      factures: "read",
      chantiers: true,
      admin: false,
    },
  },
  {
    id: "chef_chantier",
    label: "Chef de Chantier",
    department: "Terrain & Pose",
    summary:
      "Accès terrain ciblé sur KOTA Mobile & Web : planning GPS, tâches Kanban, dépôt photos HD et suivi des étapes de chantier sans données financières.",
    permissions: {
      financials: false,
      margins: false,
      devis: "none",
      factures: "none",
      chantiers: true,
      admin: false,
    },
  },
  {
    id: "comptabilite",
    label: "Comptabilité & Admin",
    department: "Finance & Admin",
    summary:
      "Émet les factures, acomptes, situations et avoirs Factur-X EN 16931, suit les encaissements et exporte les journaux FEC / CSV.",
    permissions: {
      financials: true,
      margins: true,
      devis: "read",
      factures: "edit",
      chantiers: true,
      admin: false,
    },
  },
];

export interface PricingPlan {
  id: "artisan" | "pme" | "entreprise";
  level: string;
  name: string;
  targetAudience: string;
  tagline: string;
  priceMonthly: number;
  priceAnnual: number;
  annualSavingsEur: number;
  maxUsers: string;
  highlighted?: boolean;
  badge?: string;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "artisan",
    level: "Niveau 1 · Essentiel",
    name: "Artisan Solo",
    targetAudience: "Indépendants & micro-entreprises (1–2 pers.)",
    tagline: "Tout pour chiffrer vite, faire signer à distance et facturer en règle en 2026.",
    priceMonthly: 39,
    priceAnnual: 31,
    annualSavingsEur: 96,
    maxUsers: "Jusqu'à 2 utilisateurs inclus",
    ctaLabel: "Démarrer Artisan Solo",
    features: [
      "Devis & factures illimités (aperçu PDF temps réel)",
      "Devis IA Gemini depuis email & photo de notes",
      "Signature électronique SHA-256 + code OTP",
      "Factur-X EN 16931, attestations TVA réduite & export FEC/CSV",
      "CRM Clients & Bibliothèque d'ouvrages BTP pré-remplie",
      "Jusqu'à 2 utilisateurs inclus · Support email",
    ],
  },
  {
    id: "pme",
    level: "Niveau 2 · Croissance",
    name: "PME BTP",
    targetAudience: "Entreprises du bâtiment en croissance (3–10 pers.)",
    tagline: "Connectez votre bureau et vos équipes terrain avec workflows et KOTA Mobile.",
    priceMonthly: 79,
    priceAnnual: 63,
    annualSavingsEur: 192,
    maxUsers: "Jusqu'à 10 collaborateurs inclus",
    highlighted: true,
    badge: "Le plus choisi",
    ctaLabel: "Choisir PME BTP (14j offerts)",
    features: [
      "Tout Artisan Solo + Situations de travaux, Acomptes & Avoirs",
      "Suivi de chantier en graphe collaboratif & automatisations DAG",
      "Portail de suivi client public HMAC & PV de réception signé",
      "Application KOTA Mobile (Planning GPS, Dépôt Photos, Devis IA)",
      "Organigramme interactif, Kanban & relances auto post-RDV 48h",
      "Permissions strictes par rôle (6 rôles RBAC) jusqu'à 10 collaborateurs",
    ],
  },
  {
    id: "entreprise",
    level: "Niveau 3 · Structure",
    name: "Entreprise",
    targetAudience: "Multi-équipes & conducteurs de travaux (10–50 pers.)",
    tagline: "Pilotage financier multi-chantiers, stockage illimité et accompagnement dédié.",
    priceMonthly: 149,
    priceAnnual: 119,
    annualSavingsEur: 360,
    maxUsers: "Jusqu'à 50 collaborateurs inclus",
    ctaLabel: "Déployer Entreprise",
    features: [
      "Tout PME BTP sans limite de chantiers ni de stockage photos",
      "Jusqu'à 50 collaborateurs & hiérarchie multi-niveaux",
      "Contrôle de rentabilité réelle multi-chantiers & multi-équipes",
      "Import assisté de vos bases clients & articles (Excel / Batigest)",
      "Support prioritaire & onboarding dédié avec votre équipe",
      "Export comptable avancé & accompagnement migration",
    ],
  },
];

export interface PricingComparisonRow {
  label: string;
  artisan: string | boolean;
  pme: string | boolean;
  entreprise: string | boolean;
}

export interface PricingComparisonGroup {
  category: string;
  rows: PricingComparisonRow[];
}

export const PRICING_COMPARISON_GROUPS: PricingComparisonGroup[] = [
  {
    category: "Commercial, Devis IA & Signature",
    rows: [
      {
        label: "Devis & factures illimités (PDF temps réel + 3 presets)",
        artisan: true,
        pme: true,
        entreprise: true,
      },
      {
        label: "Devis IA Gemini (depuis email client ou photo terrain)",
        artisan: true,
        pme: true,
        entreprise: true,
      },
      {
        label: "Signature électronique SHA-256 + vérification OTP 6 chiffres",
        artisan: true,
        pme: true,
        entreprise: true,
      },
      {
        label: "PV de réception électronique avec gestion des réserves",
        artisan: false,
        pme: true,
        entreprise: true,
      },
      {
        label: "Relances automatiques post-RDV (alerte 48h sans devis)",
        artisan: false,
        pme: true,
        entreprise: true,
      },
    ],
  },
  {
    category: "Facturation BTP & Conformité 2026",
    rows: [
      {
        label: "Standard Factur-X EN 16931 (PDF/A-3 + XML) & attestations TVA",
        artisan: true,
        pme: true,
        entreprise: true,
      },
      {
        label: "Exports comptables FEC & CSV pour expert-comptable",
        artisan: true,
        pme: true,
        entreprise: true,
      },
      {
        label: "Situations de travaux (% avancement), acomptes & avoirs",
        artisan: false,
        pme: true,
        entreprise: true,
      },
      {
        label: "Suivi de rentabilité réelle (dépenses vs devis) multi-chantiers",
        artisan: "Basique",
        pme: "Par chantier",
        entreprise: "Multi-équipes",
      },
    ],
  },
  {
    category: "Chantiers, Workflow & KOTA Mobile",
    rows: [
      {
        label: "Bibliothèque d'ouvrages composés, stocks & import Excel/CSV",
        artisan: true,
        pme: true,
        entreprise: true,
      },
      {
        label: "Moteur Workflow DAG collaboratif (16 étapes + Si/Sinon)",
        artisan: false,
        pme: true,
        entreprise: true,
      },
      {
        label: "Portail de suivi client public sécurisé HMAC-SHA256",
        artisan: false,
        pme: true,
        entreprise: true,
      },
      {
        label: "App KOTA Mobile (Planning GPS, Devis Photo IA, Dépôt Photos)",
        artisan: false,
        pme: true,
        entreprise: true,
      },
      {
        label: "Stockage photos chantier & nombre de chantiers actifs",
        artisan: "Standard",
        pme: "Étendu",
        entreprise: "Illimité",
      },
    ],
  },
  {
    category: "Équipe, Sécurité RBAC & Accompagnement",
    rows: [
      {
        label: "Collaborateurs inclus dans l'abonnement",
        artisan: "Jusqu'à 2",
        pme: "Jusqu'à 10",
        entreprise: "Jusqu'à 50",
      },
      {
        label: "Organigramme interactif & 6 rôles métier RBAC stricts",
        artisan: false,
        pme: true,
        entreprise: true,
      },
      {
        label: "Isolation Multi-Tenant PostgreSQL RLS & recherche Ctrl+K",
        artisan: true,
        pme: true,
        entreprise: true,
      },
      {
        label: "Import assisté Batigest / Excel & onboarding d'équipe dédié",
        artisan: "Autonome",
        pme: "Guidé",
        entreprise: "Dédié + Prioritaire",
      },
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    criterion: "Création d'un devis complet",
    legacy: "45 à 90 min de saisie manuelle ou tableaux Excel fragiles",
    kota: "Moins de 3 min via Devis IA (email ou photo terrain) + bibliothèque d'ouvrages",
  },
  {
    criterion: "Conformité Factur-X 2026 & FEC",
    legacy: "Modules payants en supplément ou PDF simples non structurés",
    kota: "Factur-X EN 16931 natif (PDF/A-3 + XML), score conformité & export FEC inclus",
  },
  {
    criterion: "Suivi chantier & relation client",
    legacy: "Appels incessants, photos éparpillées sur WhatsApp et oublis d'étapes",
    kota: "Workflow visuel automatisé + Dépôt Photos classé + Portail Client public sécurisé",
  },
  {
    criterion: "Validation devis & PV de réception",
    legacy: "Impression papier, scan, renvoi postal ou signatures sans valeur probante",
    kota: "Signature électronique certifiée SHA-256 + OTP 6 chiffres sur mobile en 30 sec",
  },
  {
    criterion: "Connexion Bureau ↔ Terrain",
    legacy: "Logiciel Windows bloqué au bureau, zéro visibilité sur chantier",
    kota: "100% Cloud Web + App KOTA Mobile (iOS/Android) synchronisée temps réel & hors-ligne",
  },
  {
    criterion: "Confidentialité des marges & accès",
    legacy: "Un seul mot de passe partagé : tout le monde voit le chiffre d'affaires",
    kota: "6 rôles métier RBAC stricts : chaque collaborateur voit exactement son périmètre",
  },
];

export const FAQ_ITEMS = [
  {
    question: "KOTA est-il prêt pour la réforme de la facturation électronique 2026 (Factur-X) ?",
    answer:
      "Oui, nativement. KOTA génère des factures au format hybride Factur-X profil EN 16931 (PDF/A-3 lisible humainement contenant le fichier XML structuré conforme aux codes unités BTP UN/ECE). Un score de conformité vérifie en temps réel que toutes les mentions légales obligatoires (SIRET, TVA, assurance décennale, échéance) sont remplies avant l'émission, et vous exportez vos écritures en FEC ou CSV en 1 clic.",
  },
  {
    question: "Comment fonctionne la génération de devis par IA depuis une photo ou un email ?",
    answer:
      "Sur KOTA Web, collez simplement l'email de demande de votre client ; sur KOTA Mobile, prenez en photo vos notes manuscrites ou votre carnet de métrés sur le chantier. L'IA Gemini Vision analyse la demande, identifie les prestations, pioche les bons ouvrages et tarifs dans votre propre bibliothèque BTP, puis génère un devis brouillon structuré que vous pouvez ajuster instantanément.",
  },
  {
    question: "La signature électronique des devis et PV de réception a-t-elle une valeur juridique ?",
    answer:
      "Oui. Chaque demande de signature génère un lien unique tokenisé avec empreinte cryptographique SHA-256 du document et de toutes ses lignes. Avant de signer sur le pad manuscrit, votre client saisit un code OTP à 6 chiffres envoyé sur son email. KOTA enregistre la preuve complète (horodatage, adresse IP, User-Agent, empreinte SHA-256) et l'incruste directement dans le PDF final.",
  },
  {
    question: "Puis-je importer mes clients et ma bibliothèque de prix depuis Excel ou mon ancien logiciel ?",
    answer:
      "Absolument. KOTA intègre un importateur intelligent Excel (.xlsx) et CSV qui reconnaît automatiquement vos colonnes (françaises ou anglaises) pour vos clients comme pour vos articles/ouvrages. Pour les articles, KOTA détecte automatiquement les doublons par nom ou référence et vous permet de choisir (remplacer, renommer ou ignorer). Un catalogue BTP pré-rempli est aussi inclus dès le premier jour.",
  },
  {
    question: "L'application KOTA Mobile fonctionne-t-elle sur les chantiers sans réseau ?",
    answer:
      "Oui. KOTA Mobile met en cache votre planning et vos interventions localement sur le téléphone afin que vos chefs de chantier puissent consulter leurs adresses, lancer le GPS natif et travailler même en sous-sol ou en zone blanche, puis synchroniser dès le retour du réseau.",
  },
  {
    question: "Comment se déroule l'essai gratuit de 14 jours ? Y a-t-il un engagement ?",
    answer:
      "Vous créez votre espace d'entreprise en autonomie en moins de 2 minutes (vérification email par code OTP) et profitez immédiatement de 14 jours gratuits sans carte bancaire requise. Tous nos abonnements Stripe sont sans engagement : vous pouvez changer de formule ou résilier à tout moment en 1 clic depuis votre tableau de bord.",
  },
];
