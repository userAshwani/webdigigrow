import EnquiryForm from '@/components/common/EnquiryForm';

export default function ContactOneSection() {
  return (
    <>
        <section className="contact-one">
          <div className="contact-one__bg jarallax" data-jarallax="" data-speed="0.2" data-imgposition="50% 0%" style={{backgroundImage: 'url(/assets/img/webdigigrow-bg-contact.jpg)'}}>
          </div>
          <div className="contact-one__img wow slideInRight" data-wow-delay="100ms" data-wow-duration="2500ms">
            <img src="/assets/img/webdigigrow-contact-growth.jpg" alt="WebDigiGrow consultation for digital transformation projects" />
          </div>
          <div className="container">
            <div className="row">
              <div className="col-xl-8 col-lg-8">
                <div className="contact-one__left">
                  <div className="section-title text-left sec-title-animation animation-style2">
                    <div className="section-title__tagline-box">
                      <span className="section-title__tagline">contact us</span>
                      <div className="section-title__tagline-shape" />
                    </div>
                    <h2 className="section-title__title title-animation">Create Success With Us</h2>
                  </div>
                  <EnquiryForm source="contact-section" className="contact-one__form">
                    <div className="row">
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <input type="text" name="name" placeholder="Your Name *" autoComplete="name" required minLength={2} />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <input type="tel" name="phone" placeholder="Phone / WhatsApp Number *" autoComplete="tel" inputMode="tel" required />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <input type="email" name="email" placeholder="Email Address (optional)" autoComplete="email" />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <div className="select-box">
                            <select name="service" className="selectmenu wide" defaultValue="">
                              <option value="">What do you need?</option>
                              <option value="Website Development">Website Development</option>
                              <option value="E-commerce Website">E-commerce Website</option>
                              <option value="Mobile App Development">Mobile App (Android / iOS)</option>
                              <option value="CRM / Custom Software">CRM / Custom Software</option>
                              <option value="SEO & Digital Marketing">SEO &amp; Digital Marketing</option>
                              <option value="Other">Something else</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-12">
                        <div className="contact-one__input-box text-message-box">
                          <textarea name="message" placeholder="Tell us briefly about your project" />
                        </div>
                        <div className="contact-one__btn-box">
                          <button type="submit" className="thm-btn contact-one__btn">Get Free Quote
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                          </button>
                        </div>
                      </div>
                    </div>
                  </EnquiryForm>
                </div>
              </div>
            </div>
          </div>
        </section>
        
    </>
  );
}
