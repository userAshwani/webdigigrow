"use client";

import { useEffect, useRef } from "react";

// A number that counts up from zero when it scrolls into view. The final
// value is in the HTML from the start (for search engines, screen readers
// and anyone without JavaScript); only numbers below the fold animate.
export default function CountUp({ value, decimals = 0, suffix = "", duration = 1600 }) {
  const ref = useRef(null);
  const format = (n) => `${n.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;

    const fmt = (n) => `${n.toFixed(decimals)}${suffix}`;
    let frame = 0;
    el.textContent = fmt(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          el.textContent = fmt(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    // Never leave a zero showing if the observer is missed.
    const timer = window.setTimeout(() => {
      if (el.textContent === fmt(0)) el.textContent = fmt(value);
    }, 8000);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [value, decimals, suffix, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {format(value)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}
