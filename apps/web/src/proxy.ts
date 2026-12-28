import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { SITES_DOMAIN, SITES_HOST, siteHome } from "@/lib/sites/address";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // <slug>.appamora.com and clients' own domains show their website.
  const client = clientHost(request);
  if (client) {
    const url = request.nextUrl.clone();
    url.pathname = `/s/${client}${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }

  // Clients' websites have their own languages in the path.
  if (pathname === "/s" || pathname.startsWith("/s/")) {
    const [, , slug, ...rest] = pathname.split("/");
    if (!SITES_DOMAIN || !slug) return;
    // With subdomains on, the old /s/ address moves to the subdomain.
    const path = rest.length ? `/${rest.join("/")}` : "";
    return NextResponse.redirect(`${siteHome(slug)}${path}${request.nextUrl.search}`, 308);
  }

  // Generated preview images for shared links (app/og/route.tsx).
  if (pathname === "/og") return;

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    if (!getSessionCookie(request)) {
      return NextResponse.redirect(new URL(`/${pickLocale(request)}/login`, request.url));
    }
    return;
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    // Fast path only: without a session cookie, skip rendering and go to login.
    // Pages still verify the session and role on the server.
    if (pathname === "/admin/login" || !getSessionCookie(request)) {
      return NextResponse.redirect(new URL(`/${pickLocale(request)}/login`, request.url));
    }
    return;
  }

  // Visitors without a locale in the URL are redirected to one:
  // the language they picked before (cookie), else their browser language, else English.
  if (hasLocale(pathname.split("/")[1] ?? "")) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

/**
 * Which client site this host belongs to: the slug of a subdomain, or a client's
 * own domain. Null for appamora.com itself and while subdomains are off.
 */
function clientHost(request: NextRequest): string | null {
  if (!SITES_HOST) return null;
  const host = (request.headers.get("host") ?? "").split(":")[0]!.toLowerCase();
  const own = [SITES_HOST, `www.${SITES_HOST}`, "localhost"];
  if (process.env.NEXT_PUBLIC_SITE_URL) own.push(new URL(process.env.NEXT_PUBLIC_SITE_URL).hostname);
  // Also Vercel preview addresses and plain IP addresses.
  if (!host || own.includes(host) || host.endsWith(".vercel.app") || /^[\d.]+$|:/.test(host)) return null;
  if (host.endsWith(`.${SITES_HOST}`)) return host.slice(0, -SITES_HOST.length - 1);
  return host.replace(/^www\./, "");
}

function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;

  const accepted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag = "", q] = part.trim().split(";q=");
      return { lang: tag.split("-")[0]!.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { lang } of accepted) {
    if (hasLocale(lang)) return lang;
  }
  return defaultLocale;
}

export const config = {
  // Skip Next internals, API routes, uploaded media and files with an extension (sitemap.xml, icon.svg…).
  matcher: ["/((?!api|_next|media/|.*\\..*).*)"],
};
