import ServiceDetail from "@/components/blocks/ServiceDetail";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

const service = servicePages["branding-design"];

export const metadata = pageMetadata({
  title: "Logo, Branding & UI/UX Design Agency in Delhi | WebDigiGrow",
  description:
    "Logo design, brand identity and UI/UX design for websites and mobile apps. WebDigiGrow helps Delhi NCR businesses look credible and convert more visitors.",
  path: "/branding-design",
  keywords: ["logo design Delhi", "branding agency Delhi", "UI UX design company Delhi", "brand identity design India"]
});

export default function BrandingDesignPage() {
  return (
    <PageShell>
      <ServiceDetail service={service} />
    </PageShell>
  );
}
