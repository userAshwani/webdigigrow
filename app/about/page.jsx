import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import AboutOneSection from '@/components/sections/AboutOneSection';
import CounterOneSection from '@/components/sections/CounterOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import ProcessOneSection from '@/components/sections/ProcessOneSection';

export const metadata = pageMetadata({
  title: "About WebDigiGrow | Website & App Developers in Delhi NCR",
  description:
    "WebDigiGrow is a website and mobile app development team serving Delhi NCR and India. Learn how we work, what we build and why businesses choose us.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader title="About Us" current="About" />
      <AboutOneSection />
      <CounterOneSection />
      <ProcessOneSection />
      <CTAOneSection />
    </PageShell>
  );
}
