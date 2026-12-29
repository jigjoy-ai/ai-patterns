"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { search, type SearchKind } from "@/lib/search";

const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);
const subscribe = () => () => {};

const iconPaths: Record<SearchKind, string> = {
  pattern: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  term: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11",
  article: "M6 3h9l4 4v14H6zM9 11h7M9 15h7",
  page: "M4 5h16v14H4zM4 9h16",
};

function Icon({ path, className }: { path: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={path} />
    </svg>
  );
}

const magnifier = "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 20 20";
const optionId = (index: number) => `site-search-option-${index}`;

export function SiteSearch() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const mac = useSyncExternalStore(subscribe, isMac, () => true);

  const groups = search(query);
  const results = groups.flatMap((group) => group.items);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const modifier = isMac() ? event.metaKey : event.ctrlKey;
      if (!modifier || event.shiftKey || event.altKey) return;
      if (event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      const dialog = dialogRef.current;
      if (dialog?.open) dialog.close();
      else dialog?.showModal();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function close() {
    dialogRef.current?.close();
  }

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || results.length === 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = (active + step + results.length) % results.length;
      setActive(next);
      document
        .getElementById(optionId(next))
        ?.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      close();
      router.push(results[active].href);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="Search"
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-line px-2.5 py-1 text-[12px] text-muted hover:border-muted/60 hover:text-ink"
      >
        <Icon path={magnifier} className="size-3.5" />
        <kbd className="hidden font-sans sm:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search the site"
        onClose={() => {
          setQuery("");
          setActive(0);
        }}
        onClick={(event) => {
          // A click on the backdrop, outside the panel, closes the search.
          if (event.target === event.currentTarget) close();
        }}
        className="site-search"
      >
        <div className="site-search-panel">
          <div className="flex items-center gap-3 px-5">
            <Icon path={magnifier} className="size-6 shrink-0 text-muted" />
            <input
              autoFocus
              type="text"
              role="combobox"
              aria-label="Search patterns, terms, and articles"
              aria-expanded={results.length > 0}
              aria-controls="site-search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                results.length > 0 ? optionId(active) : undefined
              }
              placeholder="Search"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="go"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKeyDown}
              className="site-search-input"
            />
          </div>

          <div
            id="site-search-results"
            role="listbox"
            aria-label="Results"
            hidden={results.length === 0}
            className="site-search-results"
          >
            {groups.map((group, groupIndex) => {
              const offset = groups
                .slice(0, groupIndex)
                .reduce((sum, previous) => sum + previous.items.length, 0);
              return (
                <div key={group.title} role="group" aria-label={group.title}>
                  <p
                    aria-hidden="true"
                    className="px-3 pt-3 pb-1 text-[11px] font-medium text-muted"
                  >
                    {group.title}
                  </p>
                  {group.items.map((item, itemIndex) => {
                    const position = offset + itemIndex;
                    return (
                      <Link
                        key={item.href}
                        id={optionId(position)}
                        href={item.href}
                        role="option"
                        aria-selected={position === active}
                        tabIndex={-1}
                        prefetch={false}
                        onClick={close}
                        // Not onMouseEnter: results that appear under a still
                        // pointer should not take the selection.
                        onMouseMove={() => setActive(position)}
                        className="site-search-option"
                      >
                        <span className="site-search-icon">
                          <Icon path={iconPaths[item.kind]} className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] text-ink">
                            {item.title}
                          </span>
                          <span className="site-search-detail block truncate text-[12px]">
                            {item.description}
                          </span>
                        </span>
                        <span className="site-search-detail hidden shrink-0 text-[11px] sm:block">
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <p
            role="status"
            className={
              query.trim() && results.length === 0
                ? "border-t border-white/10 px-5 py-4 text-[13px] text-muted"
                : "sr-only"
            }
          >
            {query.trim() && results.length === 0 ? "No results" : ""}
          </p>
        </div>
      </dialog>
    </>
  );
}
