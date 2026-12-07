"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import EnquiryForm from "@/components/common/EnquiryForm";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// One quote form for the whole site. Any element with a `data-quote`
// attribute opens it, so buttons elsewhere can stay server-rendered.
export default function QuoteDialog() {
  const ref = useRef(null);
  const pathname = usePathname();
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    function onClick(event) {
      const trigger = event.target.closest?.("[data-quote]");
      if (!trigger || !ref.current) return;
      event.preventDefault();
      if (!ref.current.open) ref.current.showModal();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (ref.current?.open) ref.current.close();
  }, [pathname]);

  // Clicking the dimmed area outside the box closes it.
  function onDialogClick(event) {
    if (event.target === ref.current) ref.current.close();
  }

  return (
    <dialog
      ref={ref}
      className="quote-dialog"
      aria-labelledby="quote-dialog-title"
      onClick={onDialogClick}
      onClose={() => setFormKey((k) => k + 1)}
    >
      <button type="button" className="quote-dialog__close" aria-label="Close" onClick={() => ref.current?.close()}>
        <Icon name="close" size={20} />
      </button>
      <div className="quote-dialog__grid">
        <div className="quote-dialog__side">
          <span className="quote-dialog__badge">Usually replies the same day</span>
          <h2>
            Tell us what you want to <em>build.</em>
          </h2>
          <p>A website, an online store or a mobile app: we will reply with a clear plan, timeline and fixed quote.</p>
          <ul className="checklist">
            {["Free consultation, no obligation", "Fixed quote before any work starts", "You own the code, domain and data", "Support after launch"].map((t) => (
              <li key={t}>
                <Icon name="check" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <a className="btn btn--wa btn--sm" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={16} /> WhatsApp
            </a>
            <a className="btn btn--outline-light btn--sm" href={`tel:${business.phone}`}>
              <Icon name="phone" size={16} /> Call
            </a>
          </div>
        </div>
        <div className="quote-dialog__form">
          <h3 id="quote-dialog-title">
            Get a <em>free</em> quote
          </h3>
          <p>Takes 30 seconds. We usually reply the same working day.</p>
          <EnquiryForm key={formKey} source="quote-popup">
            <EnquiryFields idPrefix="qd" />
          </EnquiryForm>
        </div>
      </div>
    </dialog>
  );
}
