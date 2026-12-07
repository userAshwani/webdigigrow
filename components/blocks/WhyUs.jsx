import Image from "next/image";
import Icon from "@/components/ui/Icon";
import CountUp from "@/components/ui/CountUp";
import { business, googleMapsLink } from "@/data/business";
import { reasons } from "@/data/content";

const stats = [
  { value: business.yearsInBusiness, suffix: "+", label: "Years building websites & apps" },
  { value: business.googleRating, decimals: 1, suffix: "★", label: "Average Google rating" },
  { value: 100, suffix: "%", label: "Code & domain ownership for you" }
];

export default function WhyUs({ title }) {
  return (
    <section className="section">
      <div className="container split why">
        <div className="why__visual" data-reveal="scale">
          <Image
            src="/assets/img/webdigigrow-about-main.jpg"
            alt="Website, app, CRM and marketing tools connected into one system"
            width={455}
            height={470}
            sizes="(max-width: 900px) 90vw, 560px"
          />
          <div className="why__stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__value">
                  <CountUp value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ""} />
                </span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal>
          <span className="eyebrow">Why WebDigiGrow</span>
          <h2>
            {title || (
              <>
                Built to bring you <span className="highlight">customers</span>, not just compliments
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
          <a className="why__review" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={20} />
            Read our {business.googleReviewCount} reviews on Google
            <Icon name="arrowUpRight" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
