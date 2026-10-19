import { notFound } from 'next/navigation';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { getBlogPost, blogPosts } from '@/data/blogPosts';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// Next.js 16: params is a Promise and must be awaited.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `https://webdigigrow.com/blog/${post.slug}`
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `https://webdigigrow.com/blog/${post.slug}`,
      images: [{ url: `https://webdigigrow.com${post.image}`, alt: post.imageAlt }]
    }
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: `https://webdigigrow.com${post.image}`,
    datePublished: new Date(post.date).toISOString(),
    author: { '@type': 'Organization', name: 'WebDigiGrow', url: 'https://webdigigrow.com' },
    publisher: {
      '@type': 'Organization',
      name: 'WebDigiGrow',
      logo: { '@type': 'ImageObject', url: 'https://webdigigrow.com/assets/img/webdigigrow.png' }
    },
    mainEntityOfPage: `https://webdigigrow.com/blog/${post.slug}`
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <PageHeader title={post.shortTitle} current="Insights" />
      <section className="blog-details">
        <div className="container">
          <div className="row">
            {/* Main Content */}
            <div className="col-xl-8 col-lg-8">
              <div className="blog-details__left">
                <div className="blog-details__img">
                  <img src={post.image} alt={post.imageAlt} />
                </div>
                <div className="blog-details__content">
                  <ul className="blog-details__meta list-unstyled">
                    <li>
                      <span className="fas fa-user" /> Admin
                    </li>
                    <li>
                      <span className="fas fa-calendar" /> {post.date}
                    </li>
                    <li>
                      <span className="fas fa-tag" /> {post.category}
                    </li>
                  </ul>
                  <h1 className="blog-details__title">{post.title}</h1>
                  <p className="blog-details__text">{post.excerpt}</p>
                  {post.content.map((block, i) => {
                    if (block.type === 'h2') {
                      return (
                        <h2 key={i} className="blog-details__subtitle">
                          {block.text}
                        </h2>
                      );
                    }
                    if (block.type === 'ul') {
                      return (
                        <ul key={i} className="blog-details__text" style={{ paddingLeft: '22px', listStyle: 'disc' }}>
                          {block.items.map((item) => (
                            <li key={item} style={{ marginBottom: '8px' }}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={i} className="blog-details__text">
                        {block.text}
                      </p>
                    );
                  })}
                </div>
                {/* Share + Tags */}
                <div className="blog-details__bottom">
                  <p className="blog-details__tags">
                    <span>Tags: </span>
                    <a href="/blog">{post.tag}</a>
                    <a href="/blog">{post.category}</a>
                  </p>
                  <div className="blog-details__social-list">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=https://webdigigrow.com/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-facebook-f" />
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=https://webdigigrow.com/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-linkedin-in" />
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=https://webdigigrow.com/blog/${post.slug}&text=${encodeURIComponent(post.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-twitter" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* Sidebar */}
            <div className="col-xl-4 col-lg-4">
              <div className="blog-details__sidebar">
                {/* CTA */}
                <div className="sidebar__single sidebar__cta-box">
                  <div className="sidebar__cta-bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/service-details-sidebar-contact-bg.jpg)' }} />
                  <div className="sidebar__cta-content">
                    <div className="icon">
                      <span className="icon-phone-call" />
                    </div>
                    <h3>
                      <a href="tel:+917303763053">+91 7303763053</a>
                    </h3>
                    <p>Talk to our team about your project</p>
                    <a className="thm-btn" href="/contact">
                      Get A Quote<span /><span /><span /><span /><span />
                    </a>
                  </div>
                </div>
                {/* Recent Posts */}
                <div className="sidebar__single sidebar__post">
                  <h3 className="sidebar__title">Recent Posts</h3>
                  <ul className="sidebar__post-list list-unstyled">
                    {otherPosts.map((p) => (
                      <li key={p.slug}>
                        <div className="sidebar__post-image">
                          <img src={p.image} alt={p.imageAlt} />
                        </div>
                        <div className="sidebar__post-content">
                          <h4>
                            <a href={`/blog/${p.slug}`}>{p.shortTitle}</a>
                          </h4>
                          <p className="sidebar__post-date">
                            <span className="fas fa-calendar" /> {p.date}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Categories */}
                <div className="sidebar__single sidebar__category">
                  <h3 className="sidebar__title">Categories</h3>
                  <ul className="sidebar__category-list list-unstyled">
                    <li><a href="/blog">Technology</a></li>
                    <li><a href="/blog">Marketing</a></li>
                    <li><a href="/blog">Healthcare</a></li>
                    <li><a href="/blog">Business</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTAOneSection />
    </PageShell>
  );
}

