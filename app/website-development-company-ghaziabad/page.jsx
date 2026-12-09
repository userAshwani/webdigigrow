import CityPage from "@/components/blocks/CityPage";
import PageShell from "@/components/site/PageShell";
import { cityPath, getCity } from "@/data/cities";
import { pageMetadata } from "@/data/seo";

const city = getCity("ghaziabad");

export const metadata = pageMetadata({
  title: city.metaTitle,
  description: city.metaDescription,
  path: cityPath(city.slug),
  keywords: city.keywords
});

export default function CityLandingPage() {
  return (
    <PageShell>
      <CityPage city={city} />
    </PageShell>
  );
}
