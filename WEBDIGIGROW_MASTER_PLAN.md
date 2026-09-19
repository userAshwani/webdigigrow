# WebDigiGrow — Master Website Overhaul Plan
> **Version:** 1.0 | **Created:** 2026-09-19 | **Stack:** Next.js (App Router) + jQuery-based HTML theme
>
> **How to use this file:** Share this file with any AI assistant and say "I am on Phase X, Step Y — continue from there." The AI will understand the full context and resume work precisely.

---

## Project Overview

**Website:** https://webdigigrow.com
**Repo path:** D:\DIGITALLY BIRD\2026\github\webdigigrow
**Framework:** Next.js (App Router) — see AGENTS.md for breaking-change rules
**Theme:** jQuery/Bootstrap HTML theme converted to JSX
**Primary Goal:** Position WebDigiGrow as a premium IT & digital services company (90% IT: websites, apps, CRM, custom software, AI/ML, automation) with rich, Google-ranking SEO content

---

## Current Website Audit (Pre-Work Findings)

### ServicesOneSection.jsx Link Bugs (CONFIRMED)
- CRM card href="/boost-productivity" — WRONG, should be /data-analysis
- Healthcare Branding card href="/digital-marketing-solutions" — acceptable for now, own page later

### Missing/Broken Pages
- /cart — linked in header, does not exist
- /team — linked in footer, does not exist (change to /about)
- /blog-details — linked in blog cards, does not exist
- /terms-of-service — linked in footer, does not exist
- /privacy-policy — linked in footer, does not exist
- /ai-ml-automation — not created yet (new service page needed)
- /industries/healthcare, /ecommerce, /education, /real-estate, /b2b-services — all Industries dropdown links go to /projects

### SEO Issues
- URL slugs are not keyword-friendly (business-consulting, boost-productivity, data-analysis, financial-growth-consulting, creative-brand-strategy, digital-marketing-solutions)
- Blog has zero real posts — placeholder cards all link to non-existent /blog-details
- No dynamic blog post pages (/blog/[slug])
- No per-page Service schema.org structured data
- No BreadcrumbList schema on inner pages
- sitemap.js lastModified is hardcoded to 2026-08-09
- sameAs in structuredData.js only lists the website itself, not social profiles
- No industry pages despite Industries nav dropdown

---

## Strategic Direction

**Target positioning:** India's leading IT & development company (website, app, CRM, custom software, AI/ML + digital marketing)
**Primary audience:** Indian SMBs, startups, healthcare brands, e-commerce businesses
**SEO keyword targets:** custom software development company India, website development agency Delhi, app development company India, CRM development agency, AI automation agency India, digital marketing agency India, healthcare branding agency India

---

## New SEO-Friendly URL Map (Phase 2 renames)

OLD SLUG                       -> NEW SLUG
/business-consulting           -> /website-development
/boost-productivity            -> /app-development
/data-analysis                 -> /crm-development
/financial-growth-consulting   -> /custom-software-development
/creative-brand-strategy       -> /branding-design
/digital-marketing-solutions   -> /digital-marketing-seo
(new)                          -> /ai-ml-automation

---

## Phase Execution Progress Tracker

Phase 1  | Fix critical bugs & wrong links        | COMPLETE
Phase 2  | SEO-friendly URL slug rename            | COMPLETE
Phase 3  | New IT service pages (AI/ML + enrich)   | NOT STARTED
Phase 4  | Blog system with real posts              | NOT STARTED
Phase 5  | Industry pages                          | NOT STARTED
Phase 6  | SEO metadata enrichment per page        | NOT STARTED
Phase 7  | Homepage content overhaul               | NOT STARTED
Phase 8  | New required pages (privacy, terms etc) | NOT STARTED
Phase 9  | Technical performance & SEO foundations | NOT STARTED
Phase 10 | Analytics & Google Search Console       | NOT STARTED

Status codes: NOT STARTED | IN PROGRESS | COMPLETE | BLOCKED

---

## PHASE 1 — Fix Critical Bugs & Wrong Links

Priority: CRITICAL

### Step 1.1 — Fix wrong service card links in ServicesOneSection.jsx
File: components/sections/ServicesOneSection.jsx
Action: Change href="/boost-productivity" on the CRM & Automation card to href="/data-analysis"

### Step 1.2 — Remove broken /cart link from Header
File: components/layout/Header.jsx
Action: Remove or hide the cart icon section (main-menu__cart) — no cart functionality exists

### Step 1.3 — Fix Footer bottom links
File: components/layout/Footer.jsx
Action:
- Terms of Service href -> /terms-of-service
- Privacy Policy href -> /privacy-policy
- Support href -> /contact

### Step 1.4 — Fix Footer dead /team link
File: components/layout/Footer.jsx
Action: Change href="/team" to href="/about"

