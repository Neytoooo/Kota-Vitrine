"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  GitBranch,
  PenTool,
  FileCheck2,
  Smartphone,
  CheckCircle2,
  Camera,
  MapPin,
  ShieldCheck,
  Volume2,
} from "lucide-react";

interface Chapter {
  id: number;
  durationSec: number;
  tag: string;
  title: string;
  caption: string;
  icon: React.ReactNode;
}

const CHAPTERS: Chapter[] = [
  {
    id: 0,
    durationSec: 7,
    tag: "01 · Devis IA Gemini",
    title: "Photographiez vos cotes, le devis se chiffre tout seul",
    caption:
      "Sur chantier ou depuis un email client, l'IA Gemini analyse vos notes manuscrites et puise dans votre bibliothèque d'ouvrages BTP pour créer un devis structuré avec marges.",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    id: 1,
    durationSec: 7,
    tag: "02 · Workflow Visuel & Portail Client",
    title: "Chaque étape de chantier automatisée en graphe collaboratif",
    caption:
      "Conditions Si/Sinon, alertes stock, invitations calendrier .ics et portail public sécurisé HMAC-SHA256 pour que vos clients suivent leurs travaux sans vous appeler.",
    icon: <GitBranch className="h-4 w-4" />,
  },
  {
    id: 2,
    durationSec: 7,
    tag: "03 · Signature SHA-256 + OTP & PV",
    title: "Faites signer devis et PV de réception sur mobile en 30 secondes",
    caption:
      "Vérification par code OTP 6 chiffres, empreinte cryptographique SHA-256, pad de signature manuscrite incrusté au PDF et déclenchement immédiat du chantier.",
    icon: <PenTool className="h-4 w-4" />,
  },
  {
    id: 3,
    durationSec: 7,
    tag: "04 · Factur-X EN 16931 & Export FEC",
    title: "Situations de travaux, acomptes et conformité 2026 en 1 clic",
    caption:
      "Passez du devis à la facture d'acompte ou de situation (% d'avancement par ligne), embarquez le XML Factur-X EN 16931 et exportez votre FEC comptable instantanément.",
    icon: <FileCheck2 className="h-4 w-4" />,
  },
  {
    id: 4,
    durationSec: 7,
    tag: "05 · KOTA Mobile Terrain",
    title: "Bureau et équipes chantier enfin synchronisés en temps réel",
    caption:
      "Planning 7 jours avec GPS natif, dépôt photos classé par catégorie BTP et devis photo IA directement sur iOS & Android — même en zone sans réseau.",
    icon: <Smartphone className="h-4 w-4" />,
  },
];

