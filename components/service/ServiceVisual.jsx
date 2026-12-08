import Icon from "@/components/ui/Icon";

// Animated illustrations for the top of each service page. They are purely
// decorative (aria-hidden) and animate with CSS only. Each one shows the
// service doing its job, so every page opens with its own picture.

// Website: a page that builds itself from wireframe to finished design,
// with a matching phone view and a cursor tapping "Call now".
function WebVisual() {
  return (
    <div className="sv sv-web">
      <div className="sv-web__code">
        {[78, 52, 64, 40, 70, 46].map((w, i) => (
          <span key={i} style={{ "--w": `${w}%`, "--i": i }} />
        ))}
      </div>
      <div className="sv-win sv-web__browser">
        <div className="sv-win__bar">
          <i />
          <i />
          <i />
          <span className="sv-win__url">
            <Icon name="lock" size={11} /> yourbusiness.in
          </span>
        </div>
        <div className="sv-web__page">
          <div className="sv-web__nav">
            <span className="sv-block sv-web__logo" style={{ "--d": 0 }} />
            <span className="sv-block sv-web__links" style={{ "--d": 1 }} />
            <span className="sv-block sv-web__cta" style={{ "--d": 2 }}>
              Call now
            </span>
          </div>
          <div className="sv-block sv-web__hero" style={{ "--d": 3 }}>
            <span />
            <span />
            <span />
          </div>
          <div className="sv-web__cards">
            {[0, 1, 2].map((i) => (
              <span key={i} className="sv-block sv-web__card" style={{ "--d": 4 + i }}>
                <i />
              </span>
            ))}
          </div>
        </div>
        <span className="sv-web__cursor">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M4 2l16 9-7 2-3 7z" fill="#0f1f44" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="sv-web__mobile">
        <span className="sv-block" style={{ "--d": 3 }} />
        <span className="sv-block" style={{ "--d": 4 }} />
        <span className="sv-block" style={{ "--d": 5 }} />
        <span className="sv-web__mbtn">Call now</span>
      </div>
      <span className="sv-chip sv-chip--a">
        <span className="lp-icon lp-icon--blue lp-icon--sm">
          <Icon name="smartphone" size={16} />
        </span>
        <span>
          <strong>Mobile-first</strong>
          <small>Looks right on every phone</small>
        </span>
      </span>
      <span className="sv-chip sv-chip--b">
        <span className="lp-icon lp-icon--green lp-icon--sm">
          <Icon name="message" size={16} />
        </span>
        <span>
          <strong>New enquiry</strong>
          <small>From your contact page</small>
        </span>
      </span>
    </div>
  );
}

// App: three phones showing sign-in, the home screen and live order tracking.
function AppVisual() {
  return (
    <div className="sv sv-app">
      <div className="sv-phone sv-app__phone sv-app__phone--left">
        <div className="sv-phone__screen sv-app__login">
          <span className="sv-app__mark" />
          <strong>Welcome back</strong>
          <span className="sv-app__field" />
          <span className="sv-app__field" />
          <span className="sv-app__go">Sign in with OTP</span>
        </div>
      </div>
      <div className="sv-phone sv-app__phone sv-app__phone--right">
        <div className="sv-phone__screen sv-app__track">
          <div className="sv-app__map">
            <svg viewBox="0 0 100 80" preserveAspectRatio="none">
              <path d="M12 66 C 30 60, 26 30, 50 34 S 78 18, 88 12" />
            </svg>
            <span className="sv-app__rider" />
            <span className="sv-app__dest" />
          </div>
          <strong>Out for delivery</strong>
          <ol className="sv-app__steps">
            <li>Placed</li>
            <li>Packed</li>
            <li>On the way</li>
          </ol>
        </div>
      </div>
      <div className="sv-phone sv-app__phone sv-app__phone--main">
        <span className="sv-phone__notch" />
        <div className="sv-phone__screen sv-app__home">
          <div className="sv-app__head">
            <small>Good evening</small>
            <strong>What would you like?</strong>
            <span className="sv-app__search">
              <Icon name="search" size={11} /> Search
            </span>
          </div>
          <div className="sv-app__tiles">
            {["cart", "calendar", "truck", "star"].map((n, i) => (
              <span key={n} style={{ "--i": i }}>
                <Icon name={n} size={14} />
              </span>
            ))}
          </div>
          <div className="sv-app__card">
            <span className="sv-app__thumb" />
            <span className="sv-app__lines">
              <i />
              <i />
            </span>
            <span className="sv-app__add">+</span>
          </div>
          <div className="sv-app__card" style={{ "--i": 1 }}>
            <span className="sv-app__thumb sv-app__thumb--b" />
            <span className="sv-app__lines">
              <i />
              <i />
            </span>
            <span className="sv-app__add">+</span>
          </div>
          <div className="sv-app__tabbar">
            <i className="is-on" />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <span className="sv-app__notify">
        <span className="lp-icon lp-icon--green lp-icon--sm">
          <Icon name="check" size={15} />
        </span>
        <span>
          <strong>Order confirmed</strong>
          <small>Push notification · now</small>
        </span>
      </span>
      <span className="sv-chip sv-chip--a">
        <span className="lp-icon lp-icon--green lp-icon--sm">
          <Icon name="rocket" size={16} />
        </span>
        <span>
          <strong>Play Store &amp; App Store</strong>
          <small>We handle the launch</small>
        </span>
      </span>
    </div>
  );
}

