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
                  <form className="contact-form-validated contact-one__form" action="/assets/inc/sendemail.php" method="post" noValidate="novalidate">
                    <div className="row">
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <input type="text" name="name" placeholder="Your Name" required />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <input type="email" name="email" placeholder="Email Address" required />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <input type="text" name="Phone" placeholder="Phone Number" required />
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6">
                        <div className="contact-one__input-box">
                          <div className="select-box">
                            <select className="selectmenu wide" defaultValue="">
                              <option value="">Service Type
                              </option>
                              <option>Website &amp; App Development</option>
                              <option>CRM &amp; Automation Development</option>
                              <option>Custom Software Development</option>
                              <option>Healthcare Branding &amp; Marketing</option>
                              <option>SEO, SMM &amp; Performance Marketing</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="col-xl-12">
                        <div className="contact-one__input-box text-message-box">
                          <textarea name="message" placeholder="Message" defaultValue={""} />
                        </div>
                        <div className="contact-one__btn-box">
                          <button type="submit" className="thm-btn contact-one__btn"> send a message
                            <span />
                            <span />
                            <span />
                            <span />
                            <span />
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                  <div className="result" />
                </div>
              </div>
            </div>
          </div>
        </section>
        
    </>
  );
}
