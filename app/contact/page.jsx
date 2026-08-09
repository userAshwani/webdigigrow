import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ContactOneSection from '@/components/sections/ContactOneSection';
import FaqOneSection from '@/components/sections/FaqOneSection';

export const metadata = {
  title: 'Contact WebDigiGrow | Get A Quote',
  description:
    'Contact WebDigiGrow for website development, app development, CRM automation, custom software, SEO, digital marketing and healthcare branding.'
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader title="Contact Us" current="Contact" />
      <ContactOneSection />
      <FaqOneSection />
    </PageShell>
  );
}
