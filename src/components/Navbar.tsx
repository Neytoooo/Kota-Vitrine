"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { KOTA_LOGIN_URL, KOTA_SIGNUP_URL } from "@/lib/kotaData";

interface NavbarProps {
  onOpenDemo: () => void;
}

const NAV_LINKS = [
  { label: "Modules", href: "#fonctionnalites" },
  { label: "Web & Mobile", href: "#ecrans" },
  { label: "Conformité & RBAC", href: "#conformite" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060A10]/90 border-b border-white/[0.08] backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
          : "bg-[#060A10]/55 border-b border-white/[0.04] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Left: Brand + Inline Navigation */}
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative h-9 w-9 flex-shrink-0 rounded-xl bg-white/[0.04] border border-[#F6EBD7]/20 flex items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/brand/kota-symbol.png"
                  alt="Symbole KOTA"
                  width={26}
                  height={26}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-[0.22em] uppercase bg-gradient-to-r from-white via-[#F6EBD7] to-[#D5C6AC] bg-clip-text text-transparent leading-none">
                  KOTA
                </span>
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-slate-400 mt-1 leading-none">
                  ERP BTP · Web &amp; Mobile
                </span>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-1 border-l border-white/[0.08] pl-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={KOTA_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
            >
              Connexion
            </a>
            <button
              type="button"
              onClick={onOpenDemo}
              className="rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-[#F6EBD7]/35 hover:bg-white/[0.08] cursor-pointer"
            >
              Demander une démo
            </button>
            <a
              href={KOTA_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 via-blue-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F6EBD7]" />
              Essai gratuit 14j
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menu de navigation"
            className="lg:hidden rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="pb-4 pt-2 border-t border-white/[0.08] lg:hidden">
            <div className="flex flex-col gap-1 mb-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 pt-3">
              <a
                href={KOTA_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Démarrer l&apos;essai gratuit (14 jours)
                <ArrowRight className="h-4 w-4" />
              </a>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDemo();
                  }}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200"
                >
                  Réserver une démo
                </button>
                <a
                  href={KOTA_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300"
                >
                  Se connecter
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
