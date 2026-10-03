import PageShell from '@/components/layout/PageShell';
import CompanyOverview from '@/components/brochure/CompanyOverview';

export const metadata = {
  title: 'Company Overview | WebDigiGrow',
  description:
    'View the WebDigiGrow company overview: our services, process and team, and download it as a PDF brochure.'
};

export default function CompanyOverviewPage() {
  return (
    <PageShell>
      <CompanyOverview />
    </PageShell>
  );
}
