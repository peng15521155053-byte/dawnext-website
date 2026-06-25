"use client";

import { MotionConfig } from "framer-motion";
import { AudienceSection } from "./AudienceSection";
import { CasesSection } from "./CasesSection";
import { CtaSection } from "./CtaSection";
import { DisciplinesSection } from "./DisciplinesSection";
import { HeroSection } from "./HeroSection";
import { ProcessSection } from "./ProcessSection";
import { ServicesSection } from "./ServicesSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { TrustSection } from "./TrustSection";

export function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-white">
        <SiteHeader />
        <main>
          <HeroSection />
          <TrustSection />
          <ServicesSection />
          <AudienceSection />
          <DisciplinesSection />
          <ProcessSection />
          <CasesSection />
          <CtaSection />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
