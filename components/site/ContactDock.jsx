import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// Always-visible ways to get in touch: a bottom bar on phones and a floating
// WhatsApp button on larger screens.
export default function ContactDock() {
  return (
    <>
      <div className="dock" aria-label="Quick contact">
        <a className="dock__call" href={`tel:${business.phone}`}>
          <Icon name="phone" size={17} /> Call
        </a>
        <a className="dock__wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={17} /> WhatsApp
        </a>
        <button type="button" className="dock__quote" data-quote>
          <Icon name="send" size={16} /> Quote
        </button>
      </div>
      <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with WebDigiGrow on WhatsApp">
        <Icon name="whatsapp" size={30} />
        <span className="wa-float__tip">Chat on WhatsApp</span>
      </a>
    </>
  );
}
