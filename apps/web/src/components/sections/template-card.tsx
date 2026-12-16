import Image from "next/image";
import Link from "next/link";
import type { templates } from "@/lib/catalog";
import { nicheDefaults } from "@/lib/sites/niche-defaults";

type Props = {
  template: (typeof templates)[number];
  name: string;
  description: string;
  alt: string;
  defaultBadge: string;
  headingAs?: "h2" | "h3";
  /** The template's landing page; the whole card links there. */
  href?: string | null;
};

/** A template with its default photo and its colors. */
export function TemplateCard({ template, name, description, alt, defaultBadge, headingAs: Heading = "h3", href }: Props) {
  const { bg, hero, accent } = template.colors;
  return (
    <article className="relative flex flex-[1_1_340px] flex-col overflow-hidden rounded-2xl border border-panel-line bg-panel transition-colors has-[a:hover]:border-mist">
      <div className="group relative h-[200px] overflow-hidden" style={{ background: bg }}>
        <Image
          src={nicheDefaults[template.id].images[0]!.src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        {/* The template's palette; the white ring keeps dark colors visible on the photo. */}
        <div aria-hidden="true" className="absolute bottom-[18px] left-[18px] flex -space-x-1.5">
          {[hero, accent, bg].map((color, i) => (
            <span key={i} className="size-6 rounded-full ring-2 ring-white/90" style={{ background: color }} />
          ))}
        </div>
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 px-5 pt-[18px] pb-5">
        <div className="flex flex-col gap-1">
          <Heading className="font-display text-xl font-semibold text-paper">
            {href ? (
              // The link covers the whole card.
              <Link href={href} className="after:absolute after:inset-0">
                {name} →
              </Link>
            ) : (
              name
            )}
          </Heading>
          <p className="text-sm text-mist">{description}</p>
        </div>
        {template.isDefault && (
          <span className="shrink-0 rounded-md bg-amora-bright px-2 py-1 font-mono text-[11px] font-medium text-ink uppercase">
            {defaultBadge}
          </span>
        )}
      </div>
    </article>
  );
}
