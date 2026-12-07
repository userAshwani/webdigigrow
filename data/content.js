// Shared copy used by several pages: process steps, reasons to choose us,
// the work showcase and the general FAQs.

export const processSteps = [
  {
    title: "Free consultation",
    text: "Tell us about your business on a call or WhatsApp. We suggest what you actually need, and what you can skip.",
    icon: "message"
  },
  {
    title: "Plan & fixed quote",
    text: "You get a written scope, a list of pages or app screens, a timeline and a fixed price before any work starts.",
    icon: "fileText"
  },
  {
    title: "Design & build",
    text: "We design, you review, we build. You follow progress on a live preview link instead of waiting until the end.",
    icon: "code"
  },
  {
    title: "Launch & grow",
    text: "We go live, connect Google Search Console, Analytics and your Business Profile, and stay with you for support.",
    icon: "trendingUp"
  }
];

export const reasons = [
  {
    title: "Built to bring enquiries",
    text: "Every page has clear Call, WhatsApp and quote buttons, with tracking so you can see which pages bring customers."
  },
  {
    title: "Fast on every phone",
    text: "Most of your customers browse on mobile. We build for mid-range Android phones on 4G, not just office laptops."
  },
  {
    title: "Ready for Google from day one",
    text: "Clean URLs, page titles, structured data, sitemap and Google Business Profile setup are part of every build."
  },
  {
    title: "One team, start to finish",
    text: "Website, mobile app, hosting and marketing handled by one team, so you never chase three different freelancers."
  }
];

export const showcase = [
  {
    title: "Business Websites & Web Apps",
    category: "Website Development",
    href: "/website-development",
    image: "/assets/img/webdigigrow-project-web-app.jpg",
    alt: "Responsive business website and web app design on laptop and phone"
  },
  {
    title: "Clinic Website & Booking App",
    category: "Mobile App Development",
    href: "/app-development",
    image: "/assets/img/webdigigrow-project-healthcare.jpg",
    alt: "Clinic website and appointment booking mobile app interface"
  },
  {
    title: "CRM & Lead Dashboards",
    category: "CRM Development",
    href: "/crm-development",
    image: "/assets/img/webdigigrow-project-crm.jpg",
    alt: "Custom CRM dashboard for tracking sales leads"
  },
  {
    title: "SEO & Social Campaigns",
    category: "Digital Marketing",
    href: "/digital-marketing-seo",
    image: "/assets/img/webdigigrow-project-marketing.jpg",
    alt: "SEO and social media marketing campaign dashboard"
  }
];

export const generalFaqs = [
  [
    "What does WebDigiGrow do?",
    "We design and build business websites, e-commerce stores and Android & iOS mobile apps. We also build CRM systems and custom software, and run SEO and digital marketing so customers can find you."
  ],
  [
    "How much does a website or app cost?",
    "It depends on what it needs to do: a simple business website, an online store and a custom mobile app are very different projects. After a free call we send a written, fixed quote with the full scope, so you know the exact cost before any work starts."
  ],
  [
    "How long does it take?",
    "A business website usually takes a few weeks. Online stores and mobile apps take longer, depending on features. Your quote includes a timeline with clear milestones, and you can follow progress on a live preview link."
  ],
  [
    "Do you build apps for both Android and iOS?",
    "Yes. We build apps that run on both Android and iPhone from one codebase, which keeps cost and timelines down, and we help you publish them on the Google Play Store and Apple App Store."
  ],
  [
    "Will my website show up on Google?",
    "Every site we build is set up for search from day one: fast pages, proper titles and descriptions, structured data, a sitemap and Google Search Console. Ranking for competitive searches takes time and content, which our SEO service handles."
  ],
  [
    "Will I own my website, app and domain?",
    "Yes. The domain, hosting, app store accounts and source code are registered in your name. You are never locked in to us."
  ],
  [
    "Do you work with businesses outside Delhi?",
    "Yes. We are based in Delhi NCR and work with businesses across India over phone, WhatsApp and video calls."
  ],
  [
    "Do you provide support after launch?",
    "Yes. We fix issues, keep things updated and secure, and add new pages, features or app screens as your business grows."
  ]
];

