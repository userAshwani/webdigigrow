import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";

const steps = [
  {
    tone: "orange",
    title: "Customers find you on Google",
    text: "Local SEO and Google Maps put your business in front of people searching for what you offer, in your area.",
    href: "/digital-marketing-seo",
    link: "SEO & Google Maps",
    src: "/assets/img/home/seo-search.webp",
    width: 1200,
    height: 840,
    alt: "Local search results with a business listed first on the map"
  },
  {
    tone: "blue",
    title: "Your website wins their trust",
    text: "A fast, clear website answers their questions on any phone and shows why they should choose you.",
    href: "/website-development",
    link: "Website development",
    src: "/assets/img/home/web-laptop.webp",
    width: 1240,
    height: 860,
    alt: "Sample clinic website on a laptop and a phone"
  },
  {
    tone: "green",
    title: "They call, chat or book",
    text: "Call, WhatsApp, booking and AI chat turn a visit into a conversation, even outside working hours.",
    href: "/ai-ml-automation",
    link: "AI & automation",
    src: "/assets/img/home/ai-chat.webp",
    width: 980,
    height: 900,
    alt: "Sample AI chat assistant booking an appointment on a phone"
  },
  {
    tone: "violet",
    title: "Every lead reaches your team",
    text: "Enquiries land in your CRM with reminders and a clear pipeline, so no customer is forgotten.",
    href: "/crm-development",
    link: "CRM development",
    src: "/assets/img/home/crm-dashboard.webp",
    width: 1240,
    height: 840,
    alt: "Sample CRM dashboard with leads and follow-ups"
  }
];

// How the services work together: the path from a Google search to a new
// customer, one illustrated step at a time.
export default function LpJourney() {
  return (
    <section className="section lp-jr">
      <div className="container">
        <div className="lp-head lp-head--center" data-reveal>
          <span className="lp-eyebrow">How it all works together</span>
          <h2>
            From a Google search to a <span className="grad-text">new customer</span>
          </h2>
          <p>
            We connect every step your customers take, from the first search to the follow-up call, so more of the people who
            find you end up doing business with you.
          </p>
        </div>

        <ol className="lp-jr__grid">
          {steps.map((s, i) => (
            <li key={s.title} className={`lp-jr__step lp-icon--${s.tone}`} data-reveal style={{ "--delay": `${i * 110}ms`, "--i": i }}>
              <span className="lp-jr__media">
                <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px" />
              </span>
              <span className="lp-jr__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link href={s.href} className="lp-jr__link">
                {s.link} <Icon name="arrowRight" size={15} />
              </Link>
              {i < steps.length - 1 ? (
                <span className="lp-jr__arrow" aria-hidden="true">
                  <Icon name="arrowRight" size={18} />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
