// Where client websites live. Safe to import anywhere (proxy, server, browser).

/**
 * The domain client sites get a subdomain of, e.g. "appamora.com".
 * Empty = subdomains are off and sites live at /s/<slug>.
 */
export const SITES_DOMAIN = (process.env.NEXT_PUBLIC_SITES_DOMAIN ?? "").trim().toLowerCase();

/** SITES_DOMAIN without a port (local testing uses "localhost:3000"). */
export const SITES_HOST = SITES_DOMAIN.split(":")[0]!;

/** Subdomains that are ours, so no client may take them. */
const reserved = new Set([
  "accountant", "admin", "altec", "api", "app", "autodiscover", "blog", "dashboard", "dev", "email",
  "ftp", "help", "mail", "ns1", "ns2", "smtp", "staging", "support", "test", "www",
]);
export const isReservedSlug = (slug: string) => reserved.has(slug);

/** The link to a client's site: its subdomain, or the /s/ path when subdomains are off. */
export function siteHome(slug: string): string {
  if (!SITES_DOMAIN) return `/s/${slug}`;
  return `${SITES_HOST === "localhost" ? "http" : "https"}://${slug}.${SITES_DOMAIN}`;
}

/** The address as people read it. */
export function siteAddress(slug: string, customDomain?: string | null): string {
  if (customDomain) return customDomain;
  return SITES_DOMAIN ? `${slug}.${SITES_DOMAIN}` : `appamora.com/s/${slug}`;
}

/**
 * "https://www.Example.com/path" → "example.com". Null when it isn't a domain
 * a client can connect (not a domain name, or one of ours).
 */
export function normalizeDomain(input: string): string | null {
  const host = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/[/?#].*$/, "")
    .replace(/\.$/, "")
    .replace(/^www\./, "");
  if (host.length > 253 || !/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(host)) return null;
  const ours = ["appamora.com", "vercel.app", SITES_HOST].filter(Boolean);
  if (ours.some((d) => host === d || host.endsWith(`.${d}`))) return null;
  return host;
}
