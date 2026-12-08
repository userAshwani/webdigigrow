import CompanyOverview from "@/components/brochure/CompanyOverview";
import PageShell from "@/components/site/PageShell";
import JsonLd from "@/components/ui/JsonLd";
import { SITE_URL } from "@/data/business";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Company Overview & Brochure | WebDigiGrow",
  description:
    "The WebDigiGrow company overview: website, mobile app, CRM and SEO services, our process and how to start. Download the brochure as a PDF.",
  path: "/company-overview"
});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Company Overview" }
  ]
};

export default function CompanyOverviewPage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumb} />
      <CompanyOverview />
    </PageShell>
  );
}
