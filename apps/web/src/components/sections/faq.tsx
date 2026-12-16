/** Questions as open/close rows. Pair with faqSchema() so the markup matches the visible text. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex max-w-3xl flex-col divide-y divide-line border-y border-line">
      {items.map(({ q, a }) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <span aria-hidden="true" className="mt-0.5 shrink-0 text-amora transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="pt-3 leading-[1.75] text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

/** FAQPage structured data for the same questions. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
