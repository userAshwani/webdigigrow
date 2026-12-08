import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/blocks/CtaBand";
import Faq from "@/components/blocks/Faq";
import LocalArea from "@/components/home/LocalArea";
import PageHero from "@/components/site/PageHero";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import SectionHead from "@/components/ui/SectionHead";
import { business, googleMapsLink, SITE_URL, whatsappLink } from "@/data/business";
import { services } from "@/data/services";

const tones = ["blue", "green", "amber", "red"];

const sections = [
  { id: "overview", label: "Overview" },
  { id: "included", label: "What's included" },
  { id: "types", label: "Solutions" },
  { id: "process", label: "Process" },
  { id: "industries", label: "Industries" },
  { id: "faqs", label: "FAQs" }
];

// The illustration beside the page heading: the service artwork in a small
// window, the page's key promises ticking in, and two floating chips.
function HeroMedia({ service, info }) {
  return (
    <div className="svc-hero">
      <div className="svc-hero__card">
        <div className="svc-hero__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{service.shortTitle} project</span>
        </div>
        <div className="svc-hero__img">
          <Image src={info.image} alt={info.imageAlt} width={380} height={250} sizes="(max-width: 600px) 86vw, 420px" preload />
        </div>
        <ul className="svc-hero__list">
          {service.highlights.map((h, i) => (
            <li key={h} style={{ "--i": i }}>
              <Icon name="check" size={16} />
              {h}
            </li>
          ))}
        </ul>
      </div>
      <span className="svc-hero__chip svc-hero__chip--a" aria-hidden="true">
        <span className="icon-badge icon-badge--blue">
          <Icon name={info.icon} size={18} />
        </span>
        {service.title}
      </span>
      <a className="svc-hero__chip svc-hero__chip--b" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
        <Icon name="google" size={18} />
        <strong>{business.googleRating.toFixed(1)}</strong>
        <span className="svc-hero__stars" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Icon key={i} name="star" size={14} />
          ))}
        </span>
        <span className="sr-only">Google rating, read our reviews</span>
      </a>
    </div>
  );
}

