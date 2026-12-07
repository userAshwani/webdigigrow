import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { services } from "@/data/services";

// Website and app development as two large cards, the supporting services
// in a smaller grid below.
export default function ServicesGrid({ heading = true, exclude }) {
  const list = services.filter((s) => s.path !== exclude);
  const featured = list.filter((s) => s.featured);
  const others = list.filter((s) => !s.featured);

  return (
    <section className="section section--soft" id="services">
      <div className="container">
        {heading ? (
          <SectionHead
            align="row"
            eyebrow="What we do"
            title={
              <>
                Websites and mobile apps, <span className="highlight">built to grow your business</span>
              </>
            }
            intro="Our main work is website and app development. Everything else we offer exists to help those bring in more customers."
          >
            <Link className="btn btn--ghost" href="/services">
              All services <Icon name="arrowRight" size={18} className="btn__arrow" />
            </Link>
          </SectionHead>
        ) : null}

        <div className="grid grid-2 svc-featured">
          {featured.map((s, i) => (
            <Link key={s.path} href={s.path} className="card svc-big" data-reveal style={{ "--delay": `${i * 100}ms` }}>
              <span className={`icon-badge${i ? " icon-badge--blue" : ""}`}>
                <Icon name={s.icon} size={26} />
              </span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <div className="pill-row">
                {s.tags.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
              <span className="text-link svc-big__more">
                Explore {s.name.toLowerCase()} <Icon name="arrowRight" size={16} />
              </span>
            </Link>
          ))}
        </div>

        <div className="grid grid-3 svc-small">
          {others.map((s, i) => (
            <Link key={s.path} href={s.path} className="card svc-card" data-reveal style={{ "--delay": `${(i % 3) * 80}ms` }}>
              <span className="icon-badge">
                <Icon name={s.icon} size={22} />
              </span>
              <h3>{s.name}</h3>
              <p>{s.short}</p>
              <span className="svc-card__arrow">
                <Icon name="arrowUpRight" size={18} />
              </span>
            </Link>
          ))}
          <div className="card svc-help" data-reveal style={{ "--delay": "160ms" }}>
            <h3>Not sure what you need?</h3>
            <p>Tell us about your business and we will suggest the simplest way to get more customers online.</p>
            <button type="button" className="btn btn--light btn--sm" data-quote>
              Get free advice <Icon name="arrowRight" size={16} className="btn__arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
