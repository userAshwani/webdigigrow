import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { industries } from "@/data/content";

const tones = ["blue", "green", "amber", "red"];

// "Who we build for": the kinds of businesses we make websites and apps for.
export default function Industries() {
  return (
    <section className="section section--soft">
      <div className="container">
        <SectionHead
          align="center"
          eyebrow="Who we build for"
          title="Websites and apps for every kind of business"
          intro="From a single clinic to a growing online store, we know what your customers expect to find and how to make them call."
        />
        <ul className="industries">
          {industries.map((item, i) => (
            <li key={item.name} className="industry" data-reveal style={{ "--delay": `${(i % 3) * 70}ms` }}>
              <span className={`icon-badge icon-badge--${tones[i % tones.length]}`}>
                <Icon name={item.icon} size={22} />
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
