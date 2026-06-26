import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import BentoAccordion from "@/components/features/BentoAccordion";
import PricingMatrix from "@/components/pricing/PricingMatrix";
import SocialProof from "@/components/social/SocialProof";
import CTABanner from "@/components/layout/CTABanner";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main-content" role="main">
        {/* ── 1. Hero ── */}
        <HeroSection />

        {/* ── Section divider ── */}
        <div className="section-divider" />

        {/* ── 2. Social Proof — Logos + Stats ── */}
        <SocialProof />

        {/* ── Section divider ── */}
        <div className="section-divider" />

        {/* ── 3. Features Bento / Accordion ── */}
        <BentoAccordion />

        {/* ── Section divider ── */}
        <div className="section-divider" />

        {/* ── 4. Pricing Matrix ── */}
        <PricingMatrix />

        {/* ── Section divider ── */}
        <div className="section-divider" />

        {/* ── 5. CTA Banner ── */}
        <CTABanner />
      </main>

      <Footer />
    </>
  );
}
