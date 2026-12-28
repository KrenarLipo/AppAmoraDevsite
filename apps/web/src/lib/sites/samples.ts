import { getDb } from "@appamora/db";
import { cacheLife, cacheTag } from "next/cache";
import { planNames } from "@/lib/plans";
import { siteHome } from "./address";

export const samplesTag = "sample-sites";

/** The invented example businesses, for the templates page. */
export async function getSampleSites(): Promise<{ name: string; plan: string; url: string }[]> {
  "use cache";
  cacheTag(samplesTag);
  cacheLife("hours");
  try {
    const clients = await getDb().client.findMany({ where: { isSample: true }, orderBy: { createdAt: "asc" } });
    return clients.map((c) => ({ name: c.name, plan: planNames[c.plan], url: siteHome(c.slug) }));
  } catch (error) {
    console.error("Could not load the sample sites", error);
    cacheLife("minutes");
    return [];
  }
}
