import HeroVisual from "@/components/home/HeroVisual";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink } from "@/data/business";

// Homepage hero: the promise and the two main actions on the left, the
// animated illustration of what we build on the right.
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title">
            <span className="hero__kicker">Website &amp; Mobile App Development Company in Delhi NCR</span>
            <span className="hero__line">Websites and apps</span>{" "}
            <span className="hero__line">
              that <span className="hero__grad">grow your business</span>
            </span>
          </h1>
          <p className="hero__lead">
            We design and build fast business websites, online stores and Android &amp; iOS apps, and set them up to be found on
            Google, so they bring you calls, WhatsApp chats and enquiries.
          </p>
          <div className="btn-row hero__actions">
            <button type="button" className="btn btn--primary" data-quote>
              Get a free quote <Icon name="arrowRight" size={18} className="btn__go" />
            </button>
            <a className="btn btn--ghost" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> {business.phoneDisplay}
            </a>
          </div>
          <ul className="hero__facts">
            <li>
              <a href={googleMapsLink()} target="_blank" rel="noopener noreferrer" className="hero__rating">
                <Icon name="google" size={18} />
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
              <Icon name="award" size={18} /> {business.yearsInBusiness}+ years building
            </li>
            <li>
              <Icon name="smartphone" size={18} /> Web, Android &amp; iOS
            </li>
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
