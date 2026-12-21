"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  PenTool,
  FileCheck2,
  GitBranch,
  Globe,
  TrendingUp,
  Smartphone,
  Camera,
  Calendar,
  Package,
  Users,
  ShieldCheck,
  Check,
  ChevronRight,
} from "lucide-react";
import { ALL_FEATURE_MODULES, type FeatureModule } from "@/lib/kotaData";

type CategoryFilter = FeatureModule["category"] | "all";

const SIDEBAR_PILLARS: {
  id: CategoryFilter;
  num: string;
  label: string;
  desc: string;
  count: number;
}[] = [
  {
    id: "commercial",
    num: "01",
    label: "Commercial, Devis IA & Factur-X",
    desc: "Chiffrage IA, signature SHA-256 + OTP et facturation EN 16931.",
    count: 3,
  },
  {
    id: "chantier",
    num: "02",
    label: "Chantiers, Workflow & Marges",
    desc: "Graphe collaboratif DAG, portail client public et rentabilité réelle.",
    count: 3,
  },
  {
    id: "terrain",
    num: "03",
    label: "Terrain, Mobile & Planning",
    desc: "App iOS/Android hors-ligne, dépôt photos 6 catégories et relances 48h.",
    count: 3,
  },
  {
    id: "pilotage",
    num: "04",
    label: "Bibliothèque, Équipe & Sécurité",
    desc: "Ouvrages composés, stocks, organigramme, 6 rôles RBAC et Ctrl+K.",
    count: 3,
  },
  {
    id: "all",
    num: "12",
    label: "Vue complète (les 12 modules)",
    desc: "Afficher l'inventaire complet de la plateforme KOTA.",
    count: ALL_FEATURE_MODULES.length,
  },
];

const MODULE_ICONS: Record<string, React.ReactNode> = {
  "devis-ia": <Sparkles className="h-5 w-5" />,
  "signature-pv": <PenTool className="h-5 w-5" />,
  facturx: <FileCheck2 className="h-5 w-5" />,
  "workflow-dag": <GitBranch className="h-5 w-5" />,
  "portail-client": <Globe className="h-5 w-5" />,
  rentabilite: <TrendingUp className="h-5 w-5" />,
  "kota-mobile": <Smartphone className="h-5 w-5" />,
  "depot-photos": <Camera className="h-5 w-5" />,
  "planning-kanban": <Calendar className="h-5 w-5" />,
  "bibliotheque-crm": <Package className="h-5 w-5" />,
  "equipe-rbac": <Users className="h-5 w-5" />,
  "securite-ux": <ShieldCheck className="h-5 w-5" />,
};

const ACCENT_STYLES: Record<
  FeatureModule["accent"],
  { iconBg: string; badge: string; border: string; metric: string }
> = {
  gold: {
    iconBg: "bg-[#F6EBD7]/12 text-[#F6EBD7] border-[#F6EBD7]/25",
    badge: "text-[#F6EBD7] bg-[#F6EBD7]/10 border-[#F6EBD7]/20",
    border: "hover:border-[#F6EBD7]/35",
    metric: "text-[#F6EBD7]",
  },
  indigo: {
    iconBg: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    badge: "text-indigo-300 bg-indigo-500/10 border-indigo-500/25",
    border: "hover:border-indigo-400/40",
    metric: "text-indigo-300",
  },
  emerald: {
    iconBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    badge: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
    border: "hover:border-emerald-400/40",
    metric: "text-emerald-300",
  },
  sky: {
    iconBg: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    badge: "text-sky-300 bg-sky-500/10 border-sky-500/25",
    border: "hover:border-sky-400/40",
    metric: "text-sky-300",
  },
  amber: {
    iconBg: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    badge: "text-amber-300 bg-amber-500/10 border-amber-500/25",
    border: "hover:border-amber-400/40",
    metric: "text-amber-300",
  },
  violet: {
    iconBg: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    badge: "text-violet-300 bg-violet-500/10 border-violet-500/25",
    border: "hover:border-violet-400/40",
    metric: "text-violet-300",
  },
};

export default function FeaturesExplorer() {
  const [filter, setFilter] = useState<CategoryFilter>("commercial");

  const visibleModules =
    filter === "all"
      ? ALL_FEATURE_MODULES
      : ALL_FEATURE_MODULES.filter((m) => m.category === filter);

  return (
    <section id="fonctionnalites" className="relative z-10 scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT STICKY NAVIGATION SIDEBAR (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 text-left">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D5C6AC]">
                01 / Ce que fait KOTA
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
                12 modules natifs,{" "}
                <span className="bg-gradient-to-r from-[#FFF9EE] via-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
                  zéro outil éparpillé.
                </span>
              </h2>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Sélectionnez un pôle métier ci-dessous pour explorer exactement comment KOTA
                structure votre entreprise du bâtiment.
              </p>
            </div>

            {/* Vertical Pillar Selector */}
            <div className="space-y-2">
              {SIDEBAR_PILLARS.map((pillar) => {
                const active = filter === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setFilter(pillar.id)}
                    className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-start gap-3.5 ${
                      active
                        ? "border-[#F6EBD7]/35 bg-[#121A2B]/95 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                        : "border-white/[0.07] bg-[#0B101B]/65 hover:border-white/[0.15] hover:bg-[#0F1625]/80"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold ${
                        active
                          ? "bg-[#F6EBD7] text-[#060A10]"
                          : "bg-white/[0.06] text-slate-400"
                      }`}
                    >
                      {pillar.num}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-sm font-bold truncate ${
                            active ? "text-white" : "text-slate-200"
                          }`}
                        >
                          {pillar.label}
                        </p>
                        <ChevronRight
                          className={`h-4 w-4 flex-shrink-0 transition-transform ${
                            active ? "text-[#F6EBD7] translate-x-0.5" : "text-slate-500"
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-xs text-slate-400 leading-snug">{pillar.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT ORGANIZED MODULES LIST / GRID (8 cols) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className={
                  filter === "all"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                    : "space-y-4"
                }
              >
                {visibleModules.map((mod) => {
                  const accent = ACCENT_STYLES[mod.accent];
                  return (
                    <article
                      key={mod.id}
                      className={`group rounded-3xl border border-white/[0.08] bg-[#0B101B]/90 p-6 transition-all duration-300 ${accent.border} hover:bg-[#0F1626]/95`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5 max-w-2xl">
                          <div
                            className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border ${accent.iconBg}`}
                          >
                            {MODULE_ICONS[mod.id]}
                          </div>
                          <div>
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${accent.badge}`}
                            >
                              {mod.badge}
                            </span>
                            <h3 className="mt-2 text-lg font-bold text-white leading-snug">
                              {mod.title}
                            </h3>
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2 text-right flex-shrink-0">
                          <p className={`text-lg font-black font-mono leading-none ${accent.metric}`}>
                            {mod.metric}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">{mod.metricLabel}</p>
                        </div>
                      </div>

                      <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {mod.subtitle}
                      </p>

                      <ul
                        className={`mt-4 pt-4 border-t border-white/[0.06] grid gap-2 ${
                          filter === "all" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                        }`}
                      >
                        {mod.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed"
                          >
                            <Check className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
