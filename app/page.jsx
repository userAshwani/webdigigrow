import BlogGrid from "@/components/blocks/BlogGrid";
import ContactBlock from "@/components/blocks/ContactBlock";
import Faq from "@/components/blocks/Faq";
import TechStrip from "@/components/blocks/TechStrip";
import BuildStory from "@/components/home/BuildStory";
import Hero from "@/components/home/Hero";
import Industries from "@/components/home/Industries";
import ProcessPath from "@/components/home/ProcessPath";
import ServiceTabs from "@/components/home/ServiceTabs";
import TrustAreas from "@/components/home/TrustAreas";
import WhyStats from "@/components/home/WhyStats";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import ScrollFill from "@/components/ui/ScrollFill";
import SplitHeading from "@/components/ui/SplitHeading";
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

      <section className="section statement" id="what-we-do">
        <div className="container container--narrow">
          <span className="eyebrow" data-reveal>
            What we do
          </span>
          <ScrollFill
            className="statement__text"
            text="Your customers search on Google and decide in seconds. We build websites and mobile apps that load fast, look trustworthy and turn visitors into calls, WhatsApp chats and enquiries."
          />
        </div>
      </section>

      <section className="section section--soft services-home">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow" data-reveal>
              Our services
            </span>
            <SplitHeading
              parts={[{ text: "Websites, apps &" }, { text: "software", accent: true }, { text: "for growing businesses" }]}
              dot
            />
            <p data-reveal>
              One accountable team for your website, app, software and marketing. Every project is planned, built, launched and supported end to end, so you never
              chase different freelancers.
            </p>
          </div>
          <ServiceTabs />
        </div>
      </section>

      <section className="story-section" aria-labelledby="story-title">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow" data-reveal>
              How we build
            </span>
            <SplitHeading id="story-title" parts={[{ text: "From first call to" }, { text: "first customer", accent: true }]} dot />
            <p data-reveal>Scroll through the six stages every website and app goes through with us, exactly the way your project will.</p>
          </div>
        </div>
        <BuildStory />
      </section>

      <section className="section section--soft process-home">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow" data-reveal>
              Working with us
            </span>
            <SplitHeading parts={[{ text: "A simple process with" }, { text: "no surprises", accent: true }]} dot />
            <p data-reveal>You always know what happens next, what it costs and when it will be ready.</p>
          </div>
          <ProcessPath />
          <div className="process-home__cta" data-reveal>
            <button type="button" className="btn btn--primary" data-quote>
              Book a free consultation <Icon name="arrowUpRight" className="btn__arrow" />
            </button>
          </div>
        </div>
      </section>

      <WhyStats />
      <Industries />
      <TrustAreas />
      <Faq faqs={generalFaqs} soft />
      <BlogGrid posts={blogPosts.slice(0, 3)} soft={false} />
      <ContactBlock />
    </PageShell>
  );
}
