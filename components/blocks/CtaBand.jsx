import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// Closing call to action: free quote, call and WhatsApp, on a soft tinted card.
export default function CtaBand({
  title = "Ready to get your website or app built?",
  text = "Tell us what you have in mind. We will reply with a clear plan, timeline and fixed quote, free of charge.",
  tone = "blue"
}) {
  return (
    <section className={`section sp-cta-wrap sp--${tone}`}>
      <div className="container">
        <div className="sp-cta" data-reveal="scale">
          <div className="sp-cta__text">
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="sp-cta__actions">
            <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
              Get a free quote <Icon name="arrowRight" size={18} />
            </button>
            <a className="btn btn--light lp-btn-lg" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> {business.phoneDisplay}
            </a>
            <a className="btn btn--wa lp-btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
