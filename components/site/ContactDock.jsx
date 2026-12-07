"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// Always-visible ways to get in touch: a bottom bar on phones; on larger
// screens a call tab on the right edge and a floating WhatsApp button. The
// back-to-top button's ring shows how far down the page the reader is.
export default function ContactDock() {
  const topRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      topRef.current?.style.setProperty("--progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function toTop() {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  }

  return (
    <>
      <div className="dock" aria-label="Quick contact">
        <a className="dock__call" href={`tel:${business.phone}`}>
          <Icon name="phone" size={17} /> Call
        </a>
        <a className="dock__wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={17} /> WhatsApp
        </a>
        <button type="button" className="dock__quote" data-quote>
          <Icon name="send" size={16} /> Quote
        </button>
      </div>

      <a className="call-tab" href={`tel:${business.phone}`} aria-label={`Call WebDigiGrow on ${business.phoneDisplay}`}>
        <Icon name="phone" size={22} />
      </a>

      <div className="float-stack">
        <button
          ref={topRef}
          type="button"
          className={`to-top${visible ? " is-visible" : ""}`}
          aria-label="Back to top"
          tabIndex={visible ? 0 : -1}
          onClick={toTop}
        >
          <svg className="to-top__ring" viewBox="0 0 36 36" aria-hidden="true">
            <circle className="track" cx="18" cy="18" r="16" pathLength="100" />
            <circle className="bar" cx="18" cy="18" r="16" pathLength="100" />
          </svg>
          <Icon name="arrowUp" size={20} />
        </button>
        <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with WebDigiGrow on WhatsApp">
          <Icon name="whatsapp" size={30} />
          <span className="wa-float__tip">Chat on WhatsApp</span>
        </a>
      </div>
    </>
  );
}
