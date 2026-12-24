export const KOTA_APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://trame-kohl.vercel.app";

export const KOTA_SIGNUP_URL = `${KOTA_APP_URL}/signup`;
export const KOTA_LOGIN_URL = KOTA_APP_URL;

export interface AppScreenshotItem {
  id: string;
  platform: "web" | "mobile";
  category: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  routeLabel: string;
}

export const WEB_SCREENSHOTS: AppScreenshotItem[] = [
  {
    id: "web-devis-editor",
    platform: "web",
    category: "Devis & PDF",
    title: "Éditeur de devis avec aperçu PDF en direct",
    caption:
      "Organisez vos lots, piochez dans votre bibliothèque et visualisez votre PDF client à droite en temps réel.",
    src: "/screenshots/kota-web-devis-editor.jpg",
    alt: "Éditeur de devis KOTA Web avec lots de prestations à gauche et aperçu PDF A4 en direct à droite",
    routeLabel: "app.kota-btp.fr/devis/edition",
  },
  {
    id: "web-workflow",
    platform: "web",
    category: "Suivi chantier",
    title: "Workflow visuel de chantier",
    caption:
      "Reliez devis, commande matériaux, facture d'acompte, travaux, PV de réception et avis client sur un graphe clair.",
    src: "/screenshots/kota-web-workflow.jpg",
    alt: "Graphe visuel de suivi de chantier KOTA Web montrant 8 étapes automatisées et le lien suivi client",
    routeLabel: "app.kota-btp.fr/chantiers/suivi",
  },
  {
    id: "web-dashboard",
    platform: "web",
    category: "Pilotage",
    title: "Tableau de bord dirigeant",
    caption:
      "Chantiers actifs, factures à encaisser, planning de la semaine et automatisations en cours sur un seul écran.",
    src: "/screenshots/kota-web-dashboard.jpg",
    alt: "Tableau de bord KOTA Web affichant chantiers actifs, trésorerie, devis, factures à encaisser et automatisations",
    routeLabel: "app.kota-btp.fr/dashboard",
  },
  {
    id: "web-factures",
    platform: "web",
    category: "Facturation",
    title: "Factures, Factur-X et exports comptables",
    caption:
      "Suivez vos règlements, générez vos factures au format Factur-X EN 16931 et exportez en CSV ou FEC en un clic.",
    src: "/screenshots/kota-web-factures.jpg",
    alt: "Liste des factures KOTA Web avec badges Factur-X EN 16931, Export CSV et Export FEC",
    routeLabel: "app.kota-btp.fr/factures",
  },
  {
    id: "web-devis-list",
    platform: "web",
    category: "Commercial",
    title: "Suivi de tous vos devis",
    caption:
      "Filtrez par client, statut ou montant, générez un brouillon via IA et suivez les validations.",
    src: "/screenshots/kota-web-devis.jpg",
    alt: "Liste des devis KOTA Web avec filtres par statut, montant TTC et bouton Générer via IA",
    routeLabel: "app.kota-btp.fr/devis",
  },
  {
    id: "web-chantiers",
    platform: "web",
    category: "Chantiers",
    title: "Vue d'ensemble des chantiers",
    caption:
      "Retrouvez l'avancement, la localisation et les dates de chaque dossier en vue cartes ou tableau.",
    src: "/screenshots/kota-web-chantiers.jpg",
    alt: "Page Chantiers en cours dans KOTA Web avec cartes d'avancement et statuts",
    routeLabel: "app.kota-btp.fr/chantiers",
  },
  {
    id: "web-bibliotheque",
    platform: "web",
    category: "Catalogue",
    title: "Bibliothèque de prix et déboursés",
    caption:
      "Centralisez vos fournitures et ouvrages avec prix de vente HT, TTC 10 %, TTC 20 %, déboursé et import Excel.",
    src: "/screenshots/kota-web-bibliotheque.png",
    alt: "Bibliothèque de prix KOTA Web affichant ouvrages, prix HT, TTC 10%, TTC 20%, déboursé et import Excel",
    routeLabel: "app.kota-btp.fr/bibliotheque",
  },
  {
    id: "web-clients",
    platform: "web",
    category: "CRM",
    title: "Répertoire clients",
    caption:
      "Particuliers et professionnels réunis avec coordonnées, adresses complètes et import Excel.",
    src: "/screenshots/kota-web-clients.jpg",
    alt: "Page Clients dans KOTA Web avec recherche, filtres et import Excel",
    routeLabel: "app.kota-btp.fr/clients",
  },
];

