import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { ServicesSection } from "@/components/sections/services";
import { getDictionary, getLocale } from "@/i18n";
import { localePath } from "@/i18n/utils";
import { serviceSlugs } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/services", title: t.seo.services.title, description: t.seo.services.description });
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const t = await getDictionary(locale);

  return (
    <>
      <ServicesSection headingAs="h1" />
      <section className="container-page flex flex-col gap-10 pb-24">
        {serviceSlugs.map((slug) => {
          const service = t.services.items[slug];
          return (
            <div key={slug} className="flex max-w-3xl flex-col items-start gap-3">
              <h2 className="font-display text-2xl font-bold tracking-tight">{service.headline}</h2>
              <p className="text-lg leading-[1.75] text-muted">{service.indexIntro}</p>
              <Link
                href={localePath(locale, `/services/${slug}`)}
                className="border-b-2 border-ink pb-1 font-semibold transition-colors hover:border-amora hover:text-amora"
              >
                {t.services.learnMore}: {service.name} →
              </Link>
            </div>
          );
        })}
      </section>
      <CtaBand />
    </>
  );
}