const crmCols = [
  { name: "New", tone: "blue", cards: 2 },
  { name: "Contacted", tone: "orange", cards: 2 },
  { name: "Proposal", tone: "violet", cards: 1 },
  { name: "Won", tone: "green", cards: 1 }
];

// CRM: a pipeline board with a lead moving from "New" all the way to "Won".
function CrmVisual() {
  return (
    <div className="sv sv-crm">
      <div className="sv-win sv-crm__board">
        <div className="sv-win__bar">
          <i />
          <i />
          <i />
          <span className="sv-win__title">Sales pipeline</span>
        </div>
        <div className="sv-crm__tools">
          <span className="sv-crm__search">
            <Icon name="search" size={11} /> Search leads
          </span>
          <span className="sv-crm__team">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="sv-crm__cols">
          {crmCols.map((c) => (
            <div key={c.name} className={`sv-crm__col sv-crm__col--${c.tone}`}>
              <span className="sv-crm__colhead">
                <i />
                {c.name}
              </span>
              {Array.from({ length: c.cards }).map((_, j) => (
                <span key={j} className="sv-crm__card">
                  <i />
                  <b />
                  <b />
                </span>
              ))}
            </div>
          ))}
          <span className="sv-crm__mover">
            <span className="sv-crm__card sv-crm__card--live">
              <i />
              <strong>Website enquiry</strong>
              <small>Follow up today</small>
            </span>
          </span>
        </div>
      </div>
      <span className="sv-chip sv-chip--a">
        <span className="lp-icon lp-icon--green lp-icon--sm">
          <Icon name="whatsapp" size={16} />
        </span>
        <span>
          <strong>Follow-up sent</strong>
          <small>WhatsApp reminder, automatic</small>
        </span>
      </span>
      <span className="sv-chip sv-chip--b">
        <span className="lp-icon lp-icon--violet lp-icon--sm">
          <Icon name="calendar" size={16} />
        </span>
        <span>
          <strong>Call back at 4 pm</strong>
          <small>Assigned to your sales team</small>
        </span>
      </span>
    </div>
  );
}

