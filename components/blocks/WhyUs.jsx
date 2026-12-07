import Icon from "@/components/ui/Icon";
import CountUp from "@/components/ui/CountUp";
import { business, googleMapsLink } from "@/data/business";
import { reasons } from "@/data/content";
import { services } from "@/data/services";

const stats = [
  { value: business.yearsInBusiness, suffix: "+", label: "Years building websites & apps" },
  { value: business.googleRating, decimals: 1, suffix: "★", label: "Average Google rating" },
  { value: business.googleReviewCount, label: "Google reviews from clients" },
  { value: services.length, label: "Services under one roof" }
];

export default function WhyUs({ title }) {
  return (
    <section className="section">
      <div className="container split why">
        <div data-reveal="left">
          <span className="eyebrow">Why WebDigiGrow</span>
          <h2>
            {title || (
              <>
                A website is only worth it if it <span className="highlight">brings you customers</span>
              </>
            )}
          </h2>
          <p className="lead">
            Plenty of agencies can make something that looks good. We build websites and apps around one question: will this get
            you more calls, enquiries and orders?
          </p>
          <ul className="checklist why__list">
            {reasons.map((r) => (
              <li key={r.title}>
                <Icon name="check" />
                <span>
                  <strong>{r.title}</strong>
                  {r.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="why__stats" data-reveal="right">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat__value">
                <CountUp value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ""} />
              </span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
          <a className="why__review" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={22} />
            <span>
              <strong>Read our Google reviews</strong>
              <small>See what clients say about working with us</small>
            </span>
            <Icon name="arrowUpRight" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
