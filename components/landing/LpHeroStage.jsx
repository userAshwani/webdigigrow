"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

const toasts = [
  { icon: "message", tone: "blue", title: "New enquiry received", text: "From your website · just now" },
  { icon: "whatsapp", tone: "green", title: "WhatsApp chat started", text: "Found you on Google Maps" },
  { icon: "cart", tone: "orange", title: "New order placed", text: "Paid with UPI · Android app" }
];

const orders = [
  { tone: "blue", status: "Paid" },
  { tone: "green", status: "New" },
  { tone: "violet", status: "Shipped" }
];

// Animated mockup of what we build: a website assembling itself in a browser
// window, an app on a phone, and the results popping up beside them. It tilts
// gently with the mouse on desktop. Purely decorative.
export default function LpHeroStage() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    const move = (event) => {
      const r = node.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        node.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
        node.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      node.style.setProperty("--ry", "0deg");
      node.style.setProperty("--rx", "0deg");
    };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="lp-stage" ref={ref} aria-hidden="true">
      <div className="lp-stage__tilt">
        <div className="lp-browser">
          <div className="lp-browser__bar">
            <i />
            <i />
            <i />
            <span className="lp-browser__url">
              <Icon name="lock" size={12} /> yourbusiness.com
            </span>
          </div>
          <div className="lp-site">
            <div className="lp-site__nav">
              <span className="lp-site__logo" />
              <span className="lp-bar lp-bar--nav" />
              <span className="lp-site__cta">Call now</span>
            </div>
            <div className="lp-site__hero">
              <div className="lp-site__text">
                <span className="lp-bar lp-bar--h1" />
                <span className="lp-bar lp-bar--h2" />
                <span className="lp-bar lp-bar--p" />
                <span className="lp-site__btns">
                  <span />
                  <span />
                </span>
              </div>
              <div className="lp-site__art">
                <span className="lp-donut" />
              </div>
            </div>
            <div className="lp-site__cards">
              {["globe", "smartphone", "trendingUp"].map((icon, i) => (
                <div key={icon} className="lp-site__card" style={{ "--i": i }}>
                  <span className={`lp-site__ic lp-site__ic--${i}`}>
                    <Icon name={icon} size={14} />
                  </span>
                  <span className="lp-bar lp-bar--c1" />
                  <span className="lp-bar lp-bar--c2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lp-phone">
          <span className="lp-phone__notch" />
          <div className="lp-phone__screen">
            <div className="lp-app__head">
              <span>
                <small>Today</small>
                <strong>Orders</strong>
              </span>
              <span className="lp-app__avatar">
                <Icon name="users" size={14} />
              </span>
            </div>
            <div className="lp-app__chart">
              {[46, 70, 52, 88, 64, 96].map((h, i) => (
                <span key={i} style={{ "--h": `${h}%`, "--i": i }} />
              ))}
            </div>
            <ul className="lp-app__list">
              {orders.map((o, i) => (
                <li key={o.status} style={{ "--i": i }}>
                  <span className={`lp-app__dot lp-app__dot--${o.tone}`} />
                  <span className="lp-app__lines">
                    <span />
                    <span />
                  </span>
                  <span className={`lp-app__tag lp-app__tag--${o.tone}`}>{o.status}</span>
                </li>
              ))}
            </ul>
            <span className="lp-app__btn">
              <Icon name="plus" size={14} /> New booking
            </span>
          </div>
        </div>

        <div className="lp-chip lp-chip--speed">
          <span className="lp-chip__ring" />
          <span>
            <strong>PageSpeed</strong>
            <small>Fast on mobile</small>
          </span>
        </div>

        <div className="lp-chip lp-chip--seo">
          <span className="lp-icon lp-icon--orange lp-icon--sm">
            <Icon name="search" size={15} />
          </span>
          Google-ready SEO
        </div>

        <div className="lp-chip lp-chip--os">
          <span className="lp-icon lp-icon--green lp-icon--sm">
            <Icon name="smartphone" size={15} />
          </span>
          Android &amp; iOS
        </div>

        <div className="lp-toasts">
          {toasts.map((t, i) => (
            <div key={t.title} className="lp-toast" style={{ "--t": i }}>
              <span className={`lp-icon lp-icon--${t.tone} lp-icon--sm`}>
                <Icon name={t.icon} size={16} />
              </span>
              <span>
                <strong>{t.title}</strong>
                <small>{t.text}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
