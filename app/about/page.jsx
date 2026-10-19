import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import AboutOneSection from '@/components/sections/AboutOneSection';
import CounterOneSection from '@/components/sections/CounterOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import ProcessOneSection from '@/components/sections/ProcessOneSection';

export const metadata = {
  title: 'About WebDigiGrow | Digital Growth Agency in Delhi',
  description:
    'Learn about WebDigiGrow, a Delhi-based digital growth agency building websites, apps, CRM systems, automation, SEO, digital marketing and branding.'
};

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
