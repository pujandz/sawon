import type { NextConfig } from 'next';

const assets = process.env.NEXT_PUBLIC_ASSET_URL;

const dev = process.env.NODE_ENV === 'development', store = assets ? [new URL(assets).origin] : [];
// Google Tag Manager, Analytics and their preview mode. A new kind of tag (Meta, Hotjar, LinkedIn) needs its addresses added here, or browsers block it.
const google = ['https://*.googletagmanager.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://*.g.doubleclick.net', 'https://*.google.com'];
/** What a browser may load on this site, and where it may send data. Everything else is refused.
 *  Inline scripts stay allowed, because the pages are built ahead of time and each carries its own. */
const rules = Object.entries({
  'default-src': ["'self'"],
  'script-src': ["'self'", "'unsafe-inline'", ...(dev ? ["'unsafe-eval'"] : []), 'https://*.googletagmanager.com', 'https://*.google-analytics.com', 'https://tagmanager.google.com'],
  'style-src': ["'self'", "'unsafe-inline'", 'https://*.googletagmanager.com', 'https://tagmanager.google.com', 'https://fonts.googleapis.com'],
  'font-src': ["'self'", 'data:', 'https://fonts.gstatic.com'],
  'img-src': ["'self'", 'data:', 'blob:', ...google, 'https://*.gstatic.com', ...store],
  'media-src': ["'self'", 'blob:', ...store],
  'connect-src': ["'self'", ...google, ...store],
  'frame-src': ["'self'", 'https://*.googletagmanager.com', 'https://td.doubleclick.net'],
  'worker-src': ["'self'", 'blob:'],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'self'"],
}).map(([name, from]) => `${name} ${from.join(' ')}`).join('; ');

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // case pictures can be served from Cloudflare R2: set NEXT_PUBLIC_ASSET_URL to the bucket's public address
    remotePatterns: assets ? [new URL(`${assets.replace(/\/$/, '')}/**`)] : [],
  },
  experimental: { globalNotFound: true },
  // cases that are gone: six early demos and one real case. Their addresses lead to the list
  async redirects() {
    return ['ecommerce-seo-recovery', 'saas-brand-authority', 'local-service-maps-ranking', 'fintech-content-strategy', 'bangladesh-retail-local-seo', 'fashion-ecommerce-growth', 'insurance-hack-recovery']
      .flatMap((slug) => [`/works/${slug}/`, `/${slug}/`]).map((source) => ({ source, destination: '/portfolio/', permanent: true }))
      .concat(['/llm.info', '/llm-info.html', '/llms-info/', '/llm/'].map((source) => ({ source, destination: '/llm-info/', permanent: true })));
  },
  // every page as Markdown: at its own .md address, and at the normal address for tools that ask for text/markdown
  async rewrites() {
    const has = [{ type: 'header' as const, key: 'accept', value: '(.*)text/markdown(.*)' }];
    return {
      beforeFiles: [
        { source: '/', has, destination: '/md/index/' },
        { source: '/:page([a-z0-9-]+)/', has, destination: '/md/:page/' },
      ],
      afterFiles: [{ source: '/:page([a-z0-9-]+).md', destination: '/md/:page/' }],
      fallback: [],
    };
  },
  async headers() {
    return [
      { source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Content-Security-Policy', value: rules }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' }] },
      // proves to Discord that the domain is ours; the file has no extension, so its type is set here
      { source: '/.well-known/discord', headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }] },
      { source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
    ];
  },
};

export default config;
