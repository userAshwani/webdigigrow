import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ServiceDetailSection from '@/components/sections/ServiceDetailSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { servicePages } from '@/data/servicePages';

const service = servicePages['digital-marketing-seo'];

export const metadata = pageMetadata({
  title: "SEO & Digital Marketing Agency in Delhi | WebDigiGrow",
  description:
    "SEO, local SEO, Google Business Profile, Google Ads and social media marketing for Delhi NCR businesses that want more calls and enquiries from Google.",
  path: "/digital-marketing-seo",
  keywords: ["SEO company in Delhi", "digital marketing agency Delhi", "local SEO services Delhi", "Google Ads agency Delhi"]
});

export default function DigitalMarketingSeoPage() {
  return (
    <PageShell>
      <PageHeader title={service.title} current={service.shortTitle} />
      <ServiceDetailSection service={service} />
      <CTAOneSection />
    </PageShell>
  );
}
