import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { CheckIcon } from "@/components/icons";
import { FaqList, faqSchema } from "@/components/sections/faq";
import { serviceIcons } from "@/components/sections/services";
import { getDictionary, getLocale, type Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { format, localePath } from "@/i18n/utils";
import { getPost } from "@/lib/blog";
import { isServiceSlug, serviceBlogPosts, serviceSlugs } from "@/lib/catalog";
import { jsonLd, pageMetadata } from "@/lib/metadata";
import { areaServed, breadcrumbSchema, businessId } from "@/lib/schema";
import { getSiteInfo } from "@/lib/settings";
import { priceValues } from "@/lib/settings/site-info";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const locale = await getLocale();
  const service = (await getDictionary(locale)).services.items[slug];
  return pageMetadata({ locale, path: `/services/${slug}`, title: service.seoTitle, description: service.seoDescription });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { slug } = await params;
  if (!isServiceSlug(slug)) notFound();

  const locale = await getLocale();
  const [t, info, ...found] = await Promise.all([
    getDictionary(locale),
    getSiteInfo(),
    ...serviceBlogPosts[slug].map((post) => getPost(locale, post)),
  ]);
  // Posts with neither a version in this language nor an English one are skipped.
  const posts = found.filter((post) => post !== null);
  const service = t.services.items[slug];
  const Icon = serviceIcons[slug];
  const contactHref = localePath(locale, "/contact");
  const otherServices = serviceSlugs.filter((other) => other !== slug);

  const pageUrl = `${siteConfig.url}${localePath(locale, `/services/${slug}`)}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.seoTitle,
        serviceType: service.name,
        description: service.description,
        url: pageUrl,
        provider: { "@id": businessId },
        areaServed,
        availableLanguage: ["en", "it", "sq", "de", "fr"],
      },
      faqSchema(service.faq),
      breadcrumbSchema(locale, [
        { name: t.nav.services, path: "/services" },
        { name: service.name, path: `/services/${slug}` },
      ]),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <section className="container-page flex flex-wrap gap-14 pt-16 pb-24">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
          <Link href={localePath(locale, "/services")} className="eyebrow text-amora hover:underline">
            ← {t.nav.services}
          </Link>
          <span className="flex size-16 items-center justify-center rounded-2xl bg-ink text-paper">
            <Icon size={32} />
          </span>
          <p className="eyebrow text-muted">{service.name}</p>
          <h1 className="font-display text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.05] font-bold tracking-[-0.035em] text-balance">
            {service.headline}
          </h1>
          <p className="text-xl leading-relaxed text-ink">{service.summary}</p>
          <p className="text-[17px] leading-[1.75] text-muted">{service.description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href={contactHref}>{t.services.bookCall}</ButtonLink>
          </div>
        </div>
        <aside className="flex-[1_1_360px] self-start rounded-[18px] bg-ink p-8 text-paper">
          <h2 className="eyebrow mb-6 text-amora-bright">{t.services.whatYouGet}</h2>
          <ul className="flex flex-col gap-4">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3 leading-snug">
                <CheckIcon size={20} className="mt-0.5 shrink-0 text-amora-bright" />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="container-page pb-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight">{t.services.forWhom}</h2>
          <p className="text-lg leading-[1.75] text-muted">{service.audience}</p>
        </div>
      </section>

      <section className="container-page pb-24">
        <h2 className="mb-8 font-display text-3xl font-bold tracking-tight">{t.services.howItWorks}</h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6">
              <span className="font-mono text-sm font-medium text-amora">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pb-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight">{t.services.timelineTitle}</h2>
          <p className="text-lg leading-[1.75] text-muted">{service.timeline}</p>
        </div>
      </section>

      <section className="container-page pb-24">
        <h2 className="mb-3 font-display text-3xl font-bold tracking-tight">{t.services.examplesTitle}</h2>
        <p className="mb-8 text-muted">{t.services.examplesIntro}</p>
        <div className="grid gap-5 md:grid-cols-3">
          {service.examples.map((example) => (
            <article key={example.title} className="flex flex-col gap-3 rounded-2xl bg-ink p-7 text-paper">
              <h3 className="font-display text-xl font-semibold tracking-tight">{example.title}</h3>
              <p className="leading-relaxed text-mist">{example.body}</p>
            </article>
          ))}
        </div>
      </section>

      {slug === "custom-software" && <ShopNote note={t.services.shopNote} locale={locale} />}

      <section className="container-page pb-24">
        <div className="flex max-w-3xl flex-col items-start gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight">{t.services.pricingTitle}</h2>
          <p className="text-lg leading-[1.75] text-muted">{format(service.pricing, priceValues(info, locale))}</p>
          <Link
            href={localePath(locale, "/pricing")}
            className="border-b-2 border-ink pb-1 font-semibold transition-colors hover:border-amora hover:text-amora"
          >
            {t.services.pricingLink} →
          </Link>
        </div>
      </section>

      <section className="container-page pb-24">
        <h2 className="mb-8 font-display text-3xl font-bold tracking-tight">{t.services.faqTitle}</h2>
        <FaqList items={service.faq} />
      </section>

      <section className="container-page pb-24">
        <h2 className="mb-8 font-display text-3xl font-bold tracking-tight">{t.services.relatedTitle}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {otherServices.map((other) => {
            const OtherIcon = serviceIcons[other];
            const item = t.services.items[other];
            return (
              <Link
                key={other}
                href={localePath(locale, `/services/${other}`)}
                className="group flex flex-col gap-3 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-ink text-paper">
                  <OtherIcon size={22} />
                </span>
                <span className="font-display text-xl font-semibold tracking-tight group-hover:text-amora">{item.name} →</span>
                <span className="leading-relaxed text-muted">{item.summary}</span>
              </Link>
            );
          })}
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={localePath(locale, `/blog/${post.slug}`)}
              className="group flex flex-col gap-3 rounded-2xl bg-sand p-6"
            >
              <span className="eyebrow text-amora">{t.services.fromBlog}</span>
              <span lang={post.locale} className="font-display text-xl font-semibold tracking-tight group-hover:text-amora">
                {post.title} →
              </span>
              <span lang={post.locale} className="leading-relaxed text-muted">
                {post.description}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pb-24">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-line bg-white p-10">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 className="font-display text-3xl font-bold tracking-tight">{t.services.ctaTitle}</h2>
            <p className="text-muted">{t.services.ctaBody}</p>
          </div>
          <ButtonLink href={contactHref} variant="dark">
            {t.services.ctaButton} →
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

/**
 * Custom software doesn't target online shops: this paragraph sends shop owners to the
 * shop page instead, so only that page competes for "dyqan online" / "online shop".
 */
function ShopNote({ note, locale }: { note: Dictionary["services"]["shopNote"]; locale: Locale }) {
  const [before, after] = note.text.split("{link}");
  return (
    <section className="container-page pb-24">
      <p className="max-w-3xl text-lg leading-[1.75] text-muted">
        {before}
        <Link href={localePath(locale, note.path)} className="font-semibold text-ink underline hover:text-amora">
          {note.anchor}
        </Link>
        {after}
      </p>
    </section>
  );
}
