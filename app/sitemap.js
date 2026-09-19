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
  { path: "/branding-design",            priority: 0.8, changeFrequency: "monthly" },
  { path: "/digital-marketing-seo",      priority: 0.9, changeFrequency: "monthly" },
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
