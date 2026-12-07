import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";

const outcomes = ["more calls", "more enquiries", "more sales"];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow hero__glow--red" aria-hidden="true" />
      <div className="hero__glow hero__glow--blue" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <a className="hero__badge" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={14} />
              ))}
            </span>
            <strong>{business.googleRating.toFixed(1)}</strong> rating from {business.googleReviewCount} Google reviews
            <Icon name="arrowUpRight" size={14} />
          </a>

          <h1 className="hero__title">
            <span className="hero__kicker">Website &amp; Mobile App Development Company in Delhi</span>
            Websites &amp; apps that bring you{" "}
            <span className="rotator" aria-hidden="true">
              {outcomes.map((o) => (
                <span key={o}>{o}</span>
              ))}
            </span>
            <span className="sr-only">more customers</span>
          </h1>

          <p className="hero__lead">
            We design and build fast business websites, online stores and Android &amp; iOS apps for growing businesses across
            Delhi NCR and India, and set them up to be found on Google from day one.
          </p>

          <div className="btn-row">
            <button type="button" className="btn btn--primary" data-quote>
              Get a Free Quote <Icon name="arrowRight" size={18} className="btn__arrow" />
            </button>
            <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp Us
            </a>
          </div>

          <ul className="hero__assure">
            <li>
              <Icon name="check" size={16} /> Free consultation
            </li>
            <li>
              <Icon name="check" size={16} /> Fixed quote, no surprises
            </li>
            <li>
              <Icon name="check" size={16} /> You own the code &amp; domain
            </li>
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hv-browser">
            <div className="hv-browser__bar">
              <i />
              <i />
              <i />
              <span>yourbusiness.com</span>
            </div>
            <div className="hv-browser__body">
              <div className="hv-nav">
                <b />
                <span />
                <span />
                <span />
                <em />
              </div>
              <div className="hv-banner">
                <div>
                  <span className="hv-line hv-line--lg" />
                  <span className="hv-line hv-line--md" />
                  <span className="hv-btn">Book now</span>
                </div>
                <div className="hv-chart">
                  {[38, 52, 46, 64, 58, 78, 92].map((h, i) => (
                    <span key={i} style={{ "--h": `${h}%`, "--i": i }} />
                  ))}
                </div>
              </div>
              <div className="hv-tiles">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className="hv-phone">
            <div className="hv-phone__notch" />
            <div className="hv-phone__screen">
              <div className="hv-app-head">
                <span className="hv-line hv-line--sm" />
                <b />
              </div>
              <div className="hv-app-card hv-app-card--accent">
                <span className="hv-line hv-line--md" />
                <span className="hv-line hv-line--sm" />
              </div>
              <div className="hv-app-grid">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="hv-app-tabs">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>

          <div className="hv-chip hv-chip--speed">
            <span className="hv-gauge">
              <Icon name="gauge" size={18} />
            </span>
            <span>
              <strong>Fast loading</strong>
              <small>Core Web Vitals passed</small>
            </span>
          </div>
          <div className="hv-chip hv-chip--apps">
            <Icon name="smartphone" size={18} />
            <strong>Android &amp; iOS</strong>
          </div>
          <div className="hv-toast">
            <span className="hv-toast__icon">
              <Icon name="whatsapp" size={18} />
            </span>
            <span>
              <strong>New enquiry</strong>
              <small>&ldquo;Need a website for my clinic&rdquo;</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
