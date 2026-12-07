import CtaBand from "@/components/blocks/CtaBand";
import Faq from "@/components/blocks/Faq";
import Process from "@/components/blocks/Process";
import ServicesGrid from "@/components/blocks/ServicesGrid";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import { generalFaqs } from "@/data/content";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  title: "Website, App & Software Development Services | WebDigiGrow",
  description:
    "Website development, Android & iOS app development, e-commerce, CRM, custom software and SEO services for businesses in Delhi NCR and across India.",
  path: "/services"
});

const included = [
  {
    icon: "globe",
    title: "Websites & online stores",
    items: ["Mobile-first design", "Enquiry forms, Call & WhatsApp buttons", "On-page SEO and Google Search Console", "Speed and security setup"]
  },
  {
    icon: "smartphone",
    title: "Mobile apps",
    items: ["Android & iOS from one codebase", "Login, payments and notifications", "Admin panel to manage content", "Play Store & App Store publishing"]
  },
  {
    icon: "layers",
    title: "CRM & custom software",
    items: ["Workflow mapping before we build", "Dashboards and role-based access", "WhatsApp, email and payment integrations", "Training and handover"]
  },
  {
    icon: "trendingUp",
    title: "SEO & marketing",
    items: ["Local SEO and Google Business Profile", "Google Ads and Meta Ads", "Conversion tracking", "Monthly reporting in plain language"]
  }
];

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our services"
        title="Website, mobile app and software development services"
        intro="Everything you need to win customers online, from one team: a website that ranks, an app your customers use, and the systems and marketing behind them."
      >
        <div className="btn-row">
          <button type="button" className="btn btn--primary" data-quote>
            Get a Free Quote <Icon name="arrowRight" size={18} className="btn__arrow" />
          </button>
        </div>
      </PageHero>

      <ServicesGrid heading={false} />

      <section className="section">
        <div className="container">
          <SectionHead
            align="center"
            eyebrow="What's included"
            title="Every project comes ready to bring you business"
            intro="These come as standard. No hidden add-ons later."
          />
          <div className="grid grid-4">
            {included.map((group, i) => (
              <div key={group.title} className="card" data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <span className={`icon-badge${i % 2 ? " icon-badge--blue" : ""}`}>
                  <Icon name={group.icon} size={22} />
                </span>
                <h3>{group.title}</h3>
                <ul className="checklist" style={{ marginTop: 16 }}>
                  {group.items.map((item) => (
                    <li key={item}>
                      <Icon name="check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Faq faqs={generalFaqs} soft />
      <CtaBand />
    </PageShell>
  );
}
