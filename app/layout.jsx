import Script from "next/script";
import "./globals.css";
import Analytics from "@/components/common/Analytics";
import { business, SITE_URL } from "@/data/business";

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
  },
  icons: {
    apple: "/assets/img/webdigigrow.png",
    icon: [
      { url: "/assets/img/webdigigrow.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/img/webdigigrow.png", sizes: "16x16", type: "image/png" }
    ]
  },
  manifest: "/assets/images/favicons/site.webmanifest"
};

const scripts = [
  "/assets/js/jquery-latest.js",
  "/assets/js/bootstrap.bundle.min.js",
  "/assets/js/jarallax.min.js",
  "/assets/js/jquery.ajaxchimp.min.js",
  "/assets/js/jquery.appear.min.js",
  "/assets/js/swiper.min.js",
  "/assets/js/jquery.magnific-popup.min.js",
  "/assets/js/jquery.validate.min.js",
  "/assets/js/odometer.min.js",
  "/assets/js/wNumb.min.js",
  "/assets/js/wow.js",
  "/assets/js/isotope.js",
  "/assets/js/owl.carousel.min.js",
  "/assets/js/jquery-ui.js",
  "/assets/js/jquery.circleType.js",
  "/assets/js/jquery.lettering.min.js",
  "/assets/js/jquery.fittext.js",
  "/assets/js/jquery.nice-select.min.js",
  "/assets/js/marquee.min.js",
  "/assets/js/jquery-sidebar-content.js",
  "/assets/js/jquery.event.move.js",
  "/assets/js/aos.js",
  "/assets/js/vegas.min.js",
  "/assets/js/typed-2.0.11.js",
  "/assets/js/lenis.min.js",
  "/assets/js/gsap/gsap.js",
  "/assets/js/gsap/ScrollTrigger.js",
  "/assets/js/gsap/SplitText.js",
  "/assets/js/script.js"
];

const stylesheets = [
  "/assets/css/bootstrap.min.css",
  "/assets/css/animate.min.css",
  "/assets/css/custom-animate.css",
  "/assets/css/swiper.min.css",
  "/assets/css/font-awesome-all.css",
  "/assets/css/jarallax.css",
  "/assets/css/jquery.magnific-popup.css",
  "/assets/css/odometer.min.css",
  "/assets/css/flaticon.css",
  "/assets/css/owl.carousel.min.css",
  "/assets/css/owl.theme.default.min.css",
  "/assets/css/nice-select.css",
  "/assets/css/jquery-ui.css",
  "/assets/css/aos.css",
  "/assets/css/vegas.min.css",
  "/assets/css/style.css",
  "/assets/css/responsive.css"
];

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"
        />
        {stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body className="custom-cursor" suppressHydrationWarning>
        {children}
        <Analytics />
        {scripts.map((src) => (
          <Script key={src} src={src} strategy="afterInteractive" />
        ))}
      </body>
    </html>
  );
}
