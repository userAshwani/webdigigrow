import ServiceDetail from "@/components/blocks/ServiceDetail";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

const service = servicePages["custom-software-development"];

export const metadata = pageMetadata({
  title: "Custom Software Development Company in Delhi | WebDigiGrow",
  description:
    "Custom software, web portals, dashboards and business automation built for your process. WebDigiGrow develops scalable software for businesses across India.",
  path: "/custom-software-development",
  keywords: ["custom software development company Delhi", "software development company India", "web portal development", "business software development"]
});

export default function CustomSoftwarePage() {
  return (
    <PageShell>
      <ServiceDetail service={service} />
    </PageShell>
  );
}
