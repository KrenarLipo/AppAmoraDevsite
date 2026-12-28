/**
 * Creates the two sample websites shown on the templates page, each with its own login.
 * Safe to run again: existing ones are left alone.
 *
 *   node --env-file-if-exists=.env.local --import tsx scripts/create-samples.ts <logins-file>
 *
 * The new passwords are written to <logins-file>; keep it outside the repository.
 */
import { appendFileSync } from "node:fs";
import { getDb, Prisma } from "@appamora/db";
import { createClientAccount, type NewClient } from "../src/lib/clients-admin";
import { siteContentSchema, parseSiteContent } from "../src/lib/sites/content";
import type { SiteLanguage } from "../src/lib/sites/languages";
import { addSubdomain } from "../src/lib/vercel";

type Sample = Pick<NewClient, "businessName" | "slug" | "contactName" | "email" | "plan" | "template" | "language"> & {
  languages: SiteLanguage[];
  hours: Record<"en" | "it" | "sq", string>;
};

const samples: Sample[] = [
  {
    businessName: "Trattoria Lume",
    slug: "trattoria-lume",
    contactName: "Sample Starter",
    email: "trattoria-lume@example.com",
    plan: "STARTER",
    template: "restaurant",
    language: "sq",
    languages: ["sq", "en"],
    hours: { sq: "E hënë – e diel: 12:00 – 23:00", it: "Lunedì – domenica: 12:00 – 23:00", en: "Monday – Sunday: 12:00 – 23:00" },
  },
  {
    businessName: "Studio Aurora",
    slug: "studio-aurora",
    contactName: "Sample Pro",
    email: "studio-aurora@example.com",
    plan: "PRO",
    template: "beauty",
    language: "sq",
    languages: ["sq", "it", "en"],
    hours: { sq: "E hënë – e shtunë: 9:00 – 19:00", it: "Lunedì – sabato: 9:00 – 19:00", en: "Monday – Saturday: 9:00 – 19:00" },
  },
];

async function main() {
  const file = process.argv[2];
  if (!file) throw new Error("Give a file for the new logins, outside the repository.");
  const db = getDb();
  for (const sample of samples) {
    if (await db.client.findUnique({ where: { slug: sample.slug } })) {
      console.log(`${sample.slug}: already exists`);
    } else {
      const { languages, hours, ...input } = sample;
      const { clientId, password } = await createClientAccount({ ...input, trialDays: 14, paidMonths: 36 });
      appendFileSync(file, `${sample.businessName} (${sample.plan})  ${sample.email}  ${password}\n`, { mode: 0o600 });
      const site = await db.site.findUniqueOrThrow({ where: { clientId } });
      const content = parseSiteContent(site.content, sample.businessName, sample.template);
      const next = siteContentSchema.parse({
        ...content,
        languages,
        defaultLanguage: sample.language,
        contact: { ...content.contact, email: "info@example.com", hours: { ...content.contact.hours, ...hours } },
      });
      // Paid far ahead, so an example never goes offline.
      await db.client.update({ where: { id: clientId }, data: { isSample: true, paidUntil: new Date("2099-12-31") } });
      await db.site.update({ where: { id: site.id }, data: { content: next as unknown as Prisma.InputJsonValue } });
      console.log(`${sample.slug}: created`);
    }
    await addSubdomain(sample.slug);
  }
  await db.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
