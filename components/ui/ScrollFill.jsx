"use client";

import { useEffect, useRef } from "react";

// A statement that "fills in" word by word as it scrolls up the screen. One
// CSS variable (--fill, 0 to 1) is written per frame; each word works out its
// own opacity from its index in CSS. Without JavaScript the text is fully
// filled.
export default function ScrollFill({ as: Tag = "p", text, className = "" }) {
  const ref = useRef(null);
  const words = String(text).split(/\s+/).filter(Boolean);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35;
      const progress = (start - rect.top) / (start - end + rect.height * 0.5);
      node.style.setProperty("--fill", Math.min(1, Math.max(0, progress)).toFixed(3));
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
    <Tag ref={ref} className={`scroll-fill ${className}`.trim()} style={{ "--n": words.length }}>
      {words.map((word, i) => (
        <span key={i} style={{ "--i": i }}>
          {word}{" "}
        </span>
      ))}
    </Tag>
  );
}
