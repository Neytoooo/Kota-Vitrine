"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { KOTA_LOGIN_URL, KOTA_SIGNUP_URL } from "@/lib/kotaData";

interface NavbarProps {
  onOpenDemo: () => void;
}

const NAV_LINKS = [
  { label: "Fonctionnement", href: "#fonctionnement" },
  { label: "Comparatif", href: "#comparatif" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Questions", href: "#faq" },
];

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#060A10]/92 border-b border-white/[0.08] backdrop-blur-md"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex h-16 items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F6EBD7]/20 bg-[#0F1623] p-1.5">
              <Image
                src="/brand/kota-symbol.png"
                alt="KOTA"
                width={24}
                height={24}
                className="object-contain"
                priority
              />
            </div>
            <span className="text-sm font-black tracking-[0.22em] uppercase text-[#F6EBD7]">
              KOTA
            </span>
          </a>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={KOTA_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Connexion
            </a>
            <button
              type="button"
              onClick={onOpenDemo}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Démo
            </button>
            <a
              href={KOTA_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              Essai gratuit
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            className="md:hidden flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-200 hover:bg-white/[0.08] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-white/[0.08] bg-[#060A10] pb-5 pt-3 space-y-3">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] flex items-center rounded-xl px-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-white/[0.08] pt-3">
              <a
                href={KOTA_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white"
              >
                Essai gratuit 14 jours
              </a>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDemo();
                  }}
                  className="min-h-[44px] rounded-xl border border-white/12 bg-white/[0.04] text-sm font-medium text-slate-200 cursor-pointer"
                >
                  Demander une démo
                </button>
                <a
                  href={KOTA_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-sm font-medium text-slate-300"
                >
                  Connexion
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