---

## PHASE 2 — URL Slug Rename & SEO-Friendly Routing

Priority: HIGH
WARNING: Always add 301 redirects in next.config.js BEFORE removing old route folders

### Step 2.1 — Create next.config.js with 301 redirects
File: next.config.js (create if not exists)
Content:
  redirects: [
    /business-consulting -> /website-development (permanent: true)
    /boost-productivity -> /app-development (permanent: true)
    /data-analysis -> /crm-development (permanent: true)
    /financial-growth-consulting -> /custom-software-development (permanent: true)
    /creative-brand-strategy -> /branding-design (permanent: true)
    /digital-marketing-solutions -> /digital-marketing-seo (permanent: true)
  ]

### Step 2.2 — Rename app route folders
  app/business-consulting/ -> app/website-development/
  app/boost-productivity/ -> app/app-development/
  app/data-analysis/ -> app/crm-development/
  app/financial-growth-consulting/ -> app/custom-software-development/
  app/creative-brand-strategy/ -> app/branding-design/
  app/digital-marketing-solutions/ -> app/digital-marketing-seo/

### Step 2.3 — Update servicePages.js keys and route values
File: data/servicePages.js
Update all object keys and route: '...' values to match new slugs

### Step 2.4 — Update sitemap.js with new routes and dynamic lastModified
File: app/sitemap.js
Replace old slugs. Make lastModified = new Date() or use per-route dates

### Step 2.5 — Update all internal href references
Files: Header.jsx, Footer.jsx, ServicesOneSection.jsx, and any component with old slugs

---

## PHASE 3 — New IT Service Pages

Priority: HIGH

### Step 3.1 — Create AI/ML & Automation Service Page
Files to create:
  app/ai-ml-automation/page.jsx
  Add new key 'ai-ml-automation' in data/servicePages.js

Page content:
  Meta title: "AI & ML Development Company India | Intelligent Automation | WebDigiGrow"
  Meta description: "WebDigiGrow builds AI-powered automation, machine learning models, intelligent workflows and data-driven systems for Indian businesses ready to scale smarter."
  H1: "AI, Machine Learning & Intelligent Automation"
  Intro: WebDigiGrow designs and develops AI-powered systems, ML models and intelligent automation workflows that help businesses reduce manual work, surface insights from data and build smarter customer experiences.
  Key points:
    - Custom AI model integration and API-based AI feature development
    - Machine learning pipelines for predictions, classification and recommendations
    - Intelligent workflow automation replacing repetitive operations
    - Chatbot, voice bot and AI assistant development
    - Data pipeline, reporting automation and business intelligence dashboards
  FAQs:
    - Do you build AI features into existing software? Yes, we can add AI layers.
    - What kind of automation do you build? Document processing, lead scoring, notification flows, report generation, customer journey automation.
    - Do you need a large dataset? Not always. We start small and improve iteratively.

### Step 3.2 — Enrich existing service pages with IT-focused content
Each page in servicePages.js needs expanded content covering:
  - Technologies used
  - Process steps
  - What is included / deliverables
  - Additional keyword-rich H2 sections

---

## PHASE 4 — Blog System Implementation

Priority: HIGH

### Step 4.1 — Create blog data file
File to create: data/blogPosts.js
Structure: array of post objects each with: slug, title, category, date, author, image, excerpt, body, tags, metaTitle, metaDescription

10 seed posts to write:
  1. why-every-indian-business-needs-a-custom-website-in-2026
  2. how-crm-automation-transforms-sales-for-indian-smbs
  3. react-native-vs-flutter-2026
  4. ai-automation-for-small-business-where-to-start
  5. what-is-technical-seo-and-why-it-matters
  6. custom-software-vs-saas-when-to-build-your-own
  7. healthcare-branding-building-trust-in-regulated-market
  8. how-to-improve-google-core-web-vitals
  9. 10-signs-your-business-needs-a-crm-now
  10. digital-marketing-roi-how-to-measure-what-matters

### Step 4.2 — Create dynamic blog post route
File to create: app/blog/[slug]/page.jsx
Must use: generateStaticParams(), generateMetadata()
Add Article schema markup per post

### Step 4.3 — Update blog listing page to be dynamic
File: app/blog/page.jsx
Component: components/sections/BlogOneSection.jsx
Make it render from blogPosts.js instead of static hardcoded cards

### Step 4.4 — Update homepage BlogOneSection to pull top 3 posts dynamically

---

## PHASE 5 — Industry Pages

Priority: MEDIUM

### Step 5.1 — Create reusable IndustryDetailSection component
File: components/sections/IndustryDetailSection.jsx

### Step 5.2 — Create industry data file
File: data/industryPages.js

