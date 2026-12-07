import CountUp from "@/components/ui/CountUp";
import Icon from "@/components/ui/Icon";
import SplitHeading from "@/components/ui/SplitHeading";
import Spotlight from "@/components/ui/Spotlight";
import { business } from "@/data/business";
import { reasons } from "@/data/content";
import { services } from "@/data/services";

const stats = [
  { value: business.yearsInBusiness, suffix: "+", label: "Years building websites & apps", tone: "blue" },
  { value: business.googleRating, decimals: 1, suffix: "★", label: "Average Google rating", tone: "amber" },
  { value: services.length, label: "Services under one roof", tone: "red" },
  { value: 100, suffix: "%", label: "Code & domain ownership for you", tone: "green" }
];

const icons = ["target", "smartphone", "search", "users"];
const tones = ["blue", "red", "amber", "green"];

export default function WhyStats() {
  return (
    <section className="section why2">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow" data-reveal>
            Why WebDigiGrow
          </span>
          <SplitHeading
            parts={[{ text: "Built to bring you" }, { text: "customers,", accent: true }, { text: "not just compliments" }]}
            dot
          />
          <p data-reveal>
            Plenty of agencies can make something that looks good. We build websites and apps around one question: will this get you
            more calls, enquiries and orders?
          </p>
        </div>

        <div className="why2__stats">
          {stats.map((s, i) => (
            <div key={s.label} className={`why2-stat why2-stat--${s.tone}`} data-reveal style={{ "--delay": `${i * 80}ms` }}>
              <span className="why2-stat__value">
                <CountUp value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ""} />
              </span>
              <span className="why2-stat__label">{s.label}</span>
            </div>
          ))}
        </div>

        <Spotlight className="why2__grid">
          {reasons.map((r, i) => (
            <article key={r.title} className="card why2-card" data-spotlight data-reveal style={{ "--delay": `${i * 90}ms` }}>
              <span className={`icon-badge icon-badge--${tones[i]}`}>
                <Icon name={icons[i]} size={24} />
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </Spotlight>
      </div>
    </section>
  );
}
