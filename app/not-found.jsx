import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import { business } from "@/data/business";

export const metadata = {
  title: "Page not found | WebDigiGrow",
  robots: { index: false, follow: true }
};

const popular = [
  { href: "/website-development", icon: "globe", tone: "blue", title: "Website Development", text: "Business sites, stores and web apps" },
  { href: "/app-development", icon: "smartphone", tone: "green", title: "Mobile App Development", text: "Android and iOS apps" },
  { href: "/services", icon: "grid", tone: "amber", title: "All services", text: "CRM, software, SEO and branding" },
  { href: "/blog", icon: "bookOpen", tone: "red", title: "Blog", text: "Guides for growing online" }
];

// Shown for any URL the site doesn't have (and for notFound() calls).
export default function NotFound() {
  return (
    <PageShell>
      <section className="nf">
        <div className="container nf__inner">
          <div className="nf__code" aria-hidden="true">
            <span>4</span>
            <span className="nf__zero">
              <Icon name="search" size={64} />
            </span>
            <span>4</span>
          </div>
          <h1>We couldn&apos;t find that page</h1>
          <p className="lead">
            The link may be old or mistyped. Try one of the popular pages below, or tell us what you were looking for and we will
            help.
          </p>
          <div className="btn-row nf__actions">
            <Link className="btn btn--primary" href="/">
              <Icon name="home" size={18} /> Back to home
            </Link>
            <a className="btn btn--ghost" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> {business.phoneDisplay}
            </a>
          </div>

          <ul className="nf__links">
            {popular.map((p, i) => (
              <li key={p.href} style={{ "--i": i }}>
                <Link href={p.href}>
                  <span className={`icon-badge icon-badge--${p.tone}`}>
                    <Icon name={p.icon} size={20} />
                  </span>
                  <span>
                    <strong>{p.title}</strong>
                    <small>{p.text}</small>
                  </span>
                  <Icon name="arrowRight" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
