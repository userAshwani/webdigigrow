import EnquiryForm from "@/components/common/EnquiryForm";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";

export default function ContactBlock({ id = "contact", heading = "Let's talk about your project", as: Tag = "h2" }) {
  return (
    <section className="section section--dark contact" id={id}>
      <div className="container contact__grid">
        <div className="contact__info" data-reveal="left">
          <span className="eyebrow">Get in touch</span>
          <Tag>{heading}</Tag>
          <p className="contact__lead">
            Share a few details and we will call you back with ideas, a timeline and a fixed quote. Prefer to talk now? Call or
            WhatsApp us.
          </p>
          <ul className="contact__list">
            <li>
              <span className="icon-badge icon-badge--dark">
                <Icon name="phone" size={20} />
              </span>
              <span>
                <small>Call us</small>
                <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </span>
            </li>
            <li>
              <span className="icon-badge icon-badge--dark">
                <Icon name="whatsapp" size={20} />
              </span>
              <span>
                <small>WhatsApp</small>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Message us anytime
                </a>
              </span>
            </li>
            <li>
              <span className="icon-badge icon-badge--dark">
                <Icon name="mail" size={20} />
              </span>
              <span>
                <small>Email</small>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </span>
            </li>
            <li>
              <span className="icon-badge icon-badge--dark">
                <Icon name="clock" size={20} />
              </span>
              <span>
                <small>Working hours</small>
                Mon–Sat, 10am–7pm · {business.serviceAreaLabel}
              </span>
            </li>
          </ul>
          <a className="contact__google" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="google" size={22} />
            <span>
              <strong>
                {business.googleRating.toFixed(1)} ★ on Google · {business.googleReviewCount} reviews
              </strong>
              <small>Read reviews on our Google Business Profile</small>
            </span>
            <Icon name="arrowUpRight" size={18} />
          </a>
        </div>
        <div className="contact__form" data-reveal="right">
          <h3>Get a free quote</h3>
          <p>We usually reply the same working day.</p>
          <EnquiryForm source={`${id}-section`}>
            <EnquiryFields idPrefix={id} />
          </EnquiryForm>
        </div>
      </div>
    </section>
  );
}
