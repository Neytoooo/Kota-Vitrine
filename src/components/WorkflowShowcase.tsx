"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Calendar,
  Package,
  Globe,
  Sparkles,
  FileSignature,
  Play,
  ExternalLink,
} from "lucide-react";

export default function WorkflowShowcase() {
  const [stockAvailable, setStockAvailable] = useState(true);
  const [clientSigned, setClientSigned] = useState(true);

  return (
    <section id="workflow" className="relative z-10 py-20 sm:py-28 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative + Interactive Controls */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-violet-300">
              <GitBranch className="h-3.5 w-3.5" />
              Moteur de Workflow DAG V2
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Automatisez vos chantiers{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-300 bg-clip-text text-transparent">
                comme un studio d&apos;ingénierie.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Avec le graphe visuel collaboratif KOTA (propulsé par React Flow &amp; auto-layout
              Dagre), vos conducteurs de travaux construisent des scénarios types avec{" "}
              <strong className="text-white">branches Si/Sinon</strong>,{" "}
              <strong className="text-white">délais temporisés</strong>,{" "}
              <strong className="text-white">emails automatiques</strong>,{" "}
              <strong className="text-white">invitations .ics</strong> et{" "}
              <strong className="text-white">alertes de réapprovisionnement</strong>.
            </p>

            {/* Interactive Simulator Controls */}
            <div className="rounded-2xl border border-[#F6EBD7]/20 bg-[#0E1525]/90 p-5 space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-[#F6EBD7] flex items-center gap-2">
                <Play className="h-3.5 w-3.5 fill-current" />
                Testez le moteur conditionnel en direct
              </p>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080C14] px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-semibold text-white">Signature électronique devis</p>
                    <p className="text-[11px] text-slate-400">Déclenche la suite du graphe</p>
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

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#080C14] px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-semibold text-white">Condition : stock_ok == true</p>
                    <p className="text-[11px] text-slate-400">
                      Vérifie votre bibliothèque d&apos;articles
                    </p>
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
            </div>

            {/* Public Client Portal Highlight */}
            <div className="rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">
                  Portail de Suivi Client Public inclus
                </h4>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  Partagez un lien sécurisé HMAC-SHA256 révocable : votre client visualise
                  uniquement les étapes cochées « visibles client », en direct, sans créer de
                  compte.
                </p>
              </div>
            </div>
          </div>

          {/* Right Live Interactive DAG Canvas */}
          <div className="lg:col-span-7 rounded-3xl border border-white/[0.1] bg-[#080C14]/95 p-5 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.65)] relative overflow-hidden">
            {/* Subtle dot canvas background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(246, 235, 215, 0.35) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative z-10 space-y-4">
              {/* Top bar with collaborative cursors */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                <span className="text-xs font-mono text-slate-300">
                  Modèle : Rénovation Globale BTP · Auto-Layout DAG
                </span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-300">
                    ● Julie (Conductrice)
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    ● Marc (Métreur)
                  </span>
                </div>
              </div>

              {/* Step 1: Signature Node */}
              <div className="flex justify-center">
                <div
                  className={`w-full max-w-sm rounded-2xl border p-4 transition-all ${
                    clientSigned
                      ? "border-emerald-500/40 bg-emerald-500/[0.08]"
                      : "border-amber-400/35 bg-amber-400/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="flex items-center gap-1.5 font-semibold text-white">
                      <FileSignature className="h-3.5 w-3.5 text-[#F6EBD7]" />
                      Devis DEV-2026-0418
                    </span>
                    <span className={clientSigned ? "text-emerald-300" : "text-amber-300"}>
                      {clientSigned ? "Signé SHA-256" : "Relance auto J+3"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300">
                    {clientSigned
                      ? "Acompte 30% généré & moteur de workflow déclenché automatiquement."
                      : "En attente de validation OTP du client (délai temporisé actif)."}
                  </p>
                </div>
              </div>

              {/* Connector */}
              <div className="flex justify-center">
                <div
                  className={`h-6 w-0.5 ${
                    clientSigned ? "bg-emerald-400/70" : "bg-white/15 border-dashed"
                  }`}
                />
              </div>

              {/* Step 2: Condition Node */}
              <div className="flex justify-center">
                <div
                  className={`w-full max-w-sm rounded-2xl border p-4 transition-all ${
                    !clientSigned
                      ? "border-white/10 bg-white/[0.03] opacity-55"
                      : "border-indigo-400/45 bg-indigo-500/[0.1]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-indigo-200 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      CONDITION SI / SINON
                    </span>
                    <span className="text-slate-300">stock_ok == true</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300">
                    Évalue les quantités requises des ouvrages composés contre le stock réel.
                  </p>
                </div>
              </div>

              {/* Step 3: Two Branches */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* TRUE Branch */}
                <motion.div
                  animate={{
                    opacity: clientSigned && stockAvailable ? 1 : 0.42,
                    scale: clientSigned && stockAvailable ? 1 : 0.98,
                  }}
                  className={`rounded-2xl border p-4 ${
                    clientSigned && stockAvailable
                      ? "border-emerald-500/45 bg-emerald-500/[0.08]"
                      : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
                      SI VRAI · STOCK OK
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h4 className="mt-2.5 text-sm font-bold text-white flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-sky-400" />
                    Planification + Email .ics
                  </h4>
                  <p className="mt-1 text-xs text-slate-300">
                    Envoie automatiquement la convocation calendrier .ics au client et crée les
                    tâches Kanban équipe.
                  </p>
                </motion.div>

                {/* FALSE Branch */}
                <motion.div
                  animate={{
                    opacity: clientSigned && !stockAvailable ? 1 : 0.42,
                    scale: clientSigned && !stockAvailable ? 1 : 0.98,
                  }}
                  className={`rounded-2xl border p-4 ${
                    clientSigned && !stockAvailable
                      ? "border-amber-400/50 bg-amber-500/[0.1]"
                      : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 font-bold text-amber-300">
                      SINON · RUPTURE STOCK
                    </span>
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                  </div>
                  <h4 className="mt-2.5 text-sm font-bold text-white flex items-center gap-2">
                    <Package className="h-4 w-4 text-amber-300" />
                    Alerte &amp; Réappro 1-Clic
                  </h4>
                  <p className="mt-1 text-xs text-slate-300">
                    Notifie le Centre d&apos;Annonces + alerte Slack/Email. Confirmer la commande
                    incrémente automatiquement le stock.
                  </p>
                </motion.div>
              </div>

              {/* Bottom Live Client Portal Preview Strip */}
              <div className="mt-4 rounded-2xl border border-[#F6EBD7]/20 bg-[#0D1422] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6EBD7]/12 text-[#F6EBD7]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Statut affiché sur le Portail Client Public
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {!clientSigned
                        ? "Étape actuelle : Devis en attente de signature électronique"
                        : stockAvailable
                          ? "Étape actuelle : Matériaux validés · Démarrage travaux planifié"
                          : "Étape actuelle : Approvisionnement matériaux en cours chez fournisseur"}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-[#F6EBD7]">
                  /suivi/hmac-sha256
                  <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
