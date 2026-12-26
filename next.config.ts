import type { NextConfig } from "next";

// `npm run build` writes a plain static site to `out/`, which GitHub Pages serves.
// A project repository is served from /<repo-name>, a <user>.github.io one from /.
// The deploy workflow passes the right value.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
