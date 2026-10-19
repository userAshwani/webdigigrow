import { googleMapsLink } from '@/data/business';

// Links to the real Google Business Profile once data/business.js has it;
// until then, falls back to a plain address search (still a real, working
// link — see googleMapsLink() in data/business.js).
export default function FindUsOnGoogle({ compact = false }) {
  const href = googleMapsLink();

  if (compact) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="find-us-on-google find-us-on-google--compact">
        <i className="fab fa-google" /> Find us on Google
      </a>
    );
  }

  return (
    <div className="find-us-on-google">
      <div className="find-us-on-google__icon">
        <i className="fab fa-google" />
      </div>
      <div className="find-us-on-google__content">
        <h4>Find us on Google</h4>
        <p>See our Google Business Profile for reviews, photos and directions.</p>
        <a href={href} target="_blank" rel="noopener noreferrer" className="thm-btn find-us-on-google__btn">
          Open on Google Maps
        </a>
      </div>
    </div>
  );
}
