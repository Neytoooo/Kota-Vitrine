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

  const renderAccessBadge = (level: "edit" | "read" | "none") => {
    if (level === "edit") {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
          <Pencil className="h-3 w-3" />
          Édition
        </span>
      );
    }
    if (level === "read") {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 border border-sky-500/30 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
          <Eye className="h-3 w-3" />
          Lecture
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] border border-white/10 px-2 py-0.5 text-[11px] text-slate-500">
        <X className="h-3 w-3" />
        Masqué
      </span>
    );
  };

  return (
    <section id="conformite" className="relative z-10 scroll-mt-20 py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 space-y-12">
        {/* LEFT-ALIGNED EDITORIAL HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end text-left">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-300">
              03 / Conformité 2026 &amp; Gouvernance
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
              Conforme au cadre légal BTP,{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-[#F6EBD7] bg-clip-text text-transparent">
                cloisonné par rôle métier.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-slate-400 leading-relaxed">
            Facturation électronique Factur-X EN 16931, preuves cryptographiques de signature,
            isolation PostgreSQL Multi-Tenant et contrôle d&apos;accès strict pour protéger vos
            marges.
          </p>
        </div>

        {/* 4-COLUMN ARCHITECTURAL COMPLIANCE STRIP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-3xl border border-white/[0.08] bg-[#0B101B]/85 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] overflow-hidden text-left">
          {[
            {
              icon: <FileCheck2 className="h-4 w-4" />,
              tag: "Norme Européenne",
              title: "Factur-X EN 16931",
              desc: "PDF/A-3 + factur-x.xml embarqué, unités UN/ECE BTP et score de conformité temps réel.",
            },
            {
              icon: <ShieldCheck className="h-4 w-4" />,
              tag: "Valeur Probante",
              title: "Signature SHA-256 + OTP",
              desc: "Empreinte canonique des devis & PV, code OTP 6 chiffres email et horodatage IP.",
            },
            {
              icon: <Scale className="h-4 w-4" />,
              tag: "Fiscalité BTP",
              title: "CERFA TVA & Export FEC",
              desc: "Ventilation multi-TVA (5,5 / 10 / 20 %), décennale, autoliquidation et journaux FEC.",
            },
            {
              icon: <Lock className="h-4 w-4" />,
              tag: "Isolation Totale",
              title: "Multi-Tenant RLS Strict",
              desc: "Données cloisonnées par company_id dans PostgreSQL et liste blanche administrateur.",
            },
          ].map((item) => (
            <div key={item.title} className="p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                  {item.icon}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  {item.tag}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-bold text-white">{item.title}</h3>
              <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ASYMMETRIC SPLIT: 6-ROLE RBAC (7 cols) + AVANT / AVEC KOTA (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: INTERACTIVE 6-ROLE RBAC MATRIX */}
          <div className="lg:col-span-7 rounded-3xl border border-white/[0.09] bg-[#0B101B]/90 p-6 sm:p-7 text-left space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F6EBD7]">
                  <Users className="h-3.5 w-3.5" />
                  Organigramme &amp; 6 Rôles RBAC
                </span>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Chaque collaborateur voit uniquement son périmètre.
                </h3>
              </div>
            </div>

            {/* Role Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {RBAC_ROLES.map((role) => {
                const active = role.id === selectedRole.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRoleId(role.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#F6EBD7]/40 bg-[#151F33] text-white"
                        : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                    }`}
                  >
                    <p className="text-xs font-bold leading-tight">{role.label}</p>
                    <p className="mt-0.5 text-[10px] font-mono text-slate-400">
                      {role.department}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Role Permissions Detail */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#070B12] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#D5C6AC]">
                    Pôle {selectedRole.department}
                  </span>
                  <h4 className="text-base font-bold text-white">{selectedRole.label}</h4>
                </div>
                <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-mono text-indigo-300">
                  Accès appliqué Web &amp; Mobile
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{selectedRole.summary}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/[0.06] text-xs">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <p className="text-[10px] text-slate-400 mb-1.5">CA &amp; Trésorerie</p>
                  {selectedRole.permissions.financials ? (
                    <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                      <Check className="h-3.5 w-3.5" /> Visible
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Lock className="h-3.5 w-3.5" /> Confidentiel
                    </span>
                  )}
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <p className="text-[10px] text-slate-400 mb-1.5">Marges &amp; Déboursés</p>
                  {selectedRole.permissions.margins ? (
                    <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                      <Check className="h-3.5 w-3.5" /> Visible
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Lock className="h-3.5 w-3.5" /> Masqué
                    </span>
                  )}
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <p className="text-[10px] text-slate-400 mb-1.5">Chantiers &amp; Photos</p>
                  <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                    <Check className="h-3.5 w-3.5" /> Actif
                  </span>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <p className="text-[10px] text-slate-400 mb-1.5">Devis &amp; Chiffrage</p>
                  {renderAccessBadge(selectedRole.permissions.devis)}
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <p className="text-[10px] text-slate-400 mb-1.5">Factures &amp; FEC</p>
                  {renderAccessBadge(selectedRole.permissions.factures)}
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <p className="text-[10px] text-slate-400 mb-1.5">Admin &amp; Abonnement</p>
                  {selectedRole.permissions.admin ? (
                    <span className="inline-flex items-center gap-1 text-[#F6EBD7] font-semibold">
                      <Check className="h-3.5 w-3.5" /> Complet
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <X className="h-3.5 w-3.5" /> Réservé
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: AVANT VS AVEC KOTA */}
          <div className="lg:col-span-5 rounded-3xl border border-white/[0.09] bg-[#0B101B]/90 p-6 sm:p-7 text-left space-y-4">
            <div className="border-b border-white/[0.08] pb-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-300">
                <ArrowRightLeft className="h-3.5 w-3.5" />
                Avant / Avec KOTA
              </span>
              <h3 className="mt-1 text-xl font-bold text-white">
                Pourquoi quitter Excel &amp; WhatsApp.
              </h3>
            </div>

            <div className="space-y-3">
              {COMPARISON_ROWS.slice(0, 5).map((row) => (
                <div
                  key={row.criterion}
                  className="rounded-2xl border border-white/[0.06] bg-[#070B12]/90 p-3.5 space-y-1.5"
                >
                  <p className="text-xs font-bold text-white">{row.criterion}</p>
                  <p className="text-[11px] text-slate-500 line-through decoration-rose-500/40">
                    {row.legacy}
                  </p>
                  <p className="text-[11px] text-emerald-300 font-medium flex items-start gap-1.5">
                    <Check className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
                    <span>{row.kota}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
