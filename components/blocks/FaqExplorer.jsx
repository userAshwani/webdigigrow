"use client";

import { useMemo, useState } from "react";
import Icon from "@/components/ui/Icon";

// FAQ page body: questions grouped by topic, with a search box that filters
// them as you type. Every answer is in the server-rendered HTML.
export default function FaqExplorer({ groups, whatsappHref }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const shown = useMemo(
    () =>
      groups
        .map((g) => ({ ...g, faqs: q ? g.faqs.filter(([a, b]) => `${a} ${b}`.toLowerCase().includes(q)) : g.faqs }))
        .filter((g) => g.faqs.length),
    [groups, q]
  );
  const total = shown.reduce((n, g) => n + g.faqs.length, 0);

  return (
    <div className="faqx">
      <aside className="faqx__side">
        <label className="faqx__search">
          <Icon name="search" size={20} />
          <span className="sr-only">Search the questions</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions"
          />
        </label>
        <nav className="faqx__topics" aria-label="FAQ topics">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={shown.some((s) => s.id === g.id) ? undefined : "is-empty"}>
              <Icon name={g.icon} size={18} />
              {g.title}
              <span>{shown.find((s) => s.id === g.id)?.faqs.length || 0}</span>
            </a>
          ))}
        </nav>
      </aside>

      <div className="faqx__main">
        {q ? (
          <p className="faqx__count" aria-live="polite">
            {total} {total === 1 ? "answer" : "answers"} for &ldquo;{query.trim()}&rdquo;
          </p>
        ) : null}

        {shown.map((g) => (
          <section key={g.id} id={g.id} className="faqx__group">
            <h2>
              <span className={`icon-badge icon-badge--${g.tone}`}>
                <Icon name={g.icon} size={20} />
              </span>
              {g.title}
            </h2>
            <div className="faq__list">
              {g.faqs.map(([question, answer]) => (
                <details key={question} className="faq__item" open={Boolean(q)}>
                  <summary>
                    <span>{question}</span>
                    <Icon name="plus" size={20} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        {!total ? (
          <div className="faqx__empty">
            <h2>No answers found</h2>
            <p>Ask us directly and we will reply quickly.</p>
            <a className="btn btn--wa" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> Ask on WhatsApp
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
