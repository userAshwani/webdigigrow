import RegionPage from "@/components/blocks/RegionPage";
import PageShell from "@/components/site/PageShell";
import { HUB_PATH } from "@/data/regions";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Offshore Website & App Development Company in India | WebDigiGrow",
  description:
    "Outsource website, mobile app and software development to India. Fixed-price projects, dedicated developers and white-label work for the USA, UK, Europe and beyond.",
  path: HUB_PATH,
  keywords: [
    "offshore web development company India",
    "outsource website development to India",
    "outsource app development India",
    "hire dedicated developers India",
    "white label web development India",
    "offshore software development company"
  ]
});

export default function OffshorePage() {
  return (
    <PageShell>
      <RegionPage />
    </PageShell>
  );
}
