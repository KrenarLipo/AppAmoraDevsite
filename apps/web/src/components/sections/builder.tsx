import { ButtonLink } from "@/components/button-link";
import { getDictionary, getLocale } from "@/i18n";
import { format, localePath } from "@/i18n/utils";
import type { Locale } from "@/i18n/config";
import { templates, type TemplateId } from "@/lib/catalog";
import { landingPath } from "@/lib/landings";
import { SectionHeading } from "./section-heading";
import { TemplateCard } from "./template-card";

/** Dark section presenting the website builder: the six templates and its main features. */
export async function BuilderSection() {
  const locale = await getLocale();
  const t = await getDictionary(locale);

  return (
    <section id="templates" className="bg-ink text-paper">
      <div className="container-page flex flex-col gap-14 py-24">
        <SectionHeading
          tone="dark"
          eyebrow={t.builder.eyebrow}
          title={t.builder.title}
          body={t.builder.subtitle}
          action={
            <ButtonLink href={localePath(locale, "/templates")} variant="light">
              {t.builder.cta} →
            </ButtonLink>
          }
        />
        <TemplateGrid defaultBadge={t.builder.defaultBadge} names={t.templates} altPattern={t.builder.templateAlt} locale={locale} />
        <FeatureStrip features={t.builder.features} />
      </div>
    </section>
  );
}

export function TemplateGrid({
  names,
  defaultBadge,
  altPattern,
  headingAs,
  locale,
}: {
  names: Record<(typeof templates)[number]["id"], { name: string; description: string }>;
  defaultBadge: string;
  /** Image description, e.g. "{name} website template: {description}". */
  altPattern: string;
  /** Card titles: h2 when the grid sits under the page's h1. */
  headingAs?: "h2" | "h3";
  /** Cards link to the template's landing page in this language, when there is one. */
  locale: Locale;
}) {
  return (
    <div className="flex flex-wrap gap-5">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          name={names[template.id].name}
          description={names[template.id].description}
          alt={format(altPattern, names[template.id])}
          headingAs={headingAs}
          href={landingHref(template.id, locale)}
          defaultBadge={defaultBadge}
        />
      ))}
    </div>
  );
}

export function FeatureStrip({ features }: { features: { title: string; body: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-px overflow-hidden rounded-2xl border border-panel-line bg-panel-line">
      {features.map((feature) => (
        <li key={feature.title} className="flex flex-[1_1_220px] flex-col gap-2 bg-ink p-6">
          <span className="font-display text-lg font-semibold">{feature.title}</span>
          <span className="text-sm leading-normal text-mist">{feature.body}</span>
        </li>
      ))}
    </ul>
  );
}

function landingHref(template: TemplateId, locale: Locale): string | null {
  const path = landingPath(template, locale);
  return path && localePath(locale, path);
}