// Full page body for one service, driven by a file in data/servicePages/.
export default function ServiceDetail({ service }) {
  const info = services.find((s) => s.path === service.route) || services[0];
  const related = services.filter((s) => s.path !== service.route).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.intro,
    url: `${SITE_URL}${service.route}`,
    image: `${SITE_URL}${info.image}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: business.areaServed.map((name) => ({ "@type": name === "India" ? "Country" : "City", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.types.title,
      itemListElement: service.types.items.map((t) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: t.title, description: t.text }
      }))
    }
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
        media={<HeroMedia service={service} info={info} />}
      >
        <div className="btn-row">
          <button type="button" className="btn btn--primary" data-quote>
            Get a free quote <Icon name="arrowRight" size={18} className="btn__go" />
          </button>
          <a
            className="btn btn--ghost"
            href={whatsappLink(`Hello WebDigiGrow, I want to discuss ${service.title.toLowerCase()}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} /> WhatsApp us
          </a>
        </div>
        <a className="svc-call" href={`tel:${business.phone}`}>
          <Icon name="phone" size={16} /> Or call {business.phoneDisplay}
        </a>
      </PageHero>

      <nav className="svc-nav" aria-label="On this page">
        <div className="container">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="overview" className="section svc-anchor">
        <div className="container svc-detail">
          <div className="svc-detail__main svc-overview" data-reveal>
            <span className="eyebrow">Overview</span>
            <h2>{service.overview.title}</h2>
            {service.overview.paragraphs.map((p, i) => (
              <p key={p.slice(0, 32)} className={i === 0 ? "lead" : undefined}>
                {p}
              </p>
            ))}

            <div className="svc-guide">
              <h3>{service.guide.title}</h3>
              <ol>
                {service.guide.points.map((g, i) => (
                  <li key={g.title} style={{ "--i": i }}>
                    <span className="svc-guide__num">{i + 1}</span>
                    <span>
                      <strong>{g.title}</strong>
                      {g.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="svc-detail__aside">
            <div className="aside-card" data-reveal="right">
              <h3>Get a quote for your {service.shortTitle.toLowerCase()} project</h3>
              <p>Free consultation and a fixed, written quote. We usually reply the same working day.</p>
              <button type="button" className="btn btn--primary btn--block" data-quote>
                Get a free quote
              </button>
              <a className="btn btn--dark btn--block" href={`tel:${business.phone}`}>
                <Icon name="phone" size={18} /> {business.phoneDisplay}
              </a>
              <a className="btn btn--wa btn--block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section id="included" className="section section--soft svc-anchor">
        <div className="container">
          <SectionHead eyebrow="What's included" title={service.included.title} intro={service.included.intro} />
          <ul className="svc-included">
            {service.included.items.map((item, i) => (
              <li key={item.title} className="svc-included__item" data-reveal style={{ "--delay": `${(i % 3) * 90}ms` }}>
                <span className={`icon-badge icon-badge--${tones[i % tones.length]}`}>
                  <Icon name={item.icon} size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="types" className="section svc-anchor">
        <div className="container">
          <SectionHead align="row" eyebrow="Solutions" title={service.types.title} intro={service.types.intro}>
            <button type="button" className="btn btn--tonal" data-quote>
              Discuss your project
            </button>
          </SectionHead>
          <ol className="svc-types">
            {service.types.items.map((t, i) => (
              <li key={t.title} className="svc-type" data-reveal style={{ "--delay": `${(i % 2) * 100}ms` }}>
                <span className="svc-type__num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <ul className="svc-type__tags">
                    {t.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="process" className="section section--soft svc-anchor">
        <div className="container">
          <SectionHead align="center" eyebrow="How it works" title={service.process.title} intro={service.process.intro} />
          <ol className="svc-steps" data-reveal style={{ "--n": service.process.steps.length }}>
            <span className="svc-steps__line" aria-hidden="true" />
            {service.process.steps.map((step, i) => (
              <li key={step.title} className="svc-step" style={{ "--i": i }}>
                <span className={`svc-step__num svc-step__num--${tones[i % tones.length]}`}>{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark eng svc-quality">
        <div className="container eng__grid">
          <div>
            <SectionHead eyebrow="Quality" title={service.quality.title} intro={service.quality.intro} />
            <ul className="eng__features">
              {service.quality.points.map((p, i) => (
                <li key={p.title} data-reveal style={{ "--delay": `${i * 100}ms` }}>
                  <span className="eng__icon">
                    <Icon name={p.icon} size={22} />
                  </span>
                  <span>
                    <strong>{p.title}</strong>
                    {p.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="eng__window svc-tech" data-reveal="scale">
            <div className="eng__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>tools-we-use.json</span>
            </div>
            <div className="svc-tech__body">
              <p className="svc-tech__label">Technology and tools</p>
              <ul className="svc-tech__list">
                {service.quality.tech.map((t, i) => (
                  <li key={t} style={{ "--i": i }}>
                    {t}
                  </li>
                ))}
              </ul>
              <ul className="svc-tech__checks">
                <li>
                  <Icon name="check" size={16} /> Fixed, written quote
                </li>
                <li>
                  <Icon name="check" size={16} /> You own the code and accounts
                </li>
                <li>
                  <Icon name="check" size={16} /> Support after launch
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="section svc-anchor">
        <div className="container">
          <SectionHead align="center" eyebrow="Industries" title={service.industries.title} />
          <ul className="industries">
            {service.industries.items.map((item, i) => (
              <li key={item.name} className="industry" data-reveal style={{ "--delay": `${(i % 3) * 70}ms` }}>
                <span className={`icon-badge icon-badge--${tones[i % tones.length]}`}>
                  <Icon name={item.icon} size={22} />
                </span>
                <span>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocalArea title={service.local.title} paragraphs={service.local.paragraphs} />

      <Faq id="faqs" faqs={service.faqs} title={`${service.title}: common questions`} />

      <section className="section section--soft">
        <div className="container">
          <SectionHead align="row" eyebrow="More services" title="Everything your business needs online">
            <Link className="text-link" href="/services">
              All services <Icon name="arrowRight" size={16} />
            </Link>
          </SectionHead>
          <div className="svc-related">
            {related.map((s, i) => (
              <Link key={s.path} href={s.path} className="svc-card svc-related__card" data-reveal style={{ "--delay": `${i * 100}ms` }}>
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
          </div>
        </div>
      </section>

      <CtaBand
        title={`Ready to start your ${service.shortTitle.toLowerCase()} project?`}
        text="Tell us what you need. We will reply with a clear plan, timeline and fixed quote, free of charge."
      />
    </>
  );
}
