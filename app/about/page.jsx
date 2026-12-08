import Link from "next/link";
import CtaBand from "@/components/blocks/CtaBand";
import Process from "@/components/blocks/Process";
import WhyUs from "@/components/blocks/WhyUs";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import SectionHead from "@/components/ui/SectionHead";
import { business, googleMapsLink } from "@/data/business";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "About WebDigiGrow | Website & App Development Company in Delhi NCR",
  description:
    "WebDigiGrow is a website and mobile app development company serving Delhi NCR and India. Learn how we work, what we build and why businesses choose us.",
  path: "/about"
});

const facts = [
  { icon: "award", label: "Experience", value: `${business.yearsInBusiness}+ years building websites & apps` },
  { icon: "rocket", label: "Main focus", value: "Websites · Android & iOS apps" },
  { icon: "layers", label: "Also", value: "CRM, custom software, AI, SEO & branding" },
  { icon: "mapPin", label: "Serving", value: "Delhi NCR & all of India" },
  { icon: "clock", label: "Reply time", value: "Usually the same working day" }
];

const teams = [
  {
    icon: "palette",
    tone: "amber",
    title: "Design",
    text: "Brand identity, website and app screens, and prototypes you can click through before anything is built.",
    href: "/branding-design",
    link: "Branding & UI/UX"
  },
  {
    icon: "code",
    tone: "blue",
    title: "Development",
    text: "Fast websites, online stores, Android and iOS apps, CRMs and custom software, built on modern, proven technology.",
    href: "/website-development",
    link: "Website development"
  },
  {
    icon: "trendingUp",
    tone: "green",
    title: "Growth",
    text: "SEO, Google Business Profile, Google and Meta ads, and the tracking that shows which work brings enquiries.",
    href: "/digital-marketing-seo",
    link: "SEO & marketing"
  }
];

const values = [
  { icon: "message", title: "Plain talk", text: "We explain options in simple words, tell you what you don't need, and put everything in writing." },
  { icon: "shield", title: "No lock-in", text: "Your domain, hosting, code and app store accounts are in your name. You are always free to leave." },
  { icon: "zap", title: "Speed matters", text: "Fast pages rank better and sell more, so performance is part of every build, not an extra." },
  { icon: "headphones", title: "Here after launch", text: "Updates, fixes and new features when you need them, from the same team that built it." }
];

// "Company at a glance" card shown beside the page heading.
function CompanyCard() {
  return (
    <div className="co-card">
      <div className="co-card__head">
        <Logo height={40} />
      </div>
      <ul className="co-card__facts">
        {facts.map((f, i) => (
          <li key={f.label} style={{ "--i": i }}>
            <span className="co-card__icon">
              <Icon name={f.icon} size={18} />
            </span>
            <span>
              <small>{f.label}</small>
              {f.value}
            </span>
          </li>
        ))}
      </ul>
      <a className="co-card__rating" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
        <Icon name="google" size={20} />
        <strong>{business.googleRating.toFixed(1)}</strong>
        <span className="stars" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Icon key={i} name="star" size={15} />
          ))}
        </span>
        <span>{business.googleReviewCount} Google reviews</span>
        <Icon name="arrowUpRight" size={16} />
      </a>
    </div>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About us"
        title="A website and app development company built around your growth"
        intro="WebDigiGrow designs and builds websites, Android and iOS apps and business software for companies across Delhi NCR and India, along with the SEO and marketing that bring customers to them."
        current="About us"
        media={<CompanyCard />}
      >
        <div className="btn-row">
          <button type="button" className="btn btn--primary" data-quote>
            Start a project <Icon name="arrowRight" size={18} className="btn__go" />
          </button>
          <Link className="btn btn--ghost" href="/services">
            Our services
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container about-story">
          <div data-reveal="left">
            <span className="eyebrow">Who we are</span>
            <h2>
              We build for <span className="highlight">results</span>, not just for launch day
            </h2>
            <p className="lead">
              For more than {business.yearsInBusiness} years we have built websites, online stores, mobile apps and business software
              for clinics, retailers, schools, service companies and startups.
            </p>
            <p>
              Most businesses don&apos;t need a complicated product. They need a website that loads fast and makes it easy to call or
              enquire, an app that makes ordering or booking simple, and a reliable partner to keep it all running. That is what we
              do, with design, development and marketing under one roof.
            </p>
            <p>
              Every project starts with a conversation about your customers and goals, then a written scope and a fixed quote. You
              see progress on a live preview as we build, and you own everything we make for you.
            </p>
          </div>

          <div className="teams" data-reveal="right">
            <p className="teams__label">Three teams, one partner</p>
            {teams.map((t, i) => (
              <Link key={t.title} href={t.href} className="team" style={{ "--i": i }}>
                <span className={`icon-badge icon-badge--${t.tone}`}>
                  <Icon name={t.icon} size={22} />
                </span>
                <span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <span className="text-link">
                    {t.link} <Icon name="arrowRight" size={16} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft values">
        <div className="container">
          <SectionHead align="center" eyebrow="How we work with you" title="What you can expect from us" />
          <div className="grid grid-4">
            {values.map((v, i) => (
              <div key={v.title} className="card" data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <span className="icon-badge icon-badge--blue">
                  <Icon name={v.icon} size={22} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyUs title="Why businesses choose WebDigiGrow" />
      <Process />
      <CtaBand />
    </PageShell>
  );
}
