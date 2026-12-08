import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import { SITE_URL } from "@/data/business";

// Header block for inner pages, with a visible breadcrumb and the matching
// BreadcrumbList structured data. `crumbs` lists the pages between Home and
// the current page, e.g. [{ href: "/services", label: "Services" }].
// Pass `media` to show an illustration beside the text on wide screens.
export default function PageHero({ eyebrow, title, intro, crumbs = [], current, media, children }) {
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  const label = current || title;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${SITE_URL}${c.href === "/" ? "/" : c.href}` })),
      { "@type": "ListItem", position: trail.length + 1, name: label }
    ]
  };

  const text = (
    <>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h1>{title}</h1>
      {intro ? <p className="lead">{intro}</p> : null}
      {children}
    </>
  );

  return (
    <section className={`page-hero${media ? " page-hero--media" : ""}`}>
      <JsonLd data={schema} />
      <div className="container">
        <ol className="breadcrumb">
          {trail.map((c) => (
            <li key={c.href}>
              <Link href={c.href}>{c.label}</Link>
            </li>
          ))}
          <li aria-current="page">{label}</li>
        </ol>
        {media ? (
          <div className="page-hero__grid">
            <div className="page-hero__text">{text}</div>
            <div className="page-hero__media">{media}</div>
          </div>
        ) : (
          text
        )}
      </div>
    </section>
  );
}
