import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import CounterOneSection from '@/components/sections/CounterOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import PortfolioOneSection from '@/components/sections/PortfolioOneSection';

export const metadata = {
  title: 'Portfolio | WebDigiGrow',
  description:
    'See the kind of project work WebDigiGrow delivers across software, websites, CRM, automation and digital marketing.'
};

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
