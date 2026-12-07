import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

export default function CtaBand({
  title = "Ready to get your website or app built?",
  text = "Tell us what you have in mind. We will reply with a clear plan, timeline and fixed quote, free of charge."
}) {
  return (
    <section className="section section--tight-top cta-wrap">
      <div className="container">
        <div className="cta" data-reveal="zoom">
          <div className="cta__text">
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta__actions">
            <button type="button" className="btn btn--primary" data-quote>
              Get a Free Quote <Icon name="arrowRight" size={18} className="btn__arrow" />
            </button>
            <a className="btn btn--outline-light" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> {business.phoneDisplay}
            </a>
            <a className="btn btn--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
