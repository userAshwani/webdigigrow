import { Fragment } from "react";

// Heading whose words rise out of a mask one after another when it scrolls
// into view (driven by RevealObserver through data-reveal). The words stay
// plain text in the HTML, so search engines and screen readers read the
// heading normally. Pass `parts` to colour phrases:
//   parts={[{ text: "Websites that" }, { text: "sell", accent: true }]}
export default function SplitHeading({ as: Tag = "h2", parts, text, className = "", id, dot = false }) {
  const segments = parts || [{ text }];
  let index = 0;

  return (
    <Tag id={id} className={`split-words ${className}`.trim()} data-reveal>
      {segments.map((segment, s) => {
        const words = String(segment.text || "").split(/\s+/).filter(Boolean);
        return (
          <Fragment key={s}>
            {words.map((word, w) => {
              const i = index++;
              const last = dot && s === segments.length - 1 && w === words.length - 1;
              return (
                <Fragment key={i}>
                  <span className="sw">
                    <span className={segment.accent ? "highlight" : undefined} style={{ "--i": i }}>
                      {word}
                      {last ? <span className="dot">.</span> : null}
                    </span>
                  </span>{" "}
                </Fragment>
              );
            })}
          </Fragment>
        );
      })}
    </Tag>
  );
}
