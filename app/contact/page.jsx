import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ContactOneSection from '@/components/sections/ContactOneSection';
import FaqOneSection from '@/components/sections/FaqOneSection';
import FindUsOnGoogle from '@/components/common/FindUsOnGoogle';

export const metadata = pageMetadata({
  title: "Contact WebDigiGrow | Free Website & App Quote in Delhi",
  description:
    "Call or WhatsApp +91 73037 63053 or send your requirement for a free website, e-commerce or mobile app development quote. Serving Delhi NCR and all of India.",
  path: "/contact"
});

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
