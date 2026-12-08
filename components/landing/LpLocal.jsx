import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";

// City pins floating over the Delhi NCR skyline illustration, placed
// roughly as the cities sit around Delhi.
const pins = [
  { name: "Delhi", x: 48, y: 17, main: true },
  { name: "Gurugram", x: 18, y: 36 },
  { name: "Noida", x: 76, y: 30 },
  { name: "Ghaziabad", x: 86, y: 11 },
  { name: "Faridabad", x: 58, y: 44 }
];
const main = pins[0];

const areas = ["Delhi", "New Delhi", "Noida", "Greater Noida", "Gurugram", "Ghaziabad", "Faridabad", "All of India"];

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
            Outside Delhi NCR? We work with clients all over India through phone calls, WhatsApp and video meetings, with the
            same written scope, weekly previews and support after launch.
          </p>
            </>
          )}
          <ul className="lp-local__areas">
            {areas.map((a) => (
              <li key={a}>
                <Icon name="mapPin" size={14} /> {a}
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

        <div className="lp-map" data-reveal="scale" aria-hidden="true" style={{ "--mx": `${main.x}%`, "--my": `${main.y}%` }}>
          <Image className="lp-map__art" src="/assets/img/home/delhi-ncr.webp" alt="" fill sizes="(max-width: 900px) 92vw, 600px" />
          <span className="lp-map__ring lp-map__ring--1" />
          <span className="lp-map__ring lp-map__ring--2" />
          <span className="lp-map__ring lp-map__ring--3" />
          <svg className="lp-map__routes" viewBox="0 0 100 100" preserveAspectRatio="none">
            {pins
              .filter((p) => !p.main)
              .map((p) => (
                <line key={p.name} x1={main.x} y1={main.y} x2={p.x} y2={p.y} />
              ))}
          </svg>
          {pins.map((p, i) => (
            <span
              key={p.name}
              className={`lp-pin${p.main ? " lp-pin--main" : ""}`}
              style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--i": i }}
            >
              <span className="lp-pin__dot" />
              <span className="lp-pin__label">{p.name}</span>
            </span>
          ))}
          <span className="lp-map__card">
            <span className="lp-icon lp-icon--green lp-icon--sm">
              <Icon name="clock" size={15} />
            </span>
            <span>
              <strong>Open {business.hoursLabel}</strong>
              <small>Replies the same working day</small>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
