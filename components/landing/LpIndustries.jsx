import Icon from "@/components/ui/Icon";
import { industries } from "@/data/content";

const tones = ["pink", "blue", "teal", "orange", "violet", "green", "amber", "blue", "teal"];

// The kinds of businesses we build for, as colourful tinted cards.
export default function LpIndustries() {
  return (
    <section className="section lp-ind">
      <div className="container">
        <div className="lp-head lp-head--center" data-reveal>
          <span className="lp-eyebrow">Who we build for</span>
          <h2>
            Websites and apps for <span className="grad-text">every kind of business</span>
          </h2>
          <p>
            From clinics and coaching institutes to online stores and manufacturers, we know what your customers expect to find,
            and what makes them pick up the phone.
          </p>
        </div>

        <ul className="lp-ind__grid">
          {industries.map((item, i) => (
            <li key={item.name} className={`lp-ind__card lp-ind__card--${tones[i]}`} data-reveal style={{ "--delay": `${(i % 3) * 80}ms` }}>
              <span className="lp-ind__icon">
                <Icon name={item.icon} size={24} />
              </span>
              <span>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
