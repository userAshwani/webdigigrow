import ServiceDetail from "@/components/blocks/ServiceDetail";
import PageShell from "@/components/site/PageShell";
import { pageMetadata } from "@/data/seo";
import { servicePages } from "@/data/servicePages";

const service = servicePages["digital-marketing-seo"];

export const metadata = pageMetadata({
  title: "SEO & Digital Marketing Agency in Delhi | WebDigiGrow",
  description:
    "SEO, local SEO, Google Business Profile, Google Ads and social media marketing for Delhi NCR businesses that want more calls and enquiries from Google.",
  path: "/digital-marketing-seo",
  keywords: ["SEO company in Delhi", "digital marketing agency Delhi", "local SEO services Delhi", "Google Ads agency Delhi"]
});

export default function DigitalMarketingSeoPage() {
  return (
    <PageShell>
      <ServiceDetail service={service} />
    </PageShell>
  );
}
