export default function WhyChooseOneSection() {
  return (
    <>
        <section className="why-choose-one">
          <div className="why-choose-one__shape-bg float-bob-y" style={{backgroundImage: 'url(/assets/images/shapes/why-choose-one-shape-bg.png)'}} />
          <div className="why-choose-one__shape-1 float-bob-x">
            <img src="/assets/images/shapes/why-choose-one-shape-1.png" alt="" />
          </div>
          <div className="container">
            <div className="row">
              <div className="col-xl-6">
                <div className="why-choose-one__left">
                  <div className="section-title text-left sec-title-animation animation-style2">
                    <div className="section-title__tagline-box">
                      <span className="section-title__tagline">Why Choose Us</span>
                      <div className="section-title__tagline-shape" />
                    </div>
                    <h2 className="section-title__title title-animation">Built for brands that need more than
                      a website.
                    </h2>
                  </div>
                  <p className="why-choose-one__text">WebDigiGrow combines software architecture, conversion
                    design, SEO intelligence and performance marketing to create digital systems that keep
                    working after launch.</p>
                  <ul className="list-unstyled why-choose-one__list">
                    <li>
                      <div className="icon">
                        <span className="icon-best-seller" />
                      </div>
                      <div className="content">
                        <h4><a href="/about">Strategy Before Execution</a></h4>
                        <span>Market, audience and workflow clarity before <br /> design or development.
                        </span>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="icon-it--consultancy" />
                      </div>
                      <div className="content">
                        <h4><a href="/about">Full-Stack Delivery</a></h4>
                        <span>Web, app, CRM, automation, branding and <br /> marketing under one team.
                        </span>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="icon-shopping-bag" />
                      </div>
                      <div className="content">
                        <h4><a href="/about">ROI-Focused Campaigns</a></h4>
                        <span>SEO, social and paid campaigns structured <br /> around qualified leads.
                        </span>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="icon-24-hours-phone-service" />
                      </div>
                      <div className="content">
                        <h4><a href="/about">Long-Term Support</a></h4>
                        <span>Continuous improvements, reporting and <br /> technical maintenance.
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-xl-6 wow slideInRight" data-wow-delay="100ms" data-wow-duration="2500ms">
                <div className="why-choose-one__right">
                  <div className="why-choose-one__content-one">
                    <div className="why-choose-one__img-one">
                      <img src="/assets/img/webdigigrow-why-choose.jpg" alt="WebDigiGrow team monitoring software CRM SEO and campaign performance" />
                    </div>
                    <div className="why-choose-one__video-link">
                      <a href="https://www.youtube.com/watch?v=Get7rqXYrbQ" className="video-popup">
                        <div className="why-choose-one__video-icon">
                          <span className="fa fa-play" />
                          <i className="ripple" />
                        </div>
                      </a>
                    </div>
                    <div className="why-choose-one__round-text-box">
                      <div className="why-choose-one__round-text-box-inner">
                        <div className="why-choose-one__curved-circle rotate-me">
                          Digital Growth Partner. Digital Growth Partner.
                        </div>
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
