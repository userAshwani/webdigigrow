import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ServiceDetailSection from '@/components/sections/ServiceDetailSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { servicePages } from '@/data/servicePages';

const service = servicePages['branding-design'];

export const metadata = pageMetadata({
  title: "Logo, Branding & UI/UX Design Agency in Delhi | WebDigiGrow",
  description:
    "Logo design, brand identity and UI/UX design for websites and mobile apps. WebDigiGrow helps Delhi NCR businesses look credible and convert more visitors.",
  path: "/branding-design",
  keywords: ["logo design Delhi", "branding agency Delhi", "UI UX design company Delhi", "brand identity design India"]
});

export default function BrandingDesignPage() {
  return (
    <PageShell>
      <PageHeader title={service.title} current={service.shortTitle} />
      <ServiceDetailSection service={service} />
      <CTAOneSection />
    </PageShell>
  );
}
