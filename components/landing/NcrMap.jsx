import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { business } from "@/data/business";

// City pins floating over the Delhi NCR skyline illustration, placed
// roughly as the cities sit around Delhi.
const basePins = [
  { name: "Delhi", x: 48, y: 17 },
  { name: "Gurugram", x: 18, y: 36 },
  { name: "Noida", x: 76, y: 30 },
  { name: "Ghaziabad", x: 86, y: 11 },
  { name: "Faridabad", x: 58, y: 44 }
];
const extraPins = { "Greater Noida": { name: "Greater Noida", x: 84, y: 46 } };

// Delhi NCR map with animated pins. `focus` names the city at the centre of
// the rings (Delhi by default); routes run from it to the other cities.
export default function NcrMap({ focus = "Delhi", eager = false }) {
  const pins = extraPins[focus] ? [...basePins, extraPins[focus]] : basePins;
  const main = pins.find((p) => p.name === focus) || pins[0];

  return (
    <div className="lp-map" data-reveal="scale" aria-hidden="true" style={{ "--mx": `${main.x}%`, "--my": `${main.y}%` }}>
      <Image
        className="lp-map__art"
        src="/assets/img/home/delhi-ncr.webp"
        alt=""
        fill
        priority={eager}
        sizes="(max-width: 900px) 92vw, 600px"
      />
      <span className="lp-map__ring lp-map__ring--1" />
      <span className="lp-map__ring lp-map__ring--2" />
      <span className="lp-map__ring lp-map__ring--3" />
      <svg className="lp-map__routes" viewBox="0 0 100 100" preserveAspectRatio="none">
        {pins
          .filter((p) => p !== main)
          .map((p) => (
            <line key={p.name} x1={main.x} y1={main.y} x2={p.x} y2={p.y} />
          ))}
      </svg>
      {pins.map((p, i) => (
        <span
          key={p.name}
          className={`lp-pin${p === main ? " lp-pin--main" : ""}`}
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
  );
}
