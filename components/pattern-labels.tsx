import Link from "next/link";
import { patternDomains, patterns, patternTypes } from "@/data/patterns";

const linkClass = "hover:text-ink";

/** The type and domain of a pattern, each linked to its group in the list. */
export function PatternLabels({ pattern }: { pattern: string }) {
  const entry = patterns.find((item) => item.slug === pattern);
  const type = patternTypes.find((item) => item.slug === entry?.type);
  const domain = patternDomains.find((item) => item.slug === entry?.domain);
  if (!type || !domain) {
    throw new Error(`Pattern without a type or domain: ${pattern}`);
  }

  return (
    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
      <Link href={`/patterns#${type.slug}`} className={linkClass}>
        {type.title}
      </Link>
      <span aria-hidden="true"> · </span>
      <Link href={`/patterns#${domain.slug}`} className={linkClass}>
        {domain.title}
      </Link>
    </p>
  );
}
