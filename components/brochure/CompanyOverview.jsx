import styles from './brochure.module.css';

export const BROCHURE_PDF = '/downloads/webdigigrow-company-overview.pdf';

// logo.jpg has a white background, so it sits in a white rounded badge on the yellow bands
const LOGO = '/brand/webdigigrow-logo.png';

const services = {
  web: {
    num: '01', title: 'Website Development', img: '/assets/img/webdigigrow-service-web-app.jpg',
    desc: 'Fast, SEO-ready business websites and web platforms that turn visitors into enquiries.',
    items: ['Responsive pages for mobile, tablet and desktop', 'Enquiry forms and WhatsApp chat', 'Technical SEO and fast load times', 'Admin panel for content updates'],
    tech: ['Next.js', 'React', 'Node.js', 'Tailwind'],
    ideal: 'startups, clinics, shops and service businesses.'
  },
  mobile: {
    num: '02', title: 'Mobile App Development', img: '/assets/img/webdigigrow-project-web-app.jpg',
    desc: 'Android and iOS apps from one codebase, with secure APIs and store-ready releases.',
    items: ['One codebase for Android and iOS', 'Login, payments and push notifications', 'Screens designed for daily use', 'Play Store and App Store submission'],
    tech: ['React Native', 'Node.js'],
    ideal: 'brands that sell or book through an app.'
  },
  crm: {
    num: '03', title: 'CRM & ERP Development', img: '/assets/img/webdigigrow-service-crm.jpg',
    desc: 'Custom CRM and ERP software shaped around how your team sells, operates and reports.',
    items: ['Lead and deal pipeline', 'Role-based access and audit trails', 'Automated follow-ups and reminders', 'Dashboards and custom reports'],
    tech: ['React', 'Node.js', 'MERN stack'],
    ideal: 'sales teams that have outgrown spreadsheets.'
  },
  custom: {
    num: '04', title: 'Custom Software Development', img: '/assets/img/webdigigrow-service-software.jpg',
    desc: 'Enterprise-grade internal tools, portals and business platforms built for performance and security.',
    items: ['Internal tools and admin panels', 'Client and partner portals', 'Permissions for every user role', 'Integrations with existing systems'],
    tech: ['React', 'Node.js', 'MERN stack'],
    ideal: 'businesses with unique internal workflows.'
  },
  ai: {
    num: '05', title: 'AI & ML Automation', img: '/assets/img/webdigigrow-team-development.png',
    desc: 'AI chatbots, document processing and workflow automation that remove repetitive manual work.',
    items: ['Chatbots for website and WhatsApp', 'Invoice and document extraction', 'Automated follow-ups and weekly reports', 'Smart routing of enquiries'],
    tech: [],
    ideal: 'teams that handle many enquiries, invoices or reports.'
  },
  ecom: {
    num: '06', title: 'E-Commerce Solutions', img: '/assets/img/webdigigrow-hero-slide-4.jpg',
    desc: 'Online stores and retail platforms with secure payments, inventory and order management.',
    items: ['Product catalogue and search', 'Secure checkout and payment gateways', 'Coupons, carts and order tracking', 'Inventory and stock alerts'],
    tech: ['Next.js', 'Node.js', 'Razorpay'],
    ideal: 'shops and brands selling online in India.'
  },
  api: {
    num: '07', title: 'API Integration', img: '/assets/img/webdigigrow-blog-software.jpg',
    desc: 'Connect your website, apps and third-party systems so data flows reliably between them.',
    items: ['Payments, maps and CRM connections', 'Signed webhooks with automatic retries', 'Authentication and rate limiting', 'Monitoring and error alerts'],
    tech: [],
    ideal: 'businesses joining several tools into one flow.'
  },
  seo: {
    num: '08', title: 'SEO Growth Systems', img: '/assets/img/webdigigrow-service-seo.jpg',
    desc: 'Technical SEO, on-page authority and local search visibility, so the right customers find you first.',
    items: ['Keyword and competitor research', 'Technical audits and speed fixes', 'Monthly content plan', 'Google Business and local search'],
    tech: [],
    ideal: 'businesses that want steady organic enquiries.'
  },
  perf: {
    num: '09', title: 'Digital & Performance Marketing', img: '/assets/img/webdigigrow-service-marketing.jpg',
    desc: 'Targeted campaigns engineered for qualified leads, stronger return on ad spend and a bigger share of your market.',
    items: ['Google and Meta ad campaigns', 'Landing pages built to convert', 'Conversion tracking', 'Weekly ROAS reports'],
    tech: [],
    ideal: 'brands ready to scale paid enquiries.'
  },
  social: {
    num: '10', title: 'Social Media Management', img: '/assets/img/webdigigrow-team-marketing.png',
    desc: 'Consistent, on-brand content and community management that keeps your audience engaged month after month.',
    items: ['Monthly content calendar', 'Posts, reels and stories', 'Community replies', 'Monthly performance report'],
    tech: [],
    ideal: 'brands that want a steady, active presence.'
  },
  design: {
    num: '11', title: 'Graphic Designing', img: '/assets/img/webdigigrow-team-creative.png',
    desc: 'Posters, social creatives, presentations and marketing collateral that look sharp on every screen.',
    items: ['Social posts and banners', 'Posters and brochures', 'Presentations and decks', 'Print-ready and digital files'],
    tech: [],
    ideal: 'businesses that need consistent, sharp creatives.'
  },
  brand: {
    num: '12', title: 'Branding & UI/UX Design', img: '/assets/img/webdigigrow-service-brand-strategy.jpg',
    desc: 'Logos, brand identity and user interfaces that give your business a strong, premium presence.',
    items: ['Logo and brand guidelines', 'Colour and type system', 'Website and app interface design', 'Clickable prototypes'],
    tech: [],
    ideal: 'new brands and businesses refreshing their identity.'
  }
};

