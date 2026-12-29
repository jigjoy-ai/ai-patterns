import Link from "next/link";
import { patternDomains, patterns, patternTypes } from "@/data/patterns";

export function PatternList({ view }: { view: "type" | "domain" }) {
  const groups = view === "type" ? patternTypes : patternDomains;

  return (
    <div className="mt-10 flex flex-col gap-10">
      {groups.map((group) => {
        const entries = patterns
          .filter((entry) => entry[view] === group.slug)
          .sort((a, b) => a.name.localeCompare(b.name));

        return (
          <section key={group.slug} aria-labelledby={group.slug}>
            <h2
              id={group.slug}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
            >
              {group.title}
            </h2>
            {entries.length > 0 ? (
              <dl className="mt-4 flex flex-col gap-3">
                {entries.map((entry) => (
                  <div key={entry.slug} className="text-[15px] leading-relaxed">
                    <dt className="inline">
                      <Link
                        href={entry.href}
                        className="font-bold text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
                      >
                        {entry.name}
                      </Link>
                    </dt>
                    <dd className="inline text-muted"> — {entry.summary}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-4 text-[15px] text-muted">No patterns yet.</p>
            )}
          </section>
        );
      })}
    </div>
  );
}
