import Icon from "@/components/ui/Icon";
import { techStack } from "@/data/content";

const features = [
  {
    icon: "zap",
    title: "Fast on every phone",
    text: "Built and tested for mid-range Android phones on 4G, because that is how most of your customers will see it."
  },
  {
    icon: "search",
    title: "Ready for Google from day one",
    text: "Clean URLs, titles, structured data, sitemap, Search Console and Google Business Profile set up at launch."
  },
  {
    icon: "phone",
    title: "Built to bring enquiries",
    text: "Call, WhatsApp and quote buttons on every screen, with tracking so you can see which pages bring customers."
  },
  {
    icon: "lock",
    title: "Secure, and yours",
    text: "SSL, backups and updates included. You own the code, the domain and every account from day one."
  }
];

const scores = [
  { label: "Performance", value: 98 },
  { label: "Accessibility", value: 96 },
  { label: "Best practices", value: 100 },
  { label: "SEO", value: 100 }
];

const K = ({ children }) => <span className="c-k">{children}</span>;
const T = ({ children }) => <span className="c-t">{children}</span>;
const A = ({ children }) => <span className="c-a">{children}</span>;
const S = ({ children }) => <span className="c-s">{children}</span>;

// The code shown in the editor, one entry per line; it types itself in
// line by line when the section scrolls into view.
const code = [
  <>
    <K>export default function</K> <span className="c-f">HomePage</span>() {"{"}
  </>,
  <>
    {"  "}
    <K>return</K> (
  </>,
  <>
    {"    "}&lt;<T>Page</T> <A>speed</A>=<S>&quot;fast&quot;</S> <A>seo</A>=<S>&quot;ready&quot;</S>&gt;
  </>,
  <>
    {"      "}&lt;<T>Hero</T> <A>cta</A>=<S>&quot;Call now&quot;</S> /&gt;
  </>,
  <>
    {"      "}&lt;<T>Services</T> /&gt;
  </>,
  <>
    {"      "}&lt;<T>WhatsAppButton</T> /&gt;
  </>,
  <>
    {"      "}&lt;<T>EnquiryForm</T> <A>reply</A>=<S>&quot;same day&quot;</S> /&gt;
  </>,
  <>
    {"    "}&lt;/<T>Page</T>&gt;
  </>,
  <>{"  "});</>,
  <>{"}"}</>
];

// Dark "how we build" section: what makes our websites and apps work, next
// to a code editor and the quality scores we aim for on every launch.
export default function Engineering() {
  return (
    <section className="section section--dark eng">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">How we build</span>
          <h2>Engineered for speed, search and sales</h2>
          <p>
            Good design is only the start. Every website and app we ship is fast, easy to find on Google and set up to turn
            visitors into customers.
          </p>
        </div>

        <div className="eng__grid">
          <ul className="eng__features">
            {features.map((f, i) => (
              <li key={f.title} data-reveal style={{ "--delay": `${i * 80}ms` }}>
                <span className="eng__icon">
                  <Icon name={f.icon} size={20} />
                </span>
                <span>
                  <strong>{f.title}</strong>
                  {f.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="eng__window" data-reveal="scale" aria-hidden="true">
            <div className="eng__bar">
              <i />
              <i />
              <i />
              <span>app/page.jsx</span>
            </div>
            <pre className="eng__code">
              <code>
                {code.map((line, i) => (
                  <span key={i} className="ln" style={{ "--l": i }}>
                    {line}
                  </span>
                ))}
              </code>
            </pre>
            <div className="eng__scores">
              {scores.map((s) => (
                <div key={s.label} className="eng__score">
                  <span className="eng__ring" style={{ "--v": s.value }} />
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="eng__stack" data-reveal>
          <span>Built with</span>
          <ul>
            {techStack.map((t, i) => (
              <li key={t} style={{ "--i": i }}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
