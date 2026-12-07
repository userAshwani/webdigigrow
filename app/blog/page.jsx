import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import BlogOneSection from '@/components/sections/BlogOneSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { blogPosts } from '@/data/blogPosts';

export const metadata = pageMetadata({
  title: "Website, App & SEO Guides for Businesses | WebDigiGrow Blog",
  description:
    "Practical guides on website development cost, mobile apps, e-commerce, CRM, SEO and digital marketing for businesses in Delhi NCR and across India.",
  path: "/blog"
});

export default function BlogPage() {
  return (
    <PageShell>
      <PageHeader title="Insights" current="Blog" />
      <BlogOneSection limit={blogPosts.length} />
      <CTAOneSection />
    </PageShell>
  );
}
