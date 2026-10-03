export default function SidebarWidget() {
  return (
    <>
        {/* Start sidebar widget content */}
        <div className="xs-sidebar-group info-group info-sidebar" data-lenis-prevent="">
          <div className="xs-overlay xs-bg-black" />
          <div className="xs-sidebar-widget">
            <div className="sidebar-widget-container">
              <div className="widget-heading">
                <a href="#" className="close-side-widget">X</a>
              </div>
              <div className="sidebar-textwidget">
                <div className="sidebar-info-contents">
                  <div className="content-inner">
                    <div className="logo">
                      <a href="/"><img src="/assets/img/webdigigrow.png" alt="WebDigiGrow - Enterprise Software & Digital Marketing Agency" /></a>
                    </div>
                    <div className="content-box">
                      <h4>About Us</h4>
                      <div className="inner-text">
                        <p>WebDigiGrow engineers growth systems for ambitious businesses through custom
                          software, enterprise websites, intelligent automation and performance-focused
                          digital marketing.
                        </p>
                      </div>
                    </div>
                    <div className="form-inner">
                      <h4>Get a free quote</h4>
                      <form action="/assets/inc/sendemail.php" method="POST" className="contact-form-validated">
                        <div className="form-group">
                          <input type="text" name="name" placeholder="Name" required />
                        </div>
                        <div className="form-group">
                          <input type="email" name="email" placeholder="Email" required />
                        </div>
                        <div className="form-group">
                          <textarea name="message" placeholder="Message..." required defaultValue={""} />
                        </div>
                        <div className="form-group message-btn">
                          <button className="thm-btn" data-text="Submit Now +" type="submit" data-loading-text="Please wait...">Submit Now
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                          </button>
                        </div>
                        <div className="result" />
                      </form>
                    </div>
                    <div className="sidebar-contact-info">
                      <h4>Contact Info</h4>
                      <ul className="list-unstyled">
                        <li>
                          <span className="icon-pin" /> Ashok vihar, Shiv Market 110052
                        </li>
                        <li>
                          <span className="icon-phone-call-1" />
                          <a href="tel:+917303763053">+91 7303763053</a>
                        </li>
                        <li>
                          <span className="icon-phone-call-1" />
                          <a href="tel:+917417958042">+91 7417958042</a>
                        </li>
                        <li>
                          <span className="icon-email-1" />
                          <a href="mailto:info@webdigigrow.com">info@webdigigrow.com</a>
                        </li>
                      </ul>
                    </div>
                    <div className="thm-social-link1">
                      <ul className="social-box list-unstyled">
                        <li>
                          <a href="https://www.facebook.com/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" aria-hidden="true" /></a>
                        </li>
                        <li>
                          <a href="https://www.linkedin.com/company/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in" aria-hidden="true" /></a>
                        </li>
                        <li>
                          <a href="https://www.instagram.com/webdigigrow/" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" aria-hidden="true" /></a>
                        </li>
                        <li>
                          <a href="https://twitter.com/webdigigrow" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter" aria-hidden="true" /></a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End sidebar widget content */}
        
    </>
  );
}
