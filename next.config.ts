
import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

/** Legacy WordPress URLs on kenyawoodexpo.com mapped to their new equivalents. */
const legacyRedirects: { source: string; destination: string }[] = [
  { source: '/home', destination: '/' },
  { source: '/about', destination: '/about-show' },
  { source: '/exhibitors-information', destination: '/why-exhibit' },
  { source: '/visitors-information', destination: '/why-visit' },
  { source: '/exhibitors-registration', destination: '/exhibitor-registration' },
  { source: '/book-a-stand', destination: '/exhibitor-registration' },
  { source: '/register', destination: '/visitor-registration' },
  { source: '/download-brochure', destination: '/downloads/event-brochure' },
  { source: '/brochure', destination: '/downloads/event-brochure' },
  { source: '/downloads', destination: '/downloads/event-brochure' },
  { source: '/contact-us', destination: '/contact' },
  { source: '/organizers', destination: '/about-organizers' },
  { source: '/organisers', destination: '/about-organizers' },
  { source: '/3rd-KENYA-WOOD-BROCHURE.pdf', destination: '/downloads/event-brochure' },
  { source: '/sitemap_index.xml', destination: '/sitemap.xml' },
  { source: '/page-sitemap.xml', destination: '/sitemap.xml' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  // Fix Turbopack worker connection error on hosting server
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 96, 128, 192, 256, 384],
  },

  serverExternalPackages: ['mongodb', 'nodemailer'],

  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/api/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/brochure/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
      },
    ];
  },

  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
