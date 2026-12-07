import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { services } from "@/data/services";

// Website and app development as two large cards, the supporting services
// in a smaller grid below. Each card shows an illustration of that service.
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
            intro="Our main work is website and app development. Everything else we offer helps them bring in more customers."
          >
            <Link className="btn btn--ghost" href="/services">
              All services
            </Link>
          </SectionHead>
        ) : null}

        <div className="grid grid-2 svc-featured">
          {featured.map((s, i) => (
            <Link key={s.path} href={s.path} className="svc-big" data-reveal style={{ "--delay": `${i * 100}ms` }}>
              <span className="svc-big__media">
                <Image src={s.image} alt={s.imageAlt} width={400} height={300} sizes="(max-width: 680px) 90vw, 560px" />
              </span>
              <span className="svc-big__body">
                <span className={`icon-badge${i ? " icon-badge--green" : ""}`}>
                  <Icon name={s.icon} size={24} />
                </span>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="pill-row">
                  {s.tags.map((t) => (
                    <span key={t} className="pill">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="text-link">
                  Explore {s.name.toLowerCase()} <Icon name="arrowRight" size={16} />
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="grid grid-3 svc-small">
          {others.map((s, i) => (
            <Link key={s.path} href={s.path} className="svc-card" data-reveal style={{ "--delay": `${(i % 3) * 80}ms` }}>
              <span className="svc-card__media">
                <Image src={s.image} alt={s.imageAlt} width={380} height={250} sizes="(max-width: 680px) 90vw, 380px" />
              </span>
              <span className="svc-card__body">
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="text-link">
                  Learn more <Icon name="arrowRight" size={16} />
                </span>
              </span>
            </Link>
          ))}
          <div className="svc-help" data-reveal style={{ "--delay": "160ms" }}>
            <span className="icon-badge icon-badge--green">
              <Icon name="lightbulb" size={24} />
            </span>
            <h3>Not sure what you need?</h3>
            <p>Tell us about your business and we will suggest the simplest way to get more customers online.</p>
            <button type="button" className="btn btn--primary btn--sm" data-quote>
              Get free advice
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
