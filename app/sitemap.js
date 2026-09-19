const siteUrl = "https://webdigigrow.com";

const routes = [
  { path: "/",                           priority: 1,   changeFrequency: "weekly"  },
  { path: "/about",                      priority: 0.8, changeFrequency: "monthly" },
  { path: "/services",                   priority: 0.9, changeFrequency: "weekly"  },
  { path: "/projects",                   priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq",                        priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog",                       priority: 0.7, changeFrequency: "weekly"  },
  { path: "/contact",                    priority: 0.8, changeFrequency: "monthly" },
  // Service pages — SEO-friendly slugs
  { path: "/website-development",        priority: 0.9, changeFrequency: "monthly" },
  { path: "/app-development",            priority: 0.9, changeFrequency: "monthly" },
  { path: "/crm-development",            priority: 0.9, changeFrequency: "monthly" },
  { path: "/custom-software-development",priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-ml-automation",           priority: 0.9, changeFrequency: "monthly" },
  { path: "/branding-design",            priority: 0.8, changeFrequency: "monthly" },
  { path: "/digital-marketing-seo",      priority: 0.9, changeFrequency: "monthly" },
  // Blog posts
  { path: "/blog/custom-software-development-india",  priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/seo-strategy-india-2026",            priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/healthcare-branding-india",          priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/crm-system-for-sales-team-india",   priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/next-js-website-development-india", priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/ai-automation-for-indian-sme",      priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/digital-marketing-strategy-india",  priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/app-development-india-guide",       priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/website-development-cost-india",    priority: 0.7, changeFrequency: "weekly" },
  { path: "/blog/ecommerce-website-development-india",priority: 0.7, changeFrequency: "weekly" },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
