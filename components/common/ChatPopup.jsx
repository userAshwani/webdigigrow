import EnquiryForm from '@/components/common/EnquiryForm';
import { business, whatsappLink } from '@/data/business';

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
                  <li><i className="icon-check" /> SEO so customers can find you on Google</li>
                  <li><i className="icon-check" /> E-commerce stores, CRM and custom software</li>
                  <li><i className="icon-check" /> Clear scope, timeline and implementation guidance</li>
                </ul>
                <div className="chat-form__quick-actions">
                  <a href={`tel:${business.phone}`}><i className="fas fa-phone" /> Call</a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" /> WhatsApp</a>
                </div>
              </div>
              <div className="chat-form__form-panel">
                <EnquiryForm source="quote-popup">
                  <div className="chat-form__grid">
                    <div className="form-group">
                      <input type="text" name="name" placeholder="Your Name *" autoComplete="name" required minLength={2} />
                    </div>
                    <div className="form-group">
                      <input type="tel" name="phone" placeholder="Phone / WhatsApp *" autoComplete="tel" inputMode="tel" required />
                    </div>
                    <div className="form-group">
                      <input type="email" name="email" placeholder="Email (optional)" autoComplete="email" />
                    </div>
                    <div className="form-group">
                      <select name="service" defaultValue="">
                        <option value="">Interested In</option>
                        <option value="Website Development">Website Development</option>
                        <option value="E-commerce Website">E-commerce Website</option>
                        <option value="Mobile App Development">Mobile App (Android / iOS)</option>
                        <option value="CRM / Custom Software">CRM / Custom Software</option>
                        <option value="SEO & Digital Marketing">SEO &amp; Digital Marketing</option>
                        <option value="Other">Something else</option>
                      </select>
                    </div>
                    <div className="form-group form-group--full">
                      <select name="budget" defaultValue="">
                        <option value="">Project Budget</option>
                        <option value="Not sure yet">Not sure yet</option>
                        <option value="Under 25,000">Under ₹25,000</option>
                        <option value="25,000 - 75,000">₹25,000 – ₹75,000</option>
                        <option value="75,000 - 2,00,000">₹75,000 – ₹2,00,000</option>
                        <option value="Above 2,00,000">Above ₹2,00,000</option>
                      </select>
                    </div>
                    <div className="form-group form-group--full">
                      <textarea name="message" placeholder="How can we help you?" />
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
                </EnquiryForm>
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
