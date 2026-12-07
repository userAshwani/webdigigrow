"use client";

import { useEffect } from "react";
import Script from "next/script";
import { track } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// Loads Google Analytics 4 only when NEXT_PUBLIC_GA_ID is set, and records a
// conversion event for every call, WhatsApp and email click on the site.
export default function Analytics() {
  useEffect(() => {
    function onClick(event) {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("click_call", { link_url: href });
      else if (href.includes("wa.me/")) track("click_whatsapp", { link_url: href.split("?")[0] });
      else if (href.startsWith("mailto:")) track("click_email", { link_url: href });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
