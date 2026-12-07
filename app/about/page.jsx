import Image from "next/image";
import CtaBand from "@/components/blocks/CtaBand";
import Process from "@/components/blocks/Process";
import WhyUs from "@/components/blocks/WhyUs";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { business } from "@/data/business";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "About WebDigiGrow | Website & App Developers in Delhi NCR",
  description:
    "WebDigiGrow is a website and mobile app development team serving Delhi NCR and India. Learn how we work, what we build and why businesses choose us.",
  path: "/about"
});

const values = [
  { icon: "message", title: "Plain talk", text: "We explain options in simple words, tell you what you don't need, and put everything in writing." },
  { icon: "shield", title: "No lock-in", text: "Your domain, hosting, code and app store accounts are in your name. You are always free to leave." },
  { icon: "zap", title: "Speed matters", text: "Fast pages rank better and sell more, so performance is part of every build, not an extra." },
  { icon: "headphones", title: "Here after launch", text: "Updates, fixes and new features when you need them, from the same team that built it." }
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About us"
        title="A small, focused team that builds websites and apps for growing businesses"
        intro="WebDigiGrow helps businesses across Delhi NCR and India get online properly: a fast website, a useful mobile app and the SEO that brings customers to them."
      />

      <section className="section">
        <div className="container split">
          <div data-reveal="left">
            <span className="eyebrow">Who we are</span>
            <h2>
              We build for <span className="highlight">results</span>, not just for launch day
            </h2>
            <p className="lead">
              For more than {business.yearsInBusiness} years we have built websites, online stores, mobile apps and business software
              for clinics, retailers, service companies and startups.
            </p>
            <p>
              Most businesses don&apos;t need a complicated product. They need a website that loads fast and makes it easy to call or
              enquire, an app that makes ordering or booking simple, and someone reliable to keep it all running. That is what we
              do, with design, development and marketing under one roof.
            </p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <button type="button" className="btn btn--primary" data-quote>
                Start a project <Icon name="arrowRight" size={18} className="btn__arrow" />
              </button>
              <a className="btn btn--ghost" href="/projects">
                See our work
              </a>
            </div>
          </div>
          <div className="about-visual" data-reveal="right">
            <Image
              src="/assets/img/webdigigrow-why-choose.jpg"
              alt="Website and mobile app design work by WebDigiGrow"
              width={665}
              height={665}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <div className="about-visual__badge">
              <span className="icon-badge" style={{ margin: 0 }}>
                <Icon name="star" size={22} />
              </span>
              <span>
                <strong>{business.googleRating.toFixed(1)}</strong>
                <small>{business.googleReviewCount} Google reviews</small>
              </span>
            </div>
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
