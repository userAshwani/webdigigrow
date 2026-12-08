import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";

const columns = ["Day 1", "Week 1", "Week 2", "Week 3", "Week 4"];

// start / span are measured in columns (0 = Day 1, 5 = end of Week 4).
const rows = [
  { icon: "message", tone: "blue", title: "Free consultation", note: "Call or WhatsApp, no obligation", start: 0, span: 0.55, label: "Day 1" },
  { icon: "fileText", tone: "green", title: "Plan & fixed quote", note: "Written scope, timeline and price", start: 0.35, span: 0.75, label: "Within 2 days" },
  { icon: "palette", tone: "amber", title: "Design & your approval", note: "You review real designs first", start: 1, span: 1, label: "Week 1" },
  {
    icon: "code",
    tone: "blue",
    title: "Build with weekly previews",
    note: "Follow progress on a live link",
    start: 2,
    span: 2,
    label: "Weeks 2–3",
    previews: [1, 1.65]
  },
  { icon: "rocket", tone: "green", title: "Launch & Google setup", note: "Search Console, Analytics, Maps", start: 4, span: 0.6, label: "Go live", milestone: true },
  { icon: "headphones", tone: "red", title: "Support & growth", note: "Updates, fixes and new features", start: 4.5, span: 0.5, label: "Ongoing", ongoing: true }
];

const facts = [
  { icon: "fileText", text: "Fixed, written quote before any work starts" },
  { icon: "globe", text: "A live preview link you can check every week" },
  { icon: "key", text: "You own the code, domain and accounts" }
];

// "How we work" shown as a real project plan: each stage of a typical
// business website on a week-by-week timeline. Bars grow in on scroll.
export default function ProjectTimeline() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          align="row"
          eyebrow="How we work"
          title="From first call to launch, week by week"
          intro="No jargon and no surprises. This is what a typical business website project looks like with us."
        />

        <div className="plan" data-reveal>
          <div className="plan__toolbar">
            <span className="plan__title">
              <Icon name="calendar" size={18} /> Project plan · Business website
            </span>
            <span className="plan__status">
              <i /> On track
            </span>
          </div>

          <div className="plan__grid">
            <div className="plan__row plan__row--head">
              <span className="plan__label plan__label--head">Stage</span>
              <span className="plan__track plan__track--head">
                {columns.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </span>
            </div>

            {rows.map((r, i) => (
              <div key={r.title} className="plan__row" style={{ "--i": i }}>
                <span className="plan__label">
                  <span className={`icon-badge icon-badge--${r.tone}`}>
                    <Icon name={r.icon} size={18} />
                  </span>
                  <span>
                    <strong>
                      {r.title} <span className="plan__when">{r.label}</span>
                    </strong>
                    <small>{r.note}</small>
                  </span>
                </span>
                <span className="plan__track">
                  <span
                    className={`plan__bar plan__bar--${r.tone}${r.ongoing ? " plan__bar--ongoing" : ""}`}
                    style={{ "--s": r.start, "--w": r.span }}
                  >
                    <em>{r.label}</em>
                    {r.previews?.map((p) => (
                      <i key={p} className="plan__preview" style={{ "--p": p / r.span }} title="Live preview" />
                    ))}
                  </span>
                  {r.milestone ? (
                    <span className="plan__milestone" style={{ "--s": r.start + r.span }}>
                      <Icon name="rocket" size={14} /> Live
                    </span>
                  ) : null}
                </span>
              </div>
            ))}
          </div>

          <p className="plan__note">
            Typical timeline for a business website. Online stores and mobile apps take longer; your quote includes the exact
            timeline.
          </p>
        </div>

        <ul className="plan-facts">
          {facts.map((f, i) => (
            <li key={f.text} data-reveal style={{ "--delay": `${i * 100}ms` }}>
              <Icon name={f.icon} size={20} />
              {f.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