### Step 5.3 — Create industry route pages
  app/industries/healthcare/page.jsx
  app/industries/ecommerce/page.jsx
  app/industries/education/page.jsx
  app/industries/real-estate/page.jsx
  app/industries/b2b-services/page.jsx
  app/industries/startups/page.jsx

### Step 5.4 — Update Header Industries dropdown
File: components/layout/Header.jsx
Link each dropdown item to its actual industry page

### Step 5.5 — Add industry routes to sitemap.js

---

## PHASE 6 — SEO Metadata Enrichment

Priority: HIGH

### Step 6.1 — Per-page metadata for all service pages

/website-development
  title: "Website Development Company India | Next.js Websites | WebDigiGrow"
  description: "WebDigiGrow builds fast, responsive, SEO-ready websites and web portals for Indian businesses. Expert Next.js website development from Delhi."

/app-development
  title: "App Development Company India | Web & Mobile Apps | WebDigiGrow"
  description: "Custom web and mobile app development for startups and enterprises. WebDigiGrow builds React Native, Flutter and web apps that scale."

/crm-development
  title: "CRM Development Agency India | Custom CRM & Automation | WebDigiGrow"
  description: "WebDigiGrow builds custom CRM systems and automation workflows that organize leads, follow-ups, pipelines and reporting for Indian businesses."

/custom-software-development
  title: "Custom Software Development India | Enterprise Software | WebDigiGrow"
  description: "Enterprise-grade custom software, portals, dashboards and internal tools built by WebDigiGrow for growing Indian businesses."

/ai-ml-automation
  title: "AI ML Development Company India | Intelligent Automation | WebDigiGrow"
  description: "WebDigiGrow builds AI features, ML models and intelligent automation systems for businesses ready to scale smarter in 2026."

/branding-design
  title: "Branding & Design Agency India | Healthcare Branding | WebDigiGrow"
  description: "Brand identity, visual design, packaging and healthcare branding from WebDigiGrow — built for trust and market authority."

/digital-marketing-seo
  title: "Digital Marketing Agency India | SEO & Performance Marketing | WebDigiGrow"
  description: "SEO, performance marketing, SMM and growth campaigns from WebDigiGrow — engineered for leads, ROAS and top Google rankings."

### Step 6.2 — Add Service schema per service page (in page.jsx files)

### Step 6.3 — Add BreadcrumbList schema to all inner pages

### Step 6.4 — Update global metadata in layout.jsx
  New title: "WebDigiGrow | IT Company India — Websites, Apps, CRM, AI & Digital Marketing"

### Step 6.5 — Update sitemap.js with all new routes and dynamic lastModified

### Step 6.6 — Update robots.js to verify sitemap URL

---

## PHASE 7 — Homepage Content Overhaul

Priority: HIGH

### Step 7.1 — Update HeroSection.jsx
  Sub-title: "India's Leading IT & Digital Growth Company"
  H1: "We Build Websites, Apps, Software & AI Systems That Scale Your Business"
  Description: "WebDigiGrow is a full-stack IT and digital marketing company. We build enterprise websites, mobile apps, CRM systems, custom software, AI automation and digital marketing programs for Indian businesses ready to grow."

### Step 7.2 — Update ServicesOneSection.jsx
  Reorder cards: Custom Software > Website > App > CRM > AI/ML > Digital Marketing > Branding > Healthcare
  Fix all href to use new SEO-friendly slugs

### Step 7.3 — Update SlidingTextOneSection.jsx
  Text: "Websites • Apps • CRM Systems • Custom Software • AI Automation • Digital Marketing • SEO • Branding •"

### Step 7.4 — Update CounterOneSection.jsx
  Counters: 100+ Projects Delivered | 50+ Happy Clients | 6+ Years Experience | 10+ Technologies

### Step 7.5 — Update AboutOneSection.jsx
  Lead paragraph must mention: custom software, web apps, CRM, AI automation, digital marketing

### Step 7.6 — Update WhyChooseOneSection.jsx
  IT-focused reasons:
    1. Full-stack IT company, not just marketing
    2. Next.js & modern tech stack
    3. End-to-end: design to deployment
    4. SEO-ready builds from day one
    5. Post-launch support and maintenance

---

## PHASE 8 — New Required Pages

Priority: MEDIUM

### Step 8.1 — Create Privacy Policy page
  File: app/privacy-policy/page.jsx

### Step 8.2 — Create Terms of Service page
  File: app/terms-of-service/page.jsx

### Step 8.3 — Enhance Portfolio/Projects page
  File: app/projects/page.jsx
  Add: data/portfolioProjects.js with real project cards
  Add category filter: Website, App, CRM, Branding, Marketing

### Step 8.4 — Enhance About page
  Add: team section, story timeline, technology expertise, client logos

---

## PHASE 9 — Technical Performance & SEO Foundations

Priority: MEDIUM

