import { CapacitySplit } from "./_components/CapacitySplit";
import { Challenges } from "./_components/Challenges";
import { Checklist } from "./_components/Checklist";
import { DemoVideo } from "./_components/DemoVideo";
import { Faq } from "./_components/Faq";
import { Features } from "./_components/Features";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { InstallCta } from "./_components/InstallCta";
import { Origin } from "./_components/Origin";
import { Pricing } from "./_components/Pricing";
import { Roadmap } from "./_components/Roadmap";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import { StatsBand } from "./_components/StatsBand";

export default function MarketingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <DemoVideo />
        <Challenges />
        <HowItWorks />
        <StatsBand />
        <Features />
        <CapacitySplit />
        <Checklist />
        {/* The design gates this section behind a showRoadmap prop; it ships on. */}
        <Roadmap />
        <Pricing />
        <Origin />
        <Faq />
        <InstallCta />
      </main>
      <SiteFooter />
    </>
  );
}
