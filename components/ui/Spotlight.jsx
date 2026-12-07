"use client";

// Tracks the pointer over any child marked `data-spotlight` and sets --mx /
// --my on it, so the stylesheet can draw a glow that follows the cursor. The
// children stay server-rendered; this only adds one listener.
export default function Spotlight({ as: Tag = "div", className = "", children }) {
  function onPointerMove(event) {
    const card = event.target.closest?.("[data-spotlight]");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <Tag className={className} onPointerMove={onPointerMove}>
      {children}
    </Tag>
  );
}
