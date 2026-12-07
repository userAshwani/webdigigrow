import EnquiryForm from '@/components/common/EnquiryForm';
import { business } from '@/data/business';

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
                      <EnquiryForm source="sidebar">
                        <div className="form-group">
                          <input type="text" name="name" placeholder="Name *" autoComplete="name" required minLength={2} />
                        </div>
                        <div className="form-group">
                          <input type="tel" name="phone" placeholder="Phone / WhatsApp *" autoComplete="tel" inputMode="tel" required />
                        </div>
                        <div className="form-group">
                          <textarea name="message" placeholder="What do you need?" />
                        </div>
                        <div className="form-group message-btn">
                          <button className="thm-btn" type="submit">Get Free Quote
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                          </button>
                        </div>
                      </EnquiryForm>
                    </div>
                    <div className="sidebar-contact-info">
                      <h4>Contact Info</h4>
                      <ul className="list-unstyled">
                        <li>
                          <span className="icon-pin" /> {business.serviceAreaLabel}
                        </li>
                        <li>
                          <span className="icon-phone-call-1" />
                          <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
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
