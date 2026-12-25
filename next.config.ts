import type { NextConfig } from "next";

/**
 * Static GitHub Pages build: set PAGES_BASE_PATH (e.g. "/werloo-website") and run
 * scripts/build-pages.sh. Pages serves plain files, so this mode exports static HTML,
 * prefixes every URL with the repository path and drops the response headers
 * (GitHub Pages cannot send custom headers).
 */
const pagesBasePath = process.env.PAGES_BASE_PATH;
const isPagesBuild = pagesBasePath !== undefined;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets plain <a>/<img> links to files in /public include the GitHub Pages base path.
  env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath ?? "" },
  ...(isPagesBuild
    ? {
        output: "export" as const,
        basePath: pagesBasePath || undefined,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  async headers() {
    if (isPagesBuild) return [];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