// Custom software: a business dashboard with a chart drawing itself,
// tiles and a table of records.
function SoftwareVisual() {
  return (
    <div className="sv sv-soft">
      <div className="sv-win sv-soft__app">
        <aside className="sv-soft__side">
          <span className="sv-soft__brand" />
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} className={i === 1 ? "is-on" : undefined} />
          ))}
        </aside>
        <div className="sv-soft__main">
          <div className="sv-soft__top">
            <strong>Operations</strong>
            <span className="sv-soft__sync">
              <Icon name="activity" size={11} /> Live
            </span>
          </div>
          <div className="sv-soft__tiles">
            {[
              ["fileText", "Invoices"],
              ["truck", "Dispatch"],
              ["users", "Customers"]
            ].map(([ic, label], i) => (
              <span key={label} className={`sv-soft__tile sv-soft__tile--${i}`}>
                <Icon name={ic} size={13} />
                <small>{label}</small>
                <b />
              </span>
            ))}
          </div>
          <div className="sv-soft__charts">
            <div className="sv-soft__chart">
              <svg viewBox="0 0 200 80" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="sv-soft-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#20c997" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#20c997" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="sv-soft__area" d="M0 62 L25 54 L50 58 L75 40 L100 44 L125 28 L150 32 L175 16 L200 12 L200 80 L0 80 Z" />
                <path className="sv-soft__line" pathLength="100" d="M0 62 L25 54 L50 58 L75 40 L100 44 L125 28 L150 32 L175 16 L200 12" />
              </svg>
            </div>
            <div className="sv-soft__donut" />
          </div>
          <ul className="sv-soft__table">
            {[
              ["Paid", "green"],
              ["Pending", "orange"],
              ["Sent", "blue"]
            ].map(([s, t], i) => (
              <li key={s} style={{ "--i": i }}>
                <i />
                <b />
                <em className={`sv-pill sv-pill--${t}`}>{s}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span className="sv-chip sv-chip--a">
        <span className="lp-icon lp-icon--teal lp-icon--sm sv-spin">
          <Icon name="layers" size={16} />
        </span>
        <span>
          <strong>Synced with your tools</strong>
          <small>Accounts, WhatsApp, email</small>
        </span>
      </span>
      <span className="sv-chip sv-chip--b">
        <span className="lp-icon lp-icon--violet lp-icon--sm">
          <Icon name="lock" size={16} />
        </span>
        <span>
          <strong>Role-based access</strong>
          <small>Owner · Manager · Staff</small>
        </span>
      </span>
    </div>
  );
}

// AI: a chat assistant answering a customer, and the automation it triggers.
function AiVisual() {
  return (
    <div className="sv sv-ai">
      <div className="sv-win sv-ai__chat">
        <div className="sv-ai__head">
          <span className="sv-ai__bot">
            <Icon name="cpu" size={16} />
          </span>
          <span>
            <strong>Assistant</strong>
            <small>
              <i /> Online, replies instantly
            </small>
          </span>
        </div>
        <div className="sv-ai__msgs">
          <p className="sv-msg sv-msg--me sv-msg--0">Can I book an appointment for Saturday?</p>
          <p className="sv-msg sv-msg--bot sv-msg--1">
            <span className="sv-msg__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="sv-msg__text">Yes! 11 am and 3 pm are free. Shall I book 11 am for you?</span>
          </p>
          <p className="sv-msg sv-msg--me sv-msg--2">11 am please</p>
          <p className="sv-msg sv-msg--bot sv-msg--3">Done. Your confirmation is on WhatsApp.</p>
        </div>
      </div>
      <ol className="sv-ai__flow">
        {[
          ["message", "Enquiry captured", "pink"],
          ["layers", "CRM updated", "violet"],
          ["send", "Team notified", "blue"]
        ].map(([ic, label, tone], i) => (
          <li key={label} style={{ "--i": i }}>
            <span className={`lp-icon lp-icon--${tone} lp-icon--sm`}>
              <Icon name={ic} size={15} />
            </span>
            {label}
          </li>
        ))}
      </ol>
      <span className="sv-chip sv-chip--a">
        <span className="lp-icon lp-icon--pink lp-icon--sm">
          <Icon name="zap" size={16} />
        </span>
        <span>
          <strong>Works 24×7</strong>
          <small>Even when your office is closed</small>
        </span>
      </span>
    </div>
  );
}

const results = [
  { you: true, slot: 3 },
  { slot: 0 },
  { slot: 1 },
  { slot: 2 }
];

// SEO: a search for a local service, where "your business" climbs to the top.
function SeoVisual() {
  return (
    <div className="sv sv-seo">
      <div className="sv-win sv-seo__serp">
        <div className="sv-seo__bar">
          <Icon name="search" size={15} />
          <span className="sv-seo__query">best clinic near me</span>
        </div>
        <div className="sv-seo__tabs">
          <span className="is-on">All</span>
          <span>Maps</span>
          <span>Images</span>
        </div>
        <div className="sv-seo__list">
          {results.map((r, i) => (
            <div key={i} className={`sv-seo__item sv-seo__item--${i}${r.you ? " sv-seo__item--you" : ""}`}>
              <span className="sv-seo__fav" />
              <span className="sv-seo__lines">
                {r.you ? (
                  <>
                    <strong>Your Business · Book an appointment</strong>
                    <small>yourbusiness.in</small>
                  </>
                ) : (
                  <>
                    <b />
                    <b />
                  </>
                )}
                <i />
              </span>
              {r.you ? <span className="sv-seo__badge">#1</span> : null}
            </div>
          ))}
        </div>
      </div>
      <div className="sv-seo__map">
        <span className="sv-seo__pin sv-seo__pin--you">
          <Icon name="mapPin" size={16} />
        </span>
        <span className="sv-seo__pin" style={{ "--x": "22%", "--y": "62%" }} />
        <span className="sv-seo__pin" style={{ "--x": "74%", "--y": "70%" }} />
        <span className="sv-seo__mapcard">
          <strong>Your Business</strong>
          <span className="stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <Icon key={i} name="star" size={10} />
            ))}
          </span>
          <small>Open now · Call</small>
        </span>
      </div>
      <span className="sv-chip sv-chip--a">
        <span className="lp-icon lp-icon--orange lp-icon--sm">
          <Icon name="trendingUp" size={16} />
        </span>
        <span>
          <strong>More calls from Google</strong>
          <small>Search &amp; Google Maps</small>
        </span>
      </span>
    </div>
  );
}

