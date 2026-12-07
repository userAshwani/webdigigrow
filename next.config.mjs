/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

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
