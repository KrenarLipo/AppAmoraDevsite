import { getDictionary, getLocale } from "@/i18n";
import { projects } from "@/lib/catalog";
import { getSampleSites } from "@/lib/sites/samples";

/** Real projects (custom work), then the sample sites built on the cheaper plans. */
export async function ExamplesSection() {
  const t = await getDictionary(await getLocale());
  const copy = t.templatesPage.examples;
  const samples = await getSampleSites();
  const custom = (["aliceblade", "accountant", "altec", "mimatest"] as const).map((id) => {
    const project = projects.find((p) => p.id === id)!;
    return { id, name: project.name, text: t.about.work.projects[id], url: id === "mimatest" ? "https://bq-analytics.com/" : project.url };
  });

  return (
    <section className="container-page flex flex-col gap-10 py-20">
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-3xl font-bold tracking-tight">{copy.title}</h2>
        <p className="text-muted">{copy.body}</p>
      </div>
      <Group title={t.about.work.title} items={custom} open={copy.open} />
      {samples.length > 0 && (
        <Group
          title={copy.samplesTitle}
          items={samples.map((s) => ({ id: s.url, name: s.name, url: s.url, text: copy.plan.replace("{plan}", s.plan) }))}
          open={copy.open}
        />
      )}
    </section>
  );
}

function Group({ title, items, open }: { title: string; items: { id: string; name: string; text: string; url: string }[]; open: string }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <a href={item.url} target="_blank" rel="noopener" className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink">
              <span className="font-display text-lg font-bold">{item.name}</span>
              <span className="text-sm text-muted">{item.text}</span>
              <span className="mt-auto text-sm font-semibold underline decoration-amora underline-offset-4">{open} ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
