import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ServiceDetailSection from '@/components/sections/ServiceDetailSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { servicePages } from '@/data/servicePages';

const service = servicePages['website-development'];

export const metadata = pageMetadata({
  title: "Website Development Company in Delhi NCR | WebDigiGrow",
  description:
    "Professional website development in Delhi NCR: fast, mobile-friendly business websites, e-commerce stores and web apps built to rank on Google and bring enquiries.",
  path: "/website-development",
  keywords: ["website development company in Delhi", "website designer in Delhi", "web development company Delhi NCR", "business website development", "e-commerce website development Delhi", "website developer near me"]
});

export default function WebsiteDevelopmentPage() {
  return (
    <PageShell>
      <PageHeader title={service.title} current={service.shortTitle} />
      <ServiceDetailSection service={service} />
      <CTAOneSection />
    </PageShell>
  );
}
