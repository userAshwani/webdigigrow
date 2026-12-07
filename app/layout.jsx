import { Manrope, Sora } from "next/font/google";
import Analytics from "@/components/common/Analytics";
import { business, SITE_URL } from "@/data/business";
import "./globals.css";
import "@/styles/site.css";
import "@/styles/home.css";
import "@/styles/blocks.css";

// Self-hosted by Next.js: no request goes to Google when a page loads.
const sora = Sora({ subsets: ["latin"], variable: "--font-head", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

// Site-wide defaults only. Every page sets its own title, description,
// canonical URL and Open Graph tags through pageMetadata() in data/seo.js;
// a canonical here would mark every page as a copy of the homepage.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "WebDigiGrow | Website & Mobile App Development Company in Delhi",
  description: business.shortDescription,
  applicationName: "WebDigiGrow",
  authors: [{ name: "WebDigiGrow" }],
  creator: "WebDigiGrow",
  publisher: "WebDigiGrow",
  formatDetection: { telephone: true, email: true, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  verification: {
    google: "83_gVg1SLQF2jhJZJPEgfjadaIs7ksIEHV8T7kPIvxA"
  }
};

export const viewport = {
  themeColor: "#0b1220",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${sora.variable} ${manrope.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
