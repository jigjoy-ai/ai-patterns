import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { ImageLightbox } from "@/components/image-lightbox";
import { JsonLd } from "@/components/json-ld";
import { SiteColumns } from "@/components/site-columns";
import { SiteHeader } from "@/components/site-header";
import { authors } from "@/lib/authors";
import { defaultOgImage, site } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  publisher: site.name,
  keywords: [
    "pattern language for AI agents",
    "design patterns for AI agents",
    "agent harness",
    "agentic systems",
    "agent glossary",
    "AI agents",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: site.twitter,
    images: [defaultOgImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} scheme-dark`}
    >
      <body className="flex min-h-dvh flex-col antialiased" suppressHydrationWarning>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                name: site.name,
                url: site.url,
              },
              ...Object.values(authors).map((author) => ({
                "@type": "Person",
                name: author.name,
                url: author.url,
                jobTitle: "Co-founder",
                worksFor: {
                  "@type": "Organization",
                  name: "JigJoy",
                  url: "https://jigjoy.ai",
                },
                sameAs: [
                  "https://jigjoy.ai",
                  `https://github.com/${author.github}`,
                  author.linkedin,
                  author.url,
                ],
              })),
            ],
          }}
        />
        <SiteHeader />
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-8 sm:px-8 lg:px-10 lg:pb-10">
          <SiteColumns>{children}</SiteColumns>
        </div>
        <ImageLightbox />
        <Analytics />
      </body>
    </html>
  );
}
