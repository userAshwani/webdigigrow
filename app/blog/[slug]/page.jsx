import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogGrid from "@/components/blocks/BlogGrid";
import CtaBand from "@/components/blocks/CtaBand";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts, getBlogPost } from "@/data/blogPosts";
import { business, SITE_URL, whatsappLink } from "@/data/business";
import { pageMetadata } from "@/data/seo";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// Next.js 16: params is a Promise and must be awaited.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const meta = pageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: { url: post.image, alt: post.imageAlt },
    type: "article"
  });
  return { ...meta, openGraph: { ...meta.openGraph, publishedTime: new Date(post.date).toISOString() } };
}

function readingMinutes(post) {
  const words = post.content
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== post.slug);
  const recent = others.slice(0, 4);
  const related = others.filter((p) => p.category === post.category).slice(0, 3);
  const url = `${SITE_URL}/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_URL}${post.image}`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: { "@type": "Organization", name: "WebDigiGrow", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: url
  };

  return (
    <PageShell>
      <JsonLd data={articleSchema} />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        intro={post.excerpt}
        crumbs={[{ href: "/blog", label: "Blog" }]}
        current={post.shortTitle}
      >
        <div className="article__meta">
          <span>
            <Icon name="calendar" size={16} /> <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{post.date}</time>
          </span>
          <span>
            <Icon name="clock" size={16} /> {readingMinutes(post)} min read
          </span>
          <span>
            <Icon name="users" size={16} /> WebDigiGrow Team
          </span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container article-layout">
          <article>
            <div className="article__cover">
              <Image src={post.image} alt={post.imageAlt} width={1200} height={630} sizes="(max-width: 960px) 100vw, 800px" preload />
            </div>
            <div className="prose">
              {post.content.map((block, i) => {
                if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
                if (block.type === "ul") {
                  return (
                    <ul key={i}>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={i}>{block.text}</p>;
              })}
            </div>
            <div className="pill-row" style={{ marginTop: 32 }}>
              <span className="pill">{post.category}</span>
              <span className="pill">{post.tag}</span>
              <a className="pill" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={14} /> Share
              </a>
              <a className="pill" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={14} /> Share
              </a>
            </div>
          </article>

          <aside className="article__aside">
            <div className="aside-card">
              <h3>Need a website or app for your business?</h3>
              <p>Talk to our team for a free consultation and a fixed quote.</p>
              <button type="button" className="btn btn--primary btn--block" data-quote>
                Get a free quote
              </button>
              <a className="btn btn--dark btn--block" href={`tel:${business.phone}`}>
                <Icon name="phone" size={18} /> {business.phoneDisplay}
              </a>
              <a className="btn btn--wa btn--block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
            <nav className="recent-posts" aria-label="Recent articles">
              <h3>Recent articles</h3>
              {recent.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}>
                  <Image src={p.image} alt="" width={168} height={88} />
                  <span>
                    <strong>{p.shortTitle}</strong>
                    <small>{p.date}</small>
                  </span>
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>

      {related.length ? <BlogGrid posts={related} /> : null}
      <CtaBand />
    </PageShell>
  );
}
