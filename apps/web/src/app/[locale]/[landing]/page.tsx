import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { CheckIcon } from "@/components/icons";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList, faqSchema } from "@/components/sections/faq";
import { PricingSection } from "@/components/sections/pricing";
import { getDictionary, getLocale } from "@/i18n";
import { format, localePath } from "@/i18n/utils";
import { templates } from "@/lib/catalog";
import { findLanding, getLandingCopy, isLandingLocale, landingAlternates, landingLocales, landingPath } from "@/lib/landings";
import { jsonLd, pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { getSiteInfo } from "@/lib/settings";
import { priceValues } from "@/lib/settings/site-info";
import { trialPath } from "@/lib/site";

// One landing page per website template, e.g. /en/restaurant-website and /sq/faqe-interneti-per-restorant.

export function generateStaticParams() {
  return landingLocales.flatMap((locale) =>
    templates.map(({ id }) => ({ locale, landing: landingPath(id, locale)!.slice(1) })),
  );
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[landing]">): Promise<Metadata> {
  const { landing } = await params;
  const locale = await getLocale();
  const found = findLanding(landing);
  if (!found || found.locale !== locale) return {};
  const copy = getLandingCopy(found.locale).templates[found.template];
  return pageMetadata({
    locale,
    path: `/${copy.slug}`,
    title: copy.seoTitle,
    description: copy.seoDescription,
    alternatePaths: landingAlternates(found.template),
    imageTitle: copy.h1,
  });
}

export default async function LandingPage({ params }: PageProps<"/[locale]/[landing]">) {
  const { landing } = await params;
  const locale = await getLocale();
  const found = findLanding(landing);
  if (!found) notFound();
  // A slug from another language (e.g. after switching language): send to this language's page,
  // or to the English page for languages without landing pages.
  if (found.locale !== locale) {
    const target = isLandingLocale(locale) ? locale : "en";
    permanentRedirect(localePath(target, landingPath(found.template, target)!));
  }

  const { template } = found;
  const { labels, templates: pages } = getLandingCopy(found.locale);
  const copy = pages[template];
  const [t, info] = await Promise.all([getDictionary(locale), getSiteInfo()]);
  const name = t.templates[template].name;
  const faq = copy.faq.map(({ q, a }) => ({ q, a: format(a, priceValues(info, locale)) }));
  const startHref = localePath(locale, trialPath);
  const screens = (["desktop", "mobile"] as const).map((device) => ({
    device,
    src: `/templates/${template}/screen-${found.locale}-${device}.webp`,
    alt: format(labels.screenAlt, { template: name, device: labels[device] }),
    ...(device === "desktop" ? { width: 1280, height: 800 } : { width: 390, height: 844 }),
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      faqSchema(faq),
      breadcrumbSchema(locale, [
        { name: t.nav.templates, path: "/templates" },
        { name: copy.h1, path: `/${copy.slug}` },
      ]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <section className="container-page flex flex-wrap items-center gap-12 pt-16 pb-20">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          <Link href={localePath(locale, "/templates")} className="eyebrow text-amora hover:underline">
            ← {labels.eyebrow}
          </Link>
          <h1 className="font-display text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.05] font-bold tracking-[-0.035em] text-balance">
            {copy.h1}
          </h1>
          <p className="text-xl leading-relaxed text-muted">{copy.intro}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href={startHref}>{labels.startFree} →</ButtonLink>
            <ButtonLink href="#pricing" variant="outline">
              {labels.seePricing}
            </ButtonLink>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_480px]">
          <Image
            src={screens[0]!.src}
            alt={screens[0]!.alt}
            width={screens[0]!.width}
            height={screens[0]!.height}
            sizes="(min-width: 1024px) 600px, 100vw"
            priority
            className="h-auto w-full rounded-[18px] border border-line shadow-[0_30px_60px_-30px_rgba(14,17,22,0.35)]"
          />
        </div>
      </section>

      <section className="container-page pb-24">
        <h2 className="mb-8 font-display text-3xl font-bold tracking-tight">{labels.featuresTitle}</h2>
        <div className="flex flex-wrap items-start gap-10">
          <ul className="grid min-w-0 flex-[1_1_520px] gap-5 sm:grid-cols-2">
            {copy.features.map((feature) => (
              <li key={feature.title} className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <CheckIcon size={18} className="shrink-0 text-amora" />
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-muted">{feature.body}</p>
              </li>
            ))}
          </ul>
          <figure className="mx-auto flex w-[260px] shrink-0 flex-col gap-3">
            <Image
              src={screens[1]!.src}
              alt={screens[1]!.alt}
              width={screens[1]!.width}
              height={screens[1]!.height}
              sizes="260px"
              className="h-auto w-full rounded-[28px] border-[6px] border-ink"
            />
            <figcaption className="text-center text-sm text-muted">
              {name} · {labels.mobile}
            </figcaption>
          </figure>
        </div>
      </section>

      <PricingSection />

      <section className="container-page py-24">
        <h2 className="mb-8 font-display text-3xl font-bold tracking-tight">{labels.faqTitle}</h2>
        <FaqList items={faq} />
      </section>

      <section className="container-page pb-24">
        <h2 className="mb-6 font-display text-2xl font-bold tracking-tight">{labels.otherTemplates}</h2>
        <ul className="flex flex-wrap gap-3">
          {templates
            .filter(({ id }) => id !== template)
            .map(({ id }) => (
              <li key={id}>
                <Link
                  href={localePath(locale, landingPath(id, locale)!)}
                  className="flex min-h-11 items-center rounded-full border border-line-strong px-4 font-semibold transition-colors hover:border-ink"
                >
                  {pages[id].h1} →
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
