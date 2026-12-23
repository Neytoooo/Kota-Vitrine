"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  FileCheck2,
  FileSpreadsheet,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  FAQ_ITEMS,
  KOTA_SIGNUP_URL,
  PRICING_PLANS,
} from "@/lib/kotaData";

interface PricingAndFaqProps {
  onOpenDemo: () => void;
}

const TRUST_ITEMS = [
  {
    icon: FileCheck2,
    title: "Factur-X EN 16931",
    description: "PDF lisible + XML structuré prêt pour la réforme 2026.",
  },
  {
    icon: ShieldCheck,
    title: "Signature SHA-256 + OTP",
    description: "Devis et PV de réception signés avec preuve horodatée.",
  },
  {
    icon: Users,
    title: "6 rôles d'accès",
    description: "Droits séparés du dirigeant au chef de chantier.",
  },
  {
    icon: FileSpreadsheet,
    title: "Exports FEC & CSV",
    description: "Écritures prêtes à transmettre à votre comptable.",
  },
];

export default function PricingAndFaq({ onOpenDemo }: PricingAndFaqProps) {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative z-10">
      {/* Compact Compliance & Trust Strip */}
      <section className="border-t border-white/[0.06] bg-[#080D16] py-14 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0F17] text-[#F6EBD7]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="tarifs"
        className="border-t border-white/[0.06] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#F6EBD7]">
                Tarifs transparents
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Un abonnement clair, sans engagement.
              </h2>
              <p className="mt-3 text-base text-slate-300">
                14 jours d&apos;essai gratuit sans carte bancaire sur toutes les
                formules.
              </p>
            </div>

            <div className="inline-flex items-center rounded-xl border border-white/10 bg-[#0B0F17] p-1 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                aria-pressed={!annual}
                className={`min-h-[44px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  !annual
                    ? "bg-[#F6EBD7] text-[#060A10]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Mensuel
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                aria-pressed={annual}
                className={`min-h-[44px] inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  annual
                    ? "bg-[#F6EBD7] text-[#060A10]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <span>Annuel</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                    annual
                      ? "bg-[#060A10]/15 text-[#060A10]"
                      : "bg-[#F6EBD7]/15 text-[#F6EBD7]"
                  }`}
                >
                  -20 %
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
                  className={`flex flex-col rounded-2xl border p-7 ${
                    plan.highlighted
                      ? "border-[#F6EBD7]/40 bg-[#0F1623]"
                      : "border-white/10 bg-[#0B0F17]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    {plan.highlighted && (
                      <span className="rounded-full bg-[#F6EBD7]/15 px-3 py-1 text-xs font-semibold text-[#F6EBD7]">
                        Recommandé
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{plan.audience}</p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-white/[0.08] pb-6">
                    <span className="text-4xl font-extrabold tracking-tight text-white">
                      {price} €
                    </span>
                    <span className="text-sm text-slate-400">HT / mois</span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F6EBD7]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={KOTA_SIGNUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 min-h-[48px] inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      plan.highlighted
                        ? "bg-indigo-600 text-white hover:bg-indigo-500"
                        : "border border-white/15 bg-white/[0.04] text-white hover:border-[#F6EBD7]/40 hover:bg-white/[0.08]"
                    }`}
                  >
                    {plan.ctaLabel}
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="border-t border-white/[0.06] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#F6EBD7]">
              Questions fréquentes
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              L&apos;essentiel avant de démarrer.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-white transition-colors hover:text-[#F6EBD7] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#F6EBD7]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm sm:text-base leading-relaxed text-slate-300">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Testez KOTA sur votre prochain devis.
          </h2>
          <p className="mt-4 text-base text-slate-300 max-w-xl mx-auto">
            Créez votre espace gratuit en 2 minutes ou réservez une
            démonstration personnalisée de 20 minutes.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={KOTA_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Démarrer l&apos;essai gratuit (14 jours)
            </a>
            <button
              type="button"
              onClick={onOpenDemo}
              className="min-h-[48px] inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#0B0F17] px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-[#F6EBD7]/40 hover:bg-[#111827] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Réserver une démo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
