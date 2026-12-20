import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/blog/the-brief-history-of-software-architecture",
        destination: "/blog/the-legacy-of-a-pattern-language",
        permanent: true,
      },
      {
        source: "/glossary",
        destination: "/agent-glossary",
        permanent: true,
      },
      {
        source: "/glossary/:path*",
        destination: "/agent-glossary/:path*",
        permanent: true,
      },
      {
        source: "/writing",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/writing/:path*",
        destination: "/blog/:path*",
        permanent: true,
      },
      {
        source: "/agent-glossary/user-message",
        destination: "/agent-glossary/user-prompt",
        permanent: true,
      },
      {
        source: "/agent-glossary/model-answer",
        destination: "/agent-glossary/assistant-message",
        permanent: true,
      },
      {
        source: "/blog/visualizing-hronika-architecture-with-eventcatalog",
        destination:
          "/blog/visualizing-software-architecture-with-eventcatalog",
        permanent: true,
      },
      {
        // Temporary while Gearbox is hidden. Remove when it is published again.
        source: "/design-patterns/gearbox",
        destination: "/design-patterns/backlog",
        permanent: false,
      },
      {
        source: "/design-patterns/multi-provider-llm-gateway",
        destination: "/design-patterns/llm-gateway",
        permanent: true,
      },
      {
        source: "/design-patterns/loop-breakpoint",
        destination: "/design-patterns/backlog",
        permanent: true,
      },
      {
        source: "/patterns/agent-checkpoints",
        destination: "/design-patterns/loop-checkpoints",
        permanent: true,
      },
      {
        source: "/patterns/behavior-rules",
        destination: "/design-patterns/behavior-policy",
        permanent: true,
      },
      {
        source: "/a-pattern-language-for-ai-agents",
        destination: "/design-patterns",
        permanent: true,
      },
      {
        source: "/a-pattern-language-for-ai-agents/:path*",
        destination: "/design-patterns/:path*",
        permanent: true,
      },
      {
        source: "/patterns",
        destination: "/design-patterns",
        permanent: true,
      },
      {
        source: "/patterns/:path*",
        destination: "/design-patterns/:path*",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
