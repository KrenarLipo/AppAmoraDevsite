import { BlogTeaser } from "@/components/sections/blog-teaser";
import { BuilderSection } from "@/components/sections/builder";
import { CtaBand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { PricingSection } from "@/components/sections/pricing";
import { ServicesSection } from "@/components/sections/services";
import { FaqList, faqSchema } from "@/components/sections/faq";
import { StepsSection } from "@/components/sections/steps";
import { getDictionary, getLocale } from "@/i18n";
import { format } from "@/i18n/utils";
import { jsonLd } from "@/lib/metadata";
import { getSiteInfo } from "@/lib/settings";
import { priceValues } from "@/lib/settings/site-info";

// The business's structured data is in the locale layout, on every page.
export default async function HomePage() {
  const locale = await getLocale();
  const [t, info] = await Promise.all([getDictionary(locale), getSiteInfo()]);
  const values = priceValues(info, locale);
  const faq = t.homeFaq.items.map(({ q, a }) => ({ q, a: format(a, values) }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", ...faqSchema(faq) })} />
      <Hero />
      <ServicesSection />
      <BuilderSection />
      <StepsSection />
      <PricingSection />
      <section className="container-page flex flex-col gap-8 py-24">
        <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-[-0.03em]">{t.homeFaq.title}</h2>
        <FaqList items={faq} />
      </section>
      <BlogTeaser />
      <CtaBand />
    </>
  );
}