// Homepage services showcase: one tab per service. `scene` picks the small
// illustration drawn next to the text (components/home/ServiceTabs.jsx).
export const serviceTabs = [
  {
    path: "/website-development",
    label: "Website",
    icon: "globe",
    scene: "web",
    title: "Website Development",
    text: "Fast, mobile-first business websites and landing pages built with Next.js, React or WordPress, ready for Google from day one.",
    points: ["Designed to bring calls & enquiries", "Technical SEO & Core Web Vitals", "Easy admin panel to update content"],
    chips: ["Next.js", "SEO ready", "Fast loads"]
  },
  {
    path: "/app-development",
    label: "Mobile App",
    icon: "smartphone",
    scene: "app",
    title: "Mobile App Development",
    text: "Android and iOS apps for bookings, orders, delivery and loyalty, built with React Native or Flutter and published on both stores.",
    points: ["One codebase for Android & iOS", "Admin panel & push notifications", "Play Store & App Store launch"],
    chips: ["Android", "iOS", "Push alerts"]
  },
  {
    path: "/website-development",
    label: "E-commerce",
    icon: "cart",
    scene: "shop",
    title: "E-commerce Websites",
    text: "Online stores on Shopify, WooCommerce or fully custom, with Razorpay/UPI payments, shipping and stock that stays in sync.",
    points: ["UPI, cards & COD with Razorpay", "Product, order & stock management", "WhatsApp order updates"],
    chips: ["Razorpay", "UPI", "COD"]
  },
  {
    path: "/crm-development",
    label: "CRM",
    icon: "layers",
    scene: "crm",
    title: "CRM Development",
    text: "A CRM built around how your team sells: every lead from your website, ads and WhatsApp in one place, with follow-ups that never slip.",
    points: ["Leads from website, ads & WhatsApp", "Pipelines, tasks & reminders", "Reports your team will actually use"],
    chips: ["Lead captured", "Follow-up today", "Won"]
  },
  {
    path: "/custom-software-development",
    label: "Software",
    icon: "code",
    scene: "software",
    title: "Custom Software",
    text: "Portals, dashboards and internal tools that replace spreadsheets and manual work with one secure system made for your business.",
    points: ["Customer & vendor portals", "Dashboards & reports", "Integrations with tools you use"],
    chips: ["Secure", "Cloud", "Role access"]
  },
  {
    path: "/ai-ml-automation",
    label: "AI & Automation",
    icon: "cpu",
    scene: "ai",
    title: "AI & Automation",
    text: "AI chatbots and workflow automation that answer customers instantly and take repetitive tasks off your team's plate.",
    points: ["Website & WhatsApp chatbots", "Automatic follow-ups & reports", "Connects to your CRM and sheets"],
    chips: ["24/7 replies", "Auto follow-up", "Smart routing"]
  },
  {
    path: "/digital-marketing-seo",
    label: "SEO",
    icon: "trendingUp",
    scene: "seo",
    title: "SEO & Digital Marketing",
    text: "Local SEO, Google Business Profile and Google Ads that put you in front of people already searching for what you sell.",
    points: ["Local SEO & Google Business Profile", "Google Ads that track calls", "Monthly reports in plain words"],
    chips: ["Top results", "Map pack", "More calls"]
  },
  {
    path: "/branding-design",
    label: "Branding",
    icon: "penTool",
    scene: "brand",
    title: "Branding & UI/UX Design",
    text: "Logos, brand identity and clean interface design that make your website and app look credible from the first glance.",
    points: ["Logo & brand guidelines", "Website & app UI design", "Clickable prototypes before build"],
    chips: ["Logo", "Palette", "UI kit"]
  }
];

// Homepage "who we build for" grid.
export const industries = [
  { icon: "heartPulse", name: "Clinics & Doctors", text: "Appointment booking websites, patient apps and Google Maps visibility." },
  { icon: "bookOpen", name: "Schools & Coaching", text: "Admission enquiry sites, student apps, fee and attendance portals." },
  { icon: "home", name: "Real Estate", text: "Property listing websites with lead capture straight into a CRM." },
  { icon: "coffee", name: "Restaurants & Cafés", text: "Menu websites, online ordering and delivery apps without commissions." },
  { icon: "shoppingBag", name: "Retail & Online Stores", text: "E-commerce websites and shopping apps with UPI and COD payments." },
  { icon: "scissors", name: "Salons, Spas & Gyms", text: "Booking apps, memberships and WhatsApp reminders for your clients." },
  { icon: "plane", name: "Travel & Hotels", text: "Tour and stay booking websites with enquiry forms that convert." },
  { icon: "truck", name: "Logistics & Delivery", text: "Driver apps, live order tracking and dispatch dashboards." },
  { icon: "briefcase", name: "B2B & Manufacturers", text: "Catalogue websites, dealer portals and quote request systems." }
];

// Places we serve, shown on the homepage and used for local SEO copy.
export const serviceAreas = ["Delhi", "New Delhi", "Noida", "Greater Noida", "Gurugram", "Ghaziabad", "Faridabad", "Remote across India"];

export const techStack = [
  "Next.js",
  "React",
  "React Native",
  "Flutter",
  "Node.js",
  "WordPress",
  "Shopify",
  "WooCommerce",
  "Firebase",
  "Razorpay",
  "Android",
  "iOS",
  "Google Analytics",
  "Search Console"
];