const shortLabel = {
  web: 'Next.js, React, Node.js', mobile: 'Android and iOS', crm: 'Sales and operations',
  custom: 'Internal tools and portals', ai: 'Chatbots and workflows', ecom: 'Stores and checkout',
  api: 'Connected systems', seo: 'Rankings and local search', perf: 'Ads and lead generation',
  social: 'Content and community', design: 'Posters and creatives', brand: 'Identity and interfaces'
};

const pairs = [['web', 'mobile'], ['crm', 'custom'], ['ai', 'ecom'], ['api', 'seo'], ['perf', 'social'], ['design', 'brand']];
const pairTitles = ['Websites and mobile apps', 'Software that runs your business', 'Automate the work, sell online',
  'Connected systems, higher rankings', 'Campaigns that bring leads', 'Design that makes you memorable'];
const pairKickers = ['Development', 'Business software', 'Automation & commerce', 'Integration & search', 'Marketing', 'Creative'];

const devKeys = ['web', 'mobile', 'crm', 'custom', 'ai', 'ecom', 'api'];
const marketKeys = [['seo', 'var(--coral)'], ['perf', 'var(--coral)'], ['social', 'var(--coral)'], ['design', 'var(--violet)'], ['brand', 'var(--violet)']];

// Yellow header band (logo in a white rounded badge) and yellow footer band
function Band({ section, page }) {
  return (
    <>
      <div className={styles.band}>
        <div className={styles.bandLogo}><img src={LOGO} alt="WebDigiGrow" /></div>
        <div className={styles.bandSec}>{section}</div>
      </div>
      <div className={styles.foot}>
        <span>webdigigrow.com</span>
        <b>{page}</b>
      </div>
    </>
  );
}

function Svc({ s, color }) {
  return (
    <div className={styles.svc} style={{ '--c': color }}>
      <div className={styles.imgWrap}><img className={styles.demo} src={s.img} alt={s.title} /></div>
      <div className={styles.svcHead}>
        <span className={styles.num}>{s.num}</span>
        <h3>{s.title}</h3>
      </div>
      <p className={styles.desc}>{s.desc}</p>
      <div className={styles.k}>What&apos;s included</div>
      <ul>
        {s.items.map((i) => <li key={i}>{i}</li>)}
      </ul>
      {s.tech.length > 0 && (
        <>
          <div className={styles.k}>Built with</div>
          <div className={styles.chips}>{s.tech.map((t) => <span key={t}>{t}</span>)}</div>
        </>
      )}
      <div className={styles.ideal}><b>Ideal for:</b> {s.ideal}</div>
    </div>
  );
}

function Tile({ k }) {
  return (
    <div className={styles.tile}>
      <img src={services[k].img} alt="" />
      <div className={styles.tileText}>
        <b>{services[k].title}</b>
        <small>{shortLabel[k]}</small>
      </div>
    </div>
  );
}

