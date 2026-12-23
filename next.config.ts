import type { NextConfig } from 'next';

const assets = process.env.NEXT_PUBLIC_ASSET_URL;

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // case pictures can be served from Cloudflare R2: set NEXT_PUBLIC_ASSET_URL to the bucket's public address
    remotePatterns: assets ? [new URL(`${assets.replace(/\/$/, '')}/**`)] : [],
  },
  experimental: { globalNotFound: true },
  async headers() {
    return [
      { source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
      { source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
};

export default config;
