// Sends a Google Analytics event when GA is loaded; does nothing otherwise.
export function track(event, params = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}
