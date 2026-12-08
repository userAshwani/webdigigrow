"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

const tabs = [
  {
    id: "websites",
    label: "Business websites",
    icon: "globe",
    tone: "blue",
    title: "Websites that bring in calls, not just compliments",
    text: "We design and build fast, mobile-first websites with clear service pages, strong calls to action and SEO built in from the first line of code. Your visitors understand what you do within seconds, and reaching you takes a single tap.",
    points: ["Custom design that matches your brand", "Fast on mid-range phones and slow networks", "Call, WhatsApp and enquiry tracking", "Easy content updates without a developer"],
    href: "/website-development",
    cta: "Website development",
    image: "/assets/img/home/web-laptop.webp",
    alt: "Sample clinic website with online booking on a laptop and a phone",
    badge: { icon: "gauge", title: "Built for speed", text: "Pages load fast on mobile data" }
  },
  {
    id: "apps",
    label: "Mobile apps",
    icon: "smartphone",
    tone: "green",
    title: "Android and iPhone apps your customers keep using",
    text: "Booking, ordering, delivery, loyalty or field-staff apps, built from one codebase for Android and iOS. Each app comes with the admin panel your team needs, and we handle the Play Store and App Store launch for you.",
    points: ["One codebase for Android and iOS", "OTP login, UPI payments and notifications", "Admin panel to manage everything", "Store launch and updates after release"],
    href: "/app-development",
    cta: "App development",
    image: "/assets/img/home/app-phones.webp",
    alt: "Sample food ordering and appointment booking apps on two phones",
    badge: { icon: "rocket", title: "Store-ready launch", text: "Play Store and App Store" }
  },
  {
    id: "stores",
    label: "Online stores",
    icon: "cart",
    tone: "orange",
    title: "Online stores that make buying easy",
    text: "E-commerce websites with clean product pages, quick checkout, UPI and card payments, shipping integration and GST invoices. Built on Shopify, WooCommerce or fully custom, whichever fits your business best.",
    points: ["Product pages designed to sell", "UPI, cards, wallets and COD", "Courier and inventory integration", "SEO-ready categories and products"],
    href: "/website-development",
    cta: "E-commerce websites",
    image: "/assets/img/home/store-phone.webp",
    alt: "Sample online store app with products, cart, UPI payment and delivery tracking",
    badge: { icon: "shoppingBag", title: "Smooth checkout", text: "Fewer abandoned carts" }
  },
  {
    id: "crm",
    label: "CRM & software",
    icon: "layers",
    tone: "violet",
    title: "Software that runs your business the way you work",
    text: "Custom CRMs, dashboards, portals and automation that replace scattered spreadsheets and WhatsApp groups. Every lead is captured, every follow-up happens on time, and managers see the full picture at a glance.",
    points: ["Lead capture from every channel", "Follow-up reminders and pipelines", "WhatsApp and payment integrations", "Reports your managers will actually use"],
    href: "/crm-development",
    cta: "CRM development",
    image: "/assets/img/home/crm-dashboard.webp",
    alt: "Sample CRM dashboard with leads, follow-ups and a sales pipeline",
    badge: { icon: "zap", title: "Automated follow-ups", text: "No lead left waiting" }
  }
];

const CYCLE = 7000;

// Interactive "what we build" tabs. They advance on their own until the
// visitor picks one; every panel stays in the page for search engines.
export default function LpShowcase() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused || !visible) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % tabs.length), CYCLE);
    return () => window.clearTimeout(timer);
  }, [active, auto, paused, visible]);

  const running = auto && !paused && visible;

  return (
    <section className="section lp-show" ref={rootRef}>
      <div className="lp-show__bg" aria-hidden="true" />
      <div className="container">
        <div className="lp-head lp-head--center" data-reveal>
          <span className="lp-eyebrow">What we build</span>
          <h2>
            Digital products made for <span className="grad-text">real Indian customers</span>
          </h2>
          <p>Every project is designed around how your customers search, browse, pay and get in touch on their phones.</p>
        </div>

        <div
          className="lp-tabs"
          role="tablist"
          aria-label="What we build"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {tabs.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`lp-tab-${t.id}`}
              aria-selected={i === active}
              aria-controls={`lp-panel-${t.id}`}
              className={`lp-tab lp-tab--${t.tone}${i === active ? " is-active" : ""}`}
              onClick={() => {
                setActive(i);
                setAuto(false);
              }}
            >
              <span className="lp-icon lp-icon--sm">
                <Icon name={t.icon} size={16} />
              </span>
              {t.label}
              {i === active ? (
                <span className={`lp-tab__progress${running ? " is-running" : ""}`} style={{ "--cycle": `${CYCLE}ms` }} key={`${active}-${running}`} />
              ) : null}
            </button>
          ))}
        </div>

        <div className="lp-panels" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {tabs.map((t, i) => (
            <div
              key={t.id}
              id={`lp-panel-${t.id}`}
              role="tabpanel"
              aria-labelledby={`lp-tab-${t.id}`}
              className={`lp-panel lp-panel--${t.tone}${i === active ? " is-active" : ""}`}
            >
              <div className="lp-panel__copy">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <ul>
                  {t.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={16} /> {p}
                    </li>
                  ))}
                </ul>
                <Link href={t.href} className="btn btn--grad btn--sm" tabIndex={i === active ? 0 : -1}>
                  {t.cta} <Icon name="arrowRight" size={16} />
                </Link>
              </div>
              <div className="lp-panel__visual">
                <span className="lp-panel__glow" aria-hidden="true" />
                <Image src={t.image} alt={t.alt} width={1240} height={900} sizes="(max-width: 900px) 90vw, 560px" />
                <span className="lp-panel__badge">
                  <span className={`lp-icon lp-icon--${t.tone} lp-icon--sm`}>
                    <Icon name={t.badge.icon} size={16} />
                  </span>
                  <span>
                    <strong>{t.badge.title}</strong>
                    <small>{t.badge.text}</small>
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
