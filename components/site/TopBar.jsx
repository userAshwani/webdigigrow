import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// Gradient contact strip above the header on every page: what WebDigiGrow
// does, when it is open, and the call / WhatsApp number (the same number).
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <p className="topbar__note">
          <span className="topbar__dot" aria-hidden="true" />
          <strong>Website &amp; App Development Company</strong>
          <span className="topbar__sep" aria-hidden="true">·</span>
          <span>{business.serviceAreaLabel}</span>
          <span className="topbar__sep topbar__hours" aria-hidden="true">·</span>
          <span className="topbar__hours">
            <Icon name="clock" size={14} /> {business.hoursLabel}
          </span>
        </p>

        <p className="topbar__mobile">
          Call / WhatsApp <strong>{business.phoneDisplay}</strong>
        </p>

        <div className="topbar__contact">
          <a className="topbar__btn" href={`tel:${business.phone}`} aria-label={`Call ${business.phoneDisplay}`}>
            <Icon name="phone" size={15} />
            <span className="topbar__label">Call</span>
            <span className="topbar__num">{business.phoneDisplay}</span>
          </a>
          <a
            className="topbar__btn topbar__btn--wa"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${business.phoneDisplay}`}
          >
            <Icon name="whatsapp" size={15} />
            <span className="topbar__label">WhatsApp</span>
            <span className="topbar__num">{business.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
