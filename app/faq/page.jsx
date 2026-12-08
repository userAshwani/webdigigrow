import CtaBand from "@/components/blocks/CtaBand";
import FaqExplorer from "@/components/blocks/FaqExplorer";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import JsonLd from "@/components/ui/JsonLd";
import { whatsappLink } from "@/data/business";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

export const metadata = pageMetadata({
  title: "Website & App Development FAQs: Cost & Timeline | WebDigiGrow",
  description:
    "Answers to common questions about website and mobile app development, CRM, SEO and branding: cost, timelines, ownership, Google rankings and support.",
  path: "/faq"
});

const groups = [
  { id: "getting-started", title: "Getting started", icon: "lightbulb", tone: "blue", faqs: generalFaqs },
  { id: "websites", title: "Websites", icon: "globe", tone: "blue", faqs: servicePages["website-development"].faqs },
  { id: "mobile-apps", title: "Mobile apps", icon: "smartphone", tone: "green", faqs: servicePages["app-development"].faqs },
  {
    id: "crm-software",
    title: "CRM & software",
    icon: "layers",
    tone: "amber",
    faqs: [...servicePages["crm-development"].faqs.slice(0, 4), ...servicePages["custom-software-development"].faqs.slice(3, 6)]
  },
  { id: "seo-marketing", title: "SEO & marketing", icon: "trendingUp", tone: "green", faqs: servicePages["digital-marketing-seo"].faqs },
  { id: "ai-automation", title: "AI & automation", icon: "cpu", tone: "red", faqs: servicePages["ai-ml-automation"].faqs.slice(0, 5) },
  { id: "branding", title: "Branding & design", icon: "palette", tone: "amber", faqs: servicePages["branding-design"].faqs.slice(0, 5) }
];

// Only the general questions are marked up here: each service page already
// carries the structured data for its own questions.
const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: generalFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
};

export default function FaqPage() {
  const count = groups.reduce((n, g) => n + g.faqs.length, 0);
  return (
    <PageShell>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="FAQs"
        icon="lightbulb"
        tone="violet"
        title="Website & app development: your questions answered"
        intro={`${count} answers on cost, timelines, ownership, Google rankings and support. If your question isn't here, call or WhatsApp us.`}
        current="FAQs"
      />
      <section className="section faq-page">
        <div className="container">
          <FaqExplorer groups={groups} whatsappHref={whatsappLink("Hello WebDigiGrow, I have a question.")} />
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Talk to us directly. We will answer honestly, even if the answer is that you don't need us." tone="violet" />
    </PageShell>
  );
}
