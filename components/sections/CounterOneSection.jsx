export default function CounterOneSection() {
  return (
    <>
        <section className="counter-one">
          <div className="counter-one__bg-box">
            <div className="counter-one__bg jarallax" data-jarallax="" data-speed="0.2" data-imgposition="50% 0%" style={{backgroundImage: 'url(/assets/img/webdigigrow-bg-counter.jpg)'}} />
          </div>
          <div className="container">
            <div className="counter-one__top">
              <div className="section-title text-left sec-title-animation animation-style2">
                <div className="section-title__tagline-box">
                  <span className="section-title__tagline">Growth Metrics</span>
                  <div className="section-title__tagline-shape" />
                </div>
                <h2 className="section-title__title title-animation">Engineering digital growth <br /> for ambitious
                  companies.
                </h2>
              </div>
              <div className="counter-one__btn-box">
                <a href="/projects" className="about-one__btn thm-btn">View All Projects
                  <span />
                  <span />
                  <span />
                  <span />
                  <span /></a>
              </div>
            </div>
            <div className="counter-one__bottom">
              <div className="row">
                {/* Counter One Single Start */}
                <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInLeft" data-wow-delay="100ms">
                  <div className="counter-one__single">
                    <div className="counter-one__icon">
                      <span className="icon-it--consultancy" />
                    </div>
                    <div className="counter-one__content">
                      <div className="counter-one__count-box">
                        <h3 className="odometer" data-count={4}>00</h3>
                        <span>+</span>
                      </div>
                      <p className="counter-one__text">Years in Business</p>
                    </div>
                  </div>
                </div>
                {/* Counter One Single End */}
                {/* Counter One Single Start */}
                <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInLeft" data-wow-delay="200ms">
                  <div className="counter-one__single">
                    <div className="counter-one__icon">
                      <span className="icon-project-complecte" />
                    </div>
                    <div className="counter-one__content">
                      <div className="counter-one__count-box">
                        <h3 className="odometer" data-count={12}>00</h3>
                      </div>
                      <p className="counter-one__text">Core Services</p>
                    </div>
                  </div>
                </div>
                {/* Counter One Single End */}
                {/* Counter One Single Start */}
                <div className="col-xl-4 col-lg-4 col-md-6 wow fadeInRight" data-wow-delay="100ms">
                  <div className="counter-one__single">
                    <div className="counter-one__icon">
                      <span className="icon-happy-coustomers" />
                    </div>
                    <div className="counter-one__content">
                      <div className="counter-one__count-box">
                        <h3 className="odometer" data-count={2}>00</h3>
                      </div>
                      <p className="counter-one__text">Co-Founders, One Team</p>
                    </div>
                  </div>
                </div>
                {/* Counter One Single End */}
              </div>
            </div>
          </div>
        </section>
        
    </>
  );
}
