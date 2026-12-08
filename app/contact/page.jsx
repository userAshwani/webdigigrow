import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { business, whatsappLink } from "@/data/business";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Contact WebDigiGrow | Free Website & App Quote in Delhi",
  description:
    "Call or WhatsApp +91 73037 63053 or send your requirement for a free website, e-commerce or mobile app development quote. Serving Delhi NCR and all of India.",
  path: "/contact"
});

const next = [
  { icon: "message", tone: "blue", title: "We reply", text: "Usually the same working day, by call, WhatsApp or email, whichever you prefer." },
  { icon: "phone", tone: "green", title: "A free call", text: "A short, no-obligation chat about your business, your customers and what you need." },
  { icon: "fileText", tone: "amber", title: "Your plan and fixed quote", text: "A written scope with every page or feature, a timeline and a fixed price to approve." }
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Get a free quote for your website or app"
        intro="Call, WhatsApp or send the form below. We reply within working hours, usually the same day."
        current="Contact"
      >
        <div className="btn-row">
          <a className="btn btn--dark" href={`tel:${business.phone}`}>
            <Icon name="phone" size={18} /> {business.phoneDisplay}
          </a>
          <a className="btn btn--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp Us
          </a>
        </div>
        <p className="contact-hours">
          <Icon name="clock" size={16} /> Monday to Saturday, 10 am to 7 pm · {business.serviceAreaLabel}
        </p>
      </PageHero>

      <ContactBlock id="enquiry" heading="Send us your requirement" />

      <section className="section section--soft">
        <div className="container">
          <SectionHead align="center" eyebrow="What happens next" title="From your message to a clear plan" />
          <ol className="next-steps">
            {next.map((n, i) => (
              <li key={n.title} data-reveal style={{ "--delay": `${i * 120}ms` }}>
                <span className="next-steps__num">{i + 1}</span>
                <span className={`icon-badge icon-badge--${n.tone}`}>
                  <Icon name={n.icon} size={22} />
                </span>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq faqs={generalFaqs.slice(1, 7)} schema={false} />
    </PageShell>
  );
}
