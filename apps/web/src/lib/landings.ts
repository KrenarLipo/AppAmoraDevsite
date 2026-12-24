// Landing pages for the website templates (/en/restaurant-website, /sq/faqe-interneti-per-restorant…).
// Each language has its own address for every template.
import type { Locale } from "@/i18n/config";
import en, { type LandingCopy } from "@/i18n/landings/en";
import it from "@/i18n/landings/it";
import sq from "@/i18n/landings/sq";
import { templates, type TemplateId } from "./catalog";

export const landingLocales = ["en", "it", "sq"] as const;
export type LandingLocale = (typeof landingLocales)[number];

const copies: Record<LandingLocale, LandingCopy> = { en, it, sq };

export function isLandingLocale(locale: string): locale is LandingLocale {
  return (landingLocales as readonly string[]).includes(locale);
}

export function getLandingCopy(locale: LandingLocale): LandingCopy {
  return copies[locale];
}

/** Path without the locale prefix, e.g. "/restaurant-website"; null when the locale has no landing pages. */
export function landingPath(template: TemplateId, locale: Locale): string | null {
  return isLandingLocale(locale) ? `/${copies[locale].templates[template].slug}` : null;
}

/** Paths of one template's landing page in each language that has it. */
export function landingAlternates(template: TemplateId): Partial<Record<Locale, string>> {
  return Object.fromEntries(landingLocales.map((l) => [l, landingPath(template, l)!]));
}

/** Which template and language a slug belongs to, whatever locale it was requested under. */
export function findLanding(slug: string): { template: TemplateId; locale: LandingLocale } | null {
  for (const locale of landingLocales) {
    for (const { id } of templates) {
      if (copies[locale].templates[id].slug === slug) return { template: id, locale };
    }
  }
  return null;
}
