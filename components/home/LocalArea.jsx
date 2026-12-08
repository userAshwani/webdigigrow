import CountUp from "@/components/ui/CountUp";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink } from "@/data/business";
import { serviceAreas } from "@/data/content";

// Where we work (local SEO copy and area list) beside the Google rating.
export default function LocalArea() {
  return (
    <section className="section section--soft">
      <div className="container local">
        <div data-reveal>
          <span className="eyebrow">Delhi NCR &amp; all of India</span>
          <h2>Website and app development company serving Delhi NCR</h2>
          <p>
            WebDigiGrow designs and develops websites and mobile apps for businesses in Delhi, New Delhi, Noida, Greater Noida,
            Gurugram, Ghaziabad and Faridabad, and works with clients across India over phone, WhatsApp and video calls.
          </p>
          <p>
            Whether you need a new business website, an e-commerce store, an Android and iOS app or better results from Google
            search and Google Maps, you work with one team that plans, builds and supports everything, with a fixed quote agreed
            before work begins.
          </p>
          <ul className="local__areas" aria-label="Areas we serve">
            {serviceAreas.map((a, i) => (
              <li key={a} style={{ "--i": i }}>
                <Icon name="mapPin" size={16} /> {a}
              </li>
            ))}
          </ul>
        </div>

        <a className="rating-card" href={googleMapsLink()} target="_blank" rel="noopener noreferrer" data-reveal="scale">
          <span className="rating-card__head">
            <Icon name="google" size={24} /> Google reviews
          </span>
          <span className="rating-card__score">
            <CountUp value={business.googleRating} decimals={1} />
          </span>
          <span className="stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Icon key={i} name="star" size={24} />
            ))}
          </span>
          <span className="rating-card__count">Rated by {business.googleReviewCount} clients</span>
          <span className="text-link">
            Read the reviews <Icon name="arrowUpRight" size={16} />
          </span>
        </a>
      </div>
    </section>
  );
}
