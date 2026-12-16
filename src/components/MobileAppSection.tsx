"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Calendar,
  Camera,
  Sparkles,
  MapPin,
  WifiOff,
  CheckCircle2,
  Clock,
  UploadCloud,
  Navigation,
} from "lucide-react";

type MobileTab = "photo-devis" | "planning" | "depot";

export default function MobileAppSection() {
  const [tab, setTab] = useState<MobileTab>("photo-devis");

  return (
    <section id="mobile" className="relative z-10 py-20 sm:py-28 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[32px] border border-white/[0.09] bg-gradient-to-br from-[#0D1422]/95 via-[#090E18]/95 to-[#0B101B]/95 p-6 sm:p-10 lg:p-14 overflow-hidden relative">
          {/* Subtle ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-600/20 blur-[110px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Copy & Interactive Tab Picker */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-sky-300">
                <Smartphone className="h-3.5 w-3.5" />
                KOTA Mobile · Companion Terrain iOS &amp; Android
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Vos chantiers dans la poche.{" "}
                <span className="bg-gradient-to-r from-[#F6EBD7] to-sky-300 bg-clip-text text-transparent">
                  Même sans réseau.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Pensée pour les artisans, métreurs et chefs de chantier en déplacement,{" "}
                <strong className="text-white">KOTA Mobile</strong> synchronise en temps réel votre
                planning, vos photos de chantier et vos relevés de métrés avec le bureau. Connexion
                sécurisée Google OAuth ou Email JWT multi-entreprise.
              </p>

              {/* Interactive Screen Selector Cards */}
              <div className="space-y-3 pt-2">
                {[
                  {
                    id: "photo-devis" as MobileTab,
                    icon: <Sparkles className="h-5 w-5" />,
                    title: "Devis Photo IA (bouton central)",
                    desc: "Prenez en photo vos notes manuscrites sur chantier : Gemini Vision extrait les lignes, applique les tarifs de votre bibliothèque et ouvre le devis prêt sur KOTA Web.",
                  },
                  {
                    id: "planning" as MobileTab,
                    icon: <Calendar className="h-5 w-5" />,
                    title: "Planning Terrain 7 jours & GPS natif",
                    desc: "Consultez vos interventions, passez de Planifié → En cours → Terminé en 1 tap, ouvrez Apple Maps / Google Maps et travaillez avec cache hors-ligne.",
                  },
                  {
                    id: "depot" as MobileTab,
                    icon: <Camera className="h-5 w-5" />,
                    title: "Dépôt Photos classé en 6 catégories BTP",
                    desc: "Constat, Avant travaux, En cours, Après travaux, Relevé technique : rattachement 1-clic au devis et synchronisation instantanée dans la galerie Web.",
                  },
                ].map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-start gap-4 ${
                        active
                          ? "border-[#F6EBD7]/35 bg-[#141E30]/90 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
                          : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#F6EBD7] text-[#060A10]"
                            : "bg-white/[0.06] text-slate-300"
                        }`}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">{item.title}</h3>
                        <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 pt-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                  <WifiOff className="h-3.5 w-3.5 text-amber-300" />
                  Mode hors-ligne AsyncStorage
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                  <Navigation className="h-3.5 w-3.5 text-sky-300" />
                  GPS natif Apple / Google Maps
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                  <UploadCloud className="h-3.5 w-3.5 text-emerald-300" />
                  Synchronisation Cloud Supabase
                </span>
              </div>
            </div>

            {/* Right Interactive Phone Mockup (1:1 KOTA Mobile Obsidian Theme) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[330px] rounded-[42px] border-[6px] border-[#1F2937] bg-[#070B12] p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.85)] relative">
                {/* Dynamic Island */}
                <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-black" />

                {/* Mobile App Header */}
                <div className="flex items-center justify-between px-2 pb-3 border-b border-white/[0.08]">
                  <div>
                    <p className="text-xs font-black tracking-[0.2em] text-[#F6EBD7]">KOTA</p>
                    <p className="text-[9px] font-mono text-slate-400">TERRAIN · MULTI-TENANT</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    En ligne
                  </span>
                </div>

                {/* Screen Content */}
                <div className="min-h-[370px] py-3 px-1">
                  <AnimatePresence mode="wait">
                    {tab === "photo-devis" && (
                      <motion.div
                        key="m-photo"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-3"
                      >
                        <div className="rounded-2xl border border-indigo-500/35 bg-indigo-500/10 p-3">
                          <p className="text-[11px] font-bold text-indigo-200 flex items-center gap-1.5">
                            <Sparkles className="h-3.5 w-3.5" />
                            Devis Photo IA · Gemini Vision
                          </p>
                          <p className="mt-1 text-[10px] text-slate-300">
                            Notes manuscrites scannées · 3 ouvrages reconnus
                          </p>
                        </div>

                        <div className="space-y-2">
                          {[
                            { name: "Cloison BA13 acoustique", qty: "38 m²", ht: "2 356 €" },
                            { name: "Porte isoplane + bâti", qty: "3 u", ht: "1 140 €" },
                            { name: "Peinture plafond 2 couches", qty: "55 m²", ht: "1 485 €" },
                          ].map((r) => (
                            <div
                              key={r.name}
                              className="rounded-xl border border-white/[0.08] bg-[#0F1623] p-2.5 flex items-center justify-between text-[11px]"
                            >
                              <div>
                                <p className="font-semibold text-white">{r.name}</p>
                                <p className="text-[10px] text-slate-400">{r.qty}</p>
                              </div>
                              <span className="font-mono font-bold text-[#F6EBD7]">{r.ht}</span>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-xl bg-[#151E30] border border-[#F6EBD7]/25 p-3 flex items-center justify-between">
                          <div>
                            <p className="text-[10px] text-slate-400">Total estimé HT</p>
                            <p className="text-base font-black text-[#F6EBD7] font-mono">
                              4 981,00 €
                            </p>
                          </div>
                          <span className="rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white">
                            Ouvrir Web
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {tab === "planning" && (
                      <motion.div
                        key="m-plan"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-3"
                      >
                        {/* 7-day strip */}
                        <div className="grid grid-cols-5 gap-1.5 text-center">
                          {[
                            { d: "Lun", n: "14" },
                            { d: "Mar", n: "15" },
                            { d: "Mer", n: "16", active: true },
                            { d: "Jeu", n: "17" },
                            { d: "Ven", n: "18" },
                          ].map((day) => (
                            <div
                              key={day.d}
                              className={`rounded-xl py-1.5 ${
                                day.active
                                  ? "bg-indigo-600 text-white font-bold"
                                  : "bg-[#0F1623] text-slate-400"
                              }`}
                            >
                              <p className="text-[9px] uppercase">{day.d}</p>
                              <p className="text-xs font-mono">{day.n}</p>
                            </div>
                          ))}
                        </div>

                        {[
                          {
                            time: "08:00 – 11:30",
                            title: "Pose verrière atelier",
                            addr: "12 Av. Foch, Lyon",
                            status: "En cours",
                            color: "text-amber-300 bg-amber-500/15",
                          },
                          {
                            time: "14:00 – 16:30",
                            title: "Visite technique + relevé",
                            addr: "Villa Bel-Air, Écully",
                            status: "Planifié",
                            color: "text-sky-300 bg-sky-500/15",
                          },
                        ].map((inter) => (
                          <div
                            key={inter.title}
                            className="rounded-2xl border border-white/[0.08] bg-[#0F1623] p-3 space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {inter.time}
                              </span>
                              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${inter.color}`}>
                                {inter.status}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-white">{inter.title}</p>
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-sky-400" />
                                {inter.addr}
                              </span>
                              <span className="rounded-md bg-white/[0.07] px-2 py-0.5 text-[10px] font-semibold text-white">
                                GPS ↗
                              </span>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {tab === "depot" && (
                      <motion.div
                        key="m-depot"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-3"
                      >
                        <div className="rounded-2xl border border-dashed border-[#F6EBD7]/30 bg-[#0F1623] p-4 text-center">
                          <Camera className="h-7 w-7 text-[#F6EBD7] mx-auto" />
                          <p className="mt-2 text-xs font-bold text-white">
                            Prendre ou importer une photo
                          </p>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            Rattachement auto : DEV-2026-0418
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {[
                            "Constat",
                            "Avant travaux",
                            "En cours",
                            "Réception",
                            "Relevé cotes",
                          ].map((cat, idx) => (
                            <span
                              key={cat}
                              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                                idx === 1
                                  ? "bg-[#F6EBD7] text-[#060A10]"
                                  : "bg-[#0F1623] text-slate-300 border border-white/10"
                              }`}
                            >
                              {cat}
                            </span>
                          ))}
                        </div>

                        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] p-3 flex items-center gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                          <div className="text-[11px]">
                            <p className="font-bold text-white">3 clichés envoyés au bureau</p>
                            <p className="text-[10px] text-slate-300">
                              Disponibles en Lightbox HD &amp; dans le devis PDF
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* BottomNav matching Kota_Mobile */}
                <div className="mt-2 grid grid-cols-3 gap-1 rounded-2xl border border-white/[0.08] bg-[#0F1623] p-1.5 text-[10px]">
                  {[
                    { id: "planning" as MobileTab, label: "Planning", icon: <Calendar className="h-3.5 w-3.5" /> },
                    { id: "photo-devis" as MobileTab, label: "Devis IA", icon: <Sparkles className="h-3.5 w-3.5" /> },
                    { id: "depot" as MobileTab, label: "Dépôt", icon: <Camera className="h-3.5 w-3.5" /> },
                  ].map((nav) => (
                    <button
                      key={nav.id}
                      type="button"
                      onClick={() => setTab(nav.id)}
                      className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 font-semibold transition-colors cursor-pointer ${
                        tab === nav.id
                          ? "bg-indigo-600 text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {nav.icon}
                      <span>{nav.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
