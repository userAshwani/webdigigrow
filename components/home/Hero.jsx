import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";

const outcomes = ["more calls", "more enquiries", "more sales", "more customers"];

const highlights = [
  { icon: "clock", tone: "red", title: `${business.yearsInBusiness}+ years of experience`, text: "Websites and apps for growing businesses" },
  { icon: "smartphone", tone: "blue", title: "Web, Android & iOS", text: "One team for your site and your app" },
  { icon: "shield", tone: "green", title: "Fixed quote, no surprises", text: "Clear scope and timeline before work starts" }
];

// Decorative mock-ups: a business website and a mobile app. They are not
// client projects, just illustrations built from CSS.
function SiteCard() {
  return (
    <div className="hero-card hero-card--site" aria-hidden="true">
      <div className="mk-browser">
        <span className="mk-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mk-url">yourbusiness.in</span>
      </div>
      <div className="mk-site">
        <div className="mk-nav">
          <b className="mk-logo" />
          <i />
          <i />
          <i />
          <em>Call now</em>
        </div>
        <div className="mk-hero">
          <div>
            <strong>Book your visit in 30 seconds</strong>
            <span className="mk-line" />
            <span className="mk-line mk-line--short" />
            <em className="mk-cta">Book now</em>
          </div>
          <div className="mk-bars">
            <i style={{ height: "40%" }} />
            <i style={{ height: "62%" }} />
            <i style={{ height: "52%" }} />
            <i style={{ height: "86%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function AppCard() {
  return (
    <div className="hero-card hero-card--app" aria-hidden="true">
      <div className="mk-phone">
        <span className="mk-notch" />
        <div className="mk-app-head">
          <small>Good evening</small>
          <strong>Your orders</strong>
        </div>
        <div className="mk-app-card">
          <span>Order #1042</span>
          <strong>On the way</strong>
          <span className="mk-track">
            <i />
          </span>
        </div>
        <div className="mk-app-grid">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="mk-app-tabs">
          <i className="is-on" />
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero bg-grid">
      <div className="hero__blob hero__blob--a" aria-hidden="true" />
      <div className="hero__blob hero__blob--b" aria-hidden="true" />
      <span className="hero__deco hero__deco--ring" aria-hidden="true" />
      <span className="hero__deco hero__deco--dots" aria-hidden="true" />
      <span className="hero__deco hero__deco--tri" aria-hidden="true" />
      <span className="hero__deco hero__deco--spark" aria-hidden="true" />

      <div className="hero__side hero__side--left">
        <SiteCard />
        <span className="hero__note hero__note--left">
          <Icon name="zap" size={15} /> Fast &amp; SEO-ready
        </span>
      </div>
      <div className="hero__side hero__side--right">
        <AppCard />
        <span className="hero__note hero__note--right">
          <Icon name="smartphone" size={15} /> Android + iOS
        </span>
      </div>

      <div className="container hero__inner">
        <a className="hero__badge" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
          <span className="stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Icon key={i} name="star" size={14} />
            ))}
          </span>
          <strong>{business.googleRating.toFixed(1)}</strong>
          <span>from {business.googleReviewCount} Google reviews</span>
          <Icon name="arrowUpRight" size={14} />
        </a>

        <h1 className="hero__title">
          <span className="hero__kicker">Website &amp; Mobile App Development Company in Delhi NCR</span>
          <span className="hero__line">
            Websites &amp; <span className="hero__accent">mobile apps</span>
          </span>{" "}
          <span className="hero__line">
            that bring you{" "}
            <span className="rotator" aria-hidden="true">
              {outcomes.map((o) => (
                <span key={o}>{o}.</span>
              ))}
            </span>
            <span className="sr-only">more customers.</span>
          </span>
        </h1>

        <p className="hero__lead">
          We design and build fast business websites, online stores and Android &amp; iOS apps for growing businesses across Delhi
          NCR and India, and set them up to be found on Google from day one.
        </p>

        <div className="btn-row hero__cta">
          <button type="button" className="btn btn--primary" data-quote>
            Get a Free Quote <Icon name="arrowUpRight" className="btn__arrow" />
          </button>
          <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={20} /> WhatsApp Us
          </a>
        </div>

        <a className="hero__call" href={`tel:${business.phone}`}>
          <Icon name="phone" size={16} /> Or call {business.phoneDisplay}
        </a>

        <ul className="hero__highlights">
          {highlights.map((h, i) => (
            <li key={h.title} className="hero-hl" data-reveal style={{ "--delay": `${i * 90}ms` }}>
              <span className={`icon-badge icon-badge--${h.tone}`}>
                <Icon name={h.icon} size={24} />
              </span>
              <span>
                <strong>{h.title}</strong>
                <small>{h.text}</small>
              </span>
            </li>
          ))}
        </ul>

        <a className="hero__scroll" href="#what-we-do">
          <span className="hero__mouse" aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
