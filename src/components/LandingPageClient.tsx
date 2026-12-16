"use client";

import { useState } from "react";
import InteractiveDotGrid from "@/components/InteractiveDotGrid";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductVideoTour from "@/components/ProductVideoTour";
import FeaturesExplorer from "@/components/FeaturesExplorer";
import WorkflowShowcase from "@/components/WorkflowShowcase";
import MobileAppSection from "@/components/MobileAppSection";
import RolesAndComplianceSection from "@/components/RolesAndComplianceSection";
import PricingAndFaq from "@/components/PricingAndFaq";
import Footer from "@/components/Footer";
import DemoModal from "@/components/DemoModal";

export default function LandingPageClient() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#060A10] text-slate-100 selection:bg-[#F6EBD7]/20 selection:text-[#F6EBD7]">
      <InteractiveDotGrid />
      <Navbar onOpenDemo={() => setDemoOpen(true)} />
      <main>
        <HeroSection onOpenDemo={() => setDemoOpen(true)} />
        <ProductVideoTour />
        <FeaturesExplorer />
        <WorkflowShowcase />
        <MobileAppSection />
        <RolesAndComplianceSection />
        <PricingAndFaq onOpenDemo={() => setDemoOpen(true)} />
      </main>
      <Footer />
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
