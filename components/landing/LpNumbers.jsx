import Icon from "@/components/ui/Icon";
import { business, googleMapsLink } from "@/data/business";
import CountUp from "./CountUp";

// Only real figures: years in business, the Google rating and review count,
// and the number of services we offer.
const stats = [
  { icon: "award", tone: "blue", value: business.yearsInBusiness, suffix: "+", label: "Years building websites and apps", bar: "80%" },
  { icon: "star", tone: "amber", value: business.googleRating, decimals: 1, label: "Google rating from our clients", bar: "100%" },
  { icon: "message", tone: "green", value: business.googleReviewCount, label: "Google reviews from real clients", bar: "90%" },
  { icon: "layers", tone: "violet", value: business.services.length, label: "Services under one roof", bar: "70%" }
];

// A bright brand-colour band with numbers that count up as it scrolls in.
export default function LpNumbers() {
  return (
    <section className="lp-num" aria-labelledby="lp-num-title">
      <div className="lp-num__band">
        <div className="lp-num__bg" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="container lp-num__inner">
          <div className="lp-num__head" data-reveal>
            <span className="lp-eyebrow lp-eyebrow--light">Trusted across Delhi NCR</span>
            <h2 id="lp-num-title">A team businesses trust with their growth</h2>
            <p>
              Clinics, shops, schools, builders and manufacturers rely on us for the websites and apps that bring them
              customers.
            </p>
            <a className="lp-num__link" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="google" size={18} /> Read our Google reviews <Icon name="arrowUpRight" size={16} />
            </a>
          </div>

          <ul className="lp-num__grid">
            {stats.map((s, i) => (
              <li key={s.label} className={`lp-num__card lp-icon--${s.tone}`} data-reveal="scale" style={{ "--delay": `${i * 110}ms`, "--i": i, "--w": s.bar }}>
                <span className="lp-num__icon">
                  <Icon name={s.icon} size={22} />
                </span>
                <strong className="lp-num__value">
                  <CountUp value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ""} />
                </strong>
                <span className="lp-num__label">{s.label}</span>
                <span className="lp-num__bar" aria-hidden="true">
                  <i />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
