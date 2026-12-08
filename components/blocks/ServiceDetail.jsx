import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/blocks/Faq";
import LpLocal from "@/components/landing/LpLocal";
import ServiceTypeTabs from "@/components/service/ServiceTypeTabs";
import ServiceVisual from "@/components/service/ServiceVisual";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { business, googleMapsLink, SITE_URL, whatsappLink } from "@/data/business";
import { services } from "@/data/services";

// Each service has its own colour, illustration and mix of section layouts,
// so no two service pages look the same while sharing one structure.
const looks = {
  "/website-development": { tone: "blue", visual: "web", included: "bento", types: "cards", process: "row" },
  "/app-development": { tone: "green", visual: "app", included: "orbit", types: "tabs", process: "zigzag" },
  "/crm-development": { tone: "violet", visual: "crm", included: "rows", types: "tabs", process: "row" },
  "/custom-software-development": { tone: "teal", visual: "software", included: "bento", types: "tabs", process: "zigzag" },
  "/ai-ml-automation": { tone: "pink", visual: "ai", included: "orbit", types: "cards", process: "row" },
  "/digital-marketing-seo": { tone: "orange", visual: "seo", included: "rows", types: "cards", process: "zigzag" },
  "/branding-design": { tone: "amber", visual: "brand", included: "bento", types: "tabs", process: "row" }
};

// Lower-case a short title for use mid-sentence, keeping acronyms (CRM, SEO, AI).
const inSentence = (s) => (/^[A-Z]{2,}$/.test(s) ? s : s.toLowerCase());

const palette = ["blue", "green", "violet", "orange", "teal", "pink", "amber"];

// Item colours for a page: start with the page's own tone, then the rest.
function tonesFor(tone) {
  const i = palette.indexOf(tone);
  return [...palette.slice(i), ...palette.slice(0, i)];
}

const sections = [
  { id: "overview", label: "Overview" },
  { id: "included", label: "What's included" },
  { id: "types", label: "Solutions" },
  { id: "process", label: "Process" },
  { id: "industries", label: "Industries" },
  { id: "faqs", label: "FAQs" }
];

function Head({ eyebrow, title, intro, center, light, children }) {
  return (
    <div className={`lp-head${center ? " lp-head--center" : ""}${children ? " lp-head--row" : ""}`} data-reveal>
      <div>
        <span className={`lp-eyebrow${light ? " lp-eyebrow--light" : ""}`}>{eyebrow}</span>
        <h2>{title}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
      {children}
    </div>
  );
}

