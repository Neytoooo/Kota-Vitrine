import Image from "next/image";
import { KOTA_APP_URL, KOTA_LOGIN_URL, KOTA_SIGNUP_URL } from "@/lib/kotaData";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#05080E]/95 pt-14 pb-10 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.07]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl border border-[#F6EBD7]/20 bg-white/[0.04] flex items-center justify-center p-1.5">
                <Image
                  src="/brand/kota-symbol.png"
                  alt="KOTA"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-lg font-black tracking-[0.22em] text-[#F6EBD7] leading-none">
                  KOTA
                </p>
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400 mt-1">
                  Technology &amp; Design
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              L&apos;ERP BTP nouvelle génération : Devis IA Gemini, Signature SHA-256 + OTP,
              Factur-X EN 16931, Workflows visuels collaboratifs et KOTA Mobile terrain.
            </p>
          </div>

          {/* Product */}
          <div className="md:col-span-2 space-y-2.5 text-xs">
            <p className="font-mono uppercase tracking-wider text-[#F6EBD7] font-semibold">
              Produit
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#demo-video" className="hover:text-white transition-colors">
                  Démo vidéo
                </a>
              </li>
              <li>
                <a href="#fonctionnalites" className="hover:text-white transition-colors">
                  12 Modules BTP
                </a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-white transition-colors">
                  Workflow &amp; Portail Client
                </a>
              </li>
              <li>
                <a href="#mobile" className="hover:text-white transition-colors">
                  KOTA Mobile
                </a>
              </li>
              <li>
                <a href="#tarifs" className="hover:text-white transition-colors">
                  Tarifs
                </a>
              </li>
            </ul>
          </div>

          {/* Access */}
          <div className="md:col-span-2 space-y-2.5 text-xs">
            <p className="font-mono uppercase tracking-wider text-[#F6EBD7] font-semibold">
              Accès SaaS
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href={KOTA_SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Essai gratuit 14 jours
                </a>
              </li>
              <li>
                <a
                  href={KOTA_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Connexion espace client
                </a>
              </li>
              <li>
                <a href="#conformite" className="hover:text-white transition-colors">
                  Conformité Factur-X 2026
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="font-mono uppercase tracking-wider text-[#F6EBD7] font-semibold">
              Conformité &amp; Légal
            </p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href={`${KOTA_APP_URL}/legal/mentions-legales`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Mentions légales
                </a>
              </li>
              <li>
                <a
                  href={`${KOTA_APP_URL}/legal/cgu`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Conditions Générales d&apos;Utilisation
                </a>
              </li>
              <li>
                <a
                  href={`${KOTA_APP_URL}/legal/confidentialite`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Politique de confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} KOTA — Technology &amp; Design. Tous droits réservés.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Factur-X EN 16931 · SHA-256 + OTP · Multi-Tenant RLS
          </p>
        </div>
      </div>
    </footer>
  );
}
