import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { pillarCopy, ServicesSection } from "@/components/sections/services";
import { getDictionary, getLocale } from "@/i18n";
import { localePath } from "@/i18n/utils";
import { pillarPaths, pillars } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/services", title: t.seo.services.title, description: t.seo.services.description });
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  // The three main offers, then custom software, which has no main card.
  const entries = [
    ...pillars.map((slug) => ({ slug, path: pillarPaths[slug], service: pillarCopy(t, slug) })),
    { slug: "custom-software", path: "/services/custom-software", service: t.services.items["custom-software"] },
  ];

  return (
    <>
      <ServicesSection headingAs="h1" />
      <section className="container-page flex flex-col gap-10 pb-24">
        {entries.map(({ slug, path, service }) => (
          <div key={slug} className="flex max-w-3xl flex-col items-start gap-3">
            <h2 className="font-display text-2xl font-bold tracking-tight">{service.headline}</h2>
            <p className="text-lg leading-[1.75] text-muted">{service.indexIntro}</p>
            <Link
              href={localePath(locale, path)}
              className="border-b-2 border-ink pb-1 font-semibold transition-colors hover:border-amora hover:text-amora"
            >
              {t.services.learnMore}: {service.name} →
            </Link>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
