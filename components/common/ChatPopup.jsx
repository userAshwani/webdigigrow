export default function ChatPopup() {
  return (
    <>
        {/*Chat Popup*/}
        <div id="chat-popup" className="chat-popup quote-popup">
          <div className="overlay-layer" />
          <div className="popup-inner">
            <button type="button" className="close-chat" aria-label="Close contact form"><i className="fa fa-times" /></button>
            <div className="chat-form">
              <div className="chat-form__content">
                <span className="chat-form__eyebrow">Free Project Consultation</span>
                <h3>Build a stronger website, app or growth system</h3>
                <p>Share your requirement and WebDigiGrow will review the best next step for your website,
                  software, CRM, app, SEO or marketing project.</p>
                <ul className="chat-form__benefits list-unstyled">
                  <li><i className="icon-check" /> Website, web app and mobile app development</li>
                  <li><i className="icon-check" /> CRM, automation and lead tracking workflows</li>
                  <li><i className="icon-check" /> SEO, digital marketing and healthcare branding support</li>
                  <li><i className="icon-check" /> Clear scope, timeline and implementation guidance</li>
                </ul>
                <div className="chat-form__quick-actions">
                  <a href="tel:+917303763053"><i className="fas fa-phone" /> Call</a>
                  <a href="https://wa.me/917303763053?text=Hello%20WebDigiGrow%2C%20I%20want%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" /> WhatsApp</a>
                </div>
              </div>
              <div className="chat-form__form-panel">
                <form action="/assets/inc/sendemail.php" method="POST" className="contact-form-validated">
                  <div className="chat-form__grid">
                    <div className="form-group">
                      <input type="text" name="name" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                      <input type="email" name="email" placeholder="Email Address" required />
                    </div>
                    <div className="form-group">
                      <input type="text" name="phone" placeholder="Phone Number" required />
                    </div>
                    <div className="form-group">
                      <select name="service" required>
                        <option value="">Interested In</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Custom Software or CRM">Custom Software or CRM</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="SEO and Lead Generation">SEO and Lead Generation</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="Healthcare Branding">Healthcare Branding</option>
                      </select>
                    </div>
                    <div className="form-group form-group--full">
                      <select name="budget">
                        <option value="">Project Budget</option>
                        <option value="Need consultation">Need consultation</option>
                        <option value="Starter project">Starter project</option>
                        <option value="Growth project">Growth project</option>
                        <option value="Custom enterprise scope">Custom enterprise scope</option>
                      </select>
                    </div>
                    <div className="form-group form-group--full">
                      <textarea name="message" placeholder="How can we help you?" required defaultValue={""} />
                    </div>
                  </div>
                  <div className="form-group message-btn">
                    <button type="submit" className="thm-btn">Get Free Quote
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </button>
                  </div>
                  <div className="result" />
                </form>
                <div className="chat-form__brand">
                  <img src="/assets/img/webdigigrow.png" alt="WebDigiGrow" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
    </>
  );
}
