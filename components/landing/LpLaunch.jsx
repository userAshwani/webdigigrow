import Icon from "@/components/ui/Icon";

const checks = [
  "Pages load fast on 4G mobile data",
  "Tested on Android, iPhone and desktop",
  "Titles, descriptions and schema in place",
  "Call, WhatsApp and form tracking working",
  "SSL certificate and secure settings",
  "Every form tested end to end",
  "Sitemap submitted to Search Console",
  "Full backup taken before go-live"
];

const targets = [
  { label: "Performance", value: "90+", pct: 90, tone: "green" },
  { label: "Accessibility", value: "95+", pct: 95, tone: "blue" },
  { label: "Best practices", value: "95+", pct: 95, tone: "violet" },
  { label: "SEO", value: "100", pct: 100, tone: "orange" }
];

const devices = [
  { icon: "smartphone", label: "Mid-range Android" },
  { icon: "smartphone", label: "iPhone" },
  { icon: "layout", label: "Tablet" },
  { icon: "globe", label: "Chrome, Safari, Edge" },
  { icon: "activity", label: "Slow 4G" }
];

const R = 34;
const C = 2 * Math.PI * R;

// Pre-launch quality checks: a checklist that ticks itself off and the Google
// Lighthouse scores we aim for before a site goes live.
export default function LpLaunch() {
  return (
    <section className="section lp-launch" aria-labelledby="lp-launch-title">
      <div className="container lp-launch__grid">
        <div className="lp-launch__copy">
          <div className="lp-head" data-reveal>
            <span className="lp-eyebrow">Before launch</span>
            <h2 id="lp-launch-title">
              Checked, tested and measured <span className="grad-text">before it goes live</span>
            </h2>
            <p>
              Nothing launches on a guess. Every project goes through the same checklist, on real devices, so your
              customers get something that simply works.
            </p>
          </div>

          <div className="lp-launch__targets" data-reveal>
            <h3>
              <Icon name="gauge" size={18} /> Our Google Lighthouse targets
            </h3>
            <ul>
              {targets.map((t, i) => (
                <li key={t.label} className={`lp-icon--${t.tone}`} style={{ "--i": i }}>
                  <svg viewBox="0 0 80 80" aria-hidden="true">
                    <circle className="lp-ring__track" cx="40" cy="40" r={R} />
                    <circle
                      className="lp-ring__fill"
                      cx="40"
                      cy="40"
                      r={R}
                      style={{ "--c-len": C, "--c-off": C * (1 - t.pct / 100) }}
                    />
                  </svg>
                  <strong>{t.value}</strong>
                  <span>{t.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lp-check" data-reveal="right">
          <div className="lp-check__head">
            <span className="lp-check__icon">
              <Icon name="rocket" size={20} />
            </span>
            <div>
              <strong>Launch checklist</strong>
              <small>Sample run before go-live</small>
            </div>
            <span className="lp-check__count">
              <b>{checks.length}</b>/{checks.length} passed
            </span>
          </div>

          <span className="lp-check__bar" aria-hidden="true">
            <i />
          </span>

          <ol className="lp-check__list">
            {checks.map((c, i) => (
              <li key={c} style={{ "--i": i }}>
                <span className="lp-check__tick" aria-hidden="true">
                  <Icon name="check" size={14} />
                </span>
                {c}
              </li>
            ))}
          </ol>

          <div className="lp-check__devices">
            <span>Tested on</span>
            <ul>
              {devices.map((d) => (
                <li key={d.label}>
                  <Icon name={d.icon} size={14} />
                  {d.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
