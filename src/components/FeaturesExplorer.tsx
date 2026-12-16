"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
  Layers,
} from "lucide-react";
import { ALL_FEATURE_MODULES, type FeatureModule } from "@/lib/kotaData";

type CategoryFilter = "all" | FeatureModule["category"];

const FILTERS: { id: CategoryFilter; label: string; count: number }[] = [
  { id: "all", label: "Toutes les fonctionnalités", count: ALL_FEATURE_MODULES.length },
  { id: "commercial", label: "Devis IA, Signature & Factur-X", count: 3 },
  { id: "chantier", label: "Chantiers, Workflow & Marges", count: 3 },
  { id: "terrain", label: "KOTA Mobile, Photos & Planning", count: 3 },
  { id: "pilotage", label: "Bibliothèque, Équipe & Sécurité", count: 3 },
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
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const visibleModules =
    filter === "all"
      ? ALL_FEATURE_MODULES
      : ALL_FEATURE_MODULES.filter((m) => m.category === filter);

  return (
    <section id="fonctionnalites" className="relative z-10 py-20 sm:py-28 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-indigo-300">
            <Layers className="h-3.5 w-3.5" />
            12 Modules Natifs · Zéro Plugin Payant
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Tout votre bâtiment réuni dans{" "}
            <span className="bg-gradient-to-r from-[#FFF9EE] via-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
              une seule plateforme.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            Devis IA, signatures certifiées, facturation Factur-X EN 16931, workflows visuels,
            portail client, rentabilité réelle, application mobile, stocks et organigramme — chaque
            brique communique nativement avec les autres.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#F6EBD7] text-[#060A10] shadow-[0_0_24px_rgba(246,235,215,0.22)]"
                    : "border border-white/10 bg-[#0F1623]/80 text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                    active ? "bg-[#060A10]/15 text-[#060A10]" : "bg-white/10 text-slate-400"
                  }`}
                >
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Exhaustive Bento Feature Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleModules.map((mod, idx) => {
            const accent = ACCENT_STYLES[mod.accent];
            return (
              <motion.article
                key={mod.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className={`group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0B101B]/90 p-6 backdrop-blur-md transition-all duration-300 ${accent.border} hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${accent.iconBg}`}
                    >
                      {MODULE_ICONS[mod.id]}
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider ${accent.badge}`}
                    >
                      {mod.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white leading-snug">{mod.title}</h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-slate-400 leading-relaxed">
                    {mod.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                    {mod.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-white/[0.06] pt-4">
                  <span className={`font-mono text-xl font-black ${accent.metric}`}>
                    {mod.metric}
                  </span>
                  <span className="text-[11px] text-slate-400">{mod.metricLabel}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
