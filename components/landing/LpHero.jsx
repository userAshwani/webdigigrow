import LpHeroStage from "@/components/landing/LpHeroStage";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";

const words = ["business websites", "mobile apps", "online stores", "CRM software"];

const promises = [
  { icon: "message", tone: "blue", title: "Free consultation", text: "Talk to us before you spend anything" },
  { icon: "fileText", tone: "green", title: "Written scope & fixed quote", text: "Know the exact cost up front" },
  { icon: "layout", tone: "violet", title: "Live preview every week", text: "Watch your project take shape" },
  { icon: "key", tone: "orange", title: "You own everything", text: "Code, domain and app accounts" }
];

// Homepage hero: colourful light background, the promise with a rotating
// word, the main actions, and an animated website + app mockup.
export default function LpHero() {
  return (
    <section className="lp-hero">
      <div className="lp-hero__bg" aria-hidden="true">
        <i className="lp-blob lp-blob--1" />
        <i className="lp-blob lp-blob--2" />
        <i className="lp-blob lp-blob--3" />
        <i className="lp-blob lp-blob--4" />
      </div>

      <div className="container lp-hero__inner">
        <div className="lp-hero__copy">
          <span className="lp-badge">
            <span className="lp-badge__dot" aria-hidden="true" />
            Website &amp; Mobile App Development Company · Delhi NCR
          </span>

          <h1 className="lp-hero__title">
            We build{" "}
            <span className="lp-rotator" aria-hidden="true">
              <span className="lp-rotator__track">
                {[...words, words[0]].map((w, i) => (
                  <span key={i} className="lp-rotator__word">
                    {w}
                  </span>
                ))}
              </span>
            </span>
            <span className="sr-only">business websites, mobile apps, online stores and CRM software</span>{" "}
            <span className="lp-hero__end">that grow your business</span>
          </h1>

          <p className="lp-hero__lead">
            From a fast business website to a full Android and iOS app, WebDigiGrow designs, builds and launches digital products
            that bring you calls, WhatsApp chats and orders, and stays with you long after launch.
          </p>

          <div className="lp-hero__actions">
            <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
              Get a free quote <Icon name="arrowRight" size={18} />
            </button>
            <a className="btn btn--wa lp-btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp us
            </a>
            <a className="lp-hero__call" href={`tel:${business.phone}`}>
              <span className="lp-hero__call-icon">
                <Icon name="phone" size={18} />
              </span>
              <span>
                <small>Call us now</small>
                <strong>{business.phoneDisplay}</strong>
              </span>
            </a>
          </div>

          <ul className="lp-hero__trust">
            <li>
              <a href={googleMapsLink()} target="_blank" rel="noopener noreferrer" className="lp-rating">
                <Icon name="google" size={20} />
                <strong>{business.googleRating.toFixed(1)}</strong>
                <span className="stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="star" size={14} />
                  ))}
                </span>
                <span>{business.googleReviewCount} Google reviews</span>
              </a>
            </li>
            <li>
              <Icon name="award" size={18} /> {business.yearsInBusiness}+ years of building
            </li>
            <li>
              <Icon name="smartphone" size={18} /> Web, Android &amp; iOS
            </li>
          </ul>
        </div>

        <LpHeroStage />
      </div>

      <div className="container">
        <ul className="lp-promise">
          {promises.map((p, i) => (
            <li key={p.title} style={{ "--i": i }}>
              <span className={`lp-icon lp-icon--${p.tone}`}>
                <Icon name={p.icon} size={20} />
              </span>
              <span>
                <strong>{p.title}</strong>
                <small>{p.text}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
