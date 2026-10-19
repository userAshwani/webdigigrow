import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ContactOneSection from '@/components/sections/ContactOneSection';
import FaqOneSection from '@/components/sections/FaqOneSection';
import FindUsOnGoogle from '@/components/common/FindUsOnGoogle';

export const metadata = {
  title: 'Contact WebDigiGrow | Get A Quote',
  description:
    'Contact WebDigiGrow for website development, app development, CRM automation, custom software, SEO, digital marketing and branding.'
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader title="Contact Us" current="Contact" />
      <ContactOneSection />
      <div className="container" style={{ marginTop: '-20px', marginBottom: '60px' }}>
        <FindUsOnGoogle />
      </div>
      <FaqOneSection />
    </PageShell>
  );
}
