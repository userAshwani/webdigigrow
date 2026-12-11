import RegionPage from "@/components/blocks/RegionPage";
import PageShell from "@/components/site/PageShell";
import { getRegion, regionPath } from "@/data/regions";
import { pageMetadata } from "@/data/seo";

const region = getRegion("australia");

export const metadata = pageMetadata({
  title: region.metaTitle,
  description: region.metaDescription,
  path: regionPath(region.slug),
  keywords: region.keywords
});

export default function RegionLandingPage() {
  return (
    <PageShell>
      <RegionPage region={region} />
    </PageShell>
  );
}
