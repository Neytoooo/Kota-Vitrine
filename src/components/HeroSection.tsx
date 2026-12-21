"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Smartphone,
  FileCheck2,
  LayoutDashboard,
  GitBranch,
  CheckCircle2,
  TrendingUp,
  Clock,
  Camera,
  Lock,
  Monitor,
} from "lucide-react";
import { KOTA_SIGNUP_URL } from "@/lib/kotaData";

interface HeroSectionProps {
  onOpenDemo: () => void;
}

type PreviewTab = "dashboard" | "devis-ia" | "workflow" | "facturx";

const PREVIEW_TABS: { id: PreviewTab; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="h-3.5 w-3.5" /> },
  { id: "devis-ia", label: "Devis IA", icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: "workflow", label: "Workflow", icon: <GitBranch className="h-3.5 w-3.5" /> },
  { id: "facturx", label: "Factur-X", icon: <FileCheck2 className="h-3.5 w-3.5" /> },
];

export default function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("dashboard");

  return (
    <section className="relative z-10 pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden">
      {/* Subtle Asymmetric Ambient Glow (right-weighted toward product stage) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-[520px] w-[760px] rounded-full bg-gradient-to-bl from-indigo-600/20 via-[#F6EBD7]/7 to-transparent blur-[120px]"
      />

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* ASYMMETRIC SPLIT HERO (5 cols left editorial copy / 7 cols right live product preview) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F6EBD7]/20 bg-[#0F1623]/90 px-3.5 py-1.5 text-[11px] font-mono text-[#F6EBD7]">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
              <span>ERP BTP · Factur-X 2026 · Devis IA · Mobile</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight text-white leading-[1.06]">
              Pilotez vos chantiers BTP,{" "}
              <span className="bg-gradient-to-r from-[#FFF9EE] via-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
                de la visite terrain
              </span>{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-sky-300 bg-clip-text text-transparent">
                à la facture encaissée.
              </span>
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-xl">
              <strong className="text-white">KOTA</strong> réunit dans une interface rapide vos{" "}
              <span className="text-white font-medium">devis IA depuis photo ou email</span>, vos{" "}
              <span className="text-white font-medium">workflows chantiers automatisés</span>, la{" "}
              <span className="text-white font-medium">signature SHA-256 + OTP</span>, la{" "}
              <span className="text-white font-medium">facturation Factur-X EN 16931</span> et
              l&apos;app terrain <span className="text-white font-medium">KOTA Mobile</span>.
            </p>

            {/* Primary CTA Row (Left-Aligned) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={KOTA_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_36px_rgba(79,70,229,0.4)] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4 text-[#F6EBD7]" />
                Essai gratuit 14 jours
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#ecrans"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#F6EBD7]/25 bg-[#0F1623]/90 px-5 py-3.5 text-sm font-semibold text-[#F6EBD7] transition-all hover:border-[#F6EBD7]/50 hover:bg-[#151E30]"
              >
                <Monitor className="h-4 w-4" />
                Voir les vrais écrans
              </a>
            </div>

            {/* Trust Reassurance List (Left-Aligned) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/[0.08] text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                Sans carte bancaire · prêt en 2 min
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F6EBD7] flex-shrink-0" />
                Isolation Multi-Tenant &amp; 6 rôles RBAC
              </span>
              <span className="inline-flex items-center gap-2">
                <Smartphone className="h-3.5 w-3.5 text-sky-400 flex-shrink-0" />
                KOTA Mobile iOS &amp; Android hors-ligne
              </span>
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-1.5 text-left text-[#F6EBD7] hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Ou réserver une démo guidée (20 min) →
              </button>
            </div>
          </motion.div>

          {/* RIGHT INTERACTIVE PRODUCT STAGE (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/[0.11] bg-[#0B0F17]/95 shadow-[0_28px_100px_rgba(0,0,0,0.75)] overflow-hidden">
              {/* Top Window Header + Tab Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0E1420] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-400">
                    <Image
                      src="/brand/kota-symbol.png"
                      alt="KOTA"
                      width={13}
                      height={13}
                      className="object-contain"
                    />
                    <span>app.kota-btp.fr/{activeTab}</span>
                  </div>
                </div>

                {/* Module Tabs Inside Window Chrome */}
                <div className="flex items-center gap-1 rounded-xl border border-white/[0.07] bg-[#070B12] p-1">
                  {PREVIEW_TABS.map((t) => {
                    const active = activeTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTab(t.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-[#F6EBD7] text-[#060A10]"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {t.icon}
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Screen Viewport */}
              <div className="p-4 sm:p-5 bg-gradient-to-b from-[#0A0F1A] to-[#070B12] min-h-[385px]">
                <AnimatePresence mode="wait">
                  {activeTab === "dashboard" && (
                    <motion.div
                      key="dash"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                            Tableau de bord dirigeant · Temps réel
                          </p>
                          <h3 className="text-base font-bold text-white">
                            Pilotage financier &amp; chantiers actifs
                          </h3>
                        </div>
                        <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                          +24% CA vs M-1
                        </span>
                      </div>

                      {/* KPI Row */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { label: "CA Encaissé", val: "68 420 €", sub: "12 factures", color: "text-emerald-300" },
                          { label: "Devis signés", val: "142 800 €", sub: "Conv. 64%", color: "text-[#F6EBD7]" },
                          { label: "Chantiers", val: "9 actifs", sub: "3 en finition", color: "text-indigo-300" },
                          { label: "Marge nette", val: "31,4 %", sub: "Dépenses OK", color: "text-sky-300" },
                        ].map((k) => (
                          <div
                            key={k.label}
                            className="rounded-xl border border-white/[0.07] bg-[#101726]/90 p-3"
                          >
                            <p className="text-[10px] text-slate-400">{k.label}</p>
                            <p className={`mt-1 text-lg font-extrabold ${k.color}`}>{k.val}</p>
                            <p className="mt-0.5 text-[10px] text-slate-500">{k.sub}</p>
                          </div>
                        ))}
                      </div>

                      {/* Lower Bento */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div className="sm:col-span-7 rounded-2xl border border-white/[0.07] bg-[#101726]/80 p-3.5">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                              <TrendingUp className="h-3.5 w-3.5 text-indigo-400" />
                              Trésorerie encaissée (6 mois)
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">Factur-X</span>
                          </div>
                          <div className="grid grid-cols-6 items-end gap-2 h-24 pt-2">
                            {[
                              { m: "Juil", h: "h-10" },
                              { m: "Août", h: "h-12" },
                              { m: "Sept", h: "h-14" },
                              { m: "Oct", h: "h-16" },
                              { m: "Nov", h: "h-20" },
                              { m: "Déc", h: "h-24", active: true },
                            ].map((bar) => (
                              <div key={bar.m} className="flex flex-col items-center gap-1">
                                <div
                                  className={`w-full rounded-t-md ${bar.h} ${
                                    bar.active
                                      ? "bg-gradient-to-t from-indigo-600 via-blue-500 to-[#F6EBD7]"
                                      : "bg-indigo-500/30"
                                  }`}
                                />
                                <span className="text-[9px] text-slate-400">{bar.m}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="sm:col-span-5 rounded-2xl border border-white/[0.07] bg-[#101726]/80 p-3.5 space-y-2">
                          <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#F6EBD7]" />
                            Flux temps réel
                          </span>
                          {[
                            { t: "Devis DEV-418 signé (OTP)", s: "2 min", c: "bg-emerald-400" },
                            { t: "4 photos terrain reçues", s: "18 min", c: "bg-sky-400" },
                            { t: "Relance post-RDV envoyée", s: "1 h", c: "bg-amber-400" },
                          ].map((ev) => (
                            <div
                              key={ev.t}
                              className="flex items-start gap-2 rounded-lg border border-white/[0.05] bg-white/[0.02] p-2 text-[11px]"
                            >
                              <span className={`mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 ${ev.c}`} />
                              <div>
                                <p className="text-slate-200 font-medium leading-tight">{ev.t}</p>
                                <p className="text-[10px] text-slate-500">Il y a {ev.s}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "devis-ia" && (
                    <motion.div
                      key="devis"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3"
                    >
                      <div className="sm:col-span-5 rounded-2xl border border-indigo-500/30 bg-indigo-500/[0.07] p-3.5 flex flex-col justify-between space-y-3">
                        <div className="space-y-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-200">
                            <Camera className="h-3 w-3" />
                            Gemini Vision · Photo carnet
                          </span>
                          <div className="rounded-xl border border-white/10 bg-[#0A101C] p-3 font-mono text-[11px] text-slate-300 space-y-1">
                            <p className="text-[#F6EBD7]">• Dépose carrelage SDB : 18 m²</p>
                            <p className="text-[#F6EBD7]">• Grès cérame 60×60 : 18 m²</p>
                            <p className="text-[#F6EBD7]">• Douche italienne + paroi</p>
                            <p className="text-emerald-300 pt-1">→ Matching bibliothèque 98%</p>
                          </div>
                        </div>
                        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-2.5 text-[11px] text-emerald-300 flex items-center justify-between">
                          <span>Marge nette</span>
                          <strong className="font-mono">34,2 % (+2 180 €)</strong>
                        </div>
                      </div>

                      <div className="sm:col-span-7 rounded-2xl border border-white/10 bg-[#101726]/95 p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                          <div>
                            <p className="text-xs font-bold text-white">DEV-2026-0419</p>
                            <p className="text-[10px] text-slate-400">Rénovation SDB · TVA 10 %</p>
                          </div>
                          <span className="rounded-md bg-[#F6EBD7]/15 px-2 py-0.5 text-[10px] font-mono text-[#F6EBD7]">
                            Aperçu PDF
                          </span>
                        </div>
                        <div className="space-y-1.5 text-[11px]">
                          {[
                            { name: "Dépose & évacuation gravats", qty: "18 m²", total: "810 €" },
                            { name: "Fourniture & pose grès cérame", qty: "18 m²", total: "2 160 €" },
                            { name: "Receveur + paroi vitrée 8 mm", qty: "1 fft", total: "1 890 €" },
                            { name: "Peinture plafond hydrofuge", qty: "18 m²", total: "540 €" },
                          ].map((line) => (
                            <div
                              key={line.name}
                              className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2.5 py-2"
                            >
                              <span className="text-slate-200 truncate pr-2">{line.name}</span>
                              <span className="font-mono text-white font-semibold flex-shrink-0">
                                {line.qty} · {line.total}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-white/[0.08]">
                          <span className="text-xs font-bold text-white">Total TTC : 5 940 €</span>
                          <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[10px] font-semibold text-white">
                            <Lock className="h-3 w-3" />
                            Envoyer signature OTP
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "workflow" && (
                    <motion.div
                      key="wf"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-white">
                          Graphe DAG · Rénovation Loft Bel-Air
                        </p>
                        <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] text-emerald-300">
                          Portail client HMAC actif
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {[
                          { step: "1. Déclencheur", title: "Devis signé SHA-256", status: "Exécuté", color: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300" },
                          { step: "2. Condition Si/Sinon", title: "Vérification stock", status: "Stock OK", color: "border-indigo-500/35 bg-indigo-500/10 text-indigo-200" },
                          { step: "3. Automatisations", title: "Acompte 30% + .ics", status: "Actif", color: "border-[#F6EBD7]/35 bg-[#F6EBD7]/10 text-[#F6EBD7]" },
                        ].map((node) => (
                          <div key={node.step} className={`rounded-2xl border p-3.5 ${node.color}`}>
                            <span className="text-[10px] font-mono uppercase opacity-80">{node.step}</span>
                            <p className="mt-1 text-xs font-bold text-white">{node.title}</p>
                            <span className="mt-2 inline-block rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-semibold">
                              {node.status}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-2xl border border-white/[0.08] bg-[#101726]/90 p-3.5 flex items-center justify-between gap-3">
                        <div className="text-xs">
                          <p className="font-bold text-white">Portail Suivi Client sans compte</p>
                          <p className="text-[11px] text-slate-400">
                            Seules les étapes marquées visibles s&apos;affichent chez votre client.
                          </p>
                        </div>
                        <a
                          href="#ecrans"
                          className="rounded-lg bg-white/[0.07] px-3 py-1.5 text-[11px] font-semibold text-[#F6EBD7] hover:bg-white/[0.12] flex-shrink-0"
                        >
                          Tester le bac à sable →
                        </a>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "facturx" && (
                    <motion.div
                      key="fx"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-mono text-emerald-400 uppercase">
                            Situation #2 · Factur-X EN 16931
                          </p>
                          <p className="text-sm font-bold text-white">
                            FAC-2026-0192 — Copropriété Les Cèdres
                          </p>
                        </div>
                        <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-xs font-bold text-emerald-300">
                          Conformité 100/100
                        </span>
                      </div>
                      <div className="space-y-2 text-xs">
                        {[
                          { lot: "Lot 1 — Gros œuvre", pct: 100, amt: "18 400 €" },
                          { lot: "Lot 2 — Isolation extérieure", pct: 65, amt: "14 950 €" },
                          { lot: "Lot 3 — Menuiseries alu", pct: 40, amt: "8 200 €" },
                        ].map((s) => (
                          <div key={s.lot} className="rounded-xl border border-white/[0.06] bg-[#101726]/85 p-2.5">
                            <div className="flex justify-between text-slate-200 font-medium">
                              <span>{s.lot}</span>
                              <span className="font-mono text-white">{s.pct}% · {s.amt}</span>
                            </div>
                            <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <div
                                style={{ width: `${s.pct}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#060A10] px-3 py-2 text-[11px] font-mono text-emerald-300">
                        <span>factur-x.xml embarqué (PDF/A-3 · UN/ECE)</span>
                        <span className="text-[#F6EBD7]">Export FEC prêt</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FULL-WIDTH ARCHITECTURAL METRICS STRIP */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          {[
            { value: "3×", label: "Plus rapide pour chiffrer un devis BTP avec l'IA Gemini" },
            { value: "EN 16931", label: "Factur-X natif (PDF/A-3 + XML) & export FEC 2026" },
            { value: "16 étapes", label: "Moteur Workflow DAG collaboratif & portail client" },
            { value: "6 rôles", label: "Permissions RBAC strictes du Dirigeant au Terrain" },
          ].map((stat) => (
            <div key={stat.label} className="py-5 px-4 sm:px-6 text-left">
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
