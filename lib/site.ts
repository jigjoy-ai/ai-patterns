export const site = {
  name: "A Pattern Language for AI Agents",
  url: "https://www.aipatterns.io",
  title: "A Pattern Language for AI Agents",
  description:
    "A movement of engineers who spot recurring problems in building AI agents and harnesses, and shape them into design patterns others can reuse.",
  twitter: "@Mijuraaa",
  // The person credited as author of the site's pages.
  author: {
    name: "Miodrag Vilotijević",
    url: "https://x.com/Mijuraaa",
  },
} as const;

// Preview image for pages that don't set their own. Next.js replaces the whole
// openGraph/twitter object per page, so pages without images spread this in.
export const defaultOgImage = {
  url: "/default-og.png",
  width: 2400,
  height: 1260,
  alt: "A Pattern Language for AI Agents",
} as const;
