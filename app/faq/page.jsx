import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import CTAOneSection from '@/components/sections/CTAOneSection';
import FaqOneSection from '@/components/sections/FaqOneSection';
import ProcessOneSection from '@/components/sections/ProcessOneSection';

export const metadata = {
  title: 'Process & FAQs | WebDigiGrow',
  description:
    'Review WebDigiGrow process and answers about websites, apps, CRM, automation, SEO, performance marketing and healthcare branding projects.'
};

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
