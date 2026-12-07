import { pageMetadata } from '@/data/seo';
import PageShell from '@/components/layout/PageShell';
import CompanyOverview from '@/components/brochure/CompanyOverview';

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
