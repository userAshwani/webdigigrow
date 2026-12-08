import BlogGrid from "@/components/blocks/BlogGrid";
import CtaBand from "@/components/blocks/CtaBand";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import { blogPosts } from "@/data/blogPosts";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Website, App & SEO Guides for Businesses | WebDigiGrow Blog",
  description:
    "Practical guides on website development cost, mobile apps, e-commerce, CRM, SEO and digital marketing for businesses in Delhi NCR and across India.",
  path: "/blog"
});

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Blog"
        icon="bookOpen"
        tone="teal"
        title="Guides on websites, apps and getting more customers online"
        current="Blog"
        intro="Straightforward advice for business owners in India: what things cost, what actually works, and what to avoid."
      />
      <BlogGrid posts={blogPosts} heading={false} />
      <CtaBand />
    </PageShell>
  );
}
