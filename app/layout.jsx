import { Google_Sans } from "next/font/google";
import Analytics from "@/components/common/Analytics";
import { business, SITE_URL } from "@/data/business";
import "./globals.css";
import "@/styles/site.css";
import "@/styles/home.css";
import "@/styles/blocks.css";
import "@/styles/service.css";
import "@/styles/pages.css";
import "@/styles/landing.css";
import "@/styles/servicepage.css";

// Self-hosted by Next.js: no request goes to Google when a page loads.
const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  // Next.js has no size-matched fallback for this font yet.
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"]
});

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
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={googleSans.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
