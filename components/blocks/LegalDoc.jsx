import Icon from "@/components/ui/Icon";
import { business } from "@/data/business";

// Long-form policy page: numbered sections with a sticky contents list.
// Each section's body is a list of paragraphs; an array inside it is a
// bulleted list.
export default function LegalDoc({ updated, sections }) {
  return (
    <section className="section">
      <div className="container legal">
        <nav className="legal__toc" aria-label="Contents">
          <p className="legal__updated">
            <Icon name="calendar" size={16} /> Last updated {updated}
          </p>
          <h2>Contents</h2>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal__body prose">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="legal__section">
              <h2>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.body.map((block) =>
                Array.isArray(block) ? (
                  <ul key={block[0]}>
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={block.slice(0, 40)}>{block}</p>
                )
              )}
            </section>
          ))}

          <div className="legal__contact">
            <h2>Questions?</h2>
            <p>Write to us or call, and we will help.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={`mailto:${business.email}`}>
                <Icon name="mail" size={18} /> {business.email}
              </a>
              <a className="btn btn--ghost" href={`tel:${business.phone}`}>
                <Icon name="phone" size={18} /> {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
