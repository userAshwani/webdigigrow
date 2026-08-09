import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import BrandOneSection from '@/components/sections/BrandOneSection';
import CounterOneSection from '@/components/sections/CounterOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import PortfolioOneSection from '@/components/sections/PortfolioOneSection';
import TestimonialOneSection from '@/components/sections/TestimonialOneSection';

export const metadata = {
  title: 'Portfolio & Industries | WebDigiGrow',
  description:
    'See WebDigiGrow project work and industry experience across healthcare, ecommerce, education, real estate, B2B services, software and marketing.'
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader title="Portfolio" current="Projects" />
      <PortfolioOneSection />
      <CounterOneSection />
      <TestimonialOneSection />
      <BrandOneSection />
      <CTAOneSection />
    </PageShell>
  );
}
