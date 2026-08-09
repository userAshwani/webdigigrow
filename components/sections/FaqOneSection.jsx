export default function FaqOneSection() {
  return (
    <>
        <section className="faq-one">
          <div className="container">
            <div className="row">
              <div className="col-xl-6 col-lg-5">
                <div className="faq-one__left wow slideInLeft" data-wow-delay="100ms" data-wow-duration="2500ms">
                  <div className="faq-one__contact-box">
                    <div className="faq-one__contact-box-bg-shape" style={{backgroundImage: 'url(/assets/images/shapes/faq-one-contact-box-bg-shape.png)'}}>
                    </div>
                    <div className="faq-one__author-box-inner">
                      <div className="faq-one__author-box">
                        <div className="faq-one__author-img">
                          <img src="/assets/img/webdigigrow-faq-avatar.png" alt="" />
                        </div>
                        <h4 className="faq-one__author-name"><a href="/about">WebDigiGrow</a></h4>
                        <p className="faq-one__author-sub-title">Growth Team</p>
                      </div>
                    </div>
                    <h3 className="faq-one__contact-title">Do you have more questions?</h3>
                    <p className="faq-one__contact-text">Speak with WebDigiGrow about a website, app, CRM,
                      automation engine, healthcare brand launch, SEO strategy or performance marketing
                      roadmap.</p>
                    <div className="faq-one__contact-social">
                      <a href="https://www.facebook.com/webdigigrow" target="_blank" rel="noopener noreferrer"><span className="fab fa-facebook-f" /></a>
                      <a href="https://www.linkedin.com/company/webdigigrow" target="_blank" rel="noopener noreferrer"><span className="fab fa-linkedin-in" /></a>
                      <a href="https://www.instagram.com/webdigigrow/" target="_blank" rel="noopener noreferrer"><span className="fab fa-instagram" /></a>
                      <a href="https://twitter.com/webdigigrow" target="_blank" rel="noopener noreferrer"><span className="fab fa-twitter" /></a>
                    </div>
                    <div className="faq-one__contact-number">
                      <a href="tel:+917303763053">+91 7303763053</a><br />
                      <a href="tel:+918218228524">+91 8218228524</a>
                    </div>
                    <div className="faq-one__contact-btn">
                      <a className="thm-btn" href="/contact">Shoot a Direct Call
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6 col-lg-7">
                <div className="faq-one__right">
                  <div className="section-title text-left sec-title-animation animation-style2">
                    <div className="section-title__tagline-box">
                      <span className="section-title__tagline">Got Questions?</span>
                      <div className="section-title__tagline-shape" />
                    </div>
                    <h2 className="section-title__title title-animation">We Have the Answers
                    </h2>
                  </div>
                  <div className="accrodion-grp" data-grp-name="faq-one-accrodion">
                    <div className="accrodion wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
                      <div className="accrodion-title">
                        <h4>What services does WebDigiGrow provide?</h4>
                      </div>
                      <div className="accrodion-content">
                        <div className="inner">
                          <p>We provide website development, app development, CRM development, custom
                            software, automation engines, graphic design, packaging, print design,
                            SEO, SMM, digital marketing and performance marketing.
                          </p>
                        </div>{/* /.inner */}
                      </div>
                    </div>
                    <div className="accrodion active wow fadeInRight" data-wow-delay="100ms" data-wow-duration="1500ms">
                      <div className="accrodion-title">
                        <h4>How long does it take to complete a project?</h4>
                      </div>
                      <div className="accrodion-content">
                        <div className="inner">
                          <p>Timelines depend on scope. A focused website may move quickly, while
                            custom software, CRM automation or healthcare branding programs require
                            structured discovery, build, launch and optimization phases.
                          </p>
                        </div>{/* /.inner */}
                      </div>
                    </div>
                    <div className="accrodion wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
                      <div className="accrodion-title">
                        <h4>Do you build custom websites and applications?</h4>
                      </div>
                      <div className="accrodion-content">
                        <div className="inner">
                          <p>Yes, we build responsive websites, mobile app experiences, business
                            dashboards, custom software platforms and connected digital products
                            tailored to your operations.
                          </p>
                        </div>{/* /.inner */}
                      </div>
                    </div>
                    <div className="accrodion wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
                      <div className="accrodion-title">
                        <h4>Can you help improve our website’s SEO?</h4>
                      </div>
                      <div className="accrodion-content">
                        <div className="inner">
                          <p>Yes, our SEO programs cover technical audits, content strategy, on-page
                            optimization, local visibility, performance tracking and conversion-led
                            search growth.
                          </p>
                        </div>{/* /.inner */}
                      </div>
                    </div>
                    <div className="accrodion wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
                      <div className="accrodion-title">
                        <h4>Do you offer ongoing support?</h4>
                      </div>
                      <div className="accrodion-content">
                        <div className="inner">
                          <p>Yes, we support launch, maintenance, analytics, SEO improvements,
                            campaign optimization, creative refreshes and software enhancements as
                            your business scales.
                          </p>
                        </div>{/* /.inner */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
    </>
  );
}
