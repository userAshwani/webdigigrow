import Icon from "@/components/ui/Icon";
import CountUp from "@/components/ui/CountUp";
import SectionHead from "@/components/ui/SectionHead";
import { business, googleMapsLink } from "@/data/business";

const rows = [
  { topic: "Price", usual: "An estimate that keeps growing", ours: "Fixed, written quote before work starts" },
  { topic: "Progress", usual: "You see it only at the end", ours: "A live preview link every week" },
  { topic: "Ownership", usual: "Code and domain in someone else's name", ours: "Your code, domain and accounts" },
  { topic: "Google", usual: "SEO setup skipped or charged extra", ours: "Search Console, Analytics & Maps included" },
  { topic: "Mobile", usual: "Looks fine on a laptop only", ours: "Built and tested on mid-range phones" },
  { topic: "After launch", usual: "Hard to reach when something breaks", ours: "Support and quick replies on WhatsApp" }
];

const stats = [
  { value: business.yearsInBusiness, suffix: "+", label: "years building websites & apps", tone: "blue" },
  { value: business.googleRating, decimals: 1, suffix: "★", label: "average Google rating", tone: "amber" },
  { value: 100, suffix: "%", label: "ownership of your code & domain", tone: "green" }
];

// Why choose us, shown as a side-by-side comparison with the usual way
// websites and apps get made.
export default function Compare() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          align="center"
          eyebrow="Why WebDigiGrow"
          title="Built to bring you customers, not just compliments"
          intro="Plenty of agencies can make something that looks good. Here is what working with us is like, compared with the usual way."
        />

        <div className="compare-stats">
          {stats.map((s, i) => (
            <div key={s.label} className={`compare-stat compare-stat--${s.tone}`} data-reveal style={{ "--delay": `${i * 90}ms` }}>
              <strong>
                <CountUp value={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="compare" data-reveal>
          <div className="compare__row compare__row--head">
            <span />
            <span className="compare__usual">The usual way</span>
            <span className="compare__ours">
              <Icon name="award" size={18} /> With WebDigiGrow
            </span>
          </div>
          {rows.map((r, i) => (
            <div key={r.topic} className="compare__row" style={{ "--i": i }}>
              <span className="compare__topic">{r.topic}</span>
              <span className="compare__usual">
                <Icon name="close" size={16} /> {r.usual}
              </span>
              <span className="compare__ours">
                <Icon name="check" size={16} /> {r.ours}
              </span>
            </div>
          ))}
        </div>

        <div className="compare__foot" data-reveal>
          <a className="btn btn--ghost" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={18} /> Read our {business.googleReviewCount} Google reviews
          </a>
          <button type="button" className="btn btn--primary" data-quote>
            Get a free quote
          </button>
        </div>
      </div>
    </section>
  );
}
