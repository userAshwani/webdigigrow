import { pageMetadata } from '@/data/seo';
import PageHeader from '@/components/common/PageHeader';
import PageShell from '@/components/layout/PageShell';
import ServiceDetailSection from '@/components/sections/ServiceDetailSection';
import CTAOneSection from '@/components/sections/CTAOneSection';
import { servicePages } from '@/data/servicePages';

const service = servicePages['ai-ml-automation'];

export const metadata = pageMetadata({
  title: "AI & Automation Development Company in India | WebDigiGrow",
  description:
    "AI chatbots, workflow automation, machine learning models and smart dashboards for Indian businesses. Practical AI from WebDigiGrow that saves time and wins more leads.",
  path: "/ai-ml-automation",
  keywords: ["AI development company India", "AI chatbot development", "business automation India", "AI automation agency Delhi", "OpenAI integration India"]
});

export default function AiMlAutomationPage() {
  return (
    <PageShell>
      <PageHeader title={service.title} current={service.shortTitle} />
      <ServiceDetailSection service={service} />
      <CTAOneSection />
    </PageShell>
  );
}

