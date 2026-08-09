# WebDigiGrow Next.js Page Conversion Plan

This project has been converted from a single static `index.html` into a Next.js App Router project. The remaining HTML templates in `themes/` are reference files only and should be converted into React pages step by step.

## Conversion Rules

- Build each route in Next.js using `app/` pages and shared React components.
- Keep the existing `Header` and `Footer` on every public page.
- Reuse the current assets from `public/assets`.
- Do not add new `.html` files.
- Do not copy full HTML pages directly into JSX without cleaning attributes and splitting reusable sections.
- Convert and push one page at a time after confirmation.
- Keep heavy/generated folders out of Git: `.next`, `node_modules`, `out`, `themes`.

## Phase 1: Main Navbar Pages

These are the first pages to create because they are visible directly in the header and footer.

| Priority | Route | Source Template | Status |
| --- | --- | --- | --- |
| 1 | `/` | `themes/index.html` | Done |
| 2 | `/about` | `themes/about.html` | Pending |
| 3 | `/services` | `themes/services.html` | Pending |
| 4 | `/projects` | `themes/projects.html` | Pending |
| 5 | `/faq` | `themes/faq.html` | Pending |
| 6 | `/blog` | `themes/blog.html` | Pending |
| 7 | `/contact` | `themes/contact.html` | Pending |

## Phase 2: Services Dropdown Pages

These pages come from the Services dropdown in the header and service links in the footer.

| Route | Source Template | Menu Label | Status |
| --- | --- | --- | --- |
| `/business-consulting` | `themes/business-consulting.html` | Website Development | Pending |
| `/boost-productivity` | `themes/boost-productivity.html` | App Development | Pending |
| `/data-analysis` | `themes/data-analysis.html` | CRM Development | Pending |
| `/financial-growth-consulting` | `themes/financial-growth-consulting.html` | Custom Software Development | Pending |
| `/creative-brand-strategy` | `themes/creative-brand-strategy.html` | Branding & Design | Pending |
| `/digital-marketing-solutions` | `themes/digital-marketing-solutions.html` | Digital Marketing & SEO | Pending |

## Phase 3: Industries Dropdown Pages

The current header points all Industries dropdown items to `/projects`. These can be split into dedicated pages later if you want separate industry landing pages.

| Proposed Route | Current Route | Menu Label | Status |
| --- | --- | --- | --- |
| `/industries/healthcare-pharma` | `/projects` | Healthcare & Pharma | Pending confirmation |
| `/industries/retail-ecommerce` | `/projects` | Retail & Ecommerce | Pending confirmation |
| `/industries/education-learning` | `/projects` | Education & Learning | Pending confirmation |
| `/industries/real-estate` | `/projects` | Real Estate | Pending confirmation |
| `/industries/b2b-services` | `/projects` | B2B Services | Pending confirmation |

## Phase 4: Detail And Utility Pages

These pages exist in `themes/` and can be converted after the main navigation pages.

| Route | Source Template | Status |
| --- | --- | --- |
| `/blog-details` | `themes/blog-details.html` | Pending |
| `/blog-left-sidebar` | `themes/blog-left-sidebar.html` | Pending |
| `/blog-right-sidebar` | `themes/blog-right-sidebar.html` | Pending |
| `/blog-standard` | `themes/blog-standard.html` | Pending |
| `/project-details` | `themes/project-details.html` | Pending |
| `/team` | `themes/team.html` | Pending |
| `/team-details` | `themes/team-details.html` | Pending |
| `/testimonials` | `themes/testimonials.html` | Pending |
| `/history` | `themes/history.html` | Pending |
| `/pricing` | `themes/pricing.html` | Pending |
| `/products` | `themes/products.html` | Pending |
| `/product-details` | `themes/product-details.html` | Pending |
| `/cart` | `themes/cart.html` | Pending |
| `/checkout` | `themes/checkout.html` | Pending |
| `/wishlist` | `themes/wishlist.html` | Pending |
| `/login` | `themes/login.html` | Pending |
| `/sign-up` | `themes/sign-up.html` | Pending |
| `/404` | `themes/404.html` | Pending |

## Theme Home Variants

These templates are alternate demos. They should not become public routes unless we decide to reuse sections from them.

| Source Template | Use |
| --- | --- |
| `themes/index-dark.html` | Reference only |
| `themes/index-one-page.html` | Reference only |
| `themes/index2.html` | Reference only |
| `themes/index2-one-page.html` | Reference only |
| `themes/index3.html` | Reference only |
| `themes/index3-one-page.html` | Reference only |

## Next Step

Start with `/about` using `themes/about.html`, then commit and push that single page before moving to `/services`.
