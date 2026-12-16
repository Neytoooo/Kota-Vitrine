"use client";

import { useState } from "react";
import {
  Check,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Calculator,
  ShieldCheck,
  CreditCard,
  Clock,
} from "lucide-react";
import { PRICING_PLANS, FAQ_ITEMS, KOTA_SIGNUP_URL } from "@/lib/kotaData";

interface PricingAndFaqProps {
  onOpenDemo: () => void;
}

export default function PricingAndFaq({ onOpenDemo }: PricingAndFaqProps) {
  const [annual, setAnnual] = useState(true);
  const [quotesPerMonth, setQuotesPerMonth] = useState(18);
  const [activeSites, setActiveSites] = useState(6);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Conservative time-saved estimate: ~35 min saved per AI quote + ~1.5h/month per active site (photos, client calls, invoicing)
  const hoursSavedPerMonth = Math.round((quotesPerMonth * 35) / 60 + activeSites * 1.5);
  const estimatedValueEur = hoursSavedPerMonth * 65;

  return (
    <div className="relative z-10">
      {/* ROI CALCULATOR */}
      <section className="py-12 px-4">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-[#F6EBD7]/20 bg-gradient-to-br from-[#121A2A]/95 via-[#0B101B]/95 to-[#0D1322]/95 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F6EBD7]/25 bg-[#F6EBD7]/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-[#F6EBD7]">
                <Calculator className="h-3.5 w-3.5" />
                Simulateur de Gain de Temps
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Combien d&apos;heures de bureau KOTA vous libère chaque mois ?
              </h3>

              <div className="space-y-4 pt-1">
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
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#070B12] p-6 text-center space-y-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Temps administratif récupéré
                </p>
                <p className="mt-1 text-4xl font-black text-[#F6EBD7]">
                  ~{hoursSavedPerMonth} h{" "}
                  <span className="text-base font-medium text-slate-400">/ mois</span>
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] p-3">
                <p className="text-xs text-emerald-300 font-semibold">
                  Soit environ {estimatedValueEur.toLocaleString("fr-FR")} € / mois de temps
                  productif récupéré
                </p>
              </div>
              <p className="text-[11px] text-slate-500">
                Estimation basée sur 35 min gagnées par devis IA et 1h30 de coordination par
                chantier (taux horaire 65 € HT).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="tarifs" className="py-20 sm:py-28 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-indigo-300">
              <CreditCard className="h-3.5 w-3.5" />
              Tarifs Transparents · Sans Engagement
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Un tarif clair qui s&apos;adapte{" "}
              <span className="bg-gradient-to-r from-[#FFF9EE] via-[#F6EBD7] to-[#C9A063] bg-clip-text text-transparent">
                à la taille de votre équipe.
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-400">
              Démarrez gratuitement pendant 14 jours sans carte bancaire. Paiement sécurisé Stripe,
              résiliable en 1 clic.
            </p>

            {/* Billing Cycle Switch */}
            <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0F1623] p-1">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  !annual ? "bg-white text-[#060A10]" : "text-slate-400 hover:text-white"
                }`}
              >
                Mensuel
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  annual ? "bg-[#F6EBD7] text-[#060A10]" : "text-slate-400 hover:text-white"
                }`}
              >
                Annuel
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  -20%
                </span>
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const price = annual ? plan.priceAnnual : plan.priceMonthly;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all ${
                    plan.highlighted
                      ? "kota-card-gold shadow-[0_24px_80px_rgba(99,102,241,0.18)] lg:-translate-y-2"
                      : "border border-white/[0.09] bg-[#0B101B]/90"
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-blue-600 px-3.5 py-1 text-[11px] font-bold text-white shadow-lg">
                      <Sparkles className="h-3 w-3 text-[#F6EBD7]" />
                      {plan.badge}
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10px] font-mono text-slate-300">
                        14j gratuits
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed min-h-[36px]">
                      {plan.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-black text-white">{price} €</span>
                      <span className="text-xs font-mono text-slate-400">HT / mois</span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#D5C6AC]">
                      {plan.maxUsers}
                      {annual ? " · Facturé annuellement" : " · Sans engagement"}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-200">
                          <Check className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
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
                      Essayer gratuitement 14 jours
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Paiement 100% sécurisé par Stripe
            </span>
            <span>·</span>
            <span>Import gratuit de vos fichiers Excel / CSV</span>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenDemo}
              className="text-[#F6EBD7] underline underline-offset-4 hover:text-white cursor-pointer"
            >
              Plus de 50 collaborateurs ? Demandez un déploiement dédié
            </button>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 sm:py-24 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D5C6AC]">
              Questions Fréquentes
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
              Tout savoir avant de lancer KOTA.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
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
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer hover:bg-white/[0.02]"
                  >
                    <span className="text-sm sm:text-base font-bold text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 flex-shrink-0 text-[#F6EBD7] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] pt-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION CTA BANNER */}
      <section className="py-16 sm:py-24 px-4">
        <div className="mx-auto max-w-6xl rounded-[36px] border border-[#F6EBD7]/25 bg-gradient-to-br from-indigo-950/75 via-[#0E1525] to-[#080C14] p-8 sm:p-14 text-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#F6EBD7]/15 blur-[100px]"
          />
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F6EBD7]/25 bg-[#F6EBD7]/10 px-4 py-1 text-xs font-mono uppercase tracking-widest text-[#F6EBD7]">
              Prêt à moderniser votre entreprise BTP ?
            </span>
            <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Créez votre espace KOTA en 2 minutes et chiffrez votre premier devis IA aujourd&apos;hui.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300">
              14 jours d&apos;essai gratuit complet · Sans carte bancaire · Catalogue BTP pré-rempli
              inclus · Application mobile synchronisée.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={KOTA_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-[#F6EBD7] px-8 py-4 text-sm font-black text-[#060A10] shadow-[0_12px_40px_rgba(246,235,215,0.28)] transition-all hover:brightness-105 active:scale-[0.98]"
              >
                Démarrer mes 14 jours gratuits
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-7 py-4 text-sm font-semibold text-white hover:bg-white/[0.12] cursor-pointer"
              >
                Demander une démo guidée
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
