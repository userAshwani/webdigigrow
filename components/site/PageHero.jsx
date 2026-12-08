import Link from "next/link";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { SITE_URL } from "@/data/business";

// Floating service icons shown beside the heading on pages without their own
// illustration, so no page opens on plain white.
const art = [
  { icon: "globe", tone: "blue", x: 18, y: 14, s: 1.15 },
  { icon: "smartphone", tone: "green", x: 62, y: 6, s: 1 },
  { icon: "layers", tone: "violet", x: 82, y: 40, s: 0.9 },
  { icon: "trendingUp", tone: "orange", x: 44, y: 46, s: 1.3 },
  { icon: "cpu", tone: "pink", x: 10, y: 66, s: 0.9 },
  { icon: "penTool", tone: "amber", x: 70, y: 76, s: 1 },
  { icon: "code", tone: "teal", x: 36, y: 86, s: 0.85 }
];

function HeroArt() {
  return (
    <div className="ph-art" aria-hidden="true">
      <span className="ph-art__ring" />
      <span className="ph-art__ring ph-art__ring--2" />
      {art.map((a, i) => (
        <span
          key={a.icon}
          className={`ph-art__tile lp-icon--${a.tone}`}
          style={{ "--x": `${a.x}%`, "--y": `${a.y}%`, "--s": a.s, "--i": i }}
        >
          <Icon name={a.icon} size={26} />
        </span>
      ))}
    </div>
  );
}

// Header block for inner pages, with a visible breadcrumb and the matching
// BreadcrumbList structured data. `crumbs` lists the pages between Home and
// the current page, e.g. [{ href: "/services", label: "Services" }].
// `media` shows an illustration beside the text; without it a set of
// floating service icons is shown (turn off with art={false}).
export default function PageHero({ eyebrow, icon, title, intro, crumbs = [], current, media, art: showArt = true, tone = "blue", children }) {
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  const label = current || title;
  const side = media || (showArt ? <HeroArt /> : null);

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE_URL}${c.href === "/" ? "/" : c.href}` })),
      { "@type": "ListItem", position: trail.length + 1, name: label }
    ]
  };

  const text = (
    <div className="sp-hero__copy">
      {eyebrow ? (
        <span className="sp-badge">
          <span className="sp-badge__icon">{icon ? <Icon name={icon} size={15} /> : <i className="ph-dot" />}</span>
          {eyebrow}
        </span>
      ) : null}
      <h1>{title}</h1>
      {intro ? <p className="sp-hero__lead">{intro}</p> : null}
      {children ? <div className="ph-extra">{children}</div> : null}
    </div>
  );

  return (
    <section className={`sp-hero ph sp--${tone}${side ? "" : " ph--plain"}`}>
      <JsonLd data={schema} />
      <div className="sp-hero__bg" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="container">
        <ol className="sp-crumbs">
          {trail.map((c) => (
            <li key={c.href}>
              <Link href={c.href}>{c.label}</Link>
            </li>
          ))}
          <li aria-current="page">{label}</li>
        </ol>
        {side ? (
          <div className="sp-hero__grid">
            {text}
            <div className="ph-side">{side}</div>
          </div>
        ) : (
          <div className="ph-solo">{text}</div>
        )}
      </div>
    </section>
  );
}
