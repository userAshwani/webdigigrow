export default function FloatingActions() {
  return (
    <>
        <div className="floating-actions">
          <button type="button" className="floating-actions__toggle" aria-label="Open quick actions" aria-expanded="false">
            <span className="floating-actions__pulse" />
            <i className="fas fa-plus" />
          </button>
          <div className="floating-actions__menu" aria-label="Quick contact actions">
            <a href="#" data-target="html" className="scroll-to-target scroll-to-top floating-actions__item" aria-label="Back to top">
              <i className="fas fa-arrow-up" />
              <span>Top</span>
            </a>
            <a className="floating-actions__item floating-actions__item--call" href="tel:+917303763053" aria-label="Call WebDigiGrow">
              <i className="fas fa-phone" />
              <span>Call</span>
            </a>
            <a className="floating-actions__item floating-actions__item--whatsapp" href="https://wa.me/917303763053?text=Hello%20WebDigiGrow%2C%20I%20want%20to%20discuss%20a%20digital%20growth%20project." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp WebDigiGrow">
              <i className="fab fa-whatsapp" />
              <span>WhatsApp</span>
            </a>
            <button type="button" className="floating-actions__item floating-actions__item--message chat-toggler" aria-label="Request a quote">
              <i className="fas fa-comment" />
              <span>Message</span>
            </button>
          </div>
        </div>
        
    </>
  );
}
