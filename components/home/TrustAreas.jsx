import Icon from "@/components/ui/Icon";
import SplitHeading from "@/components/ui/SplitHeading";
import { business, googleMapsLink } from "@/data/business";
import { serviceAreas } from "@/data/content";

const dots = ["red", "amber", "green", "blue"];

// Google rating card, the places we serve and a short local introduction.
export default function TrustAreas() {
  const chips = serviceAreas.map((a, i) => (
    <span key={a} className="area-chip">
      <i className={`area-chip__dot area-chip__dot--${dots[i % dots.length]}`} aria-hidden="true" />
      {a}
    </span>
  ));

  return (
    <section className="section trust">
      <div className="container trust__grid">
        <div className="trust__copy">
          <span className="eyebrow" data-reveal>
            Delhi NCR &amp; all of India
          </span>
          <SplitHeading parts={[{ text: "Website & app development company" }, { text: "serving Delhi NCR", accent: true }]} dot />
          <div data-reveal>
            <p>
              WebDigiGrow designs and develops websites and mobile apps for businesses in Delhi, New Delhi, Noida, Greater Noida,
              Gurugram, Ghaziabad and Faridabad, and works with clients across India over phone, WhatsApp and video calls.
            </p>
            <p>
              Whether you need a new business website, an e-commerce store, an Android and iOS app or better results from Google
              search and Google Maps, you work with one team that plans, builds and supports everything, with a fixed quote agreed
              before work begins.
            </p>
          </div>
        </div>

        <a className="trust__card" href={googleMapsLink()} target="_blank" rel="noopener noreferrer" data-reveal="zoom">
          <span className="trust__g">
            <Icon name="google" size={26} />
          </span>
          <span className="trust__score">{business.googleRating.toFixed(1)}</span>
          <span className="stars trust__stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Icon key={i} name="star" size={22} />
            ))}
          </span>
          <span className="trust__count">Rated by {business.googleReviewCount} clients on Google</span>
          <span className="btn btn--primary btn--sm">
            Read our reviews <Icon name="arrowUpRight" className="btn__arrow" />
          </span>
        </a>
      </div>

      <div className="container">
        <div className="areas" data-reveal>
          <span className="areas__label">
            <Icon name="mapPin" size={18} /> Serving clients in
          </span>
          <div className="areas__viewport">
            <div className="areas__track">
              <div className="areas__group">{chips}</div>
              <div className="areas__group" aria-hidden="true">
                {chips}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
