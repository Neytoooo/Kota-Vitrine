"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  GitBranch,
  LayoutDashboard,
  FileCheck2,
  Maximize2,
} from "lucide-react";
import { KOTA_SIGNUP_URL, WEB_SCREENSHOTS } from "@/lib/kotaData";

interface HeroSectionProps {
  onOpenDemo: () => void;
  onOpenLightbox: (screenshotId: string) => void;
}

const HERO_TABS = [
  {
    id: "web-devis-editor",
    label: "Éditeur de devis & PDF",
    icon: FileText,
  },
  {
    id: "web-workflow",
    label: "Workflow chantier",
    icon: GitBranch,
  },
  {
    id: "web-dashboard",
    label: "Tableau de bord",
    icon: LayoutDashboard,
  },
  {
    id: "web-factures",
    label: "Facturation",
    icon: FileCheck2,
  },
] as const;

export default function HeroSection({
  onOpenDemo,
  onOpenLightbox,
}: HeroSectionProps) {
  const [activeId, setActiveId] = useState<string>(HERO_TABS[0].id);

  const activeShot =
    WEB_SCREENSHOTS.find((s) => s.id === activeId) || WEB_SCREENSHOTS[0];

  return (
    <section className="relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Wide asymmetric header: guaranteed 2-line title on left, concise pitch & CTAs on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#F6EBD7]/85">
              Logiciel BTP · Web &amp; Mobile
            </p>
            <h1 className="mt-3 text-[clamp(2rem,3.4vw,3.35rem)] font-extrabold tracking-[-0.03em] text-white leading-[1.08]">
              <span className="block sm:whitespace-nowrap">
                Chiffrez, suivez, facturez.
              </span>
              <span className="block sm:whitespace-nowrap text-[#F6EBD7]">
                Un seul outil pour votre BTP.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-lg">
              Éditeur de devis avec aperçu PDF en direct, suivi visuel de
              chantier et facturation Factur-X, synchronisés entre le bureau et
              le terrain.
            </p>

            <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={KOTA_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                Essai gratuit 14 jours
              </a>
              <button
                type="button"
                onClick={onOpenDemo}
                className="min-h-[46px] inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#0B101B] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#F6EBD7]/40 hover:bg-[#111827] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                Réserver une démo
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Sans carte bancaire · Prêt en 2 minutes
            </p>
          </div>
        </div>

        {/* Full-width KOTA Web Interactive Showcase */}
        <div className="mt-10 sm:mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B0F17] shadow-[0_32px_100px_rgba(0,0,0,0.8)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0F1623] px-3 sm:px-5 py-2.5">
              <div
                role="tablist"
                aria-label="Aperçus de KOTA Web"
                className="flex flex-wrap items-center gap-1.5"
              >
                {HERO_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(tab.id)}
                      className={`min-h-[40px] inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        isActive
                          ? "bg-[#F6EBD7] text-[#060A10]"
                          : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(activeShot.id)}
                aria-label={`Agrandir ${activeShot.title}`}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Plein écran</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(activeShot.id)}
              aria-label={`Ouvrir ${activeShot.title} en plein écran`}
              className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#060A10] cursor-zoom-in text-left"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeShot.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeShot.src}
                    alt={activeShot.alt}
                    fill
                    priority
                    sizes="(max-width: 1440px) 100vw, 1360px"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/[0.08] bg-[#0B0F17] px-5 py-3.5 text-left">
              <p className="text-sm text-slate-200">
                <strong className="font-semibold text-white">
                  {activeShot.title} :
                </strong>{" "}
                <span className="text-slate-400">{activeShot.caption}</span>
              </p>
              <a
                href="#fonctionnement"
                className="text-xs font-semibold text-[#F6EBD7] hover:underline whitespace-nowrap"
              >
                Voir le fonctionnement →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
