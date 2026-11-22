import type { NextConfig } from "next";

// Fully static export: the `out/` folder can be hosted on Vercel, Netlify, GitHub Pages or any web server.
// For a sub-path host (e.g. GitHub Pages project site) set NEXT_PUBLIC_BASE_PATH=/repo-name at build time.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
