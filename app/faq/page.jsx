import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import CTAOneSection from '@/components/sections/CTAOneSection';
import FaqOneSection from '@/components/sections/FaqOneSection';
import ProcessOneSection from '@/components/sections/ProcessOneSection';

export const metadata = pageMetadata({
  title: "Website & App Development FAQs: Cost & Timeline | WebDigiGrow",
  description:
    "Answers to common questions about website and mobile app development: cost, timelines, hosting, SEO, maintenance and how WebDigiGrow works with you.",
  path: "/faq"
});

export default function FaqPage() {
  return (
    <PageShell>
      <PageHeader title="Process & FAQs" current="FAQs" />
      <ProcessOneSection />
      <FaqOneSection />
      <CTAOneSection />
    </PageShell>
  );
}