export default function ProductVideoTour() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const currentChapter = CHAPTERS[chapterIndex];

  const goToChapter = useCallback((idx: number) => {
    setChapterIndex(idx);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const stepMs = 80;
    const totalMs = currentChapter.durationSec * 1000;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / totalMs) * 100;
        if (next >= 100) {
          setChapterIndex((c) => (c + 1) % CHAPTERS.length);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => clearInterval(timer);
  }, [isPlaying, currentChapter.durationSec]);

  return (
    <section id="demo-video" className="relative z-10 py-20 sm:py-28 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F6EBD7]/20 bg-[#F6EBD7]/[0.06] px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-[#F6EBD7]">
            <Play className="h-3 w-3 fill-current" />
            Visite Guidée Produit · 5 Chapitres
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Voyez KOTA en action,{" "}
            <span className="bg-gradient-to-r from-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
              du relevé de cotes à l&apos;encaissement.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Parcourez notre présentation animée interactive ou cliquez sur n&apos;importe quel
            chapitre pour explorer le module qui vous intéresse.
          </p>
        </div>

        {/* Cinema Player Shell */}
        <div className="mt-10 rounded-3xl border border-white/[0.12] bg-[#080C14]/95 shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Top Cinema Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B101B] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-rose-300">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                KOTA SHOWREEL
              </span>
              <span className="text-xs font-semibold text-white">{currentChapter.tag}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mr-2">
                <Volume2 className="h-3.5 w-3.5 text-[#F6EBD7]" />
                Sous-titres FR actifs
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/[0.12] cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? "Pause" : "Lecture"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setChapterIndex(0);
                  setProgress(0);
                  setIsPlaying(true);
                }}
                aria-label="Rejouer depuis le début"
                className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-slate-300 hover:bg-white/10 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Animated Motion Stage */}
          <div className="relative min-h-[390px] sm:min-h-[430px] p-5 sm:p-8 flex flex-col justify-between bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.14),transparent_65%)]">
            <AnimatePresence mode="wait">
              {/* CHAPTER 0: AI QUOTE SCAN */}
              {chapterIndex === 0 && (
                <motion.div
                  key="chap-0"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto"
                >
                  {/* Handwritten Note Being Scanned */}
                  <div className="lg:col-span-5 relative rounded-2xl border border-[#F6EBD7]/25 bg-[#121826] p-5 overflow-hidden">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-indigo-400/30 via-indigo-400/10 to-transparent border-t-2 border-indigo-400 animate-scanline" />
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#D5C6AC] mb-3">
                      <span>CARNET DE MÉTRÉS · PHOTO TERRAIN</span>
                      <span className="text-indigo-300">Analyse Gemini Vision...</span>
                    </div>
                    <div className="space-y-2.5 font-mono text-xs text-slate-300 bg-[#0B0F17]/80 rounded-xl p-4 border border-white/[0.06]">
                      <p className="text-[#F6EBD7]">Client : M. Laurent — Appartement Lyon 6</p>
                      <p>• Dépose ancien parquet + évacuation : 42 m²</p>
                      <p>• Ragréage fibre fibré P3 : 42 m²</p>
                      <p>• Pose parquet chêne massif collé : 42 m²</p>
                      <p>• Plinthes chêne assorties : 34 ml</p>
                    </div>
                  </div>

                  {/* Extracted Structured Quote */}
                  <div className="lg:col-span-7 rounded-2xl border border-indigo-500/30 bg-[#0E1525] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300">
                        <Sparkles className="h-4 w-4" />
                        4 ouvrages détectés &amp; chiffrés depuis votre bibliothèque
                      </span>
                      <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                        Marge nette : 35,4%
                      </span>
                    </div>
                    {[
                      { name: "Dépose parquet & mise en déchetterie", qty: "42 m²", total: "756,00 €" },
                      { name: "Ragréage fibré autolissant P3", qty: "42 m²", total: "1 092,00 €" },
                      { name: "Fourniture & pose parquet chêne massif", qty: "42 m²", total: "4 620,00 €" },
                      { name: "Fourniture & pose plinthes chêne", qty: "34 ml", total: "612,00 €" },
                    ].map((line, idx) => (
                      <motion.div
                        key={line.name}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + idx * 0.14 }}
                        className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5 text-xs"
                      >
                        <span className="text-slate-100 font-medium">{line.name}</span>
                        <div className="flex items-center gap-4 font-mono">
                          <span className="text-slate-400">{line.qty}</span>
                          <span className="font-bold text-[#F6EBD7]">{line.total}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* CHAPTER 1: WORKFLOW DAG */}
              {chapterIndex === 1 && (
                <motion.div
                  key="chap-1"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="my-auto space-y-5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 relative">
                    {[
                      { t: "Devis Signé", s: "Exécuté auto", c: "emerald", sub: "Trigger signature OTP" },
                      { t: "Condition : Stock OK ?", s: "Branche VRAIE", c: "indigo", sub: "Vérifie article_composants" },
                      { t: "Email + Invitation .ics", s: "Envoyé au client", c: "gold", sub: "Démarrage Lundi 08h30" },
                      { t: "Portail Client Public", s: "HMAC-SHA256 actif", c: "sky", sub: "Avancement 65% visible" },
                    ].map((n, idx) => (
                      <motion.div
                        key={n.t}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.15 }}
                        className="rounded-2xl border border-white/12 bg-[#111827]/90 p-4 relative"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          Nœud #{idx + 1}
                        </span>
                        <h4 className="mt-1.5 text-sm font-bold text-white">{n.t}</h4>
                        <p className="mt-1 text-xs text-slate-400">{n.sub}</p>
                        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {n.s}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-[#F6EBD7]/20 bg-[#0F1623]/90 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs">
                      <span className="font-mono text-[#F6EBD7]">PORTAIL CLIENT PUBLIC :</span>{" "}
                      <span className="text-slate-300">
                        app.kota-btp.fr/suivi/villa-bel-air?token=hmac_9f8a...c2e
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                      Synchronisé en temps réel · Zéro compte requis
                    </span>
                  </div>
                </motion.div>
              )}

              {/* CHAPTER 2: SIGNATURE SHA-256 + OTP */}
              {chapterIndex === 2 && (
                <motion.div
                  key="chap-2"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center my-auto"
                >
                  <div className="rounded-2xl border border-white/10 bg-[#111827]/90 p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">
                        Vérification Code OTP (Email Client)
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                        Code validé
                      </span>
                    </div>
                    <div className="flex gap-2 justify-between">
                      {["4", "8", "2", "9", "1", "6"].map((digit, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: i * 0.08 }}
                          className="flex h-12 flex-1 items-center justify-center rounded-xl border border-indigo-400/40 bg-indigo-500/10 font-mono text-lg font-bold text-white"
                        >
                          {digit}
                        </motion.div>
                      ))}
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-[#070B12] p-4">
                      <p className="text-[10px] font-mono uppercase text-slate-400 mb-2">
                        Signature manuscrite client (Devis &amp; PV de réception)
                      </p>
                      <svg viewBox="0 0 320 70" className="w-full h-16">
                        <motion.path
                          d="M 18 48 C 42 12, 65 56, 95 28 C 118 8, 134 54, 168 32 C 195 16, 224 44, 292 26"
                          fill="none"
                          stroke="#F6EBD7"
                          strokeWidth="3"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.6, ease: "easeInOut" }}
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#F6EBD7]/25 bg-gradient-to-br from-[#141D2E] to-[#0B0F17] p-5 space-y-3">
                    <div className="flex items-center gap-2 text-[#F6EBD7]">
                      <ShieldCheck className="h-5 w-5" />
                      <h4 className="text-sm font-bold">Certificat de Preuve Cryptographique</h4>
                    </div>
                    <div className="space-y-2 font-mono text-[11px] text-slate-300">
                      <p>
                        <span className="text-slate-500">Document :</span> PV-2026-0084 (Sans réserve)
                      </p>
                      <p className="break-all">
                        <span className="text-slate-500">SHA-256 :</span>{" "}
                        <span className="text-emerald-300">
                          9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15
                        </span>
                      </p>
                      <p>
                        <span className="text-slate-500">OTP vérifié :</span> 16/12/2026 14:12:08 CET
                      </p>
                      <p>
                        <span className="text-slate-500">Incrustation :</span> PDF officiel archivé +
                        Workflow avancé
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* CHAPTER 3: FACTUR-X EN 16931 */}
              {chapterIndex === 3 && (
                <motion.div
                  key="chap-3"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 my-auto"
                >
                  {[
                    {
                      badge: "Acompte 30%",
                      title: "Émission en 1 clic",
                      metric: "14 250 € TTC",
                      desc: "Créé dès la signature du devis, envoyé par email PDF Resend.",
                    },
                    {
                      badge: "Situation #2",
                      title: "Avancement par ligne",
                      metric: "65% cumulé",
                      desc: "Calcul multi-TVA (5,5% / 10% / 20%) et suivi des paiements partiels.",
                    },
                    {
                      badge: "Factur-X EN 16931",
                      title: "Prêt Réforme 2026",
                      metric: "PDF/A-3 + FEC",
                      desc: "XML structuré embarqué, unités UN/ECE & export comptable FEC.",
                    },
                  ].map((card, i) => (
                    <motion.div
                      key={card.badge}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.14 }}
                      className="rounded-2xl border border-emerald-500/25 bg-[#101827] p-5 flex flex-col justify-between"
                    >
                      <div>
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                          {card.badge}
                        </span>
                        <h4 className="mt-3 text-base font-bold text-white">{card.title}</h4>
                        <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{card.desc}</p>
                      </div>
                      <p className="mt-4 pt-3 border-t border-white/10 font-mono text-lg font-bold text-[#F6EBD7]">
                        {card.metric}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* CHAPTER 4: KOTA MOBILE SYNC */}
              {chapterIndex === 4 && (
                <motion.div
                  key="chap-4"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center my-auto"
                >
                  <div className="rounded-2xl border border-sky-500/25 bg-[#0F1623] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                        <Smartphone className="h-4 w-4" />
                        KOTA Mobile (iOS &amp; Android)
                      </span>
                      <span className="text-[11px] font-mono text-emerald-400">
                        ● En ligne + Cache hors-ligne
                      </span>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#080C14] p-3.5 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">08:30 · Pose menuiseries Villa Bel-Air</p>
                        <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3 text-sky-400" />
                          14 Rue des Acacias — Lancer GPS
                        </p>
                      </div>
                      <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                        En cours
                      </span>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#080C14] p-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Camera className="h-4 w-4 text-[#F6EBD7]" />
                        <div>
                          <p className="text-xs font-bold text-white">Photo « Avant travaux » ajoutée</p>
                          <p className="text-[11px] text-slate-400">Rattachée auto à DEV-2026-0418</p>
                        </div>
                      </div>
                      <span className="text-[11px] text-emerald-400 font-semibold">Synchronisé</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#F6EBD7]/20 bg-[#111827]/85 p-5 space-y-3">
                    <p className="text-xs font-mono uppercase text-[#F6EBD7]">
                      Instantanément visible au bureau (KOTA Web)
                    </p>
                    <ul className="space-y-2.5 text-xs text-slate-200">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                        Statut planning mis à jour pour le conducteur de travaux
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                        Photos HD disponibles dans le Dépôt et insérables dans les devis PDF
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                        Devis Photo IA prêt à relire et envoyer en signature OTP
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Subtitle Caption Overlay */}
            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#060A10]/85 p-4 backdrop-blur-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    {currentChapter.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentChapter.caption}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#D5C6AC] whitespace-nowrap">
                  Chapitre {chapterIndex + 1} / {CHAPTERS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Chapter Progress Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-5 border-t border-white/[0.08] bg-[#090D16]">
            {CHAPTERS.map((chap, idx) => {
              const isActive = idx === chapterIndex;
              const isDone = idx < chapterIndex;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => goToChapter(idx)}
                  className={`relative text-left p-3.5 transition-colors border-b sm:border-b-0 sm:border-r last:border-r-0 border-white/[0.06] cursor-pointer ${
                    isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  {/* Top progress bar */}
                  <div className="absolute top-0 inset-x-0 h-0.5 bg-white/[0.06]">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-400 to-[#F6EBD7] transition-all duration-100"
                      style={{
                        width: isActive ? `${progress}%` : isDone ? "100%" : "0%",
                      }}
                    />
                  </div>
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      isActive ? "text-[#F6EBD7]" : "text-slate-400"
                    }`}
                  >
                    {chap.icon}
                    <span className="truncate">{chap.tag}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
