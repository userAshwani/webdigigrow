import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import CounterOneSection from '@/components/sections/CounterOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import PortfolioOneSection from '@/components/sections/PortfolioOneSection';

export const metadata = pageMetadata({
  title: "Our Work: Websites, Apps & CRM Systems | WebDigiGrow",
  description:
    "See the kind of websites, mobile apps, e-commerce stores and CRM systems WebDigiGrow builds for businesses in Delhi NCR and across India.",
  path: "/projects"
});

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader title="Portfolio" current="Projects" />
      <PortfolioOneSection />
      <CounterOneSection />
      <CTAOneSection />
    </PageShell>
  );
}
