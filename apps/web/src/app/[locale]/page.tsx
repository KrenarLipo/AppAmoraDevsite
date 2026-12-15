import { BlogTeaser } from "@/components/sections/blog-teaser";
import { BuilderSection } from "@/components/sections/builder";
import { CtaBand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { PricingSection } from "@/components/sections/pricing";
import { ServicesSection } from "@/components/sections/services";
import { StepsSection } from "@/components/sections/steps";

// The business's structured data is in the locale layout, on every page.
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <BuilderSection />
      <StepsSection />
      <PricingSection />
      <BlogTeaser />
      <CtaBand />
    </>
  );
}