const swatches = ["#0b57d0", "#12a4a0", "#fbbc04", "#d6336c", "#0f1f44"];

// Branding: a logo mark assembling itself, its palette, type and a business card.
function BrandVisual() {
  return (
    <div className="sv sv-brand">
      <div className="sv-win sv-brand__board">
        <div className="sv-win__bar">
          <i />
          <i />
          <i />
          <span className="sv-win__title">Brand identity</span>
        </div>
        <div className="sv-brand__body">
          <div className="sv-brand__logo">
            <span className="sv-brand__mark">
              <i className="sv-shape sv-shape--circle" />
              <i className="sv-shape sv-shape--square" />
              <i className="sv-shape sv-shape--tri" />
            </span>
            <span className="sv-brand__word">
              <strong>Your Brand</strong>
              <small>Tagline goes here</small>
            </span>
          </div>
          <div className="sv-brand__palette">
            {swatches.map((c, i) => (
              <span key={c} style={{ "--sw": c, "--i": i }}>
                <small>{c}</small>
              </span>
            ))}
          </div>
          <div className="sv-brand__type">
            <span className="sv-brand__aa">Aa</span>
            <span className="sv-brand__spec">
              <strong>Heading font</strong>
              <b />
              <b />
            </span>
          </div>
        </div>
      </div>
      <div className="sv-brand__card">
        <span className="sv-brand__cardmark">
          <i className="sv-shape sv-shape--circle" />
          <i className="sv-shape sv-shape--square" />
          <i className="sv-shape sv-shape--tri" />
        </span>
        <b />
        <b />
      </div>
      <span className="sv-chip sv-chip--a">
        <span className="lp-icon lp-icon--amber lp-icon--sm">
          <Icon name="penTool" size={16} />
        </span>
        <span>
          <strong>Original concepts</strong>
          <small>Made for your business</small>
        </span>
      </span>
      <span className="sv-chip sv-chip--b">
        <span className="lp-icon lp-icon--pink lp-icon--sm">
          <Icon name="bookOpen" size={16} />
        </span>
        <span>
          <strong>Brand guide</strong>
          <small>Colours, fonts, usage</small>
        </span>
      </span>
    </div>
  );
}

const visuals = {
  web: WebVisual,
  app: AppVisual,
  crm: CrmVisual,
  software: SoftwareVisual,
  ai: AiVisual,
  seo: SeoVisual,
  brand: BrandVisual
};

export default function ServiceVisual({ kind }) {
  const Visual = visuals[kind] || WebVisual;
  return (
    <div className="sv-stage" aria-hidden="true">
      <Visual />
    </div>
  );
}
