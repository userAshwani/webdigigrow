import Link from "next/link";
import Icon from "@/components/ui/Icon";
import NcrMap from "@/components/landing/NcrMap";
import { business, whatsappLink } from "@/data/business";
import { cityPath } from "@/data/cities";

// Each area links to its own city page; "All of India" has none.
const areas = [
  { name: "Delhi", slug: "delhi" },
  { name: "Noida", slug: "noida" },
  { name: "Greater Noida", slug: "greater-noida" },
  { name: "Gurugram", slug: "gurugram" },
  { name: "Ghaziabad", slug: "ghaziabad" },
  { name: "Faridabad", slug: "faridabad" },
  { name: "All of India" }
];

// Local section for Delhi NCR searches, with an illustrated skyline
// (India Gate, Qutub Minar, Lotus Temple, NCR offices) and animated pins.
// Service pages pass their own title and paragraphs.
export default function LpLocal({ title, paragraphs }) {
  return (
    <section className="section lp-local">
      <div className="container lp-local__grid">
        <div className="lp-local__copy" data-reveal="left">
          <span className="lp-eyebrow">Delhi NCR &amp; across India</span>
          {title ? (
            <h2>{title}</h2>
          ) : (
            <h2>
              Your local website and app development team in <span className="grad-text">Delhi NCR</span>
            </h2>
          )}
          {paragraphs ? (
            paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)
          ) : (
            <>
          <p>
            WebDigiGrow works with businesses across Delhi, New Delhi, Noida, Greater Noida, Gurugram, Ghaziabad and Faridabad.
            We know how local customers search on Google and Google Maps, compare businesses on their phones and prefer to make
            contact on WhatsApp, and we build every website and app around those habits.
          </p>
          <p>
            Outside Delhi NCR? We work with clients all over India and{" "}
            <Link href="/offshore-development-india">abroad, in the USA, UK, Europe and beyond</Link>, through calls, WhatsApp
            and video meetings, with the same written scope, weekly previews and support after launch.
          </p>
            </>
          )}
          <ul className="lp-local__areas">
            {areas.map((a) => (
              <li key={a.name}>
                {a.slug ? (
                  <Link href={cityPath(a.slug)}>
                    <Icon name="mapPin" size={14} /> {a.name}
                  </Link>
                ) : (
                  <span>
                    <Icon name="mapPin" size={14} /> {a.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="lp-local__actions">
            <a className="btn btn--grad" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> Call {business.phoneDisplay}
            </a>
            <a className="btn btn--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
          </div>
        </div>

        <NcrMap />
      </div>
    </section>
  );
}