export default function CompanyOverview() {
  return (
    <div className={styles.wrap}>
      <div className={styles.topbar}>
        <a className={styles.back} href="/">&larr; Back to website</a>
        <a className={styles.download} href={BROCHURE_PDF} download>Download PDF</a>
      </div>

      {/* 1. COVER */}
      <section className={`${styles.sheet} ${styles.cover}`}>
        <div className={styles.coverGlow} />
        <svg className={styles.coverChart} viewBox="0 0 800 1123" aria-hidden="true">
          <polyline points="0,900 120,840 230,860 340,760 450,700 560,600 670,520 800,380" fill="none" stroke="#F9B20B" strokeWidth="3" opacity="0.35" />
          <polyline points="0,980 150,930 260,950 380,850 500,800 620,700 800,560" fill="none" stroke="#7FA0FF" strokeWidth="2" opacity="0.3" />
          {[[120, 840], [340, 760], [560, 600], [800, 380]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="7" fill="#F9B20B" opacity="0.5" />
          ))}
        </svg>
        <div className={styles.coverTop}>
          <div className={styles.logoCard}><img src={LOGO} alt="WebDigiGrow logo" /></div>
          <span className={styles.edition}>Company Profile 2026</span>
          <h1>Company<span>Overview</span></h1>
          <p className={styles.tag}>Build Fast. Grow Smart.</p>
          <p className={styles.sub}>A website and app development company serving Delhi NCR. We build websites, apps, CRM systems and the SEO and marketing that bring customers to them.</p>
          <div className={styles.pills}>
            <span>SEO</span><span>Web &amp; Apps</span><span>CRM</span><span>Automation</span><span>Marketing</span><span>Branding</span>
          </div>
        </div>
        <div className={styles.coverFrame}>
          <img src="/assets/img/webdigigrow-hero-slide-1.jpg" alt="Digital growth systems illustration" />
        </div>
        <div className={styles.coverBar}>
          <div><small>Website</small><b>webdigigrow.com</b><span>Web, apps, CRM and marketing</span></div>
          <div><small>Serving</small><b>Delhi NCR</b><span>and clients across India</span></div>
          <div><small>Edition</small><b>2026</b><span>Company profile</span></div>
        </div>
      </section>

      {/* 2. ABOUT */}
      <section className={styles.sheet}>
        <Band section="About us" page="02" />
        <div className={styles.body}>
          <div className={styles.eyebrow}>Who we are</div>
          <h1>A growth partner, not just a web vendor</h1>
          <p className={styles.lead}>WebDigiGrow is a website and mobile app development company serving Delhi NCR and businesses across India. For over four years we have helped startups, local businesses and growing brands build fast websites, useful apps and the systems behind them.</p>
          <p className={styles.para}>From the first line of code to the first qualified lead, engineering, marketing and design work under one roof. You get one team, one plan and numbers you can track.</p>
          <div className={styles.stats}>
            <div style={{ '--c': 'var(--coral)' }}><b>4+</b><span>Years building for clients</span></div>
            <div style={{ '--c': 'var(--teal)' }}><b>7</b><span>Services under one roof</span></div>
            <div style={{ '--c': 'var(--violet)' }}><b>100%</b><span>Code &amp; domain ownership</span></div>
          </div>
          <img className={styles.fig} src="/assets/img/webdigigrow-about-main.jpg" alt="Digital systems illustration" />
          <div className={styles.pillars}>
            <div style={{ '--c': 'var(--teal)' }}><h3>Strategy first</h3><p>Every build starts with your goals, your customers and the numbers you want to move.</p></div>
            <div style={{ '--c': 'var(--indigo)' }}><h3>Built to scale</h3><p>Modern stacks such as Next.js, React and Node.js, so your product grows with the business.</p></div>
            <div style={{ '--c': 'var(--coral)' }}><h3>Support after launch</h3><p>Updates, fixes and a team that picks up the phone long after go-live.</p></div>
          </div>
          <div className={styles.quote}>
            <span>&ldquo;</span>
            We do not just build websites. We build growth engines that bring customers back.
          </div>
        </div>
      </section>

      {/* 3. SERVICES AT A GLANCE */}
      <section className={styles.sheet}>
        <Band section="Services at a glance" page="03" />
        <div className={styles.body}>
          <div className={styles.eyebrow}>What we do</div>
          <h2>Twelve services, one accountable team</h2>
          <div className={styles.group} style={{ '--c': 'var(--teal)' }}><h3>Development</h3><span>7 services</span></div>
          <div className={styles.grid4}>
            {devKeys.map((k) => <Tile key={k} k={k} />)}
            <div className={`${styles.tile} ${styles.tileCta}`}>
              <b>Not sure which one you need?</b>
              <small>Book a free consultation and we will suggest the right route.</small>
            </div>
          </div>
          <div className={styles.group} style={{ '--c': 'var(--coral)' }}><h3>Marketing &amp; design</h3><span>5 services</span></div>
          <div className={styles.grid3}>
            {marketKeys.map(([k, c]) => (
              <div className={styles.tile} key={k} style={{ '--c': c }}>
                <img src={services[k].img} alt="" />
                <div className={styles.tileText}>
                  <b style={{ color: c }}>{services[k].title}</b>
                  <small>{shortLabel[k]}</small>
                </div>
              </div>
            ))}
            <div className={`${styles.tile} ${styles.tileCta}`}>
              <b>Free 30-minute consultation</b>
              <small>Tell us your goal and we will map the right services for it.</small>
            </div>
          </div>
          <div className={styles.ctaBar}><b>Ready to grow? Let&apos;s plan your next step.</b><span>webdigigrow.com</span></div>
        </div>
      </section>

      {/* 4-9. SERVICE PAGES, TWO PER PAGE */}
      {pairs.map(([a, b], i) => (
        <section className={styles.sheet} key={a}>
          <Band section={pairKickers[i]} page={String(4 + i).padStart(2, '0')} />
          <div className={styles.body}>
            <div className={styles.eyebrow}>Services {services[a].num} &ndash; {services[b].num}</div>
            <h2>{pairTitles[i]}</h2>
            <div className={styles.cols2}>
              <Svc s={services[a]} color="var(--teal)" />
              <Svc s={services[b]} color="var(--violet)" />
            </div>
            <div className={styles.ctaBar}><b>Ready to start a project?</b><span>webdigigrow.com</span></div>
          </div>
        </section>
      ))}

      {/* 10. WHY */}
      <section className={styles.sheet}>
        <Band section="Our edge" page="10" />
        <div className={styles.body}>
          <div className={styles.eyebrow}>Why partner with us</div>
          <h2>A clear process, honest pricing and support that lasts</h2>
          <img className={styles.fig} src="/assets/img/webdigigrow-why-choose.jpg" alt="Digital growth process illustration" />
          <div className={styles.reasons}>
            <div className={styles.reason} style={{ '--c': 'var(--coral)' }}><div className={styles.k01}>01</div><h3>Transparent pricing</h3><p>Clear quotes with no hidden costs. You know exactly what you pay for before work starts.</p></div>
            <div className={styles.reason} style={{ '--c': 'var(--teal)' }}><div className={styles.k01}>02</div><h3>Modern, scalable technology</h3><p>Built on today&apos;s best stacks, so your product can handle more customers and more features.</p></div>
            <div className={styles.reason} style={{ '--c': 'var(--indigo)' }}><div className={styles.k01}>03</div><h3>Dedicated post-launch support</h3><p>Maintenance, updates and a team that picks up the phone after your project goes live.</p></div>
            <div className={`${styles.reason} ${styles.reasonLight}`} style={{ '--c': 'var(--amber)' }}><div className={styles.k01}>04</div><h3>Fast, agile delivery</h3><p>Short sprints, quick turnarounds and regular progress updates, so you are never left guessing.</p></div>
          </div>
          <div className={styles.promise}>Our promise: <b>one accountable team</b> from the first meeting to the first qualified lead.</div>
        </div>
      </section>

      {/* 11. CONTACT / LAST PAGE */}
      <section className={`${styles.sheet} ${styles.closing}`}>
        <div className={styles.coverGlow} />
        <Band section="Next steps" page="11" />
        <div className={styles.closeBody}>
          <div className={styles.closeTop}>
            <span className={styles.edition}>Let&apos;s talk</span>
            <h2>Let&apos;s grow your business together</h2>
            <p>Share your goals with us and we will suggest the right website, app, CRM or marketing plan for your business.</p>
          </div>
          <div className={styles.closeFrame}>
            <img src="/assets/img/webdigigrow-service-seo.jpg" alt="SEO and growth illustration" />
          </div>
          <div className={styles.contactGrid}>
            <div><b>Website</b><span>webdigigrow.com</span></div>
            <div><b>Email</b><span>info@webdigigrow.com</span><span>webdigigrowsol@gmail.com</span></div>
            <div><b>Phone / WhatsApp</b><span>+91 73037 63053</span><span>Delhi NCR &amp; all of India</span></div>
          </div>
          <div className={styles.closeCta}>
            <strong>Book a free consultation today</strong>
            <span>webdigigrow.com</span>
          </div>
        </div>
      </section>
    </div>
  );
}
