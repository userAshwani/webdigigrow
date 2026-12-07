import Icon from "@/components/ui/Icon";
import SplitHeading from "@/components/ui/SplitHeading";
import Spotlight from "@/components/ui/Spotlight";
import { industries } from "@/data/content";

const tones = ["blue", "red", "amber", "green"];

export default function Industries() {
  return (
    <section className="section section--soft industries">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow" data-reveal>
              Who we build for
            </span>
            <SplitHeading parts={[{ text: "Websites & apps for" }, { text: "every kind of business", accent: true }]} dot />
          </div>
          <p className="industries__intro" data-reveal>
            From a single clinic to a growing online store, we know what your customers expect to find and how to make them
            call.
          </p>
        </div>
        <Spotlight className="industries__grid">
          {industries.map((item, i) => (
            <article
              key={item.name}
              className={`industry industry--${tones[i % tones.length]}`}
              data-spotlight
              data-reveal
              style={{ "--delay": `${(i % 3) * 80}ms` }}
            >
              <span className="industry__icon">
                <Icon name={item.icon} size={22} />
              </span>
              <div>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </Spotlight>
      </div>
    </section>
  );
}
