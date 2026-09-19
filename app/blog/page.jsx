import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import BlogOneSection from '@/components/sections/BlogOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';

export const metadata = {
  title: 'Insights & Blog | Custom Software, SEO, AI & Digital Marketing | WebDigiGrow',
  description:
    'Read WebDigiGrow insights on custom software development, CRM automation, website development, SEO, AI automation, digital marketing and healthcare branding for Indian businesses.',
  alternates: {
    canonical: 'https://webdigigrow.com/blog'
  },
  openGraph: {
    title: 'Insights & Blog | WebDigiGrow',
    description:
      'Smart strategies and stories about software, SEO, AI automation, CRM and digital marketing for Indian businesses.',
    url: 'https://webdigigrow.com/blog'
  }
};

export default function BlogPage() {
  return (
    <PageShell>
      <PageHeader title="Insights" current="Blog" />
      <BlogOneSection limit={10} />
      <CTAOneSection />
    </PageShell>
  );
}
