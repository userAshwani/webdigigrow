import CompanyOverview from "@/components/brochure/CompanyOverview";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Company Overview & Brochure | WebDigiGrow",
  description:
    "The WebDigiGrow company overview: website, mobile app, CRM and SEO services, our process and how to start. Download the brochure as a PDF.",
  path: "/company-overview"
});

export default function CompanyOverviewPage() {
  return (
    <PageShell>
      <CompanyOverview />
    </PageShell>
  );
}
