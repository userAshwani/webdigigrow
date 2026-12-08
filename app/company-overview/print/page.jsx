import CompanyOverview from '@/components/brochure/CompanyOverview';

// Used only by `npm run brochure` to print the PDF. Not linked from the site.
export const metadata = {
  title: 'WebDigiGrow Company Overview',
  robots: { index: false, follow: false }
};

export default function CompanyOverviewPrintPage() {
  return (
    <>
      <style>{'html, body { height: auto !important; overflow: visible !important; }'}</style>
      <CompanyOverview />
    </>
  );
}
