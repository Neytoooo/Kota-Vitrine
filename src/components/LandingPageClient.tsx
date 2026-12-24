"use client";

import { useState } from "react";
import InteractiveDotGrid from "@/components/InteractiveDotGrid";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesExplorer from "@/components/FeaturesExplorer";
import CompetitorComparison from "@/components/CompetitorComparison";
import AppScreenshotsGallery from "@/components/AppScreenshotsGallery";
import PricingAndFaq from "@/components/PricingAndFaq";
import Footer from "@/components/Footer";
import DemoModal from "@/components/DemoModal";

export default function LandingPageClient() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen bg-[#060A10] text-slate-100 selection:bg-[#F6EBD7]/20 selection:text-[#F6EBD7]">
      <InteractiveDotGrid />
      <Navbar onOpenDemo={() => setDemoOpen(true)} />
      <main>
        <HeroSection
          onOpenDemo={() => setDemoOpen(true)}
          onOpenLightbox={setLightboxId}
        />
        <FeaturesExplorer onOpenLightbox={setLightboxId} />
        <CompetitorComparison />
        <AppScreenshotsGallery
          lightboxId={lightboxId}
          onOpenLightbox={setLightboxId}
          onCloseLightbox={() => setLightboxId(null)}
        />
        <PricingAndFaq onOpenDemo={() => setDemoOpen(true)} />
      </main>
      <Footer />
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
