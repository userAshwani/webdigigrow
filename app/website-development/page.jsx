import ServiceDetail from "@/components/blocks/ServiceDetail";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

const service = servicePages["website-development"];

export const metadata = pageMetadata({
  title: "Website Development Company in Delhi NCR | WebDigiGrow",
  description:
    "Professional website development in Delhi NCR: fast, mobile-friendly business websites, e-commerce stores and web apps built to rank on Google and bring enquiries.",
  path: "/website-development",
  keywords: ["website development company in Delhi", "website designer in Delhi", "web development company Delhi NCR", "business website development", "e-commerce website development Delhi", "website developer near me"]
});

export default function WebsiteDevelopmentPage() {
  return (
    <PageShell>
      <ServiceDetail service={service} />
    </PageShell>
  );
}
