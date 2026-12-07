import Link from "next/link";
import CtaBand from "@/components/blocks/CtaBand";
import Faq from "@/components/blocks/Faq";
import Process from "@/components/blocks/Process";
import PageHero from "@/components/site/PageHero";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { business, SITE_URL, whatsappLink } from "@/data/business";
import { services } from "@/data/services";

const featureIcons = ["target", "zap"];

// Full page body for one service, driven by an entry in data/servicePages.js.
export default function ServiceDetail({ service }) {
  const related = services.filter((s) => s.path !== service.route).slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.intro,
    url: `${SITE_URL}${service.route}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: business.areaServed.map((name) => ({ "@type": name === "India" ? "Country" : "City", name }))
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow={service.title}
        title={service.heading}
        intro={service.intro}
        crumbs={[{ href: "/services", label: "Services" }]}
        current={service.title}
      >
        <div className="btn-row">
          <button type="button" className="btn btn--primary" data-quote>
            Get a Free Quote <Icon name="arrowRight" size={18} className="btn__arrow" />
          </button>
          <a className="btn btn--ghost" href={whatsappLink(`Hello WebDigiGrow, I want to discuss ${service.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp Us
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container svc-detail">
          <div className="svc-detail__main">
            <div data-reveal>
              <span className="eyebrow">Overview</span>
              <h2>What you get with our {service.title.toLowerCase()}</h2>
              <p className="lead">{service.body}</p>
            </div>
            <ul className="checklist svc-detail__points" data-reveal>
              {service.points.map((p) => (
                <li key={p}>
                  <Icon name="check" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-2 svc-detail__features">
              {service.featureCards.map((card, i) => (
                <div key={card.title} className="card" data-reveal style={{ "--delay": `${i * 100}ms` }}>
                  <span className={`icon-badge${i ? " icon-badge--blue" : ""}`}>
                    <Icon name={featureIcons[i] || "check"} size={22} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="svc-detail__aside">
            <div className="aside-card">
              <h3>Get a quote for your {service.shortTitle.toLowerCase()} project</h3>
              <p>Free consultation and a fixed, written quote. We usually reply the same working day.</p>
              <button type="button" className="btn btn--primary btn--block" data-quote>
                Get a Free Quote
              </button>
              <a className="btn btn--dark btn--block" href={`tel:${business.phone}`}>
                <Icon name="phone" size={18} /> {business.phoneDisplay}
              </a>
              <a className="btn btn--wa btn--block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
            <nav className="aside-links" aria-label="Other services">
              <h3>Other services</h3>
              {related.map((s) => (
                <Link key={s.path} href={s.path}>
                  <Icon name={s.icon} size={18} />
                  {s.name}
                  <Icon name="arrowRight" size={16} />
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>

      <Process />
      <Faq faqs={service.faqs} title={`${service.title}: common questions`} />
      <CtaBand />
    </>
  );
}
