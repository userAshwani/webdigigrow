export default function BlogOneSection() {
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
              {/*Blog One Single Start*/}
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInLeft" data-wow-delay="100ms">
                <div className="blog-one__single">
                  <div className="blog-one__single-inner">
                    <div className="blog-one__img-box">
                      <div className="blog-one__img">
                        <img src="/assets/img/webdigigrow-blog-software.jpg" alt="Custom software CRM and automation growth insights" />
                        <div className="blog-one__plus">
                          <a href="/blog-details"><i className="fas fa-plus" /></a>
                        </div>
                        <div className="blog-one__tag">
                          <a href="/blog-details">Business</a>
                        </div>
                      </div>
                      <div className="blog-one__date">
                        <p>25 <span>Feb</span></p>
                      </div>
                    </div>
                    <div className="blog-one__content">
                      <ul className="blog-one__meta list-unstyled">
                        <li>
                          <a href="/blog-details">
                            <span className="fas fa-user" />Admin
                          </a>
                        </li>
                        <li>
                          <a href="/blog-details">
                            <span className="fas fa-comments" />Comment
                          </a>
                        </li>
                      </ul>
                      <h3 className="blog-one__title"><a href="/blog-details">How Custom Software
                          Compounds Digital Growth</a></h3>
                      <p className="blog-one__text">Build operational advantage with websites, CRMs,
                        automation engines and platforms designed around measurable revenue.</p>
                    </div>
                    <div className="blog-one__read-more">
                      <a href="/blog-details">Read More<span className="fas fa-arrow-right" /></a>
                    </div>
                  </div>
                </div>
              </div>
              {/*Blog One Single End*/}
              {/*Blog One Single Start*/}
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="200ms">
                <div className="blog-one__single">
                  <div className="blog-one__single-inner">
                    <div className="blog-one__img-box">
                      <div className="blog-one__img">
                        <img src="/assets/img/webdigigrow-blog-seo.jpg" alt="SEO and performance marketing strategy insights" />
                        <div className="blog-one__plus">
                          <a href="/blog-details"><i className="fas fa-plus" /></a>
                        </div>
                        <div className="blog-one__tag">
                          <a href="/blog-details">Design</a>
                        </div>
                      </div>
                      <div className="blog-one__date">
                        <p>05 <span>Jun</span></p>
                      </div>
                    </div>
                    <div className="blog-one__content">
                      <ul className="blog-one__meta list-unstyled">
                        <li>
                          <a href="/blog-details">
                            <span className="fas fa-user" />Admin
                          </a>
                        </li>
                        <li>
                          <a href="/blog-details">
                            <span className="fas fa-comments" />Comment
                          </a>
                        </li>
                      </ul>
                      <h3 className="blog-one__title"><a href="/blog-details">SEO and Performance
                          Marketing for Market Leaders</a></h3>
                      <p className="blog-one__text">Turn search demand, paid media and social campaigns into
                        a predictable acquisition system for modern brands.</p>
                    </div>
                    <div className="blog-one__read-more">
                      <a href="/blog-details">Read More<span className="fas fa-arrow-right" /></a>
                    </div>
                  </div>
                </div>
              </div>
              {/*Blog One Single End*/}
              {/*Blog One Single Start*/}
              <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInRight" data-wow-delay="300ms">
                <div className="blog-one__single">
                  <div className="blog-one__single-inner">
                    <div className="blog-one__img-box">
                      <div className="blog-one__img">
                        <img src="/assets/img/webdigigrow-blog-healthcare.jpg" alt="Healthcare pharmaceutical branding and marketing insights" />
                        <div className="blog-one__plus">
                          <a href="/blog-details"><i className="fas fa-plus" /></a>
                        </div>
                        <div className="blog-one__tag">
                          <a href="/blog-details">Technology</a>
                        </div>
                      </div>
                      <div className="blog-one__date">
                        <p>13 <span>Aug</span></p>
                      </div>
                    </div>
                    <div className="blog-one__content">
                      <ul className="blog-one__meta list-unstyled">
                        <li>
                          <a href="/blog-details">
                            <span className="fas fa-user" />Admin
                          </a>
                        </li>
                        <li>
                          <a href="/blog-details">
                            <span className="fas fa-comments" />Comment
                          </a>
                        </li>
                      </ul>
                      <h3 className="blog-one__title"><a href="/blog-details">Healthcare Branding Systems
                          for Growing Clinics</a></h3>
                      <p className="blog-one__text">Create trusted healthcare brand assets, compliant
                        messaging and digital campaigns that help clinics and pharma teams grow.</p>
                    </div>
                    <div className="blog-one__read-more">
                      <a href="/blog-details">Read More<span className="fas fa-arrow-right" /></a>
                    </div>
                  </div>
                </div>
              </div>
              {/*Blog One Single End*/}
            </div>
          </div>
        </section>
        
    </>
  );
}
