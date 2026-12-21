"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Smartphone,
  GitBranch,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  WifiOff,
  Navigation,
  UploadCloud,
  Play,
  FileSignature,
  Package,
  AlertTriangle,
  Mail,
  Calendar,
  Globe,
} from "lucide-react";
import { APP_SCREENSHOTS, type AppScreenshotItem } from "@/lib/kotaData";

type ShowcaseTab = "mobile" | "web" | "workflow";

const MOBILE_SHOTS = APP_SCREENSHOTS.filter((s) => s.platform === "mobile");
const WEB_SHOTS = APP_SCREENSHOTS.filter((s) => s.platform === "web");

export default function AppScreenshotsGallery() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("mobile");
  const [selectedMobileId, setSelectedMobileId] = useState<string>(MOBILE_SHOTS[0].id);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  // Interactive Workflow DAG Sandbox State
  const [clientSigned, setClientSigned] = useState(true);
  const [stockAvailable, setStockAvailable] = useState(true);

  const selectedMobile =
    MOBILE_SHOTS.find((s) => s.id === selectedMobileId) || MOBILE_SHOTS[0];

  const activeIndex = lightboxId
    ? APP_SCREENSHOTS.findIndex((item) => item.id === lightboxId)
    : -1;
  const activeItem: AppScreenshotItem | null =
    activeIndex >= 0 ? APP_SCREENSHOTS[activeIndex] : null;

  const goPrev = useCallback(() => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + APP_SCREENSHOTS.length) % APP_SCREENSHOTS.length;
    setLightboxId(APP_SCREENSHOTS[prevIdx].id);
  }, [activeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % APP_SCREENSHOTS.length;
    setLightboxId(APP_SCREENSHOTS[nextIdx].id);
  }, [activeIndex]);

  useEffect(() => {
    if (!lightboxId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxId(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxId, goPrev, goNext]);

  return (
    <section id="ecrans" className="relative z-10 scroll-mt-20 py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* LEFT-ALIGNED HEADER + RIGHT-ALIGNED MODE SWITCHER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="text-left max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D5C6AC]">
              02 / Vos applications en vrai
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
              Bureau, chantier et automatisations{" "}
              <span className="bg-gradient-to-r from-[#FFF9EE] via-[#F6EBD7] to-sky-300 bg-clip-text text-transparent">
                synchronisés en direct.
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-400">
              Explorez les captures réelles haute définition de KOTA Mobile et KOTA Web, ou testez
              le moteur d&apos;automatisation de chantier.
            </p>
          </div>

          {/* Right-Aligned Clean Tab Bar */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.09] bg-[#0B101B] p-1.5 self-start lg:self-end">
            {[
              { id: "mobile" as ShowcaseTab, label: "KOTA Mobile (5)", icon: <Smartphone className="h-3.5 w-3.5" /> },
              { id: "web" as ShowcaseTab, label: "KOTA Web (2)", icon: <Monitor className="h-3.5 w-3.5" /> },
              { id: "workflow" as ShowcaseTab, label: "Workflow DAG", icon: <GitBranch className="h-3.5 w-3.5" /> },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#F6EBD7] text-[#060A10] shadow-md"
                      : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* SHOWCASE BODY */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            {/* TAB 1 : KOTA MOBILE REAL CAPTURES */}
            {activeTab === "mobile" && (
              <motion.div
                key="tab-mobile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Column: Structured Interactive Screen List (5 cols) */}
                <div className="lg:col-span-5 space-y-3 text-left">
                  {MOBILE_SHOTS.map((shot, idx) => {
                    const active = shot.id === selectedMobile.id;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setSelectedMobileId(shot.id)}
                        className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-start gap-3.5 ${
                          active
                            ? "border-[#F6EBD7]/35 bg-[#121A2B]/95 shadow-[0_12px_35px_rgba(0,0,0,0.45)]"
                            : "border-white/[0.07] bg-[#0B101B]/70 hover:border-white/[0.15] hover:bg-[#0F1625]/80"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold ${
                            active
                              ? "bg-[#F6EBD7] text-[#060A10]"
                              : "bg-white/[0.06] text-slate-400"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-300">
                            {shot.badge}
                          </span>
                          <h3 className="mt-0.5 text-sm font-bold text-white">{shot.title}</h3>
                          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                            {shot.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}

                  {/* Technical Capabilities Strip */}
                  <div className="flex flex-wrap gap-2 pt-2 text-[11px] text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B101B] px-3 py-1.5">
                      <WifiOff className="h-3.5 w-3.5 text-amber-300" />
                      Hors-ligne AsyncStorage
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B101B] px-3 py-1.5">
                      <Navigation className="h-3.5 w-3.5 text-sky-300" />
                      GPS Apple / Google Maps
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B101B] px-3 py-1.5">
                      <UploadCloud className="h-3.5 w-3.5 text-emerald-300" />
                      Synchro Cloud Supabase
                    </span>
                  </div>
                </div>

                {/* Right Column: Active Real iPhone Stage + Quick Thumbnails (7 cols) */}
                <div className="lg:col-span-7 rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#0E1524] via-[#0A0F1A] to-[#080C14] p-6 sm:p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    {/* Active Phone Frame */}
                    <div className="sm:col-span-7 flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => setLightboxId(selectedMobile.id)}
                        className="group relative w-full max-w-[295px] rounded-[44px] border-[7px] border-[#1F2937] bg-[#070B12] p-1.5 shadow-[0_32px_90px_rgba(0,0,0,0.85)] ring-1 ring-white/10 cursor-zoom-in"
                        aria-label={`Agrandir ${selectedMobile.title}`}
                      >
                        <div className="overflow-hidden rounded-[36px] bg-[#070B12]">
                          <div className="flex items-center justify-center bg-[#070B12] pt-2 pb-1.5">
                            <div className="h-3.5 w-20 rounded-full bg-black border border-white/[0.07]" />
                          </div>
                          <div className="relative aspect-[390/844] w-full overflow-hidden bg-[#070B12]">
                            <AnimatePresence mode="wait">
                              <motion.div
                                key={selectedMobile.id}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.01 }}
                                transition={{ duration: 0.22 }}
                                className="relative h-full w-full"
                              >
                                <Image
                                  src={selectedMobile.src}
                                  alt={selectedMobile.alt}
                                  fill
                                  sizes="295px"
                                  className="object-cover object-top"
                                  priority
                                />
                              </motion.div>
                            </AnimatePresence>
                          </div>
                        </div>
                        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-black/85 border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#F6EBD7] opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                          <Maximize2 className="h-3 w-3" />
                          Zoom HD
                        </span>
                      </button>
                    </div>

                    {/* Side Info + Mini Screen Picker */}
                    <div className="sm:col-span-5 space-y-5 text-left">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Capture réelle iOS/Android
                        </span>
                        <h4 className="mt-3 text-lg font-bold text-white">
                          {selectedMobile.title}
                        </h4>
                        <div className="mt-3 space-y-2">
                          {selectedMobile.highlights.map((h) => (
                            <div
                              key={h}
                              className="flex items-center gap-2 text-xs text-slate-300"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/[0.08]">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                          Tous les écrans mobiles
                        </p>
                        <div className="grid grid-cols-5 sm:grid-cols-3 gap-2">
                          {MOBILE_SHOTS.map((shot) => {
                            const active = shot.id === selectedMobile.id;
                            return (
                              <button
                                key={shot.id}
                                type="button"
                                onClick={() => setSelectedMobileId(shot.id)}
                                className={`relative aspect-[390/844] overflow-hidden rounded-xl border transition-all cursor-pointer ${
                                  active
                                    ? "border-[#F6EBD7] ring-2 ring-[#F6EBD7]/30 scale-[1.02]"
                                    : "border-white/10 opacity-65 hover:opacity-100"
                                }`}
                                title={shot.title}
                              >
                                <Image
                                  src={shot.src}
                                  alt={shot.title}
                                  fill
                                  sizes="90px"
                                  className="object-cover object-top"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setLightboxId(selectedMobile.id)}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#F6EBD7] hover:bg-white/[0.09] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        Ouvrir en plein écran HD
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2 : KOTA WEB REAL CAPTURES */}
            {activeTab === "web" && (
              <motion.div
                key="tab-web"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {WEB_SHOTS.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0B101B]/95 transition-all hover:border-[#F6EBD7]/30"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxId(item.id)}
                      className="relative block w-full text-left cursor-zoom-in overflow-hidden bg-[#060A10]"
                    >
                      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0F1623] px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="rounded-md border border-white/[0.06] bg-white/[0.03] px-3 py-0.5 text-[10px] font-mono text-slate-400">
                          app.kota-btp.fr/{item.id === "web-signup" ? "signup" : ""}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400 group-hover:text-[#F6EBD7]">
                          <Maximize2 className="h-3 w-3" />
                          HD
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    </button>

                    <div className="p-6 text-left flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-300">
                          {item.badge}
                        </span>
                        <h3 className="mt-1.5 text-lg font-bold text-white">{item.title}</h3>
                        <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
                          >
                            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            )}

            {/* TAB 3 : INTERACTIVE WORKFLOW DAG SANDBOX */}
            {activeTab === "workflow" && (
              <motion.div
                key="tab-workflow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Interactive Controls (5 cols) */}
                <div className="lg:col-span-5 space-y-4 text-left">
                  <div className="rounded-2xl border border-[#F6EBD7]/20 bg-[#0E1525]/90 p-5 space-y-4">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#F6EBD7] flex items-center gap-2">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Testez les branches Si/Sinon en direct
                    </p>

                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080C14] px-3.5 py-3">
                      <div>
                        <p className="text-xs font-semibold text-white">Signature électronique devis</p>
                        <p className="text-[11px] text-slate-400">Déclenche automatiquement le chantier</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setClientSigned((v) => !v)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          clientSigned
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                            : "bg-white/10 text-slate-300 border border-white/15"
                        }`}
                      >
                        {clientSigned ? "Signé (OTP OK)" : "En attente"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080C14] px-3.5 py-3">
                      <div>
                        <p className="text-xs font-semibold text-white">Condition : stock_ok == true</p>
                        <p className="text-[11px] text-slate-400">Vérifie les seuils de votre bibliothèque</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStockAvailable((v) => !v)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          stockAvailable
                            ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/35"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/35"
                        }`}
                      >
                        {stockAvailable ? "Stock OK" : "Rupture détectée"}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-4 flex items-start gap-3">
                    <Globe className="h-5 w-5 text-sky-300 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-300 leading-relaxed">
                      <p className="font-bold text-white">Portail Client Public HMAC-SHA256</p>
                      <p className="mt-1">
                        Partagez un lien sécurisé sans création de compte. Vous choisissez
                        précisément quelles étapes du graphe sont visibles par le client.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Live DAG Canvas (7 cols) */}
                <div className="lg:col-span-7 rounded-3xl border border-white/[0.09] bg-[#0B101B]/95 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 text-xs">
                    <span className="font-mono text-slate-300">
                      Workflow · Rénovation Loft Bel-Air
                    </span>
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Moteur DAG V2 actif
                    </span>
                  </div>

                  {/* Step 1 */}
                  <div
                    className={`rounded-2xl border p-4 transition-all ${
                      clientSigned
                        ? "border-emerald-500/35 bg-emerald-500/[0.07]"
                        : "border-white/10 bg-[#111827]/70"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                        <FileSignature className="h-4 w-4 text-emerald-300" />
                        1. Signature électronique Devis DEV-2026-0418 (SHA-256 + OTP)
                      </span>
                      <span className="text-[10px] font-mono text-emerald-300">
                        {clientSigned ? "VALIDÉ" : "EN ATTENTE"}
                      </span>
                    </div>
                  </div>

                  {/* Branching Si/Sinon */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      className={`rounded-2xl border p-4 transition-all ${
                        clientSigned && stockAvailable
                          ? "border-indigo-400/45 bg-indigo-500/[0.1]"
                          : "border-white/[0.07] bg-[#0F1623]/50 opacity-50"
                      }`}
                    >
                      <span className="text-[10px] font-mono uppercase text-indigo-300">
                        Branche SI · Stock OK
                      </span>
                      <div className="mt-2 space-y-2 text-xs text-slate-200">
                        <p className="flex items-center gap-2 font-semibold">
                          <Calendar className="h-3.5 w-3.5 text-indigo-300" />
                          Envoi invitation .ics + Planning terrain
                        </p>
                        <p className="flex items-center gap-2 text-slate-400">
                          <Mail className="h-3.5 w-3.5 text-[#F6EBD7]" />
                          Facture d&apos;acompte 30% envoyée par email
                        </p>
                      </div>
                    </div>

                    <div
                      className={`rounded-2xl border p-4 transition-all ${
                        clientSigned && !stockAvailable
                          ? "border-amber-400/45 bg-amber-500/[0.1]"
                          : "border-white/[0.07] bg-[#0F1623]/50 opacity-50"
                      }`}
                    >
                      <span className="text-[10px] font-mono uppercase text-amber-300">
                        Branche SINON · Rupture stock
                      </span>
                      <div className="mt-2 space-y-2 text-xs text-slate-200">
                        <p className="flex items-center gap-2 font-semibold">
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
                          Alerte réapprovisionnement fournisseur
                        </p>
                        <p className="flex items-center gap-2 text-slate-400">
                          <Package className="h-3.5 w-3.5 text-amber-300" />
                          Confirmation de commande 1-clic dans Annonces
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* HD LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0B101B] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
                <div className="text-left">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F6EBD7]">
                    {activeItem.badge} · {activeIndex + 1} / {APP_SCREENSHOTS.length}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">{activeItem.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Capture précédente"
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Capture suivante"
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxId(null)}
                    aria-label="Fermer"
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#05080F] p-4 sm:p-6">
                {activeItem.platform === "mobile" ? (
                  <div className="relative h-[66vh] max-h-[680px] aspect-[390/844] overflow-hidden rounded-[34px] border-[5px] border-[#1F2937] shadow-2xl">
                    <Image
                      src={activeItem.src}
                      alt={activeItem.alt}
                      fill
                      sizes="390px"
                      className="object-contain"
                      priority
                    />
                  </div>
                ) : (
                  <div className="relative w-full max-w-4xl aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                    <Image
                      src={activeItem.src}
                      alt={activeItem.alt}
                      fill
                      sizes="1000px"
                      className="object-contain"
                      priority
                    />
                  </div>
                )}
              </div>

              <div className="border-t border-white/[0.08] bg-[#0D1422] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-left">
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  {activeItem.description}
                </p>
                <div className="flex flex-wrap gap-1.5 flex-shrink-0">
                  {activeItem.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-[#F6EBD7]/20 bg-[#F6EBD7]/10 px-2.5 py-1 text-[11px] font-medium text-[#F6EBD7]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
