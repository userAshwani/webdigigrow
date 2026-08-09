export default function AboutOneSection() {
  return (
    <>
        <section className="about-one">
          <div className="about-one__shape-3 float-bob-x">
            <img src="/assets/images/shapes/about-one-shape-3.png" alt="" />
          </div>
          <div className="about-one__shape-4 float-bob-y">
            <img src="/assets/images/shapes/about-one-shape-4.png" alt="" />
          </div>
          <div className="container">
            <div className="row">
              <div className="col-xl-6">
                <div className="about-one__left wow slideInLeft" data-wow-delay="100ms" data-wow-duration="2500ms">
                  <div className="about-one__img-box">
                    <div className="about-one__img">
                      <img src="/assets/img/webdigigrow-about-main.jpg" alt="WebDigiGrow digital strategy consultation for software and marketing" />
                    </div>
                    <div className="about-one__img-two">
                      <img src="/assets/img/webdigigrow-about-secondary.jpg" alt="WebDigiGrow CRM automation SEO and performance marketing operations" />
                    </div>
                    <div className="about-one__satisfied-box">
                      <div className="about-one__satisfied-box-inner">
                        <div className="about-one__satisfied-icon">
                          <span className="icon-quality" />
                        </div>
                        <div className="about-one__satisfied-count-box">
                          <div className="about-one__satisfied-count">
                            <h3 className="odometer" data-count={650}>00</h3>
                            <span>+</span>
                          </div>
                          <p className="about-one__satisfied-count-text">Satisfied Clients</p>
                        </div>
                      </div>
                      <div className="about-one__satisfied-box-shape" />
                    </div>
                    <div className="about-one__video-link">
                      <a href="/contact" aria-label="Contact WebDigiGrow">
                        <div className="about-one__video-icon">
                          <span className="icon-phone-call-1" />
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="about-one__shape-1" />
                  <div className="about-one__shape-2 float-bob-x">
                    <img src="/assets/images/shapes/about-one-shape-2.png" alt="" />
                  </div>
                </div>
              </div>
              <div className="col-xl-6">
                <div className="about-one__right">
                  <div className="section-title text-left sec-title-animation animation-style2">
                    <div className="section-title__tagline-box">
                      <span className="section-title__tagline">About WebDigiGrow</span>
                      <div className="section-title__tagline-shape" />
                    </div>
                    <h2 className="section-title__title title-animation">Software, marketing and brand systems
                      built for growth.
                    </h2>
                  </div>
                  <p className="about-one__text">We plan, design and build websites, apps, CRM workflows and
                    marketing systems that help businesses attract better leads, convert faster and manage
                    growth with clarity.
                  </p>
                  <div className="about-one__points-box">
                    <ul className="list-unstyled about-one__points">
                      <li>
                        <div className="about-one__points-icon">
                          <span className="icon-content-seo" />
                        </div>
                        <div className="about-one__points-content">
                          <h4>Software-Led Growth</h4>
                          <p>Custom websites, apps, CRMs and automation <br /> engineered for scale.</p>
                        </div>
                      </li>
                      <li>
                        <div className="about-one__points-icon">
                          <span className="icon-support" />
                        </div>
                        <div className="about-one__points-content">
                          <h4>Full-Funnel Marketing</h4>
                          <p>SEO, SMM and performance campaigns <br /> aligned to revenue.</p>
                        </div>
                      </li>
                    </ul>
                    <div className="about-one__high-quality-service-box">
                      <div className="about-one__high-quality-service">
                        <h5>Full-Funnel Marketing</h5>
                        <a href="/contact">Contact Us <span className="icon-right-arrow-1" /> </a>
                      </div>
                    </div>
                  </div>
                  <div className="about-one__btn-box">
                    <a href="/contact" className="about-one__btn thm-btn">Start A Project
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
          </div>
        </section>
        
    </>
  );
}
