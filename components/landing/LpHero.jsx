import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";

// The rotating word and the banner tile it lights up share one order and
// one 12-second cycle (see .lp-rotator and .lp-tile in styles/landing.css).
const tiles = [
  {
    id: "web",
    word: "business websites",
    label: "Business websites",
    icon: "globe",
    src: "/assets/img/home/web-laptop.webp",
    width: 1240,
    height: 860,
    alt: "Sample clinic website with online booking, shown on a laptop and a phone"
  },
  {
    id: "app",
    word: "mobile apps",
    label: "Mobile apps",
    icon: "smartphone",
    src: "/assets/img/home/hero-app.webp",
    width: 460,
    height: 880,
    alt: "Sample food ordering app on an Android phone"
  },
  {
    id: "crm",
    word: "CRM software",
    label: "CRM & software",
    icon: "layers",
    src: "/assets/img/home/crm-dashboard.webp",
    width: 1240,
    height: 840,
    alt: "Sample CRM dashboard with leads, follow-ups and a sales pipeline"
  },
  {
    id: "store",
    word: "online stores",
    label: "Online stores",
    icon: "cart",
    src: "/assets/img/home/hero-store.webp",
    width: 460,
    height: 880,
    alt: "Sample online store app with products, cart and UPI checkout"
  }
];

const promises = [
  { icon: "message", tone: "blue", title: "Free consultation", text: "Talk to us before you spend anything" },
  { icon: "fileText", tone: "green", title: "Written scope & fixed quote", text: "Know the exact cost up front" },
  { icon: "layout", tone: "violet", title: "Live preview every week", text: "Watch your project take shape" },
  { icon: "key", tone: "orange", title: "You own everything", text: "Code, domain and app accounts" }
];

// Homepage hero on a plain white background: the promise with a rotating
// word, the main actions, and a banner of four image tiles, one for each
// thing we build, lit up in turn as the word changes.
export default function LpHero() {
  return (
    <section className="lp-hero">
      <div className="lp-hero__shapes" aria-hidden="true">
        <i className="lp-shape lp-shape--ring" />
        <i className="lp-shape lp-shape--dot1" />
        <i className="lp-shape lp-shape--dot2" />
        <i className="lp-shape lp-shape--dot3" />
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
                {[...tiles, tiles[0]].map((t, i) => (
                  <span key={i} className={`lp-rotator__word lp-rotator__word--${t.id}`}>
                    {t.word}
                  </span>
                ))}
              </span>
            </span>
            <span className="sr-only">business websites, mobile apps, CRM software and online stores</span>{" "}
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

        <div className="lp-banner">
          {tiles.map((t, i) => (
            <figure key={t.id} className={`lp-tile lp-tile--${t.id}`} style={{ "--i": i }}>
              <figcaption className="lp-tile__label">
                <Icon name={t.icon} size={15} /> {t.label}
              </figcaption>
              <Image
                className="lp-tile__img"
                src={t.src}
                alt={t.alt}
                width={t.width}
                height={t.height}
                loading={i < 2 ? "eager" : "lazy"}
                sizes="(max-width: 900px) 60vw, 380px"
              />
            </figure>
          ))}

          <span className="lp-bchip lp-bchip--lead" aria-hidden="true">
            <span className="lp-bchip__icon lp-bchip__icon--green">
              <Icon name="whatsapp" size={18} />
            </span>
            <span>
              <strong>New enquiry</strong>
              <small>From your website</small>
            </span>
          </span>
          <span className="lp-bchip lp-bchip--speed" aria-hidden="true">
            <span className="lp-bchip__icon lp-bchip__icon--blue">
              <Icon name="gauge" size={18} />
            </span>
            <span>
              <strong>Fast on mobile</strong>
              <small>Built for 4G phones</small>
            </span>
          </span>
          <span className="lp-bchip lp-bchip--rating" aria-hidden="true">
            <Icon name="google" size={18} />
            <strong>{business.googleRating.toFixed(1)}</strong>
            <span className="stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={12} />
              ))}
            </span>
          </span>
        </div>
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
