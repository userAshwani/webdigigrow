import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { processSteps } from "@/data/content";

export default function Process({ dark = true }) {
  return (
    <section className={`section${dark ? " section--dark" : ""} process`}>
      <div className="container">
        <SectionHead
          align="center"
          eyebrow="How we work"
          title="From first call to launch in four clear steps"
          intro="No jargon and no surprise bills. You always know what is being built, what it costs and when it will be ready."
        />
        <ol className="process__list">
          {processSteps.map((step, i) => (
            <li key={step.title} className="process__step" data-reveal style={{ "--delay": `${i * 120}ms` }}>
              <span className="process__num">
                <Icon name={step.icon} size={22} />
                <em>{String(i + 1).padStart(2, "0")}</em>
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
