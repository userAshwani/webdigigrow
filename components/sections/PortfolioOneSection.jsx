export default function PortfolioOneSection() {
  return (
    <>
        <section className="portfolio-one" id="portfolio">
          <div className="portfolio-one__top">
            <div className="container">
              <div className="portfolio-one__top-inner">
                <div className="section-title text-left sec-title-animation animation-style2">
                  <div className="section-title__tagline-box">
                    <span className="section-title__tagline">What We Build</span>
                    <div className="section-title__tagline-shape" />
                  </div>
                  <h2 className="section-title__title title-animation">Websites, Apps &amp; Systems <br /> We Build for Businesses
                  </h2>
                </div>
                <div className="portfolio-one__btn-box">
                  <a href="/projects" className="about-one__btn thm-btn">See Our Work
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
          <div className="portfolio-one__bottom">
            <div className="container">
              <div className="portfolio-one__carousel owl-carousel owl-theme">
                <div className="portfolio-one__single">
                  <div className="portfolio-one__single-inner">
                    <div className="portfolio-one__img-box">
                      <div className="portfolio-one__img">
                        <img src="/assets/img/webdigigrow-project-marketing.jpg" alt="SEO and social media marketing campaign dashboard" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/digital-marketing-seo">SEO &amp; Social Campaigns</a></h3>
                        <p>Digital Marketing</p>
                      </div>
                      <div className="portfolio-one__icon-box">
                        <a href="/assets/img/webdigigrow-project-marketing.jpg" className="img-popup"><span className="icon-plus" /></a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="portfolio-one__single">
                  <div className="portfolio-one__single-inner">
                    <div className="portfolio-one__img-box">
                      <div className="portfolio-one__img">
                        <img src="/assets/img/webdigigrow-project-web-app.jpg" alt="Responsive business website and web app design" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/website-development">Business Websites &amp; Web Apps</a></h3>
                        <p>Website Development</p>
                      </div>
                      <div className="portfolio-one__icon-box">
                        <a href="/assets/img/webdigigrow-project-web-app.jpg" className="img-popup"><span className="icon-plus" /></a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="portfolio-one__single">
                  <div className="portfolio-one__single-inner">
                    <div className="portfolio-one__img-box">
                      <div className="portfolio-one__img">
                        <img src="/assets/img/webdigigrow-project-crm.jpg" alt="Custom CRM dashboard for sales leads" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/crm-development">CRM &amp; Lead Dashboards</a></h3>
                        <p>CRM Development</p>
                      </div>
                      <div className="portfolio-one__icon-box">
                        <a href="/assets/img/webdigigrow-project-crm.jpg" className="img-popup"><span className="icon-plus" /></a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="portfolio-one__single">
                  <div className="portfolio-one__single-inner">
                    <div className="portfolio-one__img-box">
                      <div className="portfolio-one__img">
                        <img src="/assets/img/webdigigrow-project-healthcare.jpg" alt="Clinic website and mobile app interface" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/app-development">Clinic Website &amp; App</a></h3>
                        <p>App Development</p>
                      </div>
                      <div className="portfolio-one__icon-box">
                        <a href="/assets/img/webdigigrow-project-healthcare.jpg" className="img-popup"><span className="icon-plus" /></a>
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
