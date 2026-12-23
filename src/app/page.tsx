import LandingPageClient from "@/components/LandingPageClient";
import { FAQ_ITEMS, PRICING_PLANS } from "@/lib/kotaData";

export default function HomePage() {
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "KOTA ERP BTP",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    inLanguage: "fr-FR",
    description:
      "Logiciel de gestion BTP pour artisans et PME du bâtiment : éditeur de devis avec aperçu PDF, workflow de chantier, signature électronique SHA-256 + OTP, Factur-X EN 16931 et application KOTA Mobile.",
    offers: PRICING_PLANS.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.audience,
      price: plan.priceMonthly,
      priceCurrency: "EUR",
      billingIncrement: "P1M",
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingPageClient />
    </>
  );
}
