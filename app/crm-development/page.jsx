import ServiceDetail from "@/components/blocks/ServiceDetail";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

const service = servicePages["crm-development"];

export const metadata = pageMetadata({
  title: "Custom CRM Software Development in Delhi | WebDigiGrow",
  description:
    "Custom CRM development for Indian businesses: lead tracking, sales pipelines, WhatsApp and email follow-ups, and reports built around how your team works.",
  path: "/crm-development",
  keywords: ["CRM development company Delhi", "custom CRM software India", "lead management CRM", "sales CRM development"]
});

export default function CrmDevelopmentPage() {
  return (
    <PageShell>
      <ServiceDetail service={service} />
    </PageShell>
  );
}
