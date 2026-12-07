// Eyebrow + heading + intro used at the top of most sections.
export default function SectionHead({ eyebrow, title, intro, align = "left", as: Tag = "h2", children }) {
  const cls = align === "center" ? "section-head section-head--center" : align === "row" ? "section-head section-head--row" : "section-head";
  const text = (
    <>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Tag>{title}</Tag>
      {intro ? <p>{intro}</p> : null}
    </>
  );
  if (align === "row") {
    return (
      <div className={cls} data-reveal>
        <div>{text}</div>
        {children}
      </div>
    );
  }
  return (
    <div className={cls} data-reveal>
      {text}
      {children}
    </div>
  );
}
