"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

const orbit = [
  { icon: "globe", tone: "blue", label: "Websites" },
  { icon: "smartphone", tone: "green", label: "Apps" },
  { icon: "search", tone: "amber", label: "SEO" },
  { icon: "cart", tone: "red", label: "Stores" }
];

const toasts = [
  { icon: "message", tone: "blue", title: "New enquiry received", text: "From your website · just now" },
  { icon: "whatsapp", tone: "green", title: "WhatsApp chat started", text: "Found you on Google Maps" },
  { icon: "cart", tone: "amber", title: "New app order", text: "Order #1042 · Android" }
];

// The hero illustration: tilts gently with the mouse, with our services
// orbiting it and the kind of results a good site brings popping up beside it.
export default function HeroVisual() {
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
        node.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
        node.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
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
    <div className="hero-visual" ref={ref}>
      <div className="hero-visual__orbit" aria-hidden="true">
        {orbit.map((o, i) => (
          <span key={o.label} className={`orbit-chip orbit-chip--${i + 1}`}>
            <span className={`orbit-chip__inner orbit-chip__inner--${o.tone}`}>
              <Icon name={o.icon} size={18} />
              {o.label}
            </span>
          </span>
        ))}
      </div>

      <div className="hero-visual__stage">
        <Image
          src="/assets/img/webdigigrow-hero-slide-1.jpg"
          alt="Website dashboard, mobile app and analytics screens built by WebDigiGrow"
          width={850}
          height={995}
          sizes="(max-width: 900px) 80vw, 460px"
          preload
        />
      </div>

      <div className="hero-score" aria-hidden="true">
        <span className="hero-score__ring" style={{ "--v": 98 }} />
        <span>
          <strong>PageSpeed</strong>
          <small>Mobile score</small>
        </span>
      </div>

      <div className="hero-toasts" aria-hidden="true">
        {toasts.map((t, i) => (
          <div key={t.title} className="hero-toast" style={{ "--t": i }}>
            <span className={`hero-toast__icon hero-toast__icon--${t.tone}`}>
              <Icon name={t.icon} size={18} />
            </span>
            <span>
              <strong>{t.title}</strong>
              <small>{t.text}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
