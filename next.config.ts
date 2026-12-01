import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const isProd = process.env.NODE_ENV === 'production';

// Turnstile (optional) needs its own script/frame origin.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? '' : " 'unsafe-eval'"} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  // The wedding invitation plays real piano samples from data: URIs.
  "media-src 'self' data:",
  "connect-src 'self'",
  'frame-src https://challenges.cloudflare.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const nextConfig: NextConfig = {
  // Render streaming metadata into <head> for all user agents (Next >= 15.2),
  // so Lighthouse and non-Google crawlers see title/description in the head.
  htmlLimitedBots: /.*/,
  images: {
    // No image on this site displays wider than ~1920px; the Next.js default
    // deviceSizes go up to 3840, and images without an explicit `sizes`
    // prop were being requested at w=3840 (notably the running-app image).
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  // `standalone` needs symlinks (not permitted on a default Windows account), so it is opt-in:
  // the Dockerfile sets NEXT_OUTPUT=standalone on Linux.
  ...(process.env.NEXT_OUTPUT === 'standalone' ? { output: 'standalone' as const } : {}),
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Defense in depth alongside the CSP `frame-ancestors 'none'`
          // directive, for user agents that do not enforce it.
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
