import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { services } from "@/data/services";

const company = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "All Services" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQs" },
  { href: "/company-overview", label: "Company Brochure" },
  { href: "/contact", label: "Contact" }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="WebDigiGrow home">
            <Logo height={44} />
          </Link>
          <p>
            Website and mobile app development for businesses in Delhi NCR and across India. Fast sites, useful apps and the SEO
            that brings customers to them.
          </p>
          <div className="footer-mail">
            <a href={`mailto:${business.email}`}>
              {business.email} <Icon name="arrowUpRight" size={15} />
            </a>
            <a href={`tel:${business.phone}`}>
              {business.phoneDisplay} <Icon name="arrowUpRight" size={15} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul className="footer-links">
            {services.map((s) => (
              <li key={s.path}>
                <Link href={s.path}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <ul className="footer-links">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Talk to us</h3>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={18} />
              <span>
                <strong>Call</strong>
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </span>
            </li>
            <li>
              <Icon name="whatsapp" size={18} />
              <span>
                <strong>WhatsApp</strong>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Chat with us
                </a>
              </span>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <span>
                <strong>Email</strong>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </span>
            </li>
            <li>
              <Icon name="mapPin" size={18} />
              <span>
                <strong>Service area</strong>
                Delhi, Noida, Gurugram, Ghaziabad, Faridabad &amp; all of India
              </span>
            </li>
          </ul>
          <a className="footer-review" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={16} />
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={13} />
              ))}
            </span>
            Our Google reviews
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} WebDigiGrow. Website &amp; Mobile App Development, Delhi NCR.</p>
        <nav className="footer-legal" aria-label="Legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </nav>
        <div className="footer-social">
          <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Icon name="facebook" size={16} />
          </a>
          <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Icon name="instagram" size={16} />
          </a>
          <a href={business.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" size={16} />
          </a>
          <a href={business.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
            <Icon name="twitter" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
