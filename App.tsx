import React from 'react';
import { Navigation } from './components/Navigation';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './sections/HeroSection';
import { CredibilityMetricsSection } from './sections/CredibilityMetricsSection';
import { FounderSection } from './sections/FounderSection';
import { CoreServicesSection } from './sections/CoreServicesSection';
import { DubaiStrategySection } from './sections/DubaiStrategySection';
import { SearchEraSection } from './sections/SearchEraSection';
import { PerformanceMarketingSection } from './sections/PerformanceMarketingSection';
import { RealResultsSection } from './sections/RealResultsSection';
import { GrowthMethodologySection } from './sections/GrowthMethodologySection';
import { WhyPixietoolsSection } from './sections/WhyPixietoolsSection';
import { InsightsSection } from './sections/InsightsSection';
import { DubaiLeadForm } from './sections/DubaiLeadForm';
import { FooterSection } from './sections/FooterSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#08090B] text-[#F5F5F3] font-sans selection:bg-[#C8A96B] selection:text-[#08090B] relative">
      {/* Fixed Premium Header Navigation */}
      <Navigation />

      {/* Main Content Body */}
      <main id="main-content" className="relative z-10">
        {/* Section 01 — Cinematic Hero with Interactive 3D Canvas */}
        <HeroSection />

        {/* Section 02 — Credibility Metrics (4 metrics) */}
        <CredibilityMetricsSection />

        {/* Section 03 — Founder Profile (Yogesh Panwar) */}
        <FounderSection />

        {/* Section 04 — Core Services (5 alternating editorial layouts) */}
        <CoreServicesSection />

        {/* Section 05 — Dubai & UAE Search Strategy (9 industries) */}
        <DubaiStrategySection />

        {/* Section 06 — SEO, AEO & GEO (Three-part visual connected by data-flow) */}
        <SearchEraSection />

        {/* Section 07 — Performance Marketing (Split layout with realistic ad dashboard) */}
        <PerformanceMarketingSection />

        {/* Section 08 — Real Results & Case Studies (Filterable tabs) */}
        <RealResultsSection />

        {/* Section 09 — Growth Methodology (5 steps horizontal / vertical) */}
        <GrowthMethodologySection />

        {/* Section 10 — Why Pixietools (4 editorial blocks) */}
        <WhyPixietoolsSection />

        {/* Section 11 — Insights (8 editorial articles) */}
        <InsightsSection />

        {/* Section 12 — Consultation & Lead Form (AED budget dropdown & validation) */}
        <DubaiLeadForm />

        {/* Section 13 — Minimalist Dark Footer */}
        <FooterSection />
      </main>

      {/* Floating Persistent WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
