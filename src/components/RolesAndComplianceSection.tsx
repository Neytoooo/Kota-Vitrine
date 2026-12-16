"use client";

import { useState } from "react";
import {
  ShieldCheck,
  FileCheck2,
  Scale,
  Users,
  Check,
  X,
  Eye,
  Pencil,
  Lock,
  ArrowRightLeft,
} from "lucide-react";
import { RBAC_ROLES, COMPARISON_ROWS } from "@/lib/kotaData";

export default function RolesAndComplianceSection() {
  const [selectedRoleId, setSelectedRoleId] = useState(RBAC_ROLES[0].id);
  const selectedRole = RBAC_ROLES.find((r) => r.id === selectedRoleId) || RBAC_ROLES[0];

  return (
    <section id="conformite" className="relative z-10 py-20 sm:py-28 px-4 space-y-24">
      {/* 1. CONFORMITÉ BTP & RÉFORME 2026 */}
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-emerald-300">
            <Scale className="h-3.5 w-3.5" />
            Conformité France &amp; BTP 2026
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Pensé pour le cadre légal{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-[#F6EBD7] bg-clip-text text-transparent">
              du bâtiment en France.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Facturation électronique 2026, TVA réduite rénovation, preuves de signature et
            comptabilité : KOTA sécurise votre conformité dès aujourd&apos;hui.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: <FileCheck2 className="h-5 w-5" />,
              tag: "Norme Européenne",
              title: "Factur-X EN 16931 Natif",
              desc: "PDF/A-3 embarquant le fichier XML factur-x.xml avec codes unités BTP UN/ECE (m², ml, m³, h, j) et score de conformité temps réel.",
            },
            {
              icon: <ShieldCheck className="h-5 w-5" />,
              tag: "Valeur Probante",
              title: "Signature SHA-256 + OTP",
              desc: "Empreinte cryptographique des devis et PV de réception, code OTP 6 chiffres par email, horodatage IP et incrustation PDF.",
            },
            {
              icon: <Scale className="h-5 w-5" />,
              tag: "Fiscalité BTP",
              title: "CERFA TVA & Export FEC",
              desc: "Ventilation multi-TVA (5,5%, 10%, 20%), attestations TVA réduite, assurance décennale, autoliquidation et journaux FEC / CSV.",
            },
            {
              icon: <Lock className="h-5 w-5" />,
              tag: "Isolation Totale",
              title: "Multi-Tenant RLS Strict",
              desc: "Base PostgreSQL cloisonnée par company_id (Row Level Security), whitelist administrateur et authentification sécurisée.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/[0.08] bg-[#0B101B]/90 p-6 flex flex-col justify-between hover:border-emerald-400/35 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. INTERACTIVE 6-ROLE RBAC & ORGANIGRAMME */}
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[32px] border border-white/[0.09] bg-[#0B101B]/90 p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F6EBD7]/20 bg-[#F6EBD7]/10 px-3 py-1 text-xs font-mono uppercase tracking-widest text-[#F6EBD7]">
                <Users className="h-3.5 w-3.5" />
                Organigramme Interactif &amp; 6 Rôles RBAC
              </span>
              <h3 className="mt-3 text-2xl sm:text-4xl font-extrabold text-white">
                Chaque métier accède à son périmètre exact.
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Protégez vos marges et votre trésorerie tout en donnant de l&apos;autonomie à vos
              conducteurs de travaux, métreurs et chefs de chantier.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Role Selector */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {RBAC_ROLES.map((role) => {
                const active = role.id === selectedRole.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRoleId(role.id)}
                    className={`rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer flex items-center justify-between ${
                      active
                        ? "border-[#F6EBD7]/40 bg-[#151E30] shadow-lg"
                        : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05]"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-white">{role.label}</p>
                      <p className="text-[11px] font-mono text-slate-400">{role.department}</p>
                    </div>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        active ? "bg-[#F6EBD7]" : "bg-white/15"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Selected Role Permission Card */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#070B12] p-6 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-300">
                  Pôle · {selectedRole.department}
                </span>
                <h4 className="mt-1 text-2xl font-bold text-white">{selectedRole.label}</h4>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {selectedRole.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  {
                    label: "CA global & Trésorerie entreprise",
                    state: selectedRole.permissions.financials ? "allowed" : "denied",
                  },
                  {
                    label: "Déboursé sec & Marges nettes",
                    state: selectedRole.permissions.margins ? "allowed" : "denied",
                  },
                  {
                    label: "Module Devis & Chiffrage IA",
                    state: selectedRole.permissions.devis,
                  },
                  {
                    label: "Factures, Situations & Factur-X",
                    state: selectedRole.permissions.factures,
                  },
                  {
                    label: "Chantiers, Planning, Kanban & Dépôt Photos",
                    state: selectedRole.permissions.chantiers ? "allowed" : "denied",
                  },
                  {
                    label: "Paramètres légaux, Abonnement & Whitelist",
                    state: selectedRole.permissions.admin ? "allowed" : "denied",
                  },
                ].map((perm) => (
                  <div
                    key={perm.label}
                    className="rounded-2xl border border-white/[0.07] bg-[#0F1623] p-3.5 flex items-center justify-between gap-3"
                  >
                    <span className="text-xs font-medium text-slate-200">{perm.label}</span>
                    {perm.state === "allowed" || perm.state === "edit" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 whitespace-nowrap">
                        {perm.state === "edit" ? (
                          <Pencil className="h-3 w-3" />
                        ) : (
                          <Check className="h-3 w-3" />
                        )}
                        {perm.state === "edit" ? "Édition" : "Autorisé"}
                      </span>
                    ) : perm.state === "read" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-bold text-sky-300 whitespace-nowrap">
                        <Eye className="h-3 w-3" />
                        Lecture
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-slate-500 whitespace-nowrap">
                        <X className="h-3 w-3" />
                        Masqué
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. COMPARATEUR AVANT / APRÈS KOTA */}
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-slate-300">
            <ArrowRightLeft className="h-3.5 w-3.5 text-[#F6EBD7]" />
            Pourquoi migrer vers KOTA ?
          </span>
          <h3 className="mt-4 text-2xl sm:text-4xl font-extrabold text-white">
            L&apos;alternative moderne aux tableurs Excel et aux ERP vieillissants.
          </h3>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0B101B]/90">
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/[0.08] bg-[#111827]/90 px-6 py-4 text-xs font-mono uppercase tracking-wider">
            <div className="md:col-span-3 text-slate-400">Enjeu BTP</div>
            <div className="md:col-span-4 text-rose-300/90 mt-1 md:mt-0">
              Excel / Logiciels anciens
            </div>
            <div className="md:col-span-5 text-[#F6EBD7] mt-1 md:mt-0">
              Avec KOTA (Web + Mobile)
            </div>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-4.5 items-center hover:bg-white/[0.02] transition-colors"
              >
                <div className="md:col-span-3 text-sm font-bold text-white">{row.criterion}</div>
                <div className="md:col-span-4 flex items-start gap-2 text-xs text-slate-400">
                  <X className="h-4 w-4 text-rose-400/80 flex-shrink-0 mt-0.5" />
                  <span>{row.legacy}</span>
                </div>
                <div className="md:col-span-5 flex items-start gap-2 text-xs text-slate-100 font-medium">
                  <Check className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{row.kota}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
