import Link from "next/link";
import { EmergingTag } from "@/components/emerging-tag";
import { patterns, patternSections } from "@/data/patterns";

export function PatternList() {
  const groups = patternSections
    .map((section) => ({
      section,
      entries: patterns
        .filter((entry) => entry.section === section.slug)
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter((group) => group.entries.length > 0);

  if (groups.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 flex flex-col gap-10">
      <p className="text-[13px] text-muted">
        <EmergingTag /> — looking for its form
      </p>
      {groups.map((group) => (
        <section key={group.section.slug} aria-labelledby={group.section.slug}>
          <div className="flex items-center gap-2">
            <h2
              id={group.section.slug}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
            >
              {group.section.title}
            </h2>
            {group.section.emerging ? <EmergingTag /> : null}
          </div>
          <dl className="mt-4 flex flex-col gap-3">
            {group.entries.map((entry) => (
              <div key={entry.slug} className="text-[15px] leading-relaxed">
                <dt className="inline">
                  <Link
                    href={entry.href}
                    className="font-bold text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
                  >
                    {entry.name}
                  </Link>
                  {entry.emerging ? <EmergingTag className="ml-2" /> : null}
                </dt>
                <dd className="inline text-muted"> — {entry.summary}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
