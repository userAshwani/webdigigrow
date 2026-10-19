// Single source of truth for the business's name, address, phone (NAP),
// hours, social links and Google Business Profile URL. structuredData.js,
// the "Find us on Google" card, and llms.txt all read from here, so a
// correction only needs to be made in one place.
//
// ACTION NEEDED (see google-business-profile.md): fill in googleMapsUrl once
// you have it, and confirm/correct hours and geo — both are placeholders.

export const business = {
  legalName: "WebDigiGrow",
  tagline: "Build Fast. Grow Smart.",
  shortDescription:
    "WebDigiGrow is a Delhi-based digital growth agency building websites, apps, CRM systems, custom software, AI automation, SEO, digital marketing and branding for businesses across India.",

  phone: "+917303763053",
  phoneDisplay: "+91 7303763053",
  email: "info@webdigigrow.com",
  altEmail: "webdigigrowsol@gmail.com",

  address: {
    street: "Shiv Market, Ashok Vihar",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110052",
    country: "IN"
  },

  // Approximate coordinates for Ashok Vihar, Delhi. Replace with the exact
  // pin from your Google Business Profile (Edit profile > the map itself
  // shows precise lat/lng, or use a tool like latlong.net on your pin).
  geo: { lat: 28.6950, lng: 77.1810 },

  // Paste the link from Google Business Profile > Share. Leave blank and
  // the "Find us on Google" link falls back to a plain address search,
  // which works but won't carry your reviews/photos directly.
  googleMapsUrl: "https://share.google/v1S4IihhSCKWy47F9",

  // Confirm these against your actual Google Business Profile hours.
  hours: [
    { day: "Monday", opens: "10:00", closes: "19:00" },
    { day: "Tuesday", opens: "10:00", closes: "19:00" },
    { day: "Wednesday", opens: "10:00", closes: "19:00" },
    { day: "Thursday", opens: "10:00", closes: "19:00" },
    { day: "Friday", opens: "10:00", closes: "19:00" },
    { day: "Saturday", opens: "10:00", closes: "19:00" }
  ],

  social: {
    facebook: "https://www.facebook.com/webdigigrow",
    linkedin: "https://www.linkedin.com/company/webdigigrow",
    instagram: "https://www.instagram.com/webdigigrow/",
    twitter: "https://twitter.com/webdigigrow"
  },

  // The 7 services that actually have pages on the site today.
  services: [
    { name: "Website Development", path: "/website-development" },
    { name: "App Development", path: "/app-development" },
    { name: "CRM & Automation Development", path: "/crm-development" },
    { name: "Custom Software Development", path: "/custom-software-development" },
    { name: "AI, ML & Intelligent Automation", path: "/ai-ml-automation" },
    { name: "Branding & Design", path: "/branding-design" },
    { name: "Digital Marketing & SEO", path: "/digital-marketing-seo" }
  ]
};

export function fullAddress() {
  const { street, locality, region, postalCode } = business.address;
  return `${street}, ${locality}, ${region} ${postalCode}`;
}

export function googleMapsLink() {
  if (business.googleMapsUrl) return business.googleMapsUrl;
  const query = encodeURIComponent(`${business.legalName}, ${fullAddress()}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
