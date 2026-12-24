// Static data for services, templates and plans. Copy lives in the dictionaries;
// this file only holds ids, ordering and visual details.

/** Services with their own page at /services/<slug>. */
export const serviceSlugs = ["ai-agents", "ai-seo", "custom-software"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/**
 * The three things AppAmora sells first, shown as cards on the home and services pages.
 * The website platform has no service page: its card leads to /templates, so it doesn't
 * compete in search with the home and templates pages. Custom software is offered too,
 * but only on its own page and in the services list, not as a main card.
 */
export const pillars = ["ai-agents", "website-platform", "ai-seo"] as const;
export type Pillar = (typeof pillars)[number];

export const pillarPaths: Record<Pillar, string> = {
  "ai-agents": "/services/ai-agents",
  "website-platform": "/templates",
  "ai-seo": "/services/ai-seo",
};

/** Blog posts each service page links to; a post without a version in the page's language is skipped. */
export const serviceBlogPosts: Record<ServiceSlug, string[]> = {
  "ai-agents": ["tasks-for-an-ai-agent", "chatbot-per-restorante-dhe-sallone"],
  "ai-seo": ["what-is-ai-seo", "seo-per-biznese-te-vogla"],
  // No online shop post: /sq/dyqan-online is the only page for "dyqan online".
  "custom-software": ["vibe-coding-weekend-web-app"],
};

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

export type TemplateId = "web-agency" | "restaurant" | "beauty" | "professional" | "shop" | "fitness";

/** Colors for the mini template thumbnails. `bg` page, `hero` hero block, `fg` text bars, `accent` button. */
export const templates: {
  id: TemplateId;
  isDefault?: boolean;
  colors: { bg: string; hero: string; fg: string; accent: string };
}[] = [
  { id: "web-agency", isDefault: true, colors: { bg: "#0E1116", hero: "#1E232C", fg: "#F6F5F1", accent: "#FF6A4D" } },
  { id: "restaurant", colors: { bg: "#F3EADF", hero: "#7A2E1F", fg: "#FFF6EC", accent: "#E9B44C" } },
  { id: "beauty", colors: { bg: "#F7EEF0", hero: "#E8CFD5", fg: "#4A2B33", accent: "#4A2B33" } },
  { id: "professional", colors: { bg: "#EEF2F7", hero: "#1D3557", fg: "#FFFFFF", accent: "#7FB3E8" } },
  { id: "shop", colors: { bg: "#FFFFFF", hero: "#13A36B", fg: "#FFFFFF", accent: "#0E1116" } },
  { id: "fitness", colors: { bg: "#16181D", hero: "#D9F24A", fg: "#16181D", accent: "#16181D" } },
];

export const plans = {
  // Prices are edited at /admin/settings (getSiteInfo).
  starter: { highlighted: false },
  pro: { highlighted: true },
  custom: { highlighted: false },
} as const;
export type PlanId = keyof typeof plans;

export const contactInterests = ["AI_AGENTS", "VIBE_CODING", "AI_SEO", "WEBSITE_BUILDER", "OTHER"] as const;
export type ContactInterest = (typeof contactInterests)[number];

/** Live projects listed on the About page; descriptions live in the dictionaries (about.work.projects). */
export const projects = [
  { id: "altec", name: "Altec Group", url: "https://altec.appamora.com/" },
  { id: "mimatest", name: "Mimatest", url: "https://bq-analytics.com/en/" },
  { id: "results", name: "YourTestResults", url: "https://yourtestresults.net/" },
  { id: "accountant", name: "Accountant by AppAmora", url: "https://accountant.appamora.com/" },
  { id: "aliceblade", name: "Alice Blade", url: "https://aliceblade.com/" },
] as const;
