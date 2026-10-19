import { business, googleMapsLink } from "./business";

const sameAs = [
  business.social.facebook,
  business.social.linkedin,
  business.social.instagram,
  business.social.twitter
];
if (business.googleMapsUrl) sameAs.push(business.googleMapsUrl);

export const structuredData = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "name": business.legalName,
  "url": "https://webdigigrow.com/",
  "logo": "https://webdigigrow.com/assets/img/webdigigrow.png",
  "image": "https://webdigigrow.com/assets/img/webdigigrow.png",
  "description": business.shortDescription,
  "telephone": business.phone,
  "email": business.email,
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": business.phone,
      "contactType": "customer service",
      "areaServed": ["IN"],
      "availableLanguage": ["English", "Hindi"]
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": business.address.street,
    "addressLocality": business.address.locality,
    "addressRegion": business.address.region,
    "postalCode": business.address.postalCode,
    "addressCountry": business.address.country
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": business.geo.lat,
    "longitude": business.geo.lng
  },
  "hasMap": googleMapsLink(),
  "openingHoursSpecification": business.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": h.day,
    "opens": h.opens,
    "closes": h.closes
  })),
  "areaServed": ["India", "Global"],
  "priceRange": "$$",
  "sameAs": sameAs,
  "serviceType": business.services.map((s) => s.name)
};
