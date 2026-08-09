export default function MobileContactBar() {
  return (
    <>
        <div className="mobile-contact-bar" aria-label="Quick contact actions">
          <button type="button" className="mobile-contact-bar__item mobile-contact-bar__item--message chat-toggler">
            <i className="fas fa-envelope" />
            <span>Request Quote</span>
          </button>
          <a className="mobile-contact-bar__item mobile-contact-bar__item--call" href="tel:+917303763053">
            <i className="fas fa-phone" />
            <span>Call</span>
          </a>
          <a className="mobile-contact-bar__item mobile-contact-bar__item--whatsapp" href="https://wa.me/917303763053?text=Hello%20WebDigiGrow%2C%20I%20want%20to%20discuss%20a%20digital%20growth%20project." target="_blank" rel="noopener noreferrer">
            <i className="fab fa-whatsapp" />
            <span>WhatsApp</span>
          </a>
        </div>
        
    </>
  );
}
