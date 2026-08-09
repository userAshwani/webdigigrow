import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import AboutOneSection from '@/components/sections/AboutOneSection';
import BrandOneSection from '@/components/sections/BrandOneSection';
import CounterOneSection from '@/components/sections/CounterOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import ProcessOneSection from '@/components/sections/ProcessOneSection';
import TestimonialOneSection from '@/components/sections/TestimonialOneSection';

export const metadata = {
  title: 'About WebDigiGrow | Software, Marketing & Healthcare Branding',
  description:
    'Learn about WebDigiGrow, an enterprise software and digital marketing agency building websites, apps, CRM systems, automation, SEO and healthcare branding.'
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader title="About Us" current="About" />
      <AboutOneSection />
      <CounterOneSection />
      <ProcessOneSection />
      <TestimonialOneSection />
      <BrandOneSection />
      <CTAOneSection />
    </PageShell>
  );
}
