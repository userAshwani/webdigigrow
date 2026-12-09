import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import Image from "next/image";
import LpHero from "@/components/landing/LpHero";
import LpIndustries from "@/components/landing/LpIndustries";
import LpJourney from "@/components/landing/LpJourney";
import LpLaunch from "@/components/landing/LpLaunch";
import LpLocal from "@/components/landing/LpLocal";
import LpNumbers from "@/components/landing/LpNumbers";
import LpPlan from "@/components/landing/LpPlan";
import LpProcess from "@/components/landing/LpProcess";
import LpServices from "@/components/landing/LpServices";
import LpShowcase from "@/components/landing/LpShowcase";
import LpStack from "@/components/landing/LpStack";
import LpWhy from "@/components/landing/LpWhy";
import PageShell from "@/components/site/PageShell";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts } from "@/data/blogPosts";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";
import { structuredData, websiteData } from "@/data/structuredData";

export const metadata = pageMetadata({
  title: "WebDigiGrow Website & App Development Company in Delhi NCR",
  description:
    "WebDigiGrow Website & App Development builds fast business websites, e-commerce stores and Android & iOS apps for businesses in Delhi NCR and across India. Get a free quote: +91 73037 63053.",
  path: "/",
  keywords: [
    "website development company in Delhi",
    "mobile app development company in Delhi",
    "website designer in Delhi",
    "app developer in Delhi",
    "e-commerce website development Delhi",
    "web development company Delhi NCR",
    "WebDigiGrow",
    "WebDigiGrow Website & App Development"
  ]
});

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={websiteData} />
      <JsonLd data={structuredData} />
      <div className="lp-page">
        <LpHero />
        <LpServices />
        <LpShowcase />
        <LpJourney />
        <LpNumbers />
        <LpProcess />
        <LpPlan />
        <LpStack />
        <LpLaunch />
        <LpWhy />
        <LpIndustries />
        <LpLocal />
        <ContactBlock heading="Tell us about your website or app" />
        <Faq
          faqs={generalFaqs}
          art={<Image src="/assets/img/home/ai-chat.webp" alt="" width={980} height={900} sizes="(max-width: 900px) 70vw, 320px" />}
        />
        <BlogGrid posts={blogPosts.slice(0, 3)} />
      </div>
    </PageShell>
  );
}
