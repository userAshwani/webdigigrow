import CtaBand from "@/components/blocks/CtaBand";
import Process from "@/components/blocks/Process";
import Showcase from "@/components/blocks/Showcase";
import WhyUs from "@/components/blocks/WhyUs";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Our Work: Websites, Apps & CRM Systems | WebDigiGrow",
  description:
    "See the kind of websites, mobile apps, e-commerce stores and CRM systems WebDigiGrow builds for businesses in Delhi NCR and across India.",
  path: "/projects"
});

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our work"
        title="Websites, apps and systems we build"
        intro="From clinic websites with online booking to delivery apps and sales CRMs, here is the kind of work we deliver for businesses like yours."
        current="Our Work"
      />
      <Showcase heading={false} />
      <WhyUs />
      <Process />
      <CtaBand title="Want something like this for your business?" />
    </PageShell>
  );
}
