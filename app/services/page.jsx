import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import CapabilitiesOneSection from '@/components/sections/CapabilitiesOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import ServiceDeliverablesSection from '@/components/sections/ServiceDeliverablesSection';
import ServicesOneSection from '@/components/sections/ServicesOneSection';
import WhyChooseOneSection from '@/components/sections/WhyChooseOneSection';

export const metadata = pageMetadata({
  title: "Website, App & Software Development Services | WebDigiGrow",
  description:
    "Website development, Android & iOS app development, e-commerce, CRM, custom software and SEO services for businesses in Delhi NCR and across India.",
  path: "/services"
});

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
