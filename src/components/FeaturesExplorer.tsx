"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Maximize2 } from "lucide-react";
import {
  WEB_SCREENSHOTS,
  MOBILE_SCREENSHOTS,
  type AppScreenshotItem,
} from "@/lib/kotaData";

interface FeaturesExplorerProps {
  onOpenLightbox: (screenshotId: string) => void;
}

const MOBILE_VIEWS = [
  { id: "mobile-planning", tabLabel: "Planning & GPS" },
  { id: "mobile-devis-ia", tabLabel: "Devis photo IA" },
  { id: "mobile-depot", tabLabel: "Dépôt photos" },
] as const;

function findShot(id: string): AppScreenshotItem {
  return (
    WEB_SCREENSHOTS.find((s) => s.id === id) ||
    MOBILE_SCREENSHOTS.find((s) => s.id === id) ||
    WEB_SCREENSHOTS[0]
  );
}

export default function FeaturesExplorer({
  onOpenLightbox,
}: FeaturesExplorerProps) {
  const [step1View, setStep1View] = useState<string>("web-devis-editor");
  const [step2View, setStep2View] = useState<string>("web-workflow");
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const prefersReducedMotion = useReducedMotion();

  const step1Shot = findShot(step1View);
  const step2Shot = findShot(step2View);
  const facturesShot = findShot("web-factures");
  const clientsShot = findShot("web-clients");

  const activeMobileShot = findShot(MOBILE_VIEWS[mobileIndex].id);
  const prevMobileIndex =
    (mobileIndex - 1 + MOBILE_VIEWS.length) % MOBILE_VIEWS.length;
  const nextMobileIndex = (mobileIndex + 1) % MOBILE_VIEWS.length;
  const leftMobileShot = findShot(MOBILE_VIEWS[prevMobileIndex].id);
  const rightMobileShot = findShot(MOBILE_VIEWS[nextMobileIndex].id);

  const handlePhoneMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 10,
      rotateY: x * 12,
    });
  };

  const resetPhoneTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <div id="fonctionnement" className="relative z-10">
      {/* CHAPTER 01: Wide edge-bleed split (asymmetric 4 / 8 columns across 1440px) */}
      <section className="border-t border-white/[0.06] py-20 sm:py-28 overflow-x-clip">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F6EBD7]">
                <span>01</span>
                <span className="h-px w-6 bg-[#F6EBD7]/35" aria-hidden="true" />
                <span className="text-slate-400">Chiffrage &amp; Devis</span>
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.12]">
                Chiffrez vite, avec l&apos;aperçu PDF en direct.
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                Structurez vos lots, appelez vos ouvrages depuis votre
                bibliothèque de prix ou générez un brouillon via IA. Le document
                client se met à jour en temps réel à droite.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Prix HT, TTC 10 %, TTC 20 % et déboursé sec centralisés",
                  "Import Excel de votre catalogue existant",
                  "Signature électronique client avec code OTP horodaté",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F6EBD7]/12 text-[#F6EBD7]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  { id: "web-devis-editor", label: "Éditeur & aperçu PDF" },
                  { id: "web-bibliotheque", label: "Bibliothèque de prix" },
                ].map((tab) => {
                  const selected = step1View === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStep1View(tab.id)}
                      aria-pressed={selected}
                      className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        selected
                          ? "bg-[#F6EBD7] text-[#060A10]"
                          : "border border-white/10 bg-[#0B0F17] text-slate-300 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B0F17] shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0F1623] px-4 py-2.5">
                  <span className="text-xs font-mono text-slate-400 truncate">
                    {step1Shot.routeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(step1Shot.id)}
                    aria-label={`Agrandir ${step1Shot.title}`}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Agrandir</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(step1Shot.id)}
                  aria-label={`Afficher ${step1Shot.title} en plein écran`}
                  className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#060A10] cursor-zoom-in"
                >
                  <Image
                    src={step1Shot.src}
                    alt={step1Shot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 920px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 02: Full-bleed panoramic showcase band for Workflow & Chantiers */}
      <section className="w-full border-y border-white/[0.07] bg-[#080D16] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F6EBD7]">
                <span>02</span>
                <span className="h-px w-6 bg-[#F6EBD7]/35" aria-hidden="true" />
                <span className="text-slate-400">Suivi chantier</span>
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Visualisez l&apos;avancement du chantier en un coup d&apos;œil.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                Du devis validé jusqu&apos;au PV de réception, chaque étape
                s&apos;enchaîne sur un graphe lisible partagé avec votre équipe
                et votre client.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "web-workflow", label: "Workflow visuel" },
                { id: "web-chantiers", label: "Vue des chantiers" },
              ].map((tab) => {
                const selected = step2View === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStep2View(tab.id)}
                    aria-pressed={selected}
                    className={`min-h-[44px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      selected
                        ? "bg-[#F6EBD7] text-[#060A10]"
                        : "border border-white/10 bg-[#0B0F17] text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panoramic wide screen */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/12 bg-[#0B0F17] shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0F1623] px-5 py-2.5">
              <span className="text-xs font-mono text-slate-400 truncate">
                {step2Shot.routeLabel}
              </span>
              <button
                type="button"
                onClick={() => onOpenLightbox(step2Shot.id)}
                aria-label={`Agrandir ${step2Shot.title}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Plein écran</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(step2Shot.id)}
              aria-label={`Afficher ${step2Shot.title} en plein écran`}
              className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#060A10] cursor-zoom-in"
            >
              <Image
                src={step2Shot.src}
                alt={step2Shot.alt}
                fill
                sizes="(max-width: 1440px) 100vw, 1380px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>
          </div>

          {/* 3 clean horizontal highlights under the panoramic screen */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Étapes reliées",
                text: "Commande matériaux, acompte, travaux, réception et relances suivent le même fil.",
              },
              {
                title: "Lien de suivi client",
                text: "Partagez une page d'avancement claire pour éviter les appels répétitifs.",
              },
              {
                title: "Automatisations maîtrisées",
                text: "Déclenchez vos factures d'acompte et demandes d'avis au bon moment.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-t border-white/10 pt-5"
              >
                <h3 className="text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 03: Full-width asymmetric Bento (2 live screens side-by-side: Facturation + Clients) */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F6EBD7]">
              <span>03</span>
              <span className="h-px w-6 bg-[#F6EBD7]/35" aria-hidden="true" />
              <span className="text-slate-400">Facturation &amp; Clients</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Facturez en un clic et centralisez vos clients.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              Passez du devis approuvé à la facture Factur-X EN 16931, exportez
              en FEC pour votre comptable et retrouvez chaque contact en une
              seconde.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large primary bento tile: Factures */}
            <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0B0F17]">
              <div className="flex items-start justify-between gap-4 p-6 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Factures, Factur-X et exports comptables
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Suivi des règlements, norme Factur-X 2026 et export CSV ou
                    FEC prêt pour votre cabinet.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(facturesShot.id)}
                  aria-label="Agrandir l'écran Factures"
                  className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(facturesShot.id)}
                aria-label="Ouvrir Factures en plein écran"
                className="group relative mt-auto block w-full aspect-[16/9] overflow-hidden border-t border-white/[0.08] bg-[#060A10] cursor-zoom-in"
              >
                <Image
                  src={facturesShot.src}
                  alt={facturesShot.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
            </div>

            {/* Secondary bento tile: Clients */}
            <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0B0F17]">
              <div className="flex items-start justify-between gap-4 p-6 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Répertoire clients complet
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Particuliers et pros, adresses auto-complétées et import
                    Excel.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(clientsShot.id)}
                  aria-label="Agrandir l'écran Clients"
                  className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(clientsShot.id)}
                aria-label="Ouvrir Clients en plein écran"
                className="group relative mt-auto block w-full aspect-[16/10] lg:aspect-auto lg:min-h-[340px] flex-1 overflow-hidden border-t border-white/[0.08] bg-[#060A10] cursor-zoom-in"
              >
                <Image
                  src={clientsShot.src}
                  alt={clientsShot.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 04: Floating KOTA Mobile Showcase (ZERO box around the phone, smooth levitation + fan animation) */}
      <section className="relative border-t border-white/[0.06] py-24 sm:py-32 overflow-x-clip">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-14 lg:gap-10">
            {/* Floating phone stage — NO card or box around it */}
            <div
              onMouseMove={handlePhoneMouseMove}
              onMouseLeave={resetPhoneTilt}
              className="lg:col-span-7 relative flex flex-col items-center justify-center py-6 sm:py-10"
              style={{ perspective: "1200px" }}
            >
              {/* Soft subtle ambient glow behind phone (no box, pure atmosphere) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-indigo-500/[0.11] blur-[110px]"
              />

              <div className="relative flex items-center justify-center w-full min-h-[540px] sm:min-h-[590px]">
                {/* Background Left fanned phone (clickable to focus) */}
                <motion.button
                  type="button"
                  onClick={() => setMobileIndex(prevMobileIndex)}
                  aria-label={`Afficher ${leftMobileShot.title}`}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [4, -4, 4] }
                  }
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="hidden sm:block absolute left-1/2 -translate-x-[135%] md:-translate-x-[148%] -rotate-[10deg] scale-[0.82] opacity-45 hover:opacity-80 transition-opacity duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-[2.2rem]"
                >
                  <div className="relative w-[220px] aspect-[9/19.2] overflow-hidden rounded-[2.2rem] border-[5px] border-[#1E293B] bg-[#060A10] shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
                    <Image
                      src={leftMobileShot.src}
                      alt={leftMobileShot.alt}
                      fill
                      sizes="220px"
                      className="object-cover object-top"
                    />
                  </div>
                </motion.button>

                {/* Background Right fanned phone (clickable to focus) */}
                <motion.button
                  type="button"
                  onClick={() => setMobileIndex(nextMobileIndex)}
                  aria-label={`Afficher ${rightMobileShot.title}`}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [-4, 5, -4] }
                  }
                  transition={{
                    duration: 6.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="hidden sm:block absolute left-1/2 translate-x-[35%] md:translate-x-[48%] rotate-[10deg] scale-[0.82] opacity-45 hover:opacity-80 transition-opacity duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-[2.2rem]"
                >
                  <div className="relative w-[220px] aspect-[9/19.2] overflow-hidden rounded-[2.2rem] border-[5px] border-[#1E293B] bg-[#060A10] shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
                    <Image
                      src={rightMobileShot.src}
                      alt={rightMobileShot.alt}
                      fill
                      sizes="220px"
                      className="object-cover object-top"
                    />
                  </div>
                </motion.button>

                {/* Primary Floating Phone */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? { rotateX: 0, rotateY: 0 }
                      : {
                          y: [0, -12, 0],
                          rotateX: tilt.rotateX,
                          rotateY: tilt.rotateY,
                        }
                  }
                  transition={{
                    y: {
                      duration: 4.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    rotateX: { type: "spring", stiffness: 180, damping: 20 },
                    rotateY: { type: "spring", stiffness: 180, damping: 20 },
                  }}
                  className="relative z-10"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(activeMobileShot.id)}
                    aria-label={`Afficher ${activeMobileShot.title} en plein écran`}
                    className="group relative block w-[265px] sm:w-[290px] aspect-[9/19.2] overflow-hidden rounded-[2.6rem] border-[7px] border-[#222E44] bg-[#060A10] shadow-[0_38px_95px_rgba(0,0,0,0.85),0_0_0_1px_rgba(246,235,215,0.16)] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeMobileShot.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 0.97 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 1.02 }
                        }
                        transition={{ duration: 0.24 }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={activeMobileShot.src}
                          alt={activeMobileShot.alt}
                          fill
                          sizes="290px"
                          className="object-cover object-top"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </button>
                </motion.div>

                {/* Breathing floor shadow under floating phone */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleX: [1, 0.86, 1], opacity: [0.55, 0.32, 0.55] }
                  }
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute bottom-1 h-7 w-[220px] rounded-full bg-black/80 blur-xl"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400 text-center">
                {activeMobileShot.title} · Cliquez sur le téléphone pour agrandir
              </p>
            </div>

            {/* Text & controls on right */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F6EBD7]">
                <span>04</span>
                <span className="h-px w-6 bg-[#F6EBD7]/35" aria-hidden="true" />
                <span className="text-slate-400">Application terrain</span>
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.12]">
                Vos équipes terrain reliées au bureau.
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                Avec KOTA Mobile, vos intervenants consultent leur planning,
                lancent l&apos;itinéraire GPS, classent leurs photos chantier et
                préparent un devis depuis une photo de notes.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Planning hebdomadaire avec statut d'intervention et GPS",
                  "Dépôt photos rattaché automatiquement au bon devis",
                  "Synchronisation directe avec votre espace KOTA Web",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F6EBD7]/12 text-[#F6EBD7]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-2">
                {MOBILE_VIEWS.map((view, idx) => {
                  const isSelected = idx === mobileIndex;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setMobileIndex(idx)}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        isSelected
                          ? "bg-[#F6EBD7] text-[#060A10]"
                          : "border border-white/10 bg-[#0B0F17] text-slate-300 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {view.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
