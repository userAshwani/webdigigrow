export default function manifest() {
  return {
    name: "WebDigiGrow Website & App Development",
    short_name: "WebDigiGrow",
    description: "Website & mobile app development company serving Delhi NCR and India.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b1220",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }
    ]
  };
}
