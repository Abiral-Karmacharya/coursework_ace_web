import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle, copied into the image by the Dockerfile.
  output: "standalone",
  poweredByHeader: false,
  outputFileTracingIncludes: {
    // Read from disk at runtime, so the tracer cannot find them by itself.
    "/api/downloads/*": ["./download-files/*"],
  },
  outputFileTracingExcludes: {
    // Never ship a local database.
    "/**": ["./data/**"],
    "next-server": ["./data/**"],
  },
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
