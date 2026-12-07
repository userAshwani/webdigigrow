import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ServiceDetailSection from '@/components/sections/ServiceDetailSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { servicePages } from '@/data/servicePages';

const service = servicePages['app-development'];

export const metadata = pageMetadata({
  title: "Android & iOS App Development Company in Delhi | WebDigiGrow",
  description:
    "Android and iOS app development in Delhi NCR: business apps, e-commerce apps and booking apps built with React Native and Flutter, from idea to Play Store launch.",
  path: "/app-development",
  keywords: ["mobile app development company in Delhi", "app developer in Delhi", "Android app development Delhi", "iOS app development Delhi", "React Native app development India", "Flutter app development India"]
});

export default function AppDevelopmentPage() {
  return (
    <PageShell>
      <PageHeader title={service.title} current={service.shortTitle} />
      <ServiceDetailSection service={service} />
      <CTAOneSection />
    </PageShell>
  );
}
