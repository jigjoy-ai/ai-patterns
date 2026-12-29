import Link from "next/link";
import Image from "next/image";
import { SiteSearch } from "@/components/site-search";

const links = [
  { href: "/patterns", label: "Patterns" },
  { href: "/agent-glossary", label: "Agent Glossary" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About us" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Homepage" className="shrink-0 hover:opacity-80">
          <Image
            src="/logo.png"
            alt="A Pattern Language for AI Agents"
            width={96}
            height={96}
            priority
            className="size-8 rounded-full"
          />
        </Link>
        <div className="flex items-center gap-4 sm:gap-5">
          <nav className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-[13px] text-muted">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
          <SiteSearch />
        </div>
      </div>
    </header>
  );
}
