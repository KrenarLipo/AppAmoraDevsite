import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, ContactFormFromQuery } from "@/components/contact-form";
import { MailIcon } from "@/components/icons";
import { getDictionary, getLocale } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getSiteInfo } from "@/lib/settings";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getDictionary(locale);
  return pageMetadata({ locale, path: "/contact", title: t.seo.contact.title, description: t.seo.contact.description });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const [t, info] = await Promise.all([getDictionary(locale), getSiteInfo()]);
  const formProps = { locale, labels: t.contact.form, interests: t.contact.interests };

  return (
    <section className="container-page pt-16 pb-24">
      <div className="flex flex-wrap gap-12 rounded-3xl border border-line bg-white p-8 md:p-12">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <p className="eyebrow text-amora">{t.contact.eyebrow}</p>
          <h1 className="font-display text-[clamp(2.25rem,5vw,3rem)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">
            {t.contact.title}
          </h1>
          <p className="text-lg text-muted">{t.contact.subtitle}</p>
          <dl className="mt-auto flex flex-col gap-4 pt-6">
            <div className="flex flex-col gap-1">
              <dt className="eyebrow flex items-center gap-2 text-muted">
                <MailIcon size={16} className="text-ink" /> {t.contact.emailLabel}
              </dt>
              <dd>
                <a href={`mailto:${info.contact.email}`} className={linkClass}>
                  {info.contact.email}
                </a>
              </dd>
            </div>
            {info.contact.phone && (
              <div className="flex flex-col gap-1">
                <dt className="eyebrow text-muted">{t.contact.phoneLabel}</dt>
                <dd>
                  <a href={`tel:${info.contact.phone.replace(/\s/g, "")}`} className={linkClass}>
                    {info.contact.phone}
                  </a>
                </dd>
              </div>
            )}
            <div className="flex flex-col gap-1">
              <dt className="eyebrow text-muted">{t.contact.areaLabel}</dt>
              <dd className="leading-relaxed text-muted">{t.contact.area}</dd>
            </div>
          </dl>
        </div>
        <div className="relative min-w-0 flex-[1_1_400px]">
          {/* The query string is only known in the browser, so the prerendered form starts without it. */}
          <Suspense fallback={<ContactForm {...formProps} />}>
            <ContactFormFromQuery {...formProps} />
          </Suspense>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-8">
        <h2 className="font-display text-3xl font-bold tracking-tight">{t.contact.nextTitle}</h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {t.contact.nextSteps.map((step, i) => (
            <li key={step} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6">
              <span className="font-mono text-sm font-medium text-amora">{String(i + 1).padStart(2, "0")}</span>
              <p className="leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const linkClass = "font-semibold text-ink underline decoration-amora decoration-2 underline-offset-4";
