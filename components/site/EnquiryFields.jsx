import Icon from "@/components/ui/Icon";

export const SERVICE_OPTIONS = [
  "Website Development",
  "E-commerce Website",
  "Mobile App",
  "Website + Mobile App",
  "CRM / Custom Software",
  "SEO & Digital Marketing",
  "Something else"
];

export const BUDGET_OPTIONS = ["Not sure yet", "Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "Above ₹2,00,000"];

// The fields shared by every enquiry form; wrap them in <EnquiryForm>.
// `idPrefix` keeps label/input ids unique when two forms are on one page.
export default function EnquiryFields({ idPrefix, budget = true, submitLabel = "Get My Free Quote" }) {
  const id = (name) => `${idPrefix}-${name}`;
  return (
    <>
      <div className="form-grid">
        <div className="field">
          <label htmlFor={id("name")}>Your name *</label>
          <input id={id("name")} type="text" name="name" autoComplete="name" required minLength={2} placeholder="Full name" />
        </div>
        <div className="field">
          <label htmlFor={id("phone")}>Phone / WhatsApp *</label>
          <input id={id("phone")} type="tel" name="phone" autoComplete="tel" inputMode="tel" required placeholder="10-digit mobile number" />
        </div>
        <div className="field">
          <label htmlFor={id("service")}>What do you need?</label>
          <select id={id("service")} name="service" defaultValue="">
            <option value="">Choose a service</option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        {budget ? (
          <div className="field">
            <label htmlFor={id("budget")}>Budget</label>
            <select id={id("budget")} name="budget" defaultValue="">
              <option value="">Select a range</option>
              {BUDGET_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        ) : (
          <div className="field">
            <label htmlFor={id("email")}>Email (optional)</label>
            <input id={id("email")} type="email" name="email" autoComplete="email" placeholder="you@company.com" />
          </div>
        )}
        {budget ? (
          <div className="field field--full">
            <label htmlFor={id("email")}>Email (optional)</label>
            <input id={id("email")} type="email" name="email" autoComplete="email" placeholder="you@company.com" />
          </div>
        ) : null}
        <div className="field field--full">
          <label htmlFor={id("message")}>Tell us about your project</label>
          <textarea id={id("message")} name="message" placeholder="e.g. A website for my clinic with online appointment booking" />
        </div>
      </div>
      <button type="submit" className="btn btn--primary btn--block" style={{ marginTop: 18 }}>
        {submitLabel} <Icon name="arrowRight" size={18} className="btn__arrow" />
      </button>
      <p className="form-note">
        <Icon name="shield" size={16} /> No spam. We reply within working hours, usually the same day.
      </p>
    </>
  );
}