### Step 9.1 — next.config.js — redirects + security headers + image config
### Step 9.2 — Replace <img> tags with Next.js <Image> component in key components
  Priority: HeroSection, ServicesOneSection, BlogOneSection, AboutOneSection
### Step 9.3 — Add canonical per page via metadata alternates
### Step 9.4 — Add loading=lazy to non-above-fold images
### Step 9.5 — Update sameAs in structuredData.js with all social profile URLs
  Add: facebook, linkedin, instagram, twitter URLs

---

## PHASE 10 — Google Search Console & Analytics

Priority: MEDIUM (manual tasks)

### Step 10.1 — Submit sitemap at https://webdigigrow.com/sitemap.xml
  Google verification tag already in layout.jsx: 83_gVg1SLQF2jhJZJPEgfjadaIs7ksIEHV8T7kPIvxA

### Step 10.2 — Add Google Analytics 4 script to layout.jsx

### Step 10.3 — Request indexing for all new pages via GSC URL Inspection

---

## Files to Modify Summary

components/sections/ServicesOneSection.jsx — Phase 1, 2, 7
components/layout/Header.jsx — Phase 1, 2, 5
components/layout/Footer.jsx — Phase 1, 2
components/sections/HeroSection.jsx — Phase 7
components/sections/BlogOneSection.jsx — Phase 4
components/sections/CounterOneSection.jsx — Phase 7
components/sections/SlidingTextOneSection.jsx — Phase 7
components/sections/WhyChooseOneSection.jsx — Phase 7
components/sections/AboutOneSection.jsx — Phase 7, 8
data/servicePages.js — Phase 2, 3
data/structuredData.js — Phase 9
app/sitemap.js — Phase 2, 5, 6
app/robots.js — Phase 9
app/layout.jsx — Phase 6

## Files to Rename (app/ route folders)

app/business-consulting/ -> app/website-development/
app/boost-productivity/ -> app/app-development/
app/data-analysis/ -> app/crm-development/
app/financial-growth-consulting/ -> app/custom-software-development/
app/creative-brand-strategy/ -> app/branding-design/
app/digital-marketing-solutions/ -> app/digital-marketing-seo/

## Files to Create

next.config.js — Phase 2, 9
app/ai-ml-automation/page.jsx — Phase 3
app/blog/[slug]/page.jsx — Phase 4
data/blogPosts.js — Phase 4
data/industryPages.js — Phase 5
data/portfolioProjects.js — Phase 8
components/sections/IndustryDetailSection.jsx — Phase 5
app/industries/healthcare/page.jsx — Phase 5
app/industries/ecommerce/page.jsx — Phase 5
app/industries/education/page.jsx — Phase 5
app/industries/real-estate/page.jsx — Phase 5
app/industries/b2b-services/page.jsx — Phase 5
app/industries/startups/page.jsx — Phase 5
app/privacy-policy/page.jsx — Phase 8
app/terms-of-service/page.jsx — Phase 8

---

## Tech Stack Reference

Framework:  Next.js (App Router) — read AGENTS.md before any code changes
Language:   JavaScript (JSX) — no TypeScript
Styling:    CSS theme files in /public/assets/css/ — no Tailwind, no CSS modules
Data:       JS data files in /data/ (no database, no CMS)
Images:     /public/assets/img/ and /public/assets/images/
Scripts:    jQuery-based, loaded via next/script afterInteractive

## Key Conventions (Do Not Break)

1. Read AGENTS.md before writing any Next.js code — breaking changes from standard Next.js
2. No TypeScript — all files are .jsx or .js
3. No CSS Modules or Tailwind — use existing CSS class names from the theme
4. Images reference path starts with /assets/img/ (served from /public/assets/img/)
5. Data files go in /data/ — keep content separate from components
6. All href must use new SEO slugs after Phase 2 is complete
7. Do NOT remove jQuery scripts from layout.jsx — theme depends on them
8. generateMetadata() must be used for dynamic pages
9. generateStaticParams() must be used for any [slug] dynamic route

---

## Business Information

Company:   WebDigiGrow
Website:   https://webdigigrow.com
Email:     info@webdigigrow.com
Phone:     +91 7303763053, +91 8218228524
Address:   Ashok Vihar, Shiv Market, Delhi 110052
Facebook:  https://www.facebook.com/webdigigrow
LinkedIn:  https://www.linkedin.com/company/webdigigrow
Instagram: https://www.instagram.com/webdigigrow/
Twitter:   https://twitter.com/webdigigrow
Google Verification Tag: 83_gVg1SLQF2jhJZJPEgfjadaIs7ksIEHV8T7kPIvxA

---

Last updated: 2026-09-19
This file lives at: D:\DIGITALLY BIRD\2026\github\webdigigrow\WEBDIGIGROW_MASTER_PLAN.md




