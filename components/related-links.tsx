import Link from "next/link";
import {
  getRelatedToPattern,
  getRelatedToTerm,
  type RelatedLink,
} from "@/data/related";

function Row({ label, links }: { label: string; links: RelatedLink[] }) {
  if (links.length === 0) return null;

  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
      <dt className="shrink-0 text-muted sm:w-32">{label}</dt>
      <dd>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

/** Links to other terms and patterns, at the bottom of a term or pattern. */
export function RelatedLinks(props: { term: string } | { pattern: string }) {
  const related =
    "term" in props
      ? getRelatedToTerm(props.term)
      : getRelatedToPattern(props.pattern);

  if (related.terms.length + related.patterns.length === 0) return null;

  return (
    <aside
      aria-label="Related"
      className="mt-14 border-t border-line pt-6 text-[15px] leading-relaxed"
    >
      <dl className="flex flex-col gap-3">
        <Row label="Related terms" links={related.terms} />
        <Row label="Related patterns" links={related.patterns} />
      </dl>
    </aside>
  );
}
