"use client";

import { useId, useState } from "react";
import Icon from "@/components/ui/Icon";

// Solutions as a vertical tab list with one large panel. Every panel is in
// the HTML (inactive ones are hidden), so search engines read all of them.
export default function ServiceTypeTabs({ items, icon }) {
  const [active, setActive] = useState(0);
  const base = useId();

  const onKey = (e) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + step + items.length) % items.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <div className="sp-tabs">
      <div className="sp-tabs__list" role="tablist" aria-orientation="vertical" onKeyDown={onKey}>
        {items.map((t, i) => (
          <button
            key={t.title}
            id={`${base}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={`sp-tabs__tab${i === active ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="sp-tabs__num">{String(i + 1).padStart(2, "0")}</span>
            {t.title}
            <Icon name="arrowRight" size={16} className="sp-tabs__go" />
          </button>
        ))}
      </div>

      <div className="sp-tabs__panels">
        {items.map((t, i) => (
          <div
            key={t.title}
            id={`${base}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${base}-tab-${i}`}
            className={`sp-tabs__panel${i === active ? " is-active" : ""}`}
            hidden={i !== active}
          >
            <span className="sp-tabs__icon">
              <Icon name={icon} size={30} />
            </span>
            <span className="sp-tabs__count">
              {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <ul className="sp-tags">
              {t.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <button type="button" className="btn btn--grad btn--sm" data-quote>
              Discuss this project <Icon name="arrowRight" size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
