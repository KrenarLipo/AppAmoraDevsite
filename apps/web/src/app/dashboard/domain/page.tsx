import type { Metadata } from "next";
import { requireClient } from "@/lib/client";
import { siteAddress } from "@/lib/sites/address";
import { domainStatus } from "@/lib/vercel";
import { UpgradeNote } from "../ui";
import { DomainForm } from "./domain-form";

export const metadata: Metadata = { title: "Domain" };

export default async function DomainPage() {
  const ctx = await requireClient();
  const domain = ctx.client.customDomain;
  const allowed = ctx.limits.customDomain;
  const status = domain && allowed ? await domainStatus(domain) : null;

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-3xl font-bold tracking-tight">Domain</h1>
        <p className="text-muted">
          Your free address is <strong className="break-all text-ink">{siteAddress(ctx.client.slug)}</strong>.
        </p>
      </div>

      {!allowed && <UpgradeNote>Using your own domain name is part of the Pro and Custom plans.</UpgradeNote>}
      {(allowed || domain) && <DomainForm domain={domain} allowed={allowed} />}

      {domain && allowed && (
        <section className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5">
          <h2 className="font-display text-xl font-bold">{status?.connected ? "Connected" : "Waiting for your DNS records"}</h2>
          {status?.connected ? (
            <p className="text-sm text-muted">Your website is available at https://{domain}.</p>
          ) : status?.ipv4 && status.cname ? (
            <>
              <p className="text-sm text-muted">
                Add these two records where you bought the domain, and remove other A, AAAA or CNAME records for @ and www. It can take a few hours.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-muted">
                      <th className="py-2 pr-4 font-medium">Type</th>
                      <th className="py-2 pr-4 font-medium">Name</th>
                      <th className="py-2 font-medium">Value</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    <tr className="border-t border-line">
                      <td className="py-2 pr-4">A</td>
                      <td className="py-2 pr-4">@</td>
                      <td className="py-2">{status.ipv4}</td>
                    </tr>
                    <tr className="border-t border-line">
                      <td className="py-2 pr-4">CNAME</td>
                      <td className="py-2 pr-4">www</td>
                      <td className="py-2 break-all">{status.cname}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted">We will email you the records to add where you bought the domain.</p>
          )}
        </section>
      )}
    </div>
  );
}
