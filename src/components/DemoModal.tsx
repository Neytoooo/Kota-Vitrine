"use client";

import { useEffect, useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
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

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const closeModal = () => {
    setSubmitted(false);
    onClose();
  };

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
      onClick={closeModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#0D1422] p-6 sm:p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Fermer la fenêtre de démonstration"
          className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {!submitted ? (
          <>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#F6EBD7]">
              Démonstration 20 min
            </p>
            <h3
              id="demo-modal-title"
              className="mt-2 pr-10 text-2xl font-extrabold text-white"
            >
              Découvrez KOTA sur un de vos chantiers.
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Nous parcourons ensemble l&apos;éditeur de devis, le workflow
              chantier, Factur-X et KOTA Mobile.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    Nom complet
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jean-Marc Dupont"
                    className="min-h-[44px] w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-company"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    Entreprise BTP
                  </label>
                  <input
                    id="demo-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Dupont Rénovation SAS"
                    className="min-h-[44px] w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Email professionnel
                </label>
                <input
                  id="demo-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@entreprise-btp.fr"
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-team-size"
                  className="mb-1.5 block text-xs font-semibold text-slate-300"
                >
                  Taille de votre équipe
                </label>
                <select
                  id="demo-team-size"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#0B101B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-indigo-400"
                >
                  <option>Artisan Solo (1 à 2 personnes)</option>
                  <option>3 à 10 collaborateurs</option>
                  <option>11 à 50 collaborateurs</option>
                  <option>Plus de 50 collaborateurs</option>
                </select>
              </div>

              <button
                type="submit"
                className="min-h-[48px] flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                Demander ma démonstration gratuite
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              Demande enregistrée, {name}.
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Nous préparons votre démo KOTA pour{" "}
              <strong className="text-white">{company}</strong> ({teamSize}) et
              vous contactons rapidement sur{" "}
              <span className="text-[#F6EBD7]">{email}</span>.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
              <a
                href={KOTA_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#F6EBD7] px-5 py-2.5 text-xs font-bold text-[#060A10] hover:bg-[#e9dac0] transition-colors"
              >
                Tester KOTA dès maintenant (14 jours gratuits)
              </a>
              <button
                type="button"
                onClick={closeModal}
                className="min-h-[44px] rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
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
