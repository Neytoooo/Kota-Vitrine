import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://kota-vitrine.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "KOTA — L'ERP BTP Nouvelle Génération | Devis IA, Factur-X, Chantiers & Mobile",
  description:
    "Pilotez votre entreprise du bâtiment de la visite chantier à la facture encaissée. Devis IA Gemini depuis photo ou email, workflows collaboratifs, signature SHA-256 + OTP, PV de réception, Factur-X EN 16931 et application mobile terrain.",
  keywords: [
    "ERP BTP",
    "logiciel devis bâtiment",
    "devis IA BTP",
    "Factur-X EN 16931",
    "suivi de chantier",
    "signature électronique devis",
    "PV de réception électronique",
    "logiciel artisan BTP",
    "KOTA BTP",
  ],
  icons: {
    icon: "/brand/kota-symbol.png",
    apple: "/brand/kota-symbol.png",
  },
  openGraph: {
    title: "KOTA — Technology & Design | ERP BTP Nouvelle Génération",
    description:
      "Chiffrez 3× plus vite grâce à l'IA, automatisez vos chantiers par graphe collaboratif, facturez en Factur-X EN 16931 et connectez vos équipes terrain avec KOTA Mobile.",
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    images: [
      {
        url: "/screenshots/kota-web-login.png",
        width: 1440,
        height: 900,
        alt: "KOTA ERP BTP — Interface Web & Mobile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOTA — ERP BTP Nouvelle Génération",
    description:
      "Devis IA Gemini, Signature SHA-256 + OTP, Factur-X EN 16931, Workflows chantier & KOTA Mobile.",
    images: ["/screenshots/kota-web-login.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#060A10] text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
