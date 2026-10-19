export default function HeroSection() {
  return (
    <>
        <section className="banner-one">
          <div className="banner-one__shape-bg" style={{backgroundImage: 'url(/assets/images/shapes/banner-one-shape-bg.png)'}}>
          </div>
          <div className="banner-one__bg-box">
            <div className="banner-one__bg-outer" />
            <div className="banner-one__bg" style={{backgroundImage: 'url(/assets/img/webdigigrow-hero-slide-1.jpg)'}}>
            </div>
          </div>
          <div className="banner-one__shape-1 float-bob-x">
            <img src="/assets/images/shapes/banner-one-shape-1.png" alt="" />
          </div>
          <div className="banner-one__shape-2 float-bob-y">
            <img src="/assets/images/shapes/banner-one-shape-2.png" alt="" />
          </div>
          <div className="banner-one__shape-3 img-bounce">
            <img src="/assets/images/shapes/banner-one-shape-3.png" alt="" />
          </div>
          <div className="banner-one__shape-4">
            <img src="/assets/images/shapes/banner-one-shape-4.png" alt="" />
          </div>
          <div className="container">
            <div className="banner-one__inner">
              <div className="row">
                <div className="col-xl-12">
                  <div className="banner-one__left">
                    <div className="banner-one__title-box">
                      <div className="banner-one__sub-title">
                        <p>Enterprise Digital Transformation Agency</p>
                      </div>
                      <h2 className="banner-one__title">We Build Digital <br /> Infrastructure That <br /> Scales
                      </h2>
                    </div>
                    <p className="banner-one__text">WebDigiGrow builds enterprise websites, mobile apps, CRM
                      platforms, automation engines, healthcare branding systems and revenue-focused
                      marketing programs. From strategy to execution, we turn digital ambition into
                      measurable business growth.</p>
                    <div className="banner-one__thm-and-other-btn-box">
                      <div className="banner-one__btn-box">
                        <a className="thm-btn" href="#portfolio">Explore Our Work
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                        </a>
                      </div>
                      <div className="banner-one__btn-box">
                        <a className="thm-btn" href="/company-overview">Company Overview
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                        </a>
                      </div>
                    </div>
                    {/*Banner Bottom Start */}
                    <div className="banner-one__slider-outer">
                      <div className="banner-one__discount-box">
                        <h3>Grow</h3>
                        <p>Your Business</p>
                      </div>
                      <div className="banner-one__happy-customer">
                        <ul className="list-unstyled banner-one__happy-customer-list">
                          <li>
                            <div className="banner-one__happy-customer-img">
                              <img src="/assets/img/webdigigrow-happy-avatar-1.png" alt="" />
                            </div>
                          </li>
                          <li>
                            <div className="banner-one__happy-customer-img">
                              <img src="/assets/img/webdigigrow-happy-avatar-2.png" alt="" />
                            </div>
                          </li>
                          <li>
                            <div className="banner-one__happy-customer-img">
                              <div className="banner-one__happy-customer-plus">
                                <i className="fas fa-plus" />
                              </div>
                            </div>
                          </li>
                        </ul>
                        <div className="banner-one__happy-customer-count-box">
                          <div className="banner-one__happy-customer-count-box-inner count-box">
                            <p className="count-text" data-stop={4} data-speed={1500}>00</p>
                            <span>+</span>
                          </div>
                          <p className="banner-one__happy-customer-text">Years Building Digital Products</p>
                        </div>
                      </div>
                      <div className="banner-one__slider">
                        <div className="slider-bg-slide" data-options="{ 
                                              &quot;delay&quot;: 10000, 
                                              &quot;transitionDuration&quot;: 4000, 
                                              &quot;slides&quot;: 
                                                  [ 
                                                  { &quot;src&quot;: &quot;assets/img/webdigigrow-hero-slide-1.jpg&quot; },
                                                  { &quot;src&quot;: &quot;assets/img/webdigigrow-hero-slide-2.jpg&quot; },
                                                  { &quot;src&quot;: &quot;assets/img/webdigigrow-hero-slide-3.jpg&quot; },
                                                  { &quot;src&quot;: &quot;assets/img/webdigigrow-hero-slide-4.jpg&quot; }
                                                  ], 
                                                  &quot;transition&quot;: &quot;fade&quot;, 
                                                  &quot;animation&quot;: &quot;random&quot;, 
                                                  &quot;animationDuration&quot;: &quot;10000&quot;, 
                                                  &quot;timer&quot;: false, 
                                                  &quot;align&quot;: &quot;top&quot; 
                                              }">
                        </div>
                      </div>
                    </div>
                    {/*Banner Bottom End */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
    </>
  );
}
