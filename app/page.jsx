import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import CtaBand from "@/components/blocks/CtaBand";
import Faq from "@/components/blocks/Faq";
import Process from "@/components/blocks/Process";
import ServicesGrid from "@/components/blocks/ServicesGrid";
import Showcase from "@/components/blocks/Showcase";
import TechStrip from "@/components/blocks/TechStrip";
import WhyUs from "@/components/blocks/WhyUs";
import Hero from "@/components/home/Hero";
import PageShell from "@/components/site/PageShell";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";
import { structuredData } from "@/data/structuredData";

export const metadata = pageMetadata({
  title: "Website & Mobile App Development Company in Delhi | WebDigiGrow",
  description:
    "WebDigiGrow builds fast business websites, e-commerce stores and Android & iOS apps for businesses in Delhi NCR and across India. Get a free quote: +91 73037 63053.",
  path: "/",
  keywords: [
    "website development company in Delhi",
    "mobile app development company in Delhi",
    "website designer in Delhi",
    "app developer in Delhi",
    "e-commerce website development Delhi",
    "web development company Delhi NCR",
    "WebDigiGrow"
  ]
});

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={structuredData} />
      <Hero />
      <TechStrip />
      <ServicesGrid />
      <WhyUs />
      <Process />
      <Showcase />
      <Faq faqs={generalFaqs.slice(0, 6)} soft />
      <BlogGrid posts={blogPosts.slice(0, 3)} soft={false} />
      <CtaBand />
      <ContactBlock />
    </PageShell>
  );
}
