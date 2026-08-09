import { structuredData } from '@/data/structuredData';
import ChatPopup from '@/components/common/ChatPopup';
import CustomCursor from '@/components/common/CustomCursor';
import FloatingActions from '@/components/common/FloatingActions';
import MobileContactBar from '@/components/common/MobileContactBar';
import MobileNav from '@/components/common/MobileNav';
import PopupInteractions from '@/components/common/PopupInteractions';
import Preloader from '@/components/common/Preloader';
import SearchPopup from '@/components/common/SearchPopup';
import SidebarWidget from '@/components/common/SidebarWidget';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import HeroSection from '@/components/sections/HeroSection';
import AboutOneSection from '@/components/sections/AboutOneSection';
import SlidingTextOneSection from '@/components/sections/SlidingTextOneSection';
import ServicesOneSection from '@/components/sections/ServicesOneSection';
import BrandOneSection from '@/components/sections/BrandOneSection';
import PortfolioOneSection from '@/components/sections/PortfolioOneSection';
import WhyChooseOneSection from '@/components/sections/WhyChooseOneSection';
import CounterOneSection from '@/components/sections/CounterOneSection';
import TestimonialOneSection from '@/components/sections/TestimonialOneSection';
import CapabilitiesOneSection from '@/components/sections/CapabilitiesOneSection';
import ProcessOneSection from '@/components/sections/ProcessOneSection';
import FaqOneSection from '@/components/sections/FaqOneSection';
import ContactOneSection from '@/components/sections/ContactOneSection';
import ServiceDeliverablesSection from '@/components/sections/ServiceDeliverablesSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import BlogOneSection from '@/components/sections/BlogOneSection';

export default function Home() {
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      <CustomCursor />
      <Preloader />
      <ChatPopup />
      <SidebarWidget />
      <div className="page-wrapper">
        <Header />
        <HeroSection />
        <AboutOneSection />
        <SlidingTextOneSection />
        <ServicesOneSection />
        <BrandOneSection />
        <PortfolioOneSection />
        <WhyChooseOneSection />
        <CounterOneSection />
        <TestimonialOneSection />
        <CapabilitiesOneSection />
        <ProcessOneSection />
        <FaqOneSection />
        <ContactOneSection />
        <ServiceDeliverablesSection />
        <CTAOneSection />
        <BlogOneSection />
        <Footer />
      </div>
      <MobileNav />
      <SearchPopup />
      <FloatingActions />
      <MobileContactBar />
      <PopupInteractions />
    </>
  );
}
