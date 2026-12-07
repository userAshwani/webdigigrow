import CtaBand from "@/components/blocks/CtaBand";
import Faq from "@/components/blocks/Faq";
import Process from "@/components/blocks/Process";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Website & App Development FAQs: Cost & Timeline | WebDigiGrow",
  description:
    "Answers to common questions about website and mobile app development: cost, timelines, hosting, SEO, maintenance and how WebDigiGrow works with you.",
  path: "/faq"
});

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQs"
        title="Website & app development: your questions answered"
        intro="Cost, timelines, ownership, Google rankings and support. If your question isn't here, call or WhatsApp us."
        current="FAQs"
      />
      <Faq faqs={generalFaqs} title="Frequently asked questions" eyebrow="Before you start" />
      <Process />
      <CtaBand />
    </PageShell>
  );
}
