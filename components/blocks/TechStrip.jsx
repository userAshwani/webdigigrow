import { techStack } from "@/data/content";

const TONES = ["blue", "red", "amber", "green"];

function Row({ items, reverse = false }) {
  const chips = items.map((t, i) => (
    <span key={t} className={`tech-chip tech-chip--${TONES[i % TONES.length]}`}>
      <i aria-hidden="true" />
      {t}
    </span>
  ));
  return (
    <div className={`tech-row${reverse ? " tech-row--reverse" : ""}`}>
      <div className="tech-row__track">
        <div className="tech-row__group">{chips}</div>
        <div className="tech-row__group" aria-hidden="true">
          {chips}
        </div>
      </div>
    </div>
  );
}

// Two marquee rows of the technologies we build with, moving in opposite
// directions. Pauses on hover; static for reduced-motion users.
export default function TechStrip() {
  const half = Math.ceil(techStack.length / 2);
  return (
    <section className="tech-strip" aria-label="Technologies we build with">
      <p className="tech-strip__label">Built with modern, proven technology</p>
      <Row items={techStack.slice(0, half)} />
      <Row items={techStack.slice(half)} reverse />
    </section>
  );
}
