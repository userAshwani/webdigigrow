import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ServiceDetailSection from '@/components/sections/ServiceDetailSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { servicePages } from '@/data/servicePages';

const service = servicePages['custom-software-development'];

export const metadata = pageMetadata({
  title: "Custom Software Development Company in Delhi | WebDigiGrow",
  description:
    "Custom software, web portals, dashboards and business automation built for your process. WebDigiGrow develops scalable software for businesses across India.",
  path: "/custom-software-development",
  keywords: ["custom software development company Delhi", "software development company India", "web portal development", "business software development"]
});

export default function CustomSoftwareDevelopmentPage() {
  return (
    <PageShell>
      <PageHeader title={service.title} current={service.shortTitle} />
      <ServiceDetailSection service={service} />
      <CTAOneSection />
    </PageShell>
  );
}
