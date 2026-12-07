import EnquiryForm from "@/components/common/EnquiryForm";
import EnquiryFields from "@/components/site/EnquiryFields";
import Icon from "@/components/ui/Icon";
import { business, googleMapsLink, whatsappLink } from "@/data/business";
import { services } from "@/data/services";

// Blue "let's talk" panel: contact details beside the enquiry form, with a
// strip of services scrolling along the bottom.
export default function ContactBlock({ id = "contact", heading = "Let's talk about your project", as: Tag = "h2" }) {
  const strip = services.map((s) => (
    <span key={s.path} className="talk__chip">
      <Icon name={s.icon} size={16} /> {s.name}
    </span>
  ));

  return (
    <section className="section talk-wrap" id={id}>
      <div className="container">
        <div className="talk" data-reveal="zoom">
          <div className="talk__grid">
            <div className="talk__info">
              <span className="talk__badge">Free consultation</span>
              <Tag>{heading}</Tag>
              <p className="talk__lead">
                Share a few details and we will call you back with ideas, a timeline and a fixed quote. Prefer to talk now? Call or
                WhatsApp us.
              </p>
              <div className="btn-row">
                <a className="btn btn--light" href={`tel:${business.phone}`}>
                  <Icon name="phone" size={18} /> {business.phoneDisplay}
                </a>
                <a className="btn btn--outline-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" size={18} /> WhatsApp us
                </a>
              </div>
              <ul className="talk__list">
                <li>
                  <Icon name="mail" size={18} />
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </li>
                <li>
                  <Icon name="clock" size={18} />
                  Mon–Sat, 10am–7pm
                </li>
                <li>
                  <Icon name="mapPin" size={18} />
                  {business.serviceAreaLabel}
                </li>
              </ul>
              <a className="talk__google" href={googleMapsLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="google" size={20} />
                <span>
                  <strong>
                    {business.googleRating.toFixed(1)} ★ on Google · {business.googleReviewCount} reviews
                  </strong>
                  <small>Read our reviews</small>
                </span>
                <Icon name="arrowUpRight" size={16} />
              </a>
            </div>
            <div className="talk__form">
              <p className="talk__form-label">Project enquiry</p>
              <h3>
                Get a <em>free</em> quote
              </h3>
              <p>We usually reply the same working day.</p>
              <EnquiryForm source={`${id}-section`}>
                <EnquiryFields idPrefix={id} />
              </EnquiryForm>
            </div>
          </div>
          <div className="talk__strip" aria-hidden="true">
            <div className="talk__track">
              <div className="talk__group">{strip}</div>
              <div className="talk__group">{strip}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
