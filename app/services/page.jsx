import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import CapabilitiesOneSection from '@/components/sections/CapabilitiesOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import ServiceDeliverablesSection from '@/components/sections/ServiceDeliverablesSection';
import ServicesOneSection from '@/components/sections/ServicesOneSection';
import WhyChooseOneSection from '@/components/sections/WhyChooseOneSection';

export const metadata = {
  title: 'Services | WebDigiGrow',
  description:
    'Explore WebDigiGrow services for website development, app development, CRM automation, custom software, branding, SEO and digital marketing.'
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHeader title="Services" />
      <ServicesOneSection />
      <CapabilitiesOneSection />
      <ServiceDeliverablesSection />
      <WhyChooseOneSection />
      <CTAOneSection />
    </PageShell>
  );
}
