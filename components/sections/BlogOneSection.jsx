import { blogPosts } from '@/data/blogPosts';

const animations = ['fadeInLeft', 'fadeInUp', 'fadeInRight'];

export default function BlogOneSection({ limit = 3 }) {
  const posts = blogPosts.slice(0, limit);

  return (
    <>
        <section className="blog-one">
          <div className="container">
            <div className="section-title text-center sec-title-animation animation-style2">
              <div className="section-title__tagline-box">
                <div className="section-title__tagline-shape" />
                <span className="section-title__tagline">News &amp; Updates</span>
                <div className="section-title__tagline-shape" />
              </div>
              <h2 className="section-title__title title-animation">Smart strategies and stories <br /> from the digital
                world.
              </h2>
            </div>
            <div className="row">
              {posts.map((post, index) => (
                <div
                  key={post.slug}
                  className={`col-xl-4 col-lg-6 col-md-6 wow ${animations[index % 3]}`}
                  data-wow-delay={`${(index + 1) * 100}ms`}
                >
                  <div className="blog-one__single">
                    <div className="blog-one__single-inner">
                      <div className="blog-one__img-box">
                        <div className="blog-one__img">
                          <img src={post.image} alt={post.imageAlt} />
                          <div className="blog-one__plus">
                            <a href={`/blog/${post.slug}`}><i className="fas fa-plus" /></a>
                          </div>
                          <div className="blog-one__tag">
                            <a href={`/blog/${post.slug}`}>{post.tag}</a>
                          </div>
                        </div>
                        <div className="blog-one__date">
                          <p>{post.dateShort.split(' ')[0]} <span>{post.dateShort.split(' ')[1]}</span></p>
                        </div>
                      </div>
                      <div className="blog-one__content">
                        <ul className="blog-one__meta list-unstyled">
                          <li>
                            <a href={`/blog/${post.slug}`}>
                              <span className="fas fa-user" />Admin
                            </a>
                          </li>
                          <li>
                            <a href={`/blog/${post.slug}`}>
                              <span className="fas fa-tag" />{post.category}
                            </a>
                          </li>
                        </ul>
                        <h3 className="blog-one__title"><a href={`/blog/${post.slug}`}>{post.shortTitle}</a></h3>
                        <p className="blog-one__text">{post.excerpt}</p>
                      </div>
                      <div className="blog-one__read-more">
                        <a href={`/blog/${post.slug}`}>Read More<span className="fas fa-arrow-right" /></a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {limit < blogPosts.length && (
              <div className="text-center" style={{ marginTop: '40px' }}>
                <a href="/blog" className="thm-btn">
                  View All Posts<span /><span /><span /><span /><span />
                </a>
              </div>
            )}
          </div>
        </section>
        
    </>
  );
}