// "What's included", in one of three layouts.
function Included({ data, layout, icon, tones }) {
  if (layout === "orbit") {
    const left = data.items.slice(0, 3);
    const right = data.items.slice(3);
    const item = (it, i) => (
      <li key={it.title} className="sp-orbit__item" data-reveal={i < 3 ? "left" : "right"} style={{ "--delay": `${(i % 3) * 90}ms` }}>
        <span className={`lp-icon lp-icon--${tones[i % tones.length]}`}>
          <Icon name={it.icon} size={20} />
        </span>
        <span>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </span>
      </li>
    );
    return (
      <div className="sp-orbit">
        <ul className="sp-orbit__col">{left.map((it, i) => item(it, i))}</ul>
        <div className="sp-orbit__hub" data-reveal="scale" aria-hidden="true">
          <span className="sp-orbit__ring sp-orbit__ring--1" />
          <span className="sp-orbit__ring sp-orbit__ring--2" />
          <span className="sp-orbit__spin">
            {data.items.map((it, i) => (
              <span key={it.title} className={`sp-orbit__dot lp-icon lp-icon--${tones[i % tones.length]} lp-icon--sm`} style={{ "--i": i, "--n": data.items.length }}>
                <Icon name={it.icon} size={15} />
              </span>
            ))}
          </span>
          <span className="sp-orbit__core">
            <Icon name={icon} size={38} />
          </span>
        </div>
        <ul className="sp-orbit__col">{right.map((it, i) => item(it, i + 3))}</ul>
      </div>
    );
  }

  if (layout === "rows") {
    return (
      <ol className="sp-rows">
        {data.items.map((it, i) => (
          <li key={it.title} className="sp-rows__item" data-reveal style={{ "--delay": `${(i % 2) * 90}ms` }}>
            <span className="sp-rows__num">{String(i + 1).padStart(2, "0")}</span>
            <span className={`lp-icon lp-icon--${tones[i % tones.length]}`}>
              <Icon name={it.icon} size={20} />
            </span>
            <span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ul className="sp-bento">
      {data.items.map((it, i) => (
        <li
          key={it.title}
          className={`sp-bento__item${i === 0 || i === data.items.length - 1 ? " sp-bento__item--big" : ""}`}
          data-reveal
          style={{ "--delay": `${(i % 3) * 90}ms` }}
        >
          <span className={`lp-icon lp-icon--${tones[i % tones.length]}`}>
            <Icon name={it.icon} size={22} />
          </span>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

// The steps, as a row with a filling line or as a zig-zag timeline.
function Steps({ data, layout, tones }) {
  if (layout === "zigzag") {
    return (
      <div className="sp-zig" data-reveal>
        <span className="sp-zig__line" aria-hidden="true">
          <span />
        </span>
        <ol className="sp-zig__list">
          {data.steps.map((s, i) => (
            <li key={s.title} className="sp-zig__step" style={{ "--i": i }}>
              <span className={`sp-zig__dot lp-icon--${tones[i % tones.length]}`}>{i + 1}</span>
              <div className="sp-zig__card">
                <span className="sp-zig__label">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="sp-steps" data-reveal style={{ "--n": data.steps.length }}>
      <span className="sp-steps__line" aria-hidden="true">
        <span />
      </span>
      <ol className="sp-steps__list">
        {data.steps.map((s, i) => (
          <li key={s.title} className={`sp-step lp-icon--${tones[i % tones.length]}`} style={{ "--i": i }}>
            <span className="sp-step__num">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Full page body for one service, driven by a file in data/servicePages/.
export default function ServiceDetail({ service }) {
  const look = looks[service.route] || looks["/website-development"];
  const tones = tonesFor(look.tone);
  const index = Math.max(
    0,
    services.findIndex((s) => s.path === service.route)
  );
  const info = services[index];
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length]);
  const toneOf = (path) => (looks[path] || looks["/website-development"]).tone;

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

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      { "@type": "ListItem", position: 3, name: service.title }
    ]
  };

  return (
    <div className={`sp sp--${look.tone}`}>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumb} />

      <section className="sp-hero">
        <div className="sp-hero__bg" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="container">
          <ol className="sp-crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li aria-current="page">{service.title}</li>
          </ol>

          <div className="sp-hero__grid">
            <div className="sp-hero__copy">
              <span className="sp-badge">
                <span className="sp-badge__icon">
                  <Icon name={info.icon} size={15} />
                </span>
                {service.title}
              </span>
              <h1>{service.heading}</h1>
              <p className="sp-hero__lead">{service.intro}</p>

              <div className="sp-hero__actions">
                <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
                  Get a free quote <Icon name="arrowRight" size={18} />
                </button>
                <a
                  className="btn btn--wa lp-btn-lg"
                  href={whatsappLink(`Hello WebDigiGrow, I want to discuss ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={18} /> WhatsApp us
                </a>
              </div>

              <a className="lp-hero__call sp-hero__call" href={`tel:${business.phone}`}>
                <span className="lp-hero__call-icon">
                  <Icon name="phone" size={18} />
                </span>
                <span>
                  <small>Call us now</small>
                  <strong>{business.phoneDisplay}</strong>
                </span>
              </a>

              <ul className="sp-hero__points">
                {service.highlights.map((h, i) => (
                  <li key={h} style={{ "--i": i }}>
                    <Icon name="check" size={15} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <ServiceVisual kind={look.visual} />
          </div>
        </div>
      </section>

      <nav className="sp-nav" aria-label="On this page">
        <div className="container">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
          <a className="sp-nav__rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={16} />
            <strong>{business.googleRating.toFixed(1)}</strong>
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={12} />
              ))}
            </span>
            <span className="sp-nav__count">{business.googleReviewCount} reviews</span>
          </a>
        </div>
      </nav>

      <section id="overview" className="section sp-anchor sp-overview">
        <div className="container sp-overview__grid">
          <div className="sp-overview__main" data-reveal>
            <span className="lp-eyebrow">Overview</span>
            <h2>{service.overview.title}</h2>
            {service.overview.paragraphs.map((p, i) => (
              <p key={p.slice(0, 32)} className={i === 0 ? "sp-lead" : undefined}>
                {p}
              </p>
            ))}

            <div className="sp-guide">
              <h3>
                <Icon name="lightbulb" size={20} /> {service.guide.title}
              </h3>
              <ol>
                {service.guide.points.map((g, i) => (
                  <li key={g.title} className={`lp-icon--${tones[i % tones.length]}`}>
                    <span className="sp-guide__num">{i + 1}</span>
                    <strong>{g.title}</strong>
                    <p>{g.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="sp-overview__aside">
            <div className="sp-quote" data-reveal="right">
              <div className="sp-quote__top">
                <span className="sp-quote__icon">
                  <Icon name={info.icon} size={22} />
                </span>
                <h3>Get a quote for your {inSentence(service.shortTitle)} project</h3>
              </div>
              <ul>
                <li>
                  <Icon name="check" size={15} /> Free consultation
                </li>
                <li>
                  <Icon name="check" size={15} /> Written scope and fixed quote
                </li>
                <li>
                  <Icon name="check" size={15} /> Reply the same working day
                </li>
              </ul>
              <button type="button" className="btn btn--grad btn--block" data-quote>
                Get a free quote
              </button>
              <a className="btn btn--dark btn--block" href={`tel:${business.phone}`}>
                <Icon name="phone" size={18} /> {business.phoneDisplay}
              </a>
              <a className="btn btn--wa btn--block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp {business.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section id="included" className={`section sp-anchor sp-included sp-included--${look.included}`}>
        <div className="container">
          {look.included === "rows" ? (
            <div className="sp-split">
              <div className="sp-split__head">
                <Head eyebrow="What's included" title={service.included.title} intro={service.included.intro} />
                <button type="button" className="btn btn--grad" data-quote>
                  Get a free quote <Icon name="arrowRight" size={18} />
                </button>
              </div>
              <Included data={service.included} layout="rows" icon={info.icon} tones={tones} />
            </div>
          ) : (
            <>
              <Head eyebrow="What's included" title={service.included.title} intro={service.included.intro} center />
              <Included data={service.included} layout={look.included} icon={info.icon} tones={tones} />
            </>
          )}
        </div>
      </section>

      <section id="types" className="section sp-anchor sp-types">
        <div className="container">
          <Head eyebrow="Solutions" title={service.types.title} intro={service.types.intro}>
            <button type="button" className="btn btn--tonal sp-tonal" data-quote>
              Discuss your project <Icon name="arrowRight" size={16} />
            </button>
          </Head>
          {look.types === "tabs" ? (
            <ServiceTypeTabs items={service.types.items} icon={info.icon} />
          ) : (
            <ol className="sp-cards">
              {service.types.items.map((t, i) => (
                <li key={t.title} className={`sp-card lp-icon--${tones[i % tones.length]}`} data-reveal style={{ "--delay": `${(i % 3) * 90}ms` }}>
                  <span className="sp-card__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <ul className="sp-tags">
                    {t.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section id="process" className="section sp-anchor sp-process">
        <div className="container">
          <Head eyebrow="How it works" title={service.process.title} intro={service.process.intro} center />
          <Steps data={service.process} layout={look.process} tones={tones} />
        </div>
      </section>

      <section className="section sp-band">
        <div className="sp-band__bg" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="container sp-band__grid">
          <div>
            <Head eyebrow="Quality" title={service.quality.title} intro={service.quality.intro} light />
            <ul className="sp-band__points">
              {service.quality.points.map((p, i) => (
                <li key={p.title} data-reveal style={{ "--delay": `${i * 100}ms` }}>
                  <span className="sp-band__icon">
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

          <div className="sp-tech" data-reveal="scale">
            <span className="sp-tech__label">
              <Icon name="code" size={16} /> Technology and tools
            </span>
            <ul className="sp-tech__list">
              {service.quality.tech.map((t, i) => (
                <li key={t} className={`lp-icon--${tones[i % tones.length]}`} style={{ "--i": i }}>
                  {t}
                </li>
              ))}
            </ul>
            <ul className="sp-tech__checks">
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
      </section>

      <section id="industries" className="section sp-anchor lp-ind">
        <div className="container">
          <Head eyebrow="Industries" title={service.industries.title} center />
          <ul className="lp-ind__grid">
            {service.industries.items.map((item, i) => (
              <li
                key={item.name}
                className={`lp-ind__card lp-ind__card--${tones[(i + 1) % tones.length]}`}
                data-reveal
                style={{ "--delay": `${(i % 3) * 80}ms` }}
              >
                <span className="lp-ind__icon">
                  <Icon name={item.icon} size={24} />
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

      <LpLocal title={service.local.title} paragraphs={service.local.paragraphs} />

      <Faq id="faqs" faqs={service.faqs} title={`${service.title}: common questions`} />

      <section className="section sp-related">
        <div className="container">
          <Head eyebrow="More services" title="Everything your business needs online">
            <Link className="btn btn--tonal sp-tonal" href="/services">
              All services <Icon name="arrowRight" size={16} />
            </Link>
          </Head>
          <div className="lp-bento">
            {related.map((s, i) => (
              <Link key={s.path} href={s.path} className={`lp-svc lp-svc--${toneOf(s.path)}`} data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <span className="lp-svc__top">
                  <span className="lp-svc__icon">
                    <Icon name={s.icon} size={24} />
                  </span>
                  <span className="lp-svc__go">
                    <Icon name="arrowUpRight" size={18} />
                  </span>
                </span>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="lp-svc__media">
                  <Image src={s.image} alt={s.imageAlt} width={360} height={240} sizes="(max-width: 640px) 90vw, 360px" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section sp-cta-wrap">
        <div className="container">
          <div className="sp-cta" data-reveal="scale">
            <div className="sp-cta__text">
              <h2>Ready to start your {inSentence(service.shortTitle)} project?</h2>
              <p>Tell us what you need. We will reply with a clear plan, timeline and fixed quote, free of charge.</p>
            </div>
            <div className="sp-cta__actions">
              <button type="button" className="btn btn--grad lp-btn-lg" data-quote>
                Get a free quote <Icon name="arrowRight" size={18} />
              </button>
              <a className="btn btn--light lp-btn-lg" href={`tel:${business.phone}`}>
                <Icon name="phone" size={18} /> {business.phoneDisplay}
              </a>
              <a className="btn btn--wa lp-btn-lg" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
