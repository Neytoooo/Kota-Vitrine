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
  title: "KOTA | Logiciel de gestion BTP : Devis, Chantiers, Factur-X et Mobile",
  description:
    "Pilotez votre entreprise du bâtiment du premier devis à la facture encaissée. Éditeur de devis avec aperçu PDF, workflow chantier, signature SHA-256 + OTP, Factur-X EN 16931 et application KOTA Mobile.",
  keywords: [
    "logiciel gestion BTP",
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
    title: "KOTA | Logiciel de gestion BTP : Devis, Chantiers et Factur-X",
    description:
      "Chiffrez avec aperçu PDF en direct, suivez chaque étape du chantier, facturez au format Factur-X EN 16931 et reliez vos équipes terrain avec KOTA Mobile.",
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    images: [
      {
        url: "/screenshots/kota-web-devis-editor.jpg",
        width: 1920,
        height: 1080,
        alt: "Éditeur de devis KOTA Web avec aperçu PDF en temps réel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOTA | Logiciel de gestion BTP : Devis, Chantiers et Factur-X",
    description:
      "Éditeur de devis PDF, workflow chantier, signature SHA-256 + OTP, Factur-X EN 16931 et KOTA Mobile.",
    images: ["/screenshots/kota-web-devis-editor.jpg"],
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
