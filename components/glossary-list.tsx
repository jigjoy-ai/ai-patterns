import Link from "next/link";
import { glossary, glossarySections } from "@/data/glossary";

export function GlossaryList() {
  const groups = glossarySections
    .map((section) => ({
      section,
      entries: glossary.filter((entry) => entry.section === section.slug),
    }))
    .filter((group) => group.entries.length > 0);

  if (groups.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 flex flex-col gap-10">
      {groups.map((group) => (
        <section key={group.section.slug} aria-labelledby={group.section.slug}>
          <h2
            id={group.section.slug}
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          >
            {group.section.title}
          </h2>
          <dl className="mt-4 flex flex-col gap-3">
            {group.entries.map((entry) => (
              <div key={entry.slug} className="text-[15px] leading-relaxed">
                <dt className="inline">
                  <Link
                    href={entry.href}
                    className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
                  >
                    {entry.term}
                  </Link>
                </dt>
                <dd className="inline text-muted"> — {entry.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
