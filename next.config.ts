import type { NextConfig } from "next";

// A static export for GitHub Pages. The site lives at /portfolio on
// jishnumukh.github.io, so every link and file needs that prefix.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/portfolio",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
