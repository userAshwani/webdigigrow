import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import { business, whatsappLink } from "@/data/business";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Contact WebDigiGrow | Free Website & App Quote in Delhi",
  description:
    "Call or WhatsApp +91 73037 63053 or send your requirement for a free website, e-commerce or mobile app development quote. Serving Delhi NCR and all of India.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Get a free quote for your website or app"
        intro="Call, WhatsApp or send the form below. We reply within working hours, usually the same day."
      >
        <div className="btn-row">
          <a className="btn btn--dark" href={`tel:${business.phone}`}>
            <Icon name="phone" size={18} /> {business.phoneDisplay}
          </a>
          <a className="btn btn--wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={18} /> WhatsApp Us
          </a>
        </div>
      </PageHero>
      <ContactBlock id="enquiry" heading="Send us your requirement" />
      <Faq faqs={generalFaqs.slice(1, 7)} />
    </PageShell>
  );
}
