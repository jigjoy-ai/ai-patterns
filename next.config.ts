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
      // The path also covers the images inside, such as link preview images.
      {
        source: "/agent-glossary/agent-skills/:path*",
        destination: "/agent-glossary/skills/:path*",
        permanent: true,
      },
      {
        source: "/agent-glossary/agent-harness/:path*",
        destination: "/agent-glossary/harness/:path*",
        permanent: true,
      },
      {
        source: "/agent-glossary/agent-loop/:path*",
        destination: "/agent-glossary/loop/:path*",
        permanent: true,
      },
      {
        source: "/agent-glossary/streaming-inference",
        destination: "/agent-glossary/inference#streaming",
        permanent: true,
      },
      {
        source: "/agent-glossary/code-mode",
        destination: "/agent-glossary/programmatic-tool-calling",
        permanent: true,
      },
      {
        source: "/blog/visualizing-hronika-architecture-with-eventcatalog",
        destination:
          "/blog/visualizing-software-architecture-with-eventcatalog",
        permanent: true,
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
        source: "/patterns/behavior-rules",
        destination: "/design-patterns/dna",
        permanent: true,
      },
      {
        source: "/design-patterns/behavior-policy",
        destination: "/design-patterns/dna",
        permanent: true,
      },
      {
        source: "/a-pattern-language-for-ai-agents",
        destination: "/patterns",
        permanent: true,
      },
      {
        source: "/a-pattern-language-for-ai-agents/:path*",
        destination: "/design-patterns/:path*",
        permanent: true,
      },
      {
        source: "/design-patterns",
        destination: "/patterns",
        permanent: true,
      },
      {
        source: "/patterns/:path+",
        destination: "/design-patterns/:path+",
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
