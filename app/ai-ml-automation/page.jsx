import ServiceDetail from "@/components/blocks/ServiceDetail";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

const service = servicePages["ai-ml-automation"];

export const metadata = pageMetadata({
  title: "AI & Automation Development Company in India | WebDigiGrow",
  description:
    "AI chatbots, workflow automation, machine learning models and smart dashboards for Indian businesses. Practical AI from WebDigiGrow that saves time and wins more leads.",
  path: "/ai-ml-automation",
  keywords: ["AI development company India", "AI chatbot development", "business automation India", "AI automation agency Delhi", "OpenAI integration India"]
});

export default function AiAutomationPage() {
  return (
    <PageShell>
      <ServiceDetail service={service} />
    </PageShell>
  );
}
