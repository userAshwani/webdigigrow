"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

const STAGES = [
  {
    key: "discover",
    label: "Discover",
    icon: "message",
    tone: "blue",
    title: "We learn your business",
    text: "Who your customers are, what they search for on Google and what a good enquiry looks like for you."
  },
  {
    key: "plan",
    label: "Plan",
    icon: "layout",
    tone: "amber",
    title: "Pages, screens & features mapped",
    text: "A simple sitemap or app flow shows every page and screen before design starts, so nothing important is missed."
  },
  {
    key: "design",
    label: "Design",
    icon: "palette",
    tone: "red",
    title: "Your brand, made clickable",
    text: "You review real designs with your logo, colours and content, and approve them before a line of code is written."
  },
  {
    key: "build",
    label: "Build",
    icon: "code",
    tone: "blue",
    title: "Fast, secure code",
    text: "Built with Next.js, React Native or WordPress, with a live preview link so you can see progress every week."
  },
  {
    key: "launch",
    label: "Launch",
    icon: "rocket",
    tone: "green",
    title: "Live on your domain",
    text: "SSL, speed checks, Google Search Console, Analytics and your Business Profile are all set up on launch day."
  },
  {
    key: "grow",
    label: "Grow",
    icon: "trendingUp",
    tone: "amber",
    title: "More calls & enquiries",
    text: "We track calls, WhatsApp chats and form leads, then keep improving the pages that bring you customers."
  }
];

const SCORES = [
  ["98", "Speed"],
  ["100", "SEO"],
  ["100", "Best practices"],
  ["96", "Accessibility"]
];

function Visual() {
  return (
    <div className="story-vis">
      <div className="story-win">
        <div className="sc-bar">
          <span className="mk-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mk-url">
            <Icon name="lock" size={11} /> yourbusiness.in
          </span>
          <span className="story-live">Live</span>
        </div>
        <div className="story-body">
          {/* 0. Discover: a first conversation */}
          <div className="story-layer story-layer--discover">
            <p className="story-msg story-msg--client">We need more customers from Google.</p>
            <p className="story-msg">Got it. Let&apos;s plan a fast site with Call &amp; WhatsApp buttons on every page.</p>
            <div className="story-brief">
              <span>
                <Icon name="target" size={14} /> Goal: more enquiries
              </span>
              <span>
                <Icon name="users" size={14} /> Customers: Delhi NCR
              </span>
              <span>
                <Icon name="search" size={14} /> Keywords: 12 found
              </span>
            </div>
          </div>
          {/* 1. Plan: sitemap */}
          <div className="story-layer story-layer--plan">
            <div className="story-map">
              <span className="story-map__root">Home</span>
              <div className="story-map__row">
                <span>Services</span>
                <span>About</span>
                <span>Reviews</span>
                <span>Contact</span>
              </div>
              <div className="story-map__row story-map__row--sub">
                <span>Booking</span>
                <span>WhatsApp</span>
                <span>Blog</span>
              </div>
            </div>
          </div>
          {/* 2. Design: the page in colour */}
          <div className="story-layer story-layer--design">
            <div className="story-page">
              <div className="story-page__nav">
                <b />
                <i />
                <i />
                <em>Call us</em>
              </div>
              <div className="story-page__hero">
                <div>
                  <strong>Book your appointment today</strong>
                  <span className="mk-line" />
                  <em className="mk-cta">Book now</em>
                </div>
                <span className="story-page__art" />
              </div>
              <div className="story-page__cards">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="story-palette">
              <small>Brand colours</small>
              <span>
                <i style={{ background: "#1f57d6" }} />
                <i style={{ background: "#e3262b" }} />
                <i style={{ background: "#f5a524" }} />
                <i style={{ background: "#1e9e5a" }} />
              </span>
            </div>
          </div>
          {/* 3. Build: code */}
          <div className="story-layer story-layer--build">
            <div className="story-code">
              <p>
                <b>export default</b> <i>function</i> <u>Home</u>() {"{"}
              </p>
              <p className="in">
                <b>return</b> (
              </p>
              <p className="in2">
                &lt;<u>Hero</u> <i>cta</i>=<s>&quot;Call now&quot;</s> /&gt;
              </p>
              <p className="in2">
                &lt;<u>Services</u> /&gt;
              </p>
              <p className="in2">
                &lt;<u>Booking</u> <i>whatsapp</i> /&gt;
              </p>
              <p className="in">);</p>
              <p>{"}"}</p>
            </div>
            <span className="story-tag story-tag--a">Next.js</span>
            <span className="story-tag story-tag--b">React Native</span>
          </div>
          {/* 4. Launch: quality scores */}
          <div className="story-layer story-layer--launch">
            <div className="story-scores">
              {SCORES.map(([n, label]) => (
                <span key={label} className="story-score" style={{ "--v": n }}>
                  <svg viewBox="0 0 36 36">
                    <circle className="track" cx="18" cy="18" r="15" pathLength="100" />
                    <circle className="bar" cx="18" cy="18" r="15" pathLength="100" />
                  </svg>
                  <b>{n}</b>
                  <small>{label}</small>
                </span>
              ))}
            </div>
            <p className="story-launch-note">
              <Icon name="rocket" size={16} /> Your site is live
            </p>
          </div>
          {/* 5. Grow: enquiries coming in */}
          <div className="story-layer story-layer--grow">
            <div className="story-chart">
              {[22, 30, 28, 40, 46, 44, 58, 66, 74, 88].map((h, i) => (
                <i key={i} style={{ height: `${h}%`, "--i": i }} />
              ))}
            </div>
            <div className="story-notes">
              <span>
                <Icon name="phone" size={14} /> Call from Google Maps
              </span>
              <span>
                <Icon name="whatsapp" size={14} /> New WhatsApp enquiry
              </span>
              <span>
                <Icon name="mail" size={14} /> Quote request received
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// "How we build" story: on large screens the section pins while the reader
// scrolls, and each stretch of scrolling advances one stage. On phones it is
// a plain vertical timeline.
export default function BuildStory() {
  const trackRef = useRef(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const wide = window.matchMedia("(min-width: 1024px)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!wide.matches) return;
      const rect = track.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      track.style.setProperty("--p", p.toFixed(4));
      setStage(Math.min(STAGES.length - 1, Math.floor(p * STAGES.length)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const current = STAGES[stage];

  return (
    <div ref={trackRef} className="story" style={{ "--steps": STAGES.length }}>
      <div className="story__sticky" data-stage={stage}>
        <div className="container story__grid">
          <div className="story__steps">
            <p className={`story__count story__count--${current.tone}`} aria-hidden="true">
              <b key={stage}>{String(stage + 1).padStart(2, "0")}</b>
              <span>/ {String(STAGES.length).padStart(2, "0")}</span>
            </p>
            <ol className="story__list">
              {STAGES.map((s, i) => (
                <li
                  key={s.key}
                  className={`story-step story-step--${s.tone}${i === stage ? " is-active" : ""}${i < stage ? " is-done" : ""}`}
                  data-reveal
                >
                  <span className="story-step__icon">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <div>
                    <small>{s.label}</small>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="story__visual" aria-hidden="true">
            <span className="story__halo" />
            <Visual />
            <p className={`story__pill story__pill--${current.tone}`}>
              <Icon name={current.icon} size={15} /> {current.label}
              <span className="story__bar">
                <i />
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
