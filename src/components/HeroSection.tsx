"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  Sparkles,
  ShieldCheck,
  Smartphone,
  FileCheck2,
  LayoutDashboard,
  HardHat,
  FileText,
  GitBranch,
  CheckCircle2,
  TrendingUp,
  Clock,
  Camera,
  Search,
  Bell,
  Lock,
} from "lucide-react";
import { KOTA_SIGNUP_URL } from "@/lib/kotaData";

interface HeroSectionProps {
  onOpenDemo: () => void;
}

type PreviewTab = "dashboard" | "devis-ia" | "workflow" | "facturx";

const PREVIEW_TABS: { id: PreviewTab; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Dashboard KPI", icon: <LayoutDashboard className="h-3.5 w-3.5" /> },
  { id: "devis-ia", label: "Devis IA & PDF", icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: "workflow", label: "Workflow Chantier", icon: <GitBranch className="h-3.5 w-3.5" /> },
  { id: "facturx", label: "Factur-X EN 16931", icon: <FileCheck2 className="h-3.5 w-3.5" /> },
];

export default function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("dashboard");

  return (
    <section className="relative z-10 pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 overflow-hidden">
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[540px] w-[960px] rounded-full bg-gradient-to-b from-indigo-600/20 via-[#F6EBD7]/8 to-transparent blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">
        {/* Top Announcement Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <a
            href="#conformite"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F6EBD7]/20 bg-[#0F1623]/90 px-4 py-1.5 text-xs font-medium text-[#F6EBD7] shadow-[0_0_30px_rgba(246,235,215,0.08)] transition-all hover:border-[#F6EBD7]/40 hover:bg-[#151E30]"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
            <span>Conforme Factur-X EN 16931 (Réforme 2026) · Devis IA Gemini · KOTA Mobile</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#D5C6AC]" />
          </a>
        </motion.div>

        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mx-auto mt-7 max-w-4xl text-center"
        >
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.06]">
            Pilotez vos chantiers BTP{" "}
            <span className="bg-gradient-to-r from-[#FFF9EE] via-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
              de la visite terrain
            </span>{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-sky-300 bg-clip-text text-transparent">
              à la facture encaissée.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            <strong>KOTA</strong> remplace vos tableurs Excel, vos vieux logiciels lourds et vos
            groupes WhatsApp par une plateforme tout-en-un ultra-rapide :{" "}
            <span className="text-white font-medium">Devis IA depuis photo ou email</span>,{" "}
            <span className="text-white font-medium">workflows chantiers automatisés</span>,{" "}
            <span className="text-white font-medium">signature SHA-256 + OTP</span>,{" "}
            <span className="text-white font-medium">Factur-X 2026</span> et{" "}
            <span className="text-white font-medium">application mobile terrain</span>.
          </p>
        </motion.div>

        {/* Primary CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a
            href={KOTA_SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-blue-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-[0_12px_38px_rgba(79,70,229,0.42)] transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4 text-[#F6EBD7]" />
            Démarrer gratuitement — 14 jours offerts
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>

          <a
            href="#demo-video"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl border border-[#F6EBD7]/25 bg-[#0F1623]/90 px-6 py-4 text-sm font-semibold text-[#F6EBD7] backdrop-blur-md transition-all hover:border-[#F6EBD7]/50 hover:bg-[#151E30]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F6EBD7]/15 text-[#F6EBD7]">
              <Play className="h-3 w-3 fill-current ml-0.5" />
            </span>
            Voir la démo produit (2 min)
          </a>

          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.07] hover:text-white cursor-pointer"
          >
            Parler à un expert BTP
          </button>
        </motion.div>

        {/* Trust Micro-Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            Sans carte bancaire · Mise en route en 2 min
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F6EBD7]" />
            Isolation multi-tenant &amp; 6 rôles RBAC
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5 text-sky-400" />
            Web + App Mobile iOS &amp; Android inclus
          </span>
        </motion.div>

        {/* INTERACTIVE LIVE KOTA APP WORKSPACE PREVIEW */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28 }}
          className="mt-14"
        >
          {/* Switcher Pills Above Browser Frame */}
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
            {PREVIEW_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#F6EBD7] text-[#060A10] shadow-[0_0_24px_rgba(246,235,215,0.28)]"
                      : "border border-white/10 bg-[#0F1623]/80 text-slate-300 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Browser Mockup Frame matching KOTA Web Obsidian UI */}
          <div className="relative mx-auto max-w-6xl rounded-3xl border border-white/[0.11] bg-[#0B0F17]/95 shadow-[0_32px_100px_rgba(0,0,0,0.75)] overflow-hidden">
            {/* Top Window Chrome + Authentic KOTA TopPillNavbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#080C14] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="hidden sm:flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1">
                  <Image
                    src="/brand/kota-symbol.png"
                    alt="KOTA"
                    width={14}
                    height={14}
                    className="object-contain"
                  />
                  <span className="text-[11px] font-mono text-slate-400">
                    app.kota-btp.fr/dashboard
                    {activeTab === "devis-ia"
                      ? "/devis/DEV-2026-0418/edit"
                      : activeTab === "workflow"
                        ? "/chantiers/villa-solaire/suivi"
                        : activeTab === "facturx"
                          ? "/factures/FAC-2026-0192/edit"
                          : ""}
                  </span>
                </div>
              </div>

              {/* Authentic Pill Nav inside mockup */}
              <div className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#111827]/90 p-1 text-[11px]">
                {[
                  { id: "dashboard", label: "Dashboard" },
                  { id: "workflow", label: "Chantiers" },
                  { id: "devis-ia", label: "Devis" },
                  { id: "facturx", label: "Factures" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id as PreviewTab)}
                    className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                      activeTab === item.id
                        ? "bg-indigo-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <span className="px-2.5 py-1 text-slate-500">Planning</span>
                <span className="px-2.5 py-1 text-slate-500">Dépôt</span>
                <span className="px-2.5 py-1 text-slate-500">Équipe</span>
              </div>

              {/* Right Ctrl+K + Bell + Profile */}
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-400">
                  <Search className="h-3 w-3" />
                  <span>Rechercher...</span>
                  <kbd className="rounded bg-white/10 px-1 py-0.5 font-mono text-[9px] text-slate-300">
                    Ctrl+K
                  </kbd>
                </div>
                <div className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300">
                  <Bell className="h-3.5 w-3.5" />
                  <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-indigo-400" />
                </div>
                <div className="flex items-center gap-2 rounded-full border border-[#F6EBD7]/20 bg-[#F6EBD7]/10 px-2.5 py-1 text-[11px] font-semibold text-[#F6EBD7]">
                  <span>MK</span>
                  <span className="hidden sm:inline text-slate-200 font-normal">Admin</span>
                </div>
              </div>
            </div>

            {/* Dynamic Mockup Body */}
            <div className="p-4 sm:p-6 min-h-[430px] bg-gradient-to-b from-[#0B0F17] to-[#070B12]">
              <AnimatePresence mode="wait">
                {activeTab === "dashboard" && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-widest text-[#D5C6AC]">
                          Tableau de bord · Multi-Tenant Temps Réel
                        </p>
                        <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                          Bonjour Alexandre — Voici l&apos;état de vos chantiers
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                          +24% CA vs mois dernier
                        </span>
                        <span className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">
                          + Nouveau devis IA
                        </span>
                      </div>
                    </div>

                    {/* 6 Bento KPI Cards (faithful to app/dashboard/page.tsx) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      <div className="rounded-2xl border border-white/[0.08] bg-[#111827]/85 p-4">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="flex items-center gap-1.5 font-medium">
                            <HardHat className="h-3.5 w-3.5 text-indigo-400" />
                            Chantiers Actifs
                          </span>
                          <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
                            En production
                          </span>
                        </div>
                        <p className="mt-2.5 text-2xl font-bold text-white">14 chantiers</p>
                        <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
                          <span className="text-emerald-400 font-semibold">8 En cours</span>
                          <span>·</span>
                          <span className="text-amber-300 font-semibold">4 Étude</span>
                          <span>·</span>
                          <span>2 Livrés</span>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#F6EBD7]/20 bg-gradient-to-br from-[#151E30] to-[#0F1623] p-4">
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span className="flex items-center gap-1.5 font-medium">
                            <TrendingUp className="h-3.5 w-3.5 text-[#F6EBD7]" />
                            Production &amp; Trésorerie
                          </span>
                          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            +24% vs m-1
                          </span>
                        </div>
                        <p className="mt-2.5 text-2xl font-bold text-[#F6EBD7]">128 450 € HT</p>
                        <div className="mt-3 flex items-end gap-1 h-6">
                          {[35, 52, 44, 68, 60, 82, 95, 88, 100].map((h, i) => (
                            <span
                              key={i}
                              style={{ height: `${h}%` }}
                              className="flex-1 rounded-sm bg-gradient-to-t from-indigo-500/40 to-[#F6EBD7]/80"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-white/[0.08] bg-[#111827]/85 p-4">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="flex items-center gap-1.5 font-medium">
                            <FileText className="h-3.5 w-3.5 text-sky-400" />
                            Portefeuille Devis
                          </span>
                          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                            6 en attente
                          </span>
                        </div>
                        <p className="mt-2.5 text-2xl font-bold text-white">74 920 € HT</p>
                        <p className="mt-3 text-[11px] text-slate-400 truncate">
                          Rénovation Haussmann · Extension Villa Bel-Air · Toiture Sud
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/[0.08] bg-[#111827]/85 p-4">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>Factures à Encaisser</span>
                          <span className="text-[10px] font-mono text-emerald-400">Factur-X OK</span>
                        </div>
                        <p className="mt-2 text-xl font-bold text-white">38 640 € TTC</p>
                        <p className="mt-2 text-[11px] text-slate-400">
                          Situation #2 Villa Bel-Air · Acompte 30% Résidence Parc
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/[0.08] bg-[#111827]/85 p-4">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-amber-400" />
                            Planning Semaine
                          </span>
                          <span className="text-[10px] text-sky-300">Synchro Mobile</span>
                        </div>
                        <p className="mt-2 text-xl font-bold text-white">12 interventions</p>
                        <p className="mt-2 text-[11px] text-slate-400">
                          3 équipes terrain · 2 relances devis post-RDV actives
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/[0.08] bg-[#111827]/85 p-4">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <Camera className="h-3.5 w-3.5 text-violet-400" />
                            Dépôt Photos &amp; Workflows
                          </span>
                          <span className="text-[10px] text-emerald-400">Temps réel</span>
                        </div>
                        <p className="mt-2 text-xl font-bold text-white">4 automatisations</p>
                        <div className="mt-2.5 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "devis-ia" && (
                  <motion.div
                    key="devis-ia"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-4"
                  >
                    <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#111827]/90 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 text-[11px] font-semibold text-indigo-300">
                          <Sparkles className="h-3 w-3" />
                          Généré par Gemini IA en 11s depuis photo terrain
                        </span>
                        <span className="text-xs font-mono text-slate-400">DEV-2026-0418</span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="rounded-xl bg-white/[0.03] px-3 py-2 font-semibold text-[#F6EBD7] flex justify-between">
                          <span>LOT 01 — Isolation &amp; Plâtrerie (TVA 10%)</span>
                          <span className="font-mono">8 420,00 € HT</span>
                        </div>
                        {[
                          {
                            label: "Doublage isolant laine de verre 120mm + BA13",
                            qty: "64 m²",
                            pu: "68,50 €",
                            margin: "34%",
                            total: "4 384,00 €",
                          },
                          {
                            label: "Faux-plafond acoustique sur ossature métallique",
                            qty: "48 m²",
                            pu: "59,00 €",
                            margin: "31%",
                            total: "2 832,00 €",
                          },
                          {
                            label: "Ratissage complet + 2 couches peinture velours",
                            qty: "112 m²",
                            pu: "24,50 €",
                            margin: "38%",
                            total: "2 744,00 €",
                          },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.05] bg-[#0B0F17]/70 px-3 py-2.5"
                          >
                            <span className="text-slate-200 font-medium">{row.label}</span>
                            <div className="flex items-center gap-3 font-mono text-[11px]">
                              <span className="text-slate-400">{row.qty} × {row.pu}</span>
                              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
                                Marge {row.margin}
                              </span>
                              <span className="font-semibold text-white">{row.total}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Real-time PDF & Signature Panel */}
                    <div className="lg:col-span-5 rounded-2xl border border-[#F6EBD7]/20 bg-[#0F1623] p-4 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                          <span className="text-xs font-semibold text-white">
                            Aperçu PDF temps réel
                          </span>
                          <div className="flex gap-1 text-[10px]">
                            <span className="rounded bg-[#F6EBD7] px-2 py-0.5 font-bold text-[#060A10]">
                              Client
                            </span>
                            <span className="rounded bg-white/5 px-2 py-0.5 text-slate-400">
                              MOE
                            </span>
                            <span className="rounded bg-white/5 px-2 py-0.5 text-slate-400">
                              Pose (0€)
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 space-y-2 text-xs">
                          <div className="flex justify-between text-slate-400">
                            <span>Déboursé sec (Matériaux + MO)</span>
                            <span className="font-mono text-slate-200">6 574,00 €</span>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>Marge nette estimée</span>
                            <span className="font-mono font-semibold text-emerald-400">
                              +3 386,00 € (34,0%)
                            </span>
                          </div>
                          <div className="flex justify-between text-slate-400">
                            <span>Attestation CERFA TVA 10%</span>
                            <span className="text-emerald-300 font-medium">Jointe auto</span>
                          </div>
                          <div className="mt-2 border-t border-white/10 pt-2.5 flex justify-between text-sm font-bold text-white">
                            <span>Total TTC</span>
                            <span className="font-mono text-[#F6EBD7]">10 956,00 €</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Lock className="h-4 w-4 text-indigo-300" />
                          <div>
                            <p className="text-xs font-semibold text-white">
                              Prêt pour signature SHA-256 + OTP
                            </p>
                            <p className="text-[10px] text-slate-300">
                              Lien sécurisé valable 30j · Déclenche le chantier
                            </p>
                          </div>
                        </div>
                        <span className="rounded-lg bg-indigo-500 px-2.5 py-1 text-[11px] font-bold text-white">
                          Envoyer
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "workflow" && (
                  <motion.div
                    key="workflow"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl border border-white/[0.08] bg-[#090D16] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div>
                        <p className="text-xs font-mono text-indigo-300">
                          WORKFLOW DAG V2 · COLLABORATION TEMPS RÉEL
                        </p>
                        <h4 className="text-base font-bold text-white">
                          Villa Bel-Air — Rénovation Complète (68 500 € TTC)
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-300 font-semibold">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          2 collaborateurs connectés
                        </span>
                        <span className="rounded-full border border-[#F6EBD7]/25 bg-[#F6EBD7]/10 px-2.5 py-1 text-[#F6EBD7] font-medium">
                          Portail client actif
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                      {[
                        {
                          step: "01",
                          title: "Visite Technique",
                          status: "Terminé",
                          detail: "Relevé cotes + 14 photos mobile",
                          color: "emerald",
                        },
                        {
                          step: "02",
                          title: "Devis Signé OTP",
                          status: "Terminé",
                          detail: "SHA-256 validé · Acompte 30% émis",
                          color: "emerald",
                        },
                        {
                          step: "03",
                          title: "Si Stock OK ?",
                          status: "Condition Vraie",
                          detail: "Commande fournisseurs auto",
                          color: "indigo",
                        },
                        {
                          step: "04",
                          title: "Travaux & Photos",
                          status: "En cours (72%)",
                          detail: "Visible sur portail client",
                          color: "amber",
                        },
                        {
                          step: "05",
                          title: "PV de Réception",
                          status: "Planifié",
                          detail: "Signature client + Facture solde",
                          color: "slate",
                        },
                      ].map((node) => (
                        <div
                          key={node.step}
                          className={`rounded-2xl border p-3.5 ${
                            node.color === "emerald"
                              ? "border-emerald-500/30 bg-emerald-500/[0.06]"
                              : node.color === "indigo"
                                ? "border-indigo-500/40 bg-indigo-500/[0.09]"
                                : node.color === "amber"
                                  ? "border-amber-400/35 bg-amber-400/[0.07]"
                                  : "border-white/10 bg-white/[0.03]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className="text-slate-400">ÉTAPE {node.step}</span>
                            <span
                              className={
                                node.color === "emerald"
                                  ? "text-emerald-300 font-semibold"
                                  : node.color === "indigo"
                                    ? "text-indigo-300 font-semibold"
                                    : node.color === "amber"
                                      ? "text-amber-300 font-semibold"
                                      : "text-slate-400"
                              }
                            >
                              {node.status}
                            </span>
                          </div>
                          <p className="mt-2 text-sm font-bold text-white">{node.title}</p>
                          <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                            {node.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "facturx" && (
                  <motion.div
                    key="facturx"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-4"
                  >
                    <div className="lg:col-span-7 rounded-2xl border border-emerald-500/25 bg-[#111827]/90 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[11px] font-mono text-emerald-400 uppercase">
                            Situation de travaux #2 · Factur-X Profil EN 16931
                          </span>
                          <h4 className="text-base font-bold text-white mt-0.5">
                            FAC-2026-0192 — Syndic Copropriété Les Cèdres
                          </h4>
                        </div>
                        <span className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-bold text-emerald-300">
                          Score 100/100
                        </span>
                      </div>

                      <div className="space-y-2 text-xs">
                        {[
                          { lot: "Lot 1 — Gros œuvre & maçonnerie", progress: 100, amount: "18 400 €" },
                          { lot: "Lot 2 — Isolation thermique extérieure", progress: 65, amount: "14 950 €" },
                          { lot: "Lot 3 — Menuiseries aluminium", progress: 40, amount: "8 200 €" },
                        ].map((s) => (
                          <div
                            key={s.lot}
                            className="rounded-xl border border-white/[0.06] bg-[#0B0F17]/80 p-3"
                          >
                            <div className="flex justify-between font-medium text-slate-200">
                              <span>{s.lot}</span>
                              <span className="font-mono text-white">
                                Avancement {s.progress}% · {s.amount}
                              </span>
                            </div>
                            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <div
                                style={{ width: `${s.progress}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0A101C] p-4 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-mono text-[#F6EBD7] mb-2">
                          XML EMBARQUÉ (factur-x.xml · UN/ECE Rec.20)
                        </p>
                        <pre className="rounded-xl border border-white/[0.06] bg-[#060A10] p-3 text-[10px] font-mono text-emerald-300/90 overflow-x-auto leading-relaxed">
{`<ram:ExchangedDocument>
  <ram:ID>FAC-2026-0192</ram:ID>
  <ram:TypeCode>380</ram:TypeCode>
</ram:ExchangedDocument>
<ram:BilledQuantity unitCode="MTK">64</ram:BilledQuantity>
<ram:ApplicableTradeTax>
  <ram:RateApplicablePercent>10.00</ram:RateApplicablePercent>
</ram:ApplicableTradeTax>`}
                        </pre>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-center font-semibold text-white">
                          Export FEC Comptable
                        </div>
                        <div className="rounded-xl bg-emerald-500/20 border border-emerald-500/35 px-3 py-2 text-center font-semibold text-emerald-300">
                          Envoyer PDF/A-3 Email
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Value Metrics Bar */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "3×", label: "Plus rapide pour chiffrer un devis BTP avec l'IA" },
            { value: "100%", label: "Conforme Factur-X EN 16931 & Export FEC 2026" },
            { value: "16", label: "Types d'étapes & automatisations de chantier" },
            { value: "6 rôles", label: "RBAC strict du Dirigeant au Chef de chantier" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.07] bg-[#0B0F17]/75 p-4 text-center backdrop-blur-sm"
            >
              <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-white via-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-400 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