export const MOBILE_SCREENSHOTS: AppScreenshotItem[] = [
  {
    id: "mobile-planning",
    platform: "mobile",
    category: "Planning terrain",
    title: "Planning hebdomadaire et GPS",
    caption:
      "Consultez vos interventions du jour, passez le statut en un geste et lancez l'itinéraire GPS.",
    src: "/screenshots/kota-mobile-planning.png",
    alt: "Écran Planning de KOTA Mobile avec liste des interventions et lancement GPS",
    routeLabel: "KOTA Mobile · Planning",
  },
  {
    id: "mobile-devis-ia",
    platform: "mobile",
    category: "Devis photo IA",
    title: "Devis créé depuis une photo de notes",
    caption:
      "Photographiez votre carnet de métrés sur place pour générer un devis brouillon synchronisé au bureau.",
    src: "/screenshots/kota-mobile-devis-ia.png",
    alt: "Écran Devis Photo IA dans KOTA Mobile",
    routeLabel: "KOTA Mobile · Devis IA",
  },
  {
    id: "mobile-depot",
    platform: "mobile",
    category: "Dépôt photos",
    title: "Photos chantier classées par devis",
    caption:
      "Rangez vos clichés avant, pendant et après travaux directement dans le bon dossier devis.",
    src: "/screenshots/kota-mobile-depot.png",
    alt: "Écran Dépôt Photos de KOTA Mobile avec catégories BTP",
    routeLabel: "KOTA Mobile · Dépôt",
  },
  {
    id: "mobile-login",
    platform: "mobile",
    category: "Accès équipe",
    title: "Connexion unifiée bureau et terrain",
    caption:
      "Chaque collaborateur retrouve son espace entreprise avec les mêmes identifiants que sur le Web.",
    src: "/screenshots/kota-mobile-login.png",
    alt: "Écran de connexion KOTA Mobile",
    routeLabel: "KOTA Mobile · Connexion",
  },
  {
    id: "mobile-settings",
    platform: "mobile",
    category: "Synchronisation",
    title: "Synchronisation cloud en direct",
    caption:
      "Vérifiez en un coup d'œil la liaison entre le téléphone et le bureau.",
    src: "/screenshots/kota-mobile-settings.png",
    alt: "Écran Réglages et état de synchronisation dans KOTA Mobile",
    routeLabel: "KOTA Mobile · Réglages",
  },
];

export const ALL_SCREENSHOTS: AppScreenshotItem[] = [
  ...WEB_SCREENSHOTS,
  ...MOBILE_SCREENSHOTS,
];

export interface PricingPlan {
  id: "artisan" | "pme" | "entreprise";
  name: string;
  audience: string;
  priceMonthly: number;
  priceAnnual: number;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "artisan",
    name: "Artisan Solo",
    audience: "1 à 2 utilisateurs",
    priceMonthly: 39,
    priceAnnual: 31,
    ctaLabel: "Essayer Artisan Solo",
    features: [
      "Devis et factures illimités avec aperçu PDF",
      "Devis IA depuis email ou photo de notes",
      "Signature électronique SHA-256 avec code OTP",
      "Factur-X EN 16931 et exports FEC / CSV",
      "CRM clients et bibliothèque de prix Excel",
    ],
  },
  {
    id: "pme",
    name: "PME BTP",
    audience: "Jusqu'à 10 collaborateurs",
    priceMonthly: 79,
    priceAnnual: 63,
    highlighted: true,
    ctaLabel: "Essayer PME BTP (14 jours offerts)",
    features: [
      "Tout Artisan Solo, plus acomptes, situations et avoirs",
      "Workflow visuel de chantier et automatisations",
      "Portail de suivi client et PV de réception signé",
      "Application KOTA Mobile (planning, photos, devis IA)",
      "Gestion d'équipe avec 6 rôles d'accès distincts",
    ],
  },
  {
    id: "entreprise",
    name: "Entreprise",
    audience: "Jusqu'à 50 collaborateurs",
    priceMonthly: 149,
    priceAnnual: 119,
    ctaLabel: "Choisir Entreprise",
    features: [
      "Tout PME BTP sans limite de chantiers ni de photos",
      "Suivi de rentabilité multi-chantiers et multi-équipes",
      "Import accompagné de vos clients et ouvrages",
      "Accompagnement au déploiement avec vos équipes",
      "Support prioritaire dédié",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "KOTA est-il compatible avec la facturation électronique Factur-X 2026 ?",
    answer:
      "Oui. KOTA génère vos factures au format Factur-X EN 16931 (PDF lisible + XML structuré) et vous permet d'exporter vos écritures en FEC ou CSV pour votre comptable.",
  },
  {
    question: "Comment fonctionne la création de devis avec l'IA ?",
    answer:
      "Collez un email client sur KOTA Web ou photographiez vos notes sur KOTA Mobile. KOTA prépare un brouillon structuré en s'appuyant sur vos propres tarifs de bibliothèque.",
  },
  {
    question: "Comment mes clients signent-ils leurs devis et PV de réception ?",
    answer:
      "Vous envoyez un lien sécurisé par email. Votre client valide un code OTP reçu par mail puis signe sur son écran. La signature et son empreinte horodatée s'ajoutent automatiquement au PDF.",
  },
  {
    question: "Puis-je importer mes clients et mes prix depuis Excel ?",
    answer:
      "Oui. L'importateur Excel (.xlsx) et CSV reconnaît vos colonnes automatiquement et gère les doublons lors de la mise à jour de votre bibliothèque de prix.",
  },
  {
    question: "L'essai gratuit de 14 jours demande-t-il une carte bancaire ?",
    answer:
      "Non. Vous créez votre espace en 2 minutes sans carte bancaire et testez librement. Les abonnements sont sans engagement et résiliables en un clic.",
  },
];

