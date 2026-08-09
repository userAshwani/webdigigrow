const siteUrl = "https://webdigigrow.com";
const lastModified = new Date("2026-08-09T00:00:00.000Z");

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/business-consulting", priority: 0.8, changeFrequency: "monthly" },
  { path: "/boost-productivity", priority: 0.8, changeFrequency: "monthly" },
  { path: "/data-analysis", priority: 0.8, changeFrequency: "monthly" },
  { path: "/financial-growth-consulting", priority: 0.8, changeFrequency: "monthly" },
  { path: "/creative-brand-strategy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/digital-marketing-solutions", priority: 0.8, changeFrequency: "monthly" }
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
