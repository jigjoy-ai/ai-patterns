"use client";

import { type ReactNode, useEffect, useSyncExternalStore } from "react";
import { patternDomains, patternTypes } from "@/data/patterns";

type View = "type" | "domain";

const views: { slug: View; label: string; icon: string }[] = [
  {
    slug: "type",
    label: "By type",
    // Triangle, circle, and square.
    icon: "M12 3.5 16 10H8zM7 14a3.25 3.25 0 1 0 0 6.5A3.25 3.25 0 0 0 7 14zM14 14.25h6v6h-6z",
  },
  {
    slug: "domain",
    label: "By domain",
    // A center with parts around it, like the harness diagram.
    icon: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM9.6 10.2 6.2 7.6M14.4 10.2l3.4-2.6M9.6 13.8l-3.4 2.6M14.4 13.8l3.4 2.6M5 5.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM19 5.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM5 15.8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM19 15.8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
  },
];

// Kept outside the component, so the view is still there after opening a
// pattern and going back.
let chosen: { view: View; hash: string } | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("hashchange", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("hashchange", listener);
  };
}

// A link to a group, such as /patterns#agent-control, opens the view that has
// it, until the reader switches.
function getView(): View {
  const { hash } = window.location;
  if (chosen?.hash !== hash) {
    const slug = hash.slice(1);
    if (patternDomains.some((group) => group.slug === slug)) return "domain";
    if (patternTypes.some((group) => group.slug === slug)) return "type";
  }
  return chosen?.view ?? "type";
}

function choose(view: View) {
  chosen = { view, hash: window.location.hash };
  listeners.forEach((listener) => listener());
}

export function PatternBrowser({
  description,
  byType,
  byDomain,
}: {
  description: string;
  byType: ReactNode;
  byDomain: ReactNode;
}) {
  const view = useSyncExternalStore(subscribe, getView, () => "type" as const);

  // The browser cannot scroll to a group while its view is hidden.
  useEffect(() => {
    const { hash } = window.location;
    if (hash && chosen?.hash !== hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    }
  }, [view]);

  return (
    <>
      <div className="mt-6 flex items-end justify-between gap-6 border-b border-line pb-4">
        <p className="text-[13px] leading-relaxed text-muted italic">
          {description}
        </p>
        <div
          role="group"
          aria-label="Group patterns"
          className="flex shrink-0 gap-0.5 rounded-lg border border-line bg-paper p-0.5"
        >
          {views.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => choose(item.slug)}
              aria-label={item.label}
              aria-pressed={item.slug === view}
              className={`group relative grid h-7 w-8 cursor-pointer place-items-center rounded-md transition-colors ${
                item.slug === view
                  ? "bg-white/10 text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-4"
              >
                <path d={item.icon} />
              </svg>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-full right-0 z-10 mt-2 rounded-md border border-line bg-[#1b1b1f] px-2 py-1 text-[12px] leading-none whitespace-nowrap text-ink opacity-0 shadow-lg shadow-black/40 transition-opacity group-hover:opacity-100 group-hover:delay-200 group-focus-visible:opacity-100"
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div hidden={view !== "type"}>{byType}</div>
      <div hidden={view !== "domain"}>{byDomain}</div>
    </>
  );
}
