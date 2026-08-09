const siteUrl = "https://webdigigrow.com";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"]
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/"]
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/assets/img/", "/assets/images/"]
      }
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