export interface ComparisonCell {
  text: string;
  check?: boolean;
}

export interface ComparisonRow {
  criterion: string;
  kota: ComparisonCell;
  obat: ComparisonCell;
  graneet: ComparisonCell;
  batigest: ComparisonCell;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "Entreprises visées",
    kota: {
      text: "Artisans et PME du bâtiment, 1 à 50 personnes",
      check: true,
    },
    obat: { text: "Artisans et petites structures" },
    graneet: { text: "PME BTP structurées (2 à 100 M€ de CA)" },
    batigest: { text: "Artisans et PME du bâtiment" },
  },
  {
    criterion: "Périmètre",
    kota: {
      text: "Devis, facturation, workflow visuel de chantier, CRM, planning, dépôt photos et bibliothèque d'ouvrages",
      check: true,
    },
    obat: {
      text: "Devis, factures, situations de travaux, bibliothèque de prix, planning",
    },
    graneet: {
      text: "Devis déboursé sec, appels d'offres, achats OCR, situations et marges",
    },
    batigest: {
      text: "Devis, commandes, bons de livraison, factures, suivi de chantier",
    },
  },
  {
    criterion: "Devis assisté par IA",
    kota: {
      text: "Devis généré par IA depuis un email client ou une photo de notes prise sur chantier",
      check: true,
    },
    obat: { text: "Devis vocal par IA proposé", check: true },
    graneet: { text: "Assistant IA orienté pilotage de données" },
    batigest: { text: "Non mis en avant dans l'offre standard" },
  },
  {
    criterion: "Workflow & suivi client",
    kota: {
      text: "Graphe visuel automatisé de chantier, lien de suivi client et PV de réception signé (OTP)",
      check: true,
    },
    obat: { text: "Suivi commercial classique, sans graphe automatisé" },
    graneet: { text: "Suivi financier interne orienté DAF et conducteurs" },
    batigest: { text: "ERP classique à paramétrer, sans portail visuel dédié" },
  },
  {
    criterion: "App mobile terrain",
    kota: {
      text: "App KOTA Mobile intégrée (planning GPS, dépôt photos classées, devis photo IA)",
      check: true,
    },
    obat: { text: "App mobile intégrée", check: true },
    graneet: { text: "App mobile intégrée", check: true },
    batigest: { text: "Via application complémentaire Sage e-chantier (Alobees)" },
  },
  {
    criterion: "Factur-X & conformité",
    kota: {
      text: "Factur-X EN 16931 natif (PDF + XML), signature SHA-256 + OTP et exports FEC / CSV",
      check: true,
    },
    obat: {
      text: "Facturation électronique via partenaires, exports comptables",
      check: true,
    },
    graneet: {
      text: "Facturation électronique (partenaire Pennylane) et exports comptables",
      check: true,
    },
    batigest: { text: "Écosystème Sage, liaisons et modules selon licence" },
  },
  {
    criterion: "Idéal pour",
    kota: {
      text: "Une entreprise BTP qui veut un outil rapide, moderne et complet du chiffrage au chantier",
      check: true,
    },
    obat: {
      text: "Une petite structure centrée sur devis et facturation simples",
    },
    graneet: {
      text: "Une PME structurée qui veut professionnaliser son contrôle financier",
    },
    batigest: {
      text: "Une entreprise déjà équipée de l'écosystème ERP Sage",
    },
  },
  {
    criterion: "Tarification",
    kota: {
      text: "Transparente dès 31 € HT/mois, essai gratuit 14 jours sans CB",
      check: true,
    },
    obat: { text: "Env. 32 à 129 € HT/mois selon offre" },
    graneet: { text: "Sur devis, selon chiffre d'affaires" },
    batigest: { text: "Env. 31 à 102 € HT/mois (+ modules selon options)" },
  },
];
