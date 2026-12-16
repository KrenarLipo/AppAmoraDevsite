import type { Metadata } from "next";
import { defaultLocale, locales, ogLocales, type Locale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";
import { getSiteImages } from "./settings";
import { mediaUrl, type ImageRef } from "./settings/schema";
import { siteConfig } from "./site";

type PageMeta = {
  locale: Locale;
  /** Path without the locale prefix, e.g. "/pricing". */
  path: string;
  /** The complete title as shown in search results, e.g. "… | AppAmora" (50–60 characters). */
  title?: string;
  description: string;
  type?: "website" | "article";
  /** Preview image for shared links; defaults to the social image set in the admin. */
  image?: ImageRef;
  /**
   * The page's path in each language, when it differs per language (landing pages).
   * Only these languages get hreflang links; x-default is the English path.
   */
  alternatePaths?: Partial<Record<Locale, string>>;
  /** Headline for the generated preview image when there is no social image; defaults to `title` without "| AppAmora". */
  imageTitle?: string;
};

/** Canonical URL, hreflang alternates and Open Graph for one localized page. */
export async function pageMetadata({ locale, path, title, description, type = "website", image, imageTitle, alternatePaths }: PageMeta): Promise<Metadata> {
  const paths: Partial<Record<Locale, string>> = alternatePaths ?? Object.fromEntries(locales.map((l) => [l, path]));
  const languages: Record<string, string> = Object.fromEntries(
    Object.entries(paths).map(([l, p]) => [l, localePath(l as Locale, p)]),
  );
  // x-default is the English page, or the first language the page has when there is no English one.
  const fallback = (paths[defaultLocale] ? defaultLocale : (Object.keys(paths)[0] as Locale | undefined)) ?? defaultLocale;
  languages["x-default"] = localePath(fallback, paths[fallback] ?? path);

  const preview = image ?? (await getSiteImages()).social;
  const images = preview
    ? [{ url: mediaUrl(preview), width: preview.width, height: preview.height }]
    : [{ url: generatedImageUrl(imageTitle ?? withoutBrand(title ?? siteConfig.name), description), width: 1200, height: 630 }];

  return {
    ...(title && { title: { absolute: title } }),
    description,
    alternates: { canonical: localePath(locale, path), languages },
    openGraph: {
      type,
      siteName: siteConfig.name,
      locale: ogLocales[locale],
      url: localePath(locale, path),
      ...(title && { title }),
      description,
      images,
    },
    twitter: { card: "summary_large_image", images: images.map((i) => i.url) },
  };
}

/** Adds the brand to a title that does not have it yet (blog posts, client-written titles). */
export function brandTitle(title: string) {
  return title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
}

/** "AI Agent Development | AppAmora" → "AI Agent Development", for the preview image. */
function withoutBrand(title: string) {
  return title.replace(new RegExp(`\\s*[|·–-]\\s*${siteConfig.name}$`), "") || title;
}

/** The branded preview image drawn by app/og/route.tsx. */
function generatedImageUrl(title: string, description: string) {
  return `/og?${new URLSearchParams({ title, description })}`;
}

/** Renders a JSON-LD block for search engines and AI crawlers. */
export function jsonLd(data: Record<string, unknown>) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
