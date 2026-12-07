import FindUsOnGoogle from '@/components/common/FindUsOnGoogle';

export default function Footer() {
  return (
    <>
        <footer className="site-footer">
          <div className="site-footer__bg" style={{backgroundImage: 'url(/assets/img/webdigigrow-bg-footer.jpg)'}}>
          </div>
          <div className="site-footer__top">
            <div className="container">
              <div className="site-footer__top-inner">
                <div className="row">
                  <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="100ms">
                    <div className="footer-widget__about">
                      <div className="footer-widget__about-logo">
                        <a href="/"><img src="/assets/img/webdigigrow.png" alt="WebDigiGrow - Enterprise Software & Digital Marketing Agency" /></a>
                      </div>
                      <p className="footer-widget__about-text">WebDigiGrow is an enterprise software and
                        digital marketing agency delivering websites, apps, CRM systems, automation,
                        SEO, performance marketing and specialized healthcare branding.</p>
                      <div className="site-footer__social">
                        <a href="https://www.facebook.com/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" /></a>
                        <a href="https://www.linkedin.com/company/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in" /></a>
                        <a href="https://www.instagram.com/webdigigrow/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a>
                        <a href="https://twitter.com/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter" /></a>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-2 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="200ms">
                    <div className="footer-widget__links">
                      <h4 className="footer-widget__title">Company</h4>
                      <ul className="footer-widget__links-list list-unstyled">
                        <li><span className="far fa-angle-right" /><a href="/about">About Us</a>
                        </li>
                        <li><span className="far fa-angle-right" /><a href="/projects">Our
                            Portfolio</a>
                        </li>
                        <li><span className="far fa-angle-right" /><a href="/blog">Insights</a>
                        </li>
                        <li><span className="far fa-angle-right" /><a href="/faq">Help &amp; FAQs</a>
                        </li>
                        <li><span className="far fa-angle-right" /><a href="/contact">Contact
                            Us</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="300ms">
                    <div className="footer-widget__services">
                      <h4 className="footer-widget__title">Services</h4>
                      <ul className="footer-widget__links-list list-unstyled">
                        <li><span className="far fa-angle-right" /><a href="/website-development">Web Development</a></li>
                        <li><span className="far fa-angle-right" /><a href="/app-development">App Development</a></li>
                        <li><span className="far fa-angle-right" /><a href="/crm-development">CRM &amp;
                            Automation</a></li>
                        <li><span className="far fa-angle-right" /><a href="/ai-ml-automation">AI &amp; ML Automation</a></li>
                        <li><span className="far fa-angle-right" /><a href="/digital-marketing-seo">Digital Marketing</a></li>
                        <li><span className="far fa-angle-right" /><a href="/branding-design">Branding &amp; Design</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay="400ms">
                    <div className="footer-widget__contact">
                      <h3 className="footer-widget__title">Contact Us</h3>
                      <ul className="footer-widget__contact-list list-unstyled">
                        <li>
                          <div className="icon">
                            <span className="icon-pin" />
                          </div>
                          <p>Serving Delhi NCR
                            <br /> &amp; all of India</p>
                        </li>
                        <li>
                          <div className="icon">
                            <span className="icon-phone-call" />
                          </div>
                          <p>
                            <a href="tel:+917303763053">+91 73037 63053</a>
                          </p>
                        </li>
                        <li>
                          <div className="icon">
                            <span className="icon-mail" />
                          </div>
                          <p>
                            <a href="mailto:info@webdigigrow.com">info@webdigigrow.com</a><br />
                            <a href="mailto:webdigigrowsol@gmail.com">webdigigrowsol@gmail.com</a>
                          </p>
                        </li>
                        <li>
                          <div className="icon">
                            <i className="fab fa-google" />
                          </div>
                          <p>
                            <FindUsOnGoogle compact />
                          </p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="site-footer__bottom">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="site-footer__bottom-inner">
                    <div className="site-footer__copyright">
                      <p className="site-footer__copyright-text">Copyright@ 2026 <a href="/">webdigigrow</a>. All Rights Reserved.</p>
                    </div>
                    <div className="site-footer__bottom-menu-box">
                      <ul className="list-unstyled site-footer__bottom-menu">
                        <li><a href="/contact">Support</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
        
    </>
  );
}
