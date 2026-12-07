import { pageMetadata } from '@/data/seo';
import { structuredData } from '@/data/structuredData';
import PageShell from '@/components/layout/PageShell';
import HeroSection from '@/components/sections/HeroSection';
import AboutOneSection from '@/components/sections/AboutOneSection';
import SlidingTextOneSection from '@/components/sections/SlidingTextOneSection';
import ServicesOneSection from '@/components/sections/ServicesOneSection';
import PortfolioOneSection from '@/components/sections/PortfolioOneSection';
import WhyChooseOneSection from '@/components/sections/WhyChooseOneSection';
import CounterOneSection from '@/components/sections/CounterOneSection';
import CapabilitiesOneSection from '@/components/sections/CapabilitiesOneSection';
import ProcessOneSection from '@/components/sections/ProcessOneSection';
import FaqOneSection from '@/components/sections/FaqOneSection';
import ContactOneSection from '@/components/sections/ContactOneSection';
import ServiceDeliverablesSection from '@/components/sections/ServiceDeliverablesSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import BlogOneSection from '@/components/sections/BlogOneSection';

export const metadata = pageMetadata({
  title: "Website & Mobile App Development Company in Delhi | WebDigiGrow",
  description:
    "WebDigiGrow builds fast business websites, e-commerce stores and Android & iOS apps for businesses in Delhi NCR and across India. Get a free quote: +91 73037 63053.",
  path: "/",
  keywords: ["website development company in Delhi", "mobile app development company in Delhi", "website designer in Delhi", "app developer in Delhi", "e-commerce website development Delhi", "web development company Delhi NCR", "WebDigiGrow"]
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <PageShell>
        <HeroSection />
        <AboutOneSection />
        <SlidingTextOneSection />
        <ServicesOneSection />
        <PortfolioOneSection />
        <WhyChooseOneSection />
        <CounterOneSection />
        <CapabilitiesOneSection />
        <ProcessOneSection />
        <FaqOneSection />
        <ContactOneSection />
        <ServiceDeliverablesSection />
        <CTAOneSection />
        <BlogOneSection />
      </PageShell>
    </>
  );
}
