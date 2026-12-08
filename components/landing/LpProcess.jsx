import Icon from "@/components/ui/Icon";
import { processSteps } from "@/data/content";

const tones = ["blue", "teal", "violet", "green"];
const timing = ["Day 1", "Within a few days", "Weekly previews", "Launch day & after"];

// Four colourful steps joined by a line that fills in as the section appears.
export default function LpProcess() {
  return (
    <section className="section lp-process">
      <div className="container">
        <div className="lp-head lp-head--center" data-reveal>
          <span className="lp-eyebrow">How we work</span>
          <h2>
            From first call to launch, <span className="grad-text">without the guesswork</span>
          </h2>
          <p>A clear, simple process. You always know what is happening, what comes next and what it costs.</p>
        </div>

        <div className="lp-steps" data-reveal>
          <span className="lp-steps__line" aria-hidden="true">
            <span />
          </span>
          <ol className="lp-steps__list">
          {processSteps.map((s, i) => (
            <li key={s.title} className={`lp-step lp-step--${tones[i]}`} style={{ "--i": i }}>
              <span className="lp-step__num">
                <Icon name={s.icon} size={22} />
                <em>{i + 1}</em>
              </span>
              <span className="lp-step__when">{timing[i]}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
