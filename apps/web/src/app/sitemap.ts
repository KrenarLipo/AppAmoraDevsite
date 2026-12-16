import type { MetadataRoute } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";
import { getAllPosts } from "@/lib/blog";
import { serviceSlugs, templates } from "@/lib/catalog";
import { landingAlternates, landingLocales } from "@/lib/landings";
import { getLegalPage } from "@/lib/legal";
import { siteConfig } from "@/lib/site";

/**
 * When the text of the marketing pages last changed. Bump this date when you edit
 * page copy in the dictionaries, so Google knows to read the pages again.
 */
const pagesUpdated = "2026-12-15";

const staticPaths = ["/services", "/templates", "/pricing", "/about", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, privacy, terms] = await Promise.all([
    getAllPosts(),
    getLegalPage("en", "privacy"),
    getLegalPage("en", "terms"),
  ]);
  // The home page and the blog index list the latest posts, so they change when a post does.
  const newestPost = posts.map((post) => post.updated).sort().at(-1) ?? pagesUpdated;
  const latest = (a: string, b: string) => (a > b ? a : b);

  const paths: { path: string; lastModified: string }[] = [
    { path: "/", lastModified: latest(pagesUpdated, newestPost) },
    { path: "/blog", lastModified: latest(pagesUpdated, newestPost) },
    ...staticPaths.map((path) => ({ path, lastModified: pagesUpdated })),
    ...serviceSlugs.map((slug) => ({ path: `/services/${slug}`, lastModified: pagesUpdated })),
    { path: "/privacy", lastModified: privacy.updated },
    { path: "/terms", lastModified: terms.updated },
  ];

  // Template landing pages have their own address in each language (English and Albanian only).
  const landings = templates.flatMap(({ id }) => {
    const alternates = landingAlternates(id);
    const languages: Record<string, string> = {
      ...Object.fromEntries(Object.entries(alternates).map(([l, p]) => [l, `${siteConfig.url}${localePath(l as Locale, p)}`])),
      "x-default": `${siteConfig.url}${localePath(defaultLocale, alternates[defaultLocale]!)}`,
    };
    return landingLocales.map((locale) => ({
      url: languages[locale]!,
      lastModified: pagesUpdated,
      alternates: { languages },
    }));
  });

  // Blog posts only in the languages they are written in.
  const blogPosts = posts.flatMap((post) => {
    const path = `/blog/${post.slug}`;
    const first = post.locales.includes(defaultLocale) ? defaultLocale : post.locales[0]!;
    const languages: Record<string, string> = {
      ...Object.fromEntries(post.locales.map((l) => [l, `${siteConfig.url}${localePath(l, path)}`])),
      "x-default": `${siteConfig.url}${localePath(first, path)}`,
    };
    return post.locales.map((locale) => ({ url: languages[locale]!, lastModified: post.updated, alternates: { languages } }));
  });

  return [...paths.flatMap(({ path, lastModified }) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}${localePath(locale, path)}`,
      lastModified,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${siteConfig.url}${localePath(l, path)}`])),
          "x-default": `${siteConfig.url}${localePath(defaultLocale, path)}`,
        },
      },
    })),
  ), ...landings, ...blogPosts];
}
