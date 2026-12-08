"use client";

import { useEffect, useState } from "react";
import { BlogCard } from "@/components/blocks/BlogGrid";
import Icon from "@/components/ui/Icon";

// The full article list on /blog, with topic filters and "Show more".
// Every card stays in the page HTML (extra ones are only hidden), so search
// engines can still follow a link to every article.
const PAGE = 12;

export default function BlogBrowser({ posts, topics }) {
  const [topic, setTopic] = useState("all");
  const [limit, setLimit] = useState(PAGE);

  // Allow links such as /blog?topic=apps to open a topic directly.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("topic");
    if (wanted && topics.some((t) => t.id === wanted)) setTopic(wanted);
  }, [topics]);

  const choose = (id) => {
    setTopic(id);
    setLimit(PAGE);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("topic");
    else url.searchParams.set("topic", id);
    window.history.replaceState(null, "", url);
  };

  const matches = posts.filter((p) => topic === "all" || p.topic === topic);
  const shown = new Set(matches.slice(0, limit).map((p) => p.slug));
  const left = matches.length - Math.min(limit, matches.length);
  const all = [{ id: "all", label: "All articles", tone: "blue", icon: "grid" }, ...topics];

  return (
    <section className="section section--soft blog-browser">
      <div className="container">
        <h2 className="sr-only">All articles</h2>
        <div className="blog-filter" role="group" aria-label="Filter articles by topic">
          {all.map((t) => {
            const count = t.id === "all" ? posts.length : posts.filter((p) => p.topic === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                className={`blog-filter__chip lp-icon--${t.tone}`}
                aria-pressed={topic === t.id}
                onClick={() => choose(t.id)}
              >
                <Icon name={t.icon} size={16} />
                {t.label}
                <span className="blog-filter__count">{count}</span>
              </button>
            );
          })}
        </div>

        <p className="blog-browser__status" aria-live="polite">
          Showing {Math.min(limit, matches.length)} of {matches.length} articles
        </p>

        <div className="grid grid-3">
          {posts.map((post, i) => (
            <div key={post.slug} className="blog-browser__item" hidden={!shown.has(post.slug)}>
              <BlogCard post={post} delay={(i % 3) * 90} />
            </div>
          ))}
        </div>

        {left > 0 ? (
          <div className="blog-browser__more">
            <button type="button" className="btn btn--tonal lp-btn-lg" onClick={() => setLimit((n) => n + PAGE)}>
              Show more articles <span className="blog-filter__count">{left}</span>
              <Icon name="chevronDown" size={18} />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
