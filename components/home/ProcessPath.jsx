"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

const STEPS = [
  {
    when: "Same day",
    tone: "blue",
    icon: "phone",
    title: "Free consultation",
    text: "A quick call or WhatsApp chat about your business, your customers and what you want the website or app to do.",
    note: "No obligation"
  },
  {
    when: "Within 2 days",
    tone: "red",
    icon: "fileText",
    title: "Plan & fixed quote",
    text: "A written scope with every page or screen, the technology, milestones and one fixed quote you approve first.",
    note: "No hidden costs"
  },
  {
    when: "Every week",
    tone: "amber",
    icon: "code",
    title: "Design & build",
    text: "Work happens in short sprints. You follow along on a live preview link and share feedback as we go.",
    note: "Weekly updates"
  },
  {
    when: "Go live",
    tone: "green",
    icon: "rocket",
    title: "Launch & support",
    text: "We launch, connect Google tools, walk you through the admin panel and stay on for updates and support.",
    note: "Ongoing support"
  }
];

// Four working steps joined by a wavy line that draws itself as the section
// scrolls through the screen.
export default function ProcessPath() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.9 - rect.top) / (vh * 0.6);
      node.style.setProperty("--draw", Math.min(1, Math.max(0, p)).toFixed(3));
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

  return (
    <div ref={ref} className="path">
      <svg className="path__line" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path className="path__ghost" d="M0 70 C120 70 130 30 165 30 S300 95 450 92 S600 30 765 30 S960 100 1035 92 S1150 70 1200 66" />
        <path className="path__draw" pathLength="1" d="M0 70 C120 70 130 30 165 30 S300 95 450 92 S600 30 765 30 S960 100 1035 92 S1150 70 1200 66" />
      </svg>
      <ol className="path__steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className={`path-step path-step--${s.tone}`} data-reveal style={{ "--delay": `${i * 120}ms` }}>
            <span className="path-step__icon">
              <Icon name={s.icon} size={24} />
            </span>
            <div className="path-step__card">
              <div className="path-step__top">
                <span className="path-step__when">{s.when}</span>
                <span className="path-step__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="path-step__note">
                <Icon name="check" size={14} /> {s.note}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
