// Registers client domains on the Vercel project, which issues their SSL certificates.
// Env: VERCEL_API_TOKEN, VERCEL_PROJECT_ID, and VERCEL_TEAM_ID for a team account.
// Without them nothing is called and domains are added by hand in Vercel.
import { SITES_DOMAIN, SITES_HOST } from "./sites/address";

export const vercelEnabled = () => Boolean(process.env.VERCEL_API_TOKEN && process.env.VERCEL_PROJECT_ID);

async function call(path: string, init: RequestInit = {}) {
  const team = process.env.VERCEL_TEAM_ID;
  const url = `https://api.vercel.com${path}${team ? `${path.includes("?") ? "&" : "?"}teamId=${team}` : ""}`;
  const response = await fetch(url, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.VERCEL_API_TOKEN}`, "Content-Type": "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const data = await response.json().catch(() => ({}));
  return { response, data };
}

const project = () => encodeURIComponent(process.env.VERCEL_PROJECT_ID!);

/** True when the domain is on our project afterwards. */
export async function addDomain(name: string, redirect?: string): Promise<boolean> {
  if (!vercelEnabled()) return false;
  try {
    const added = await call(`/v10/projects/${project()}/domains`, {
      method: "POST",
      body: JSON.stringify({ name, ...(redirect && { redirect, redirectStatusCode: 308 }) }),
    });
    if (added.response.ok) return true;
    // Already there is fine; taken by someone else's project is not.
    const existing = await call(`/v9/projects/${project()}/domains/${name}`);
    if (existing.response.ok) return true;
    console.error(`Vercel did not add ${name}`, added.response.status, added.data);
  } catch (error) {
    console.error(`Vercel did not add ${name}`, error);
  }
  return false;
}

export async function removeDomain(name: string): Promise<void> {
  if (!vercelEnabled()) return;
  try {
    await call(`/v9/projects/${project()}/domains/${name}`, { method: "DELETE" });
  } catch (error) {
    console.error(`Vercel did not remove ${name}`, error);
  }
}

export type DomainStatus = { connected: boolean; ipv4: string | null; cname: string | null };

/** Whether the domain's DNS points here yet, and the records it needs. Null when unknown. */
export async function domainStatus(name: string): Promise<DomainStatus | null> {
  if (!vercelEnabled()) return null;
  try {
    const { response, data } = await call(`/v6/domains/${name}/config?projectIdOrName=${project()}`);
    if (!response.ok) return null;
    const config = data as {
      misconfigured: boolean;
      recommendedIPv4?: { rank: number; value: string[] }[];
      recommendedCNAME?: { rank: number; value: string }[];
    };
    const first = <T extends { rank: number }>(list?: T[]) => list?.toSorted((a, b) => a.rank - b.rank)[0];
    return {
      connected: !config.misconfigured,
      ipv4: first(config.recommendedIPv4)?.value[0] ?? null,
      cname: first(config.recommendedCNAME)?.value ?? null,
    };
  } catch (error) {
    console.error(`Could not check ${name}`, error);
    return null;
  }
}

/** A client's <slug>.appamora.com address. Does nothing when subdomains are off. */
export async function addSubdomain(slug: string) {
  if (SITES_DOMAIN) await addDomain(`${slug}.${SITES_HOST}`);
}

export async function removeSubdomain(slug: string) {
  if (SITES_DOMAIN) await removeDomain(`${slug}.${SITES_HOST}`);
}

/** The client's own domain, with "www." redirecting to it. */
export async function addCustomDomain(domain: string): Promise<boolean> {
  if (!(await addDomain(domain))) return false;
  await addDomain(`www.${domain}`, domain);
  return true;
}

export async function removeCustomDomain(domain: string) {
  await removeDomain(`www.${domain}`);
  await removeDomain(domain);
}
