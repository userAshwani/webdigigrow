import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import BlogOneSection from '@/components/sections/BlogOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';

export const metadata = {
  title: 'Insights | WebDigiGrow',
  description:
    'Read WebDigiGrow insights about custom software, CRM automation, website development, SEO, digital marketing and healthcare branding.'
};

export default function BlogPage() {
  return (
    <PageShell>
      <PageHeader title="Insights" current="Blog" />
      <BlogOneSection />
      <CTAOneSection />
    </PageShell>
  );
}
