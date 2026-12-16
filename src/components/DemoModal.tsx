"use client";

import { useState } from "react";
import { X, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { KOTA_SIGNUP_URL } from "@/lib/kotaData";

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DemoModal({ open, onClose }: DemoModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("3 à 10 collaborateurs");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#0D1422] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Fermer"
          className="absolute right-4 top-4 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EBD7]/12 border border-[#F6EBD7]/25 px-3 py-1 text-[11px] font-mono uppercase text-[#F6EBD7]">
              <Sparkles className="h-3 w-3" />
              Démo Personnalisée BTP
            </span>
            <h3 id="demo-modal-title" className="mt-3 text-2xl font-extrabold text-white">
              Découvrez KOTA adapté à votre métier.
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
              En 20 minutes, nous testons ensemble le Devis IA sur l&apos;un de vos vrais chantiers,
              Factur-X 2026 et KOTA Mobile.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jean-Marc Dupont"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Entreprise BTP
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Dupont Rénovation SAS"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Email professionnel
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@entreprise-btp.fr"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Taille de votre équipe
                </label>
                <select
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#0B101B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                >
                  <option>Artisan Solo (1 à 2 personnes)</option>
                  <option>3 à 10 collaborateurs</option>
                  <option>11 à 50 collaborateurs</option>
                  <option>Plus de 50 collaborateurs</option>
                </select>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 hover:brightness-110 cursor-pointer"
              >
                Demander ma démonstration gratuite
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Demande enregistrée, {name} !</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Nous préparons votre démo KOTA pour <strong className="text-white">{company}</strong>{" "}
              ({teamSize}) et vous contactons très vite sur{" "}
              <span className="text-[#F6EBD7]">{email}</span>.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
              <a
                href={KOTA_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F6EBD7] px-5 py-2.5 text-xs font-bold text-[#060A10]"
              >
                Tester KOTA dès maintenant (14j gratuits)
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
