const items = [
  "Next.js",
  "React",
  "React Native",
  "Flutter",
  "Node.js",
  "WordPress",
  "Shopify",
  "WooCommerce",
  "Firebase",
  "Razorpay",
  "Google Analytics",
  "Search Console"
];

// Scrolling strip of the technologies we build with.
export default function TechStrip() {
  const row = items.map((t) => (
    <span key={t} className="tech-strip__item">
      {t}
    </span>
  ));
  return (
    <section className="tech-strip" aria-label="Technologies we work with">
      <p className="tech-strip__label">Technologies we build with</p>
      <div className="tech-strip__viewport">
        <div className="tech-strip__track">
          <div className="tech-strip__group">{row}</div>
          <div className="tech-strip__group" aria-hidden="true">
            {row}
          </div>
        </div>
      </div>
    </section>
  );
}
