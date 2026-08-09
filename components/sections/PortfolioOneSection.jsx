export default function PortfolioOneSection() {
  return (
    <>
        <section className="portfolio-one" id="portfolio">
          <div className="portfolio-one__top">
            <div className="container">
              <div className="portfolio-one__top-inner">
                <div className="section-title text-left sec-title-animation animation-style2">
                  <div className="section-title__tagline-box">
                    <span className="section-title__tagline">Our Successful Project</span>
                    <div className="section-title__tagline-shape" />
                  </div>
                  <h2 className="section-title__title title-animation">Take a Glimpse at Our <br /> Latest Projects
                  </h2>
                </div>
                <div className="portfolio-one__btn-box">
                  <a href="/projects" className="about-one__btn thm-btn">View All Projects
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
                        <img src="/assets/img/webdigigrow-project-marketing.jpg" alt="" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/project-details">Social Media Marketing</a></h3>
                        <p>Consulting</p>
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
                        <img src="/assets/img/webdigigrow-project-web-app.jpg" alt="" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/project-details">Expanding Horizons</a></h3>
                        <p>Company</p>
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
                        <img src="/assets/img/webdigigrow-project-crm.jpg" alt="" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/project-details">Invest with Confidence</a></h3>
                        <p>Consulting</p>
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
                        <img src="/assets/img/webdigigrow-project-healthcare.jpg" alt="" />
                      </div>
                    </div>
                    <div className="portfolio-one__content">
                      <div className="portfolio-one__content-box">
                        <h3><a href="/project-details">Business Development</a></h3>
                        <p>Consulting</p>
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
