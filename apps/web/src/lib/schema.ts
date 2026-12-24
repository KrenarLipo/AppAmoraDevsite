// Structured data (JSON-LD) shared by several pages. Only facts that are true and
// visible on the site belong here: Google penalises markup that does not match the page.
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";
import { getSiteInfo } from "./settings";
import { activeSocialLinks, formatEur } from "./settings/site-info";
import { siteConfig } from "./site";

/** Lets other schemas point at the business instead of repeating it. */
export const businessId = `${siteConfig.url}/#business`;

/** Blog author; shown as the byline on every post. */
export const founder = {
  "@type": "Person",
  name: siteConfig.founder,
  sameAs: ["https://www.linkedin.com/in/krenar-lipo-freelance/", "https://github.com/KrenarLipo"],
} as const;

/** Countries and region named on the contact page ("Where we work"). */
export const areaServed = [
  { "@type": "Country", name: "Albania" },
  { "@type": "Country", name: "Italy" },
  { "@type": "Place", name: "Europe" },
];

/** The business itself, on every page (rendered by the locale layout). */
export async function businessSchema(locale: Locale, description: string) {
  const info = await getSiteInfo();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId,
    name: siteConfig.name,
    url: `${siteConfig.url}${localePath(locale, "/")}`,
    logo: `${siteConfig.url}/logo.png`,
    image: `${siteConfig.url}/logo.png`,
    description,
    email: info.contact.email,
    ...(info.contact.phone && { telephone: info.contact.phone }),
    address: { "@type": "PostalAddress", ...siteConfig.address },
    areaServed,
    sameAs: activeSocialLinks(info).map((link) => link.href),
    priceRange: `${formatEur(info.pricing.starter, "en")}–${formatEur(info.pricing.pro, "en")}`,
    founder,
    knowsLanguage: ["en", "it", "sq"],
  };
}

/** Breadcrumb trail; the first crumb is always the home page. */
export function breadcrumbSchema(locale: Locale, crumbs: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: siteConfig.name, path: "/" }, ...crumbs].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${siteConfig.url}${localePath(locale, crumb.path)}`,
    })),
  };
}
