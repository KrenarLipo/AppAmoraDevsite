"use server";

import { getDb, Prisma } from "@appamora/db";
import { refresh, updateTag } from "next/cache";
import { recordActivity } from "@/lib/activity";
import { requireClient } from "@/lib/client";
import { normalizeDomain } from "@/lib/sites/address";
import { siteTag } from "@/lib/sites/public";
import { addCustomDomain, removeCustomDomain, vercelEnabled } from "@/lib/vercel";

type Result = { ok: true; domain: string | null } | { ok: false; error: string };

/** Connects the client's own domain; an empty value removes it. */
export async function saveDomain(input: string): Promise<Result> {
  const ctx = await requireClient();
  const before = ctx.client.customDomain;
  let domain: string | null = null;

  if (String(input).trim()) {
    if (!ctx.limits.customDomain) return { ok: false, error: "Your own domain is part of the Pro and Custom plans." };
    domain = normalizeDomain(String(input));
    if (!domain) return { ok: false, error: "Enter a domain name you own, such as example.com." };
  }
  if (domain === before) return { ok: true, domain };

  const taken = { ok: false, error: "This domain is already connected to another website." } as const;
  try {
    await getDb().client.update({ where: { id: ctx.client.id }, data: { customDomain: domain } });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return taken;
    throw error;
  }
  if (domain && vercelEnabled() && !(await addCustomDomain(domain))) {
    await getDb().client.update({ where: { id: ctx.client.id }, data: { customDomain: before } });
    return { ok: false, error: "We couldn't connect this domain. It may be in use elsewhere; please contact us." };
  }
  if (before) await removeCustomDomain(before);

  for (const key of [ctx.client.slug, before, domain]) if (key) updateTag(siteTag(key));
  await recordActivity(ctx, "details", domain ? `Connected the domain ${domain}` : `Removed the domain ${before}`);
  refresh();
  return { ok: true, domain };
}
