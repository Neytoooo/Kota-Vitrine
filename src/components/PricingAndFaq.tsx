"use client";

import { useState, Fragment } from "react";
import {
  Check,
  Minus,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Calculator,
  ShieldCheck,
  Clock,
  Layers,
  Users,
} from "lucide-react";
import {
  PRICING_PLANS,
  PRICING_COMPARISON_GROUPS,
  FAQ_ITEMS,
  KOTA_SIGNUP_URL,
} from "@/lib/kotaData";

interface PricingAndFaqProps {
  onOpenDemo: () => void;
}

function renderCellValue(val: string | boolean, highlighted?: boolean) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center text-slate-600">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <span
      className={`text-xs font-semibold ${
        highlighted ? "text-[#F6EBD7]" : "text-slate-200"
      }`}
    >
      {val}
    </span>
  );
}

export default function PricingAndFaq({ onOpenDemo }: PricingAndFaqProps) {
  const [annual, setAnnual] = useState(true);
  const [quotesPerMonth, setQuotesPerMonth] = useState(18);
  const [activeSites, setActiveSites] = useState(6);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showMatrix, setShowMatrix] = useState(false);

  const hoursSavedPerMonth = Math.round((quotesPerMonth * 35) / 60 + activeSites * 1.5);
  const estimatedValueEur = hoursSavedPerMonth * 65;

  return (
    <div className="relative z-10">
      {/* PRICING SECTION — PLAN DE VENTE 3 NIVEAUX */}
      <section id="tarifs" className="scroll-mt-20 py-16 sm:py-24 border-t border-white/[0.06]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          {/* LEFT-ALIGNED HEADER + RIGHT-ALIGNED BILLING SWITCH */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="text-left max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-indigo-300">
                04 / Plan de vente · 3 niveaux
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
                3 formules claires qui évoluent{" "}
                <span className="bg-gradient-to-r from-[#FFF9EE] via-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
                  avec votre entreprise BTP.
                </span>
              </h2>
              <p className="mt-2.5 text-sm text-slate-400">
                14 jours d&apos;essai gratuit sans carte bancaire · Paiement Stripe sécurisé ·
                Changement de palier ou résiliation en 1 clic.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 rounded-2xl border border-white/10 bg-[#0B101B] p-1 self-start lg:self-end">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  !annual ? "bg-white text-[#060A10]" : "text-slate-400 hover:text-white"
                }`}
              >
                Mensuel
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  annual ? "bg-[#F6EBD7] text-[#060A10]" : "text-slate-400 hover:text-white"
                }`}
              >
                Annuel
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  -20%
                </span>
              </button>
            </div>
          </div>

          {/* 3-TIER CARDS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch text-left">
            {PRICING_PLANS.map((plan) => {
              const price = annual ? plan.priceAnnual : plan.priceMonthly;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all ${
                    plan.highlighted
                      ? "kota-card-gold shadow-[0_24px_80px_rgba(99,102,241,0.16)]"
                      : "border border-white/[0.09] bg-[#0B101B]/90"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-300">
                        {plan.level}
                      </span>
                      {plan.badge ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-blue-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                          <Sparkles className="h-3 w-3 text-[#F6EBD7]" />
                          {plan.badge}
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono text-slate-300">
                          14j gratuits
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-2xl font-extrabold text-white">{plan.name}</h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                      <Users className="h-3.5 w-3.5 text-[#D5C6AC]" />
                      {plan.targetAudience}
                    </p>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed min-h-[36px]">
                      {plan.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-black text-white">{price} €</span>
                      <span className="text-xs font-mono text-slate-400">HT / mois</span>
                      {annual && (
                        <span className="ml-auto rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                          -{plan.annualSavingsEur} €/an
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#D5C6AC]">
                      {plan.maxUsers}
                      {annual ? " · Facturé annuellement" : " · Sans engagement"}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-200">
                          <Check className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-3">
                    <a
                      href={KOTA_SIGNUP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition-all ${
                        plan.highlighted
                          ? "bg-gradient-to-r from-indigo-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:brightness-110"
                          : "border border-white/15 bg-white/[0.05] text-white hover:border-[#F6EBD7]/40 hover:bg-white/[0.1]"
                      }`}
                    >
                      {plan.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TRUST BAR + COLLAPSIBLE COMPARISON MATRIX */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B101B]/80 px-5 py-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Paiement Stripe sécurisé
              </span>
              <span>·</span>
              <span>Import Excel / CSV gratuit</span>
              <span>·</span>
              <button
                type="button"
                onClick={onOpenDemo}
                className="text-[#F6EBD7] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                +50 collaborateurs ? Déploiement sur mesure
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowMatrix((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#F6EBD7]/25 bg-[#F6EBD7]/10 px-4 py-2 text-xs font-semibold text-[#F6EBD7] hover:bg-[#F6EBD7]/15 cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5" />
              {showMatrix ? "Masquer le comparatif détaillé" : "Comparer les 3 offres ligne par ligne"}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  showMatrix ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {showMatrix && (
            <div className="mt-4 rounded-3xl border border-white/[0.09] bg-[#0B101B]/95 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-[#0F1623]/90 text-xs">
                      <th className="py-4 px-6 font-mono uppercase tracking-wider text-slate-400 w-[46%]">
                        Fonctionnalités &amp; Services
                      </th>
                      <th className="py-4 px-4 text-center font-bold text-white w-[18%]">
                        Artisan Solo
                        <span className="block text-[11px] font-mono font-normal text-slate-400 mt-0.5">
                          {annual ? "31 €" : "39 €"} HT/mois
                        </span>
                      </th>
                      <th className="py-4 px-4 text-center font-bold text-[#F6EBD7] bg-[#F6EBD7]/[0.05] w-[18%]">
                        PME BTP
                        <span className="block text-[11px] font-mono font-normal text-[#D5C6AC] mt-0.5">
                          {annual ? "63 €" : "79 €"} HT/mois
                        </span>
                      </th>
                      <th className="py-4 px-4 text-center font-bold text-white w-[18%]">
                        Entreprise
                        <span className="block text-[11px] font-mono font-normal text-slate-400 mt-0.5">
                          {annual ? "119 €" : "149 €"} HT/mois
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING_COMPARISON_GROUPS.map((group) => (
                      <Fragment key={group.category}>
                        <tr className="border-t border-white/[0.08] bg-white/[0.025]">
                          <td
                            colSpan={4}
                            className="py-2.5 px-6 text-[11px] font-mono font-semibold uppercase tracking-widest text-indigo-300"
                          >
                            {group.category}
                          </td>
                        </tr>
                        {group.rows.map((row) => (
                          <tr
                            key={row.label}
                            className="border-t border-white/[0.05] hover:bg-white/[0.02] transition-colors"
                          >
                            <td className="py-3.5 px-6 text-xs sm:text-[13px] text-slate-200">
                              {row.label}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              {renderCellValue(row.artisan)}
                            </td>
                            <td className="py-3.5 px-4 text-center bg-[#F6EBD7]/[0.03]">
                              {renderCellValue(row.pme, true)}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              {renderCellValue(row.entreprise)}
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SPLIT SECTION: ROI SIMULATOR (5 cols left) + FAQ (7 cols right) */}
      <section id="faq" className="scroll-mt-20 py-16 sm:py-24 border-t border-white/[0.06]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT: ROI CALCULATOR */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl border border-[#F6EBD7]/20 bg-gradient-to-br from-[#121A2A]/95 via-[#0B101B]/95 to-[#0D1322]/95 p-6 sm:p-8 text-left space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#F6EBD7]">
                  <Calculator className="h-3.5 w-3.5" />
                  Simulateur ROI
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-white leading-snug">
                  Estimez vos heures de bureau libérées chaque mois.
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-300">Devis rédigés par mois</span>
                    <span className="font-mono text-[#F6EBD7]">{quotesPerMonth} devis / mois</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={60}
                    value={quotesPerMonth}
                    onChange={(e) => setQuotesPerMonth(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-300">Chantiers actifs simultanés</span>
                    <span className="font-mono text-[#F6EBD7]">{activeSites} chantiers</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={activeSites}
                    onChange={(e) => setActiveSites(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#070B12] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Temps récupéré
                  </span>
                  <Clock className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="text-4xl font-black text-[#F6EBD7]">
                  ~{hoursSavedPerMonth} h{" "}
                  <span className="text-sm font-medium text-slate-400">/ mois</span>
                </p>
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-2">
                  <p className="text-xs text-emerald-300 font-semibold">
                    ≈ {estimatedValueEur.toLocaleString("fr-FR")} € / mois de temps productif
                    récupéré
                  </p>
                </div>
                <p className="text-[11px] text-slate-500">
                  Base prudente : 35 min gagnées/devis IA + 1h30/chantier (65 € HT/h).
                </p>
              </div>
            </div>

            {/* RIGHT: FAQ ACCORDION */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D5C6AC]">
                  05 / Questions Fréquentes
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
                  Tout savoir avant de lancer KOTA.
                </h2>
              </div>

              <div className="space-y-3">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-2xl border border-white/[0.08] bg-[#0B101B]/90 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-white/[0.02]"
                      >
                        <span className="text-sm sm:text-[15px] font-bold text-white">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 flex-shrink-0 text-[#F6EBD7] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] pt-3.5">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FINAL HORIZONTAL CONVERSION BANNER (LEFT COPY / RIGHT CTAS) */}
          <div className="mt-16 rounded-3xl border border-[#F6EBD7]/25 bg-gradient-to-r from-indigo-950/75 via-[#0E1525] to-[#080C14] p-7 sm:p-10 relative overflow-hidden">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-left">
              <div className="max-w-2xl">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#F6EBD7]">
                  Déploiement immédiat · Sans carte bancaire
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Créez votre espace KOTA en 2 minutes et chiffrez votre premier devis IA.
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-300">
                  14 jours d&apos;essai complet · Catalogue BTP pré-rempli · KOTA Mobile synchronisé.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
                <a
                  href={KOTA_SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F6EBD7] px-6 py-3.5 text-sm font-black text-[#060A10] shadow-[0_12px_36px_rgba(246,235,215,0.25)] transition-all hover:brightness-105 active:scale-[0.98]"
                >
                  Démarrer gratuitement
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/[0.12] cursor-pointer"
                >
                  Demander une démo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
