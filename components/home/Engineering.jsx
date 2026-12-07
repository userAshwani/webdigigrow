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
                <span className="c-k">export default</span> <span className="c-k">function</span>{" "}
                <span className="c-f">HomePage</span>() {"{"}
                {"\n  "}
                <span className="c-k">return</span> (
                {"\n    "}&lt;<span className="c-t">Page</span> <span className="c-a">speed</span>=
                <span className="c-s">&quot;fast&quot;</span> <span className="c-a">seo</span>=
                <span className="c-s">&quot;ready&quot;</span>&gt;
                {"\n      "}&lt;<span className="c-t">Hero</span> <span className="c-a">cta</span>=
                <span className="c-s">&quot;Call now&quot;</span> /&gt;
                {"\n      "}&lt;<span className="c-t">Services</span> /&gt;
                {"\n      "}&lt;<span className="c-t">WhatsAppButton</span> /&gt;
                {"\n      "}&lt;<span className="c-t">EnquiryForm</span> <span className="c-a">reply</span>=
                <span className="c-s">&quot;same day&quot;</span> /&gt;
                {"\n    "}&lt;/<span className="c-t">Page</span>&gt;
                {"\n  "});
                {"\n}"}
              </code>
            </pre>
            <div className="eng__scores">
              {scores.map((s) => (
                <div key={s.label} className="eng__score">
                  <span className="eng__ring" style={{ "--v": s.value }}>
                    {s.value}
                  </span>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="eng__stack" data-reveal>
          <span>Built with</span>
          <ul>
            {techStack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
