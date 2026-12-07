"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { serviceTabs } from "@/data/content";

const AUTO_MS = 6500;

// Small CSS illustrations, one per service. Decorative only.
function Scene({ type }) {
  switch (type) {
    case "web":
      return (
        <div className="sc sc-web">
          <div className="sc-win">
            <div className="sc-bar">
              <span className="mk-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="mk-url">yourbusiness.in</span>
            </div>
            <div className="sc-body">
              <div className="sc-web__nav">
                <b />
                <i />
                <i />
                <i />
                <em>Get a quote</em>
              </div>
              <div className="sc-web__hero">
                <div>
                  <strong>Grow with a website that sells</strong>
                  <span className="mk-line" />
                  <span className="mk-line mk-line--short" />
                  <em className="mk-cta">Book a call</em>
                </div>
                <span className="sc-web__art" />
              </div>
              <div className="sc-web__cards">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <span className="sc-score">
            <b>98</b> Page speed
          </span>
        </div>
      );
    case "app":
      return (
        <div className="sc sc-app">
          <div className="mk-phone mk-phone--lg">
            <span className="mk-notch" />
            <div className="mk-app-head">
              <small>Today</small>
              <strong>Book a slot</strong>
            </div>
            <div className="sc-app__days">
              {["M", "T", "W", "T", "F"].map((d, i) => (
                <i key={i} className={i === 2 ? "is-on" : undefined}>
                  {d}
                </i>
              ))}
            </div>
            <div className="sc-app__slots">
              <i>10:00</i>
              <i className="is-on">11:30</i>
              <i>13:00</i>
              <i>16:30</i>
            </div>
            <em className="sc-app__btn">Confirm booking</em>
          </div>
          <div className="sc-app__notif">
            <Icon name="check" size={14} /> Booking confirmed
          </div>
        </div>
      );
    case "shop":
      return (
        <div className="sc sc-shop">
          <div className="sc-win">
            <div className="sc-bar">
              <span className="mk-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="mk-url">yourstore.in</span>
            </div>
            <div className="sc-body sc-shop__grid">
              {["#ffd8cc", "#d8e4ff", "#d9f2e3", "#fff0c9", "#ecdcff", "#ffe0ea"].map((c, i) => (
                <div key={i} className="sc-shop__item">
                  <span style={{ background: c }} />
                  <i />
                  <b />
                </div>
              ))}
            </div>
          </div>
          <div className="sc-shop__cart">
            <Icon name="cart" size={16} />
            <span>
              <strong>Order placed</strong>
              <small>Paid via UPI</small>
            </span>
          </div>
        </div>
      );
    case "crm":
      return (
        <div className="sc sc-crm">
          <div className="sc-win">
            <div className="sc-bar">
              <span className="mk-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="mk-url">crm.yourbusiness.in</span>
            </div>
            <div className="sc-body sc-crm__cols">
              {[
                ["New", 3, "blue"],
                ["Follow-up", 2, "amber"],
                ["Won", 2, "green"]
              ].map(([name, n, tone]) => (
                <div key={name} className={`sc-crm__col sc-crm__col--${tone}`}>
                  <small>{name}</small>
                  {Array.from({ length: n }).map((_, i) => (
                    <span key={i} className="sc-crm__card">
                      <b />
                      <i />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case "software":
      return (
        <div className="sc sc-soft">
          <div className="sc-win">
            <div className="sc-bar">
              <span className="mk-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="mk-url">portal.yourbusiness.in</span>
            </div>
            <div className="sc-body sc-soft__layout">
              <div className="sc-soft__side">
                <i className="is-on" />
                <i />
                <i />
                <i />
              </div>
              <div>
                <div className="sc-soft__kpis">
                  <span>
                    <small>Orders</small>
                    <b>1,284</b>
                  </span>
                  <span>
                    <small>Pending</small>
                    <b>36</b>
                  </span>
                  <span>
                    <small>On time</small>
                    <b>97%</b>
                  </span>
                </div>
                <div className="sc-soft__chart">
                  {[30, 48, 42, 60, 55, 72, 68, 86].map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    case "ai":
      return (
        <div className="sc sc-ai">
          <div className="sc-chat">
            <div className="sc-chat__head">
              <span className="sc-chat__avatar">
                <Icon name="cpu" size={16} />
              </span>
              <span>
                <strong>Assistant</strong>
                <small>Online now</small>
              </span>
            </div>
            <p className="sc-chat__msg sc-chat__msg--user">Do you deliver in Noida?</p>
            <p className="sc-chat__msg">Yes! Same-day delivery across Noida. Want me to book an order?</p>
            <p className="sc-chat__msg sc-chat__msg--user">Yes please</p>
            <p className="sc-chat__typing">
              <i />
              <i />
              <i />
            </p>
          </div>
        </div>
      );
    case "seo":
      return (
        <div className="sc sc-seo">
          <div className="sc-serp">
            <div className="sc-serp__search">
              <Icon name="search" size={16} />
              <span>website designer near me</span>
            </div>
            <div className="sc-serp__map">
              <span className="sc-serp__pin" />
            </div>
            <div className="sc-serp__result is-you">
              <b>Your Business</b>
              <span className="stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star" size={11} />
                ))}
              </span>
              <i />
            </div>
            <div className="sc-serp__result">
              <b />
              <i />
            </div>
            <div className="sc-serp__result">
              <b />
              <i />
            </div>
          </div>
        </div>
      );
    case "brand":
      return (
        <div className="sc sc-brand">
          <div className="sc-brand__board">
            <div className="sc-brand__logo">
              <span />
            </div>
            <div className="sc-brand__swatches">
              {["#1f57d6", "#e3262b", "#f5a524", "#1e9e5a", "#12141c"].map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </div>
            <div className="sc-brand__type">
              <b>Aa</b>
              <span>
                <strong>Brand type</strong>
                <small>Headings · Body</small>
              </span>
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export default function ServiceTabs() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(true);
  const rootRef = useRef(null);
  const tabRefs = useRef([]);

  // Only auto-advance while the section is on screen.
  useEffect(() => {
    const node = rootRef.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => setPaused(!entry.isIntersecting), { threshold: 0.35 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused) return undefined;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % serviceTabs.length), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, auto, paused]);

  function choose(i, focus = false) {
    setAuto(false);
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  }

  function onKeyDown(event) {
    const last = serviceTabs.length - 1;
    const map = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last };
    if (!(event.key in map)) return;
    event.preventDefault();
    choose((map[event.key] + serviceTabs.length) % serviceTabs.length, true);
  }

  const running = auto && !paused;

  return (
    <div
      ref={rootRef}
      className="svc-tabs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      <div className="svc-tabs__text">
        <div className="svc-tabs__list" role="tablist" aria-label="Our services" onKeyDown={onKeyDown}>
          {serviceTabs.map((tab, i) => (
            <button
              key={tab.label}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`svc-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`svc-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              className={`svc-tab${i === active ? " is-active" : ""}`}
              onClick={() => choose(i)}
            >
              <Icon name={tab.icon} size={17} />
              {tab.label}
              {i === active ? (
                <span
                  key={`${active}-${running}`}
                  className={`svc-tab__progress${running ? " is-running" : ""}`}
                  style={{ "--dur": `${AUTO_MS}ms` }}
                  aria-hidden="true"
                />
              ) : null}
            </button>
          ))}
        </div>

        {serviceTabs.map((tab, i) => (
          <div
            key={tab.label}
            role="tabpanel"
            id={`svc-panel-${i}`}
            aria-labelledby={`svc-tab-${i}`}
            hidden={i !== active}
            className="svc-panel"
          >
            <p className="svc-panel__count">
              <b>{String(i + 1).padStart(2, "0")}</b> / {String(serviceTabs.length).padStart(2, "0")}
            </p>
            <h3>{tab.title}</h3>
            <p className="svc-panel__text">{tab.text}</p>
            <ul className="checklist">
              {tab.points.map((p) => (
                <li key={p}>
                  <Icon name="check" />
                  <strong>{p}</strong>
                </li>
              ))}
            </ul>
            <Link className="btn btn--primary" href={tab.path}>
              Explore {tab.title} <Icon name="arrowUpRight" className="btn__arrow" />
            </Link>
          </div>
        ))}
      </div>

      <div className="svc-tabs__stage" aria-hidden="true">
        <span className="svc-tabs__orbit" />
        {serviceTabs.map((tab, i) => (
          <div key={tab.label} className={`svc-stage${i === active ? " is-active" : ""}`}>
            <Scene type={tab.scene} />
            {tab.chips.map((c, ci) => (
              <span key={c} className={`svc-chip svc-chip--${ci}`}>
                <i /> {c}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
