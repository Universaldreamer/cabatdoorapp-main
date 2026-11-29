import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    // Modern formats for faster LCP (Audit §2.3)
    formats: ['image/avif', 'image/webp'],
    // Removed 3840 — logo was being fetched at 4K resolution, destroying LCP
    deviceSizes: [320, 480, 640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 86400, // 24h browser cache for images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // Security + API discovery headers (Audit §6.5)
  async headers() {
    return [
      // ─── Cache Control ────────────────────────────────────────────────────
      {
        // Service Worker must NEVER be cached — browser must always
        // check the server for a new build on every page load.
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        // Firebase SW must also never be cached
        source: '/firebase-messaging-sw.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        // Web App Manifest should always be fresh
        source: '/manifest.json',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        // All HTML pages — force revalidation on every reload.
        // no-cache means "check server before using cached copy",
        // not "never cache". This is the key fix for stale production pages.
        source: '/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        // Next.js static assets have build hashes in filenames.
        // Safe to cache forever — new build = new filename.
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // ─── Security Headers ─────────────────────────────────────────────────
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
          { key: 'Link', value: '</.well-known/api-catalog>; rel="api-catalog", </.well-known/openapi.yaml>; rel="service-desc", </llms.txt>; rel="service-doc"' },
        ],
      },
      // Allow AI agents and crawlers to access well-known files
      {
        source: '/.well-known/(.*)',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
      {
        source: '/.well-known/api-catalog',
        headers: [
          { key: 'Content-Type', value: 'application/linkset+json' },
        ],
      },
    ];
  },

  // www → non-www canonical redirect (Audit §6.5)
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'cabatdoor.com' }],
        destination: 'https://www.cabatdoor.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;