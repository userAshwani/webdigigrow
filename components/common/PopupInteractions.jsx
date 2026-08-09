"use client";

import { useEffect } from "react";

export default function PopupInteractions() {
  useEffect(() => {
    const popup = document.getElementById("chat-popup");
    if (!popup) {
      return undefined;
    }

    let scrollTop = 0;
    let userHandledPopup = false;
    const openers = Array.from(document.querySelectorAll(".chat-toggler, a[href='#chat-popup']"));
    const closers = Array.from(document.querySelectorAll(".close-chat, .chat-popup .overlay-layer"));

    const closeFloatingActions = () => {
      const floatingActions = document.querySelector(".floating-actions");
      const floatingToggle = document.querySelector(".floating-actions__toggle");

      floatingActions?.classList.remove("is-open");
      floatingToggle?.setAttribute("aria-expanded", "false");
    };

    const openPopup = (event) => {
      event?.preventDefault();
      userHandledPopup = Boolean(event);
      scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      popup.classList.add("popup-visible");
      document.documentElement.classList.add("chat-locked");
      document.body.classList.add("chat-locked");
      document.body.style.top = `-${scrollTop}px`;
      closeFloatingActions();
    };

    const closePopup = (event) => {
      event?.preventDefault();
      userHandledPopup = Boolean(event);
      popup.classList.remove("popup-visible");
      document.documentElement.classList.remove("chat-locked");
      document.body.classList.remove("chat-locked");
      document.body.style.top = "";
      window.scrollTo(0, scrollTop);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && popup.classList.contains("popup-visible")) {
        closePopup(event);
      }
    };

    openers.forEach((opener) => opener.addEventListener("click", openPopup));
    closers.forEach((closer) => closer.addEventListener("click", closePopup));
    document.addEventListener("keydown", handleKeyDown);
    const autoOpenTimer = window.setTimeout(() => {
      if (!userHandledPopup && !popup.classList.contains("popup-visible")) {
        openPopup();
      }
    }, 10000);

    return () => {
      window.clearTimeout(autoOpenTimer);
      openers.forEach((opener) => opener.removeEventListener("click", openPopup));
      closers.forEach((closer) => closer.removeEventListener("click", closePopup));
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
