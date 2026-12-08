import BlogBrowser from "@/components/blocks/BlogBrowser";
import CtaBand from "@/components/blocks/CtaBand";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import { blogPosts } from "@/data/blogPosts";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Website, App & SEO Guides for Businesses | WebDigiGrow Blog",
  description:
    "Practical guides on websites, mobile apps, e-commerce, CRM, custom software, AI, SEO and branding for businesses in Delhi NCR and across India.",
  path: "/blog"
});

// Filter topics on the blog page, matched by each article's service link.
const topics = [
  { id: "websites", label: "Websites", tone: "blue", icon: "globe", services: ["/website-development"] },
  { id: "apps", label: "Mobile apps", tone: "green", icon: "smartphone", services: ["/app-development"] },
  { id: "software", label: "CRM & software", tone: "violet", icon: "layers", services: ["/crm-development", "/custom-software-development"] },
  { id: "ai", label: "AI & automation", tone: "pink", icon: "cpu", services: ["/ai-ml-automation"] },
  { id: "marketing", label: "SEO & marketing", tone: "orange", icon: "trendingUp", services: ["/digital-marketing-seo"] },
  { id: "branding", label: "Branding & design", tone: "amber", icon: "penTool", services: ["/branding-design"] }
];

const topicFor = (service) => topics.find((t) => t.services.includes(service))?.id || "websites";

export default function BlogPage() {
  // Only what the cards need is sent to the browser, not the article bodies.
  const posts = blogPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    tag: p.tag,
    category: p.category,
    date: p.date,
    image: p.image,
    excerpt: p.excerpt,
    topic: topicFor(p.service)
  }));

  return (
    <PageShell>
      <PageHero
        eyebrow="Blog"
        icon="bookOpen"
        tone="teal"
        title="Guides on websites, apps and getting more customers online"
        current="Blog"
        intro={`${posts.length} straightforward guides for business owners in India: how things work, what to plan for, and what to avoid.`}
      />
      <BlogBrowser posts={posts} topics={topics.map(({ services, ...t }) => t)} />
      <CtaBand />
    </PageShell>
  );
}
