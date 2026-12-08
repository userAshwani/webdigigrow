/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Files in /public have no content hash, so Next.js sends max-age=0 for them.
  // Give them sensible browser caching; stale-while-revalidate lets a visitor
  // see the cached copy instantly while a fresh one is fetched in the background.
  async headers() {
    const day = 86400;
    const cache = (maxAge, swr) => [
      { key: 'Cache-Control', value: `public, max-age=${maxAge}, stale-while-revalidate=${swr}` },
    ];
    return [
      // Photos, illustrations and blog covers (regenerated rarely).
      { source: '/assets/:path*',    headers: cache(30 * day, 7 * day) },
      // Logo and social image (may be updated, so a shorter window).
      { source: '/brand/:path*',     headers: cache(7 * day, 30 * day) },
      // Company brochure PDF.
      { source: '/downloads/:path*', headers: cache(1 * day, 7 * day) },
    ];
  },

  async redirects() {
    return [
      // Old generic slugs → new SEO-friendly slugs (permanent 301)
      { source: '/business-consulting',        destination: '/website-development',       permanent: true },
      { source: '/boost-productivity',         destination: '/app-development',           permanent: true },
      { source: '/data-analysis',              destination: '/crm-development',           permanent: true },
      { source: '/financial-growth-consulting',destination: '/custom-software-development',permanent: true },
      { source: '/creative-brand-strategy',    destination: '/branding-design',           permanent: true },
      { source: '/digital-marketing-solutions',destination: '/digital-marketing-seo',     permanent: true },
      // The portfolio page is retired; send old links to the services overview.
      { source: '/projects',                   destination: '/services',                  permanent: true },
    ];
  },
};

export default nextConfig;
