// Cover scenes for website and web development articles.

import * as art from '../home-art/illustrations.mjs';
import { dashPhone, sitePhone, webPost } from './kit.mjs';
import * as L from './layouts.mjs';
import { app, chat, code, dash, doc, flow, iconArt, report, site, siteMobile } from './screens.mjs';

const wa = ['b:whatsapp', 'WhatsApp', 'green'];

export const webCovers = {
  'clinic-website-development': webPost('blue', {
    url: 'yourclinic.in', brand: ['tooth', 'Your Clinic'], links: ['Home', 'Treatments', 'Doctors', 'Contact'],
    cta: ['calendar-check', 'Book appointment'], pill: ['Open today · 10 am – 8 pm'],
    h1: 'Gentle dental care for the whole family', mh: 'Gentle dental care for your family',
    p: 'Check-ups, cleaning, braces and implants in a calm, modern clinic. Book online in under a minute.',
    btns: [['calendar-check', 'Book a visit'], wa], trust: [['stars', '4.9 rating'], ['shield-alt', 'Sterilised tools']],
    art: art.clinicArt(), artNote: ['clock', 'Next free slot', 'Today, 5:30 pm'],
    cards: [['tooth', 'blue', 'Check-up', 'Every 6 months'], ['smile', 'green', 'Braces', 'Straighter smiles'], ['x-ray', 'orange', 'Digital X-ray', 'Results in minutes'], ['star', 'violet', 'Implants', 'Long-lasting care']]
  }, [['calendar-check', 'green', 'New appointment', 'Booked online', 'bl']]),

  'real-estate-website-development': webPost('violet', {
    url: 'yourrealty.in', brand: ['building', 'Your Realty'], links: ['Buy', 'Rent', 'Projects', 'Contact'],
    cta: ['calendar-check', 'Book site visit'], pill: ['RERA registered projects', 'violet'],
    h1: 'Find your next home in Noida & Gurugram', mh: 'Find your next home',
    p: 'Verified flats, villas and plots with photos, floor plans and location maps. Schedule a visit in two taps.',
    btns: [['search', 'Browse homes'], wa], trust: [['stars', '4.8 rating'], ['check-circle', 'Verified listings']],
    art: art.industryArt.realEstate(), artNote: ['map-marker-alt', 'New launch', 'Sector 150, Noida', 'violet'],
    cards: [['home', 'violet', '2 & 3 BHK', 'Ready to move'], ['city', 'blue', 'New projects', 'Floor plans'], ['map-marked-alt', 'green', 'Location map', 'Schools & metro'], ['key', 'orange', 'Rentals', 'Owner verified']]
  }, [['user-plus', 'violet', 'New buyer enquiry', '3 BHK · from website', 'bl']]),

  'school-coaching-website-development': webPost('orange', {
    url: 'youracademy.in', brand: ['graduation-cap', 'Your Academy'], links: ['Courses', 'Results', 'Faculty', 'Contact'],
    cta: ['file-signature', 'Apply now'], pill: ['Admissions open 2027', 'orange'],
    h1: 'Coaching that turns effort into results', mh: 'Admissions open for 2027',
    p: 'Small batches, experienced teachers and weekly tests for classes 9 to 12, JEE and NEET.',
    btns: [['file-signature', 'Apply online'], wa], trust: [['stars', '4.9 rating'], ['users', 'Small batches']],
    art: art.industryArt.school(), artNote: ['calendar-alt', 'Free demo class', 'Saturday, 11 am', 'orange'],
    cards: [['book-open', 'orange', 'Class 9–12', 'All boards'], ['atom', 'blue', 'JEE & NEET', 'Test series'], ['chalkboard-teacher', 'green', 'Faculty', 'Expert teachers'], ['trophy', 'violet', 'Results', 'Toppers list']]
  }, [['user-graduate', 'orange', 'New admission enquiry', 'Class 11 · NEET', 'bl']]),

  'restaurant-website-online-ordering': sitePhone('red', {
    url: 'yourkitchen.in', brand: ['utensils', 'Your Kitchen'], links: ['Menu', 'Order', 'Reserve', 'Contact'],
    cta: ['shopping-bag', 'Order online'], pill: ['Open now · delivery in 30 min'],
    h1: 'Fresh North Indian food, delivered hot', mh: 'Fresh food, delivered hot',
    p: 'Order straight from our website with no commission, or reserve a table for tonight.',
    btns: [['shopping-bag', 'Order now'], ['calendar-check', 'Reserve a table', 'orange']], trust: [['stars', '4.7 rating'], ['motorcycle', 'Free delivery nearby']],
    art: art.thaliArt(), artNote: ['fire', 'Today’s special', 'Veg thali', 'orange'],
    cards: [['pepper-hot', 'red', 'Starters', 'Tandoori & chaat'], ['utensils', 'orange', 'Main course', 'Curries & breads'], ['ice-cream', 'violet', 'Desserts', 'Kulfi & more'], ['glass-whiskey', 'blue', 'Drinks', 'Lassi & shakes']]
  }, app({ t: 'red', brand: ['utensils', 'Your Kitchen', 'shopping-bag'], search: 'Search dishes…', banner: { art: art.thaliArt(), pill: ['Today’s special', 'amber'], title: 'North Indian thali' }, tabs: ['All', 'Popular', 'Veg'],
    items: [[{ art: art.samosaArt() }, 'red', 'Samosa platter', 'stars', 'fa:plus'], [{ art: art.bowlArt() }, 'red', 'Paneer bowl', 'stars', 'fa:plus']], cta: ['shopping-bag', 'View cart · 2 items'] }),
  [['check-circle', 'green', 'Order received', 'Paid with UPI', 'bl']]),

  'manufacturer-exporter-website': webPost('teal', {
    url: 'yourindustries.com', brand: ['industry', 'Your Industries'], links: ['Products', 'Capabilities', 'Export', 'Contact'],
    cta: ['file-alt', 'Request a quote'], pill: ['ISO 9001 certified unit', 'teal'],
    h1: 'Precision metal parts for buyers worldwide', mh: 'Precision parts for buyers worldwide',
    p: 'Product catalogue, technical specs and certifications in one place, with a quick quote form for bulk buyers.',
    btns: [['download', 'Download catalogue'], ['file-alt', 'Get a quote', 'orange']], trust: [['globe', 'Exports to 18 countries'], ['certificate', 'ISO certified']],
    art: art.industryArt.manufacturing(), artNote: ['ship', 'Export ready', 'FOB & CIF quotes', 'teal'],
    cards: [['cogs', 'teal', 'Products', '120+ parts'], ['ruler-combined', 'blue', 'Specs', 'Drawings & PDFs'], ['certificate', 'green', 'Certificates', 'ISO & test reports'], ['globe-asia', 'orange', 'Export', 'Global shipping']]
  }, [['envelope-open-text', 'teal', 'RFQ from Germany', '5,000 units · via website', 'bl']]),

  'multilingual-website-hindi-english': () => L.web('orange',
    site({ t: 'orange', url: 'yourstore.in', brand: ['store', 'Your Store'], links: ['Home', 'Products', 'हिंदी', 'Contact'],
      cta: ['language', 'हिंदी / English'], pill: ['Delivery across Delhi NCR', 'orange'],
      h1: 'Quality kitchen appliances at your door', p: 'Browse in English or Hindi. Same products, same prices, in the language you are comfortable with.',
      btns: [['shopping-bag', 'Shop now'], wa], trust: [['stars', '4.8 rating'], ['truck', 'Free delivery']],
      art: art.rackArt(), cards: [['blender', 'orange', 'Mixers', '12 models'], ['fire', 'red', 'Cooktops', 'Gas & induction'], ['tint', 'blue', 'Purifiers', 'RO & UV'], ['tools', 'green', 'Service', 'At home']] }),
    siteMobile({ t: 'orange', brand: ['store', 'आपकी दुकान'], pill: ['पूरे दिल्ली NCR में डिलीवरी', 'orange'], h1: 'अच्छे किचन उपकरण, सीधे आपके घर', art: art.rackArt(),
      btns: [['shopping-bag', 'अभी खरीदें'], ['b:whatsapp', 'व्हाट्सऐप करें', 'green']], cards: [['blender', 'orange', 'मिक्सर'], ['fire', 'red', 'कुकटॉप'], ['tint', 'blue', 'प्यूरीफायर'], ['tools', 'green', 'सर्विस']] }),
    [['language', 'orange', 'हिंदी + English', 'One website, two languages', 'bl']]),

  'pages-for-business-website': () => L.win('blue', flow({ t: 'blue', title: 'Your website’s pages', sub: 'yourbusiness.in · sitemap', nodes: [
    [415, 10, 'home', 'blue', 'Home', 'What you do, call button'],
    [20, 180, 'th-large', 'violet', 'Services', 'One page per service'],
    [415, 180, 'info-circle', 'green', 'About', 'Who you are, why trust you'],
    [810, 180, 'phone', 'orange', 'Contact', 'Call, WhatsApp, form, map'],
    [20, 350, 'question-circle', 'teal', 'FAQ', 'Answers before they ask'],
    [415, 350, 'star', 'amber', 'Reviews', 'What customers say'],
    [810, 350, 'pen-nib', 'pink', 'Blog', 'Guides that bring visitors']
  ], links: [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 6]] }),
  [['sitemap', 'blue', '7 key pages', 'Every business needs', 'bl']], { h: 600 }),

  'homepage-content-guide': webPost('green', {
    url: 'yourinteriors.in', brand: ['couch', 'Your Interiors'], links: ['Services', 'Gallery', 'Process', 'Contact'],
    cta: ['phone', 'Call now'], pill: ['Free home visit in Delhi NCR'],
    h1: 'Modular kitchens and interiors, done in 45 days', mh: 'Interiors done in 45 days',
    p: 'Design, materials and installation by one team, with a fixed quote and a clear timeline.',
    btns: [['calendar-check', 'Book free visit'], wa], trust: [['stars', '4.9 · 120 reviews'], ['shield-alt', '10-year warranty']],
    art: art.industryArt.retail(), cards: [['utensils', 'green', 'Kitchens', 'Modular designs'], ['bed', 'blue', 'Bedrooms', 'Wardrobes'], ['couch', 'orange', 'Living rooms', 'TV units'], ['paint-roller', 'violet', 'Renovation', 'Full homes']]
  }, [['heading', 'green', 'Clear headline', 'Says what you do', 'tr'], ['mouse-pointer', 'blue', 'One clear action', 'Call or book', 'bl']]),

  'website-development-company-delhi': () => L.docWin('blue', doc({ t: 'blue', url: 'project.yourbusiness.in', icon: 'project-diagram', title: 'Your website project', sub: 'Plan agreed · launch in 4 weeks',
    items: [['Discovery call and written scope', 'done', 'Week 1'], ['Sitemap and page content', 'done', 'Week 1'], ['Design of home and inner pages', 'done', 'Week 2'], ['Build, forms and WhatsApp button', 'doing', 'Week 3'], ['Speed, SEO and Google setup', 'todo', 'Week 4'], ['Launch and handover', 'todo', 'Week 4']],
    ring: [60, 'Project progress'], side: [['columns', 'violet', 'Live preview', 'Updated every week'], ['user-tie', 'green', 'One project manager', 'Plain updates'], ['key', 'orange', 'You own it all', 'Domain, code, logins']] }),
  [['laptop-code', 'blue', 'Design to launch', 'One team', 'bl']]),

  'website-developer-delhi-ncr': webPost('pink', {
    url: 'yoursalon.in', brand: ['spa', 'Your Salon'], links: ['Services', 'Prices', 'Gallery', 'Book'],
    cta: ['calendar-check', 'Book now'], pill: ['Open 7 days · Gurugram'],
    h1: 'Hair, skin and bridal care by experts', mh: 'Hair, skin and bridal care',
    p: 'See services, pick a stylist and book a slot online. Reminders on WhatsApp.',
    btns: [['calendar-check', 'Book a slot'], wa], trust: [['stars', '4.9 rating'], ['map-marker-alt', 'Sector 29']],
    art: art.industryArt.salon(), artNote: ['clock', 'Next free slot', 'Today, 4:00 pm', 'pink'],
    cards: [['cut', 'pink', 'Hair', 'Cut & colour'], ['spa', 'violet', 'Skin', 'Facials'], ['ring', 'amber', 'Bridal', 'Packages'], ['hand-paper', 'teal', 'Nails', 'Art & care']]
  }, [['map-marker-alt', 'pink', 'Delhi NCR team', 'Meet us in person', 'bl']]),

  'website-development-cost-india': () => L.docWin('green', doc({ t: 'green', url: 'quote.yourbusiness.in', icon: 'clipboard-list', title: 'What goes into your website', sub: 'Your quote depends on these',
    items: [['Number of pages and sections', 'done', '8 pages'], ['Custom design or template', 'done', 'Custom'], ['Content writing and photos', 'done', 'Included'], ['Booking, payments or login', 'doing', 'Booking'], ['SEO setup and Google profile', 'done', 'Basic'], ['Hosting, domain and support', 'todo', '1 year']],
    ring: [100, 'Scope agreed', 'Fixed'], side: [['file-signature', 'green', 'Written quote', 'No hidden extras'], ['layer-group', 'blue', 'Pay in stages', 'Linked to milestones'], ['headset', 'violet', 'Support plan', 'After launch']] }),
  [['calculator', 'green', 'Know the cost', 'Before work starts', 'bl']]),

  'ecommerce-website-cost-india': () => L.docWin('orange', doc({ t: 'orange', url: 'quote.yourstore.in', icon: 'shopping-cart', title: 'Your online store scope', sub: 'Features that shape the cost',
    items: [['Product catalogue and filters', 'done', '250 products'], ['Cart, UPI and card checkout', 'done', 'UPI & cards'], ['Shipping and order tracking', 'done', 'Pan India'], ['Coupons and offers', 'doing', 'Phase 1'], ['Admin panel and stock sync', 'done', 'Included'], ['Mobile app for the store', 'todo', 'Later']],
    ring: [80, 'Scope ready'], side: [['store', 'orange', 'Platform', 'Custom or Shopify'], ['boxes', 'teal', 'Inventory', 'Synced to billing'], ['headset', 'violet', 'Support', 'After launch']] }),
  [['receipt', 'orange', 'Clear written quote', 'Feature by feature', 'bl']]),

  'ecommerce-website-development-india': webPost('red', {
    url: 'yourstore.in', brand: ['shopping-bag', 'Your Store'], links: ['New', 'Men', 'Women', 'Sale'],
    cta: ['shopping-cart', 'Cart (2)'], pill: ['Free delivery across India', 'red'],
    h1: 'Fresh styles every week, delivered fast', mh: 'Fresh styles every week',
    p: 'Shop watches, audio and shoes with UPI, cards or cash on delivery. Easy 7-day returns.',
    btns: [['shopping-bag', 'Shop now'], ['tags', 'View offers', 'orange']], trust: [['stars', '4.8 rating'], ['undo', '7-day returns']],
    art: art.rackArt(), cards: [['clock', 'red', 'Watches', '48 styles'], ['headphones', 'blue', 'Audio', 'Wireless'], ['shoe-prints', 'green', 'Shoes', 'Running & casual'], ['gift', 'violet', 'Gifts', 'Gift wrapping']]
  }, [['truck', 'green', 'Out for delivery', 'Live tracking', 'bl']]),

  'shopify-vs-custom-website': () => L.vsWindows('green',
    site({ t: 'green', url: 'yourstore.myshopify.com', brand: ['shopping-bag', 'Your Store'], cta: ['shopping-cart', 'Cart'], pill: ['Ready-made theme'], h1: 'Launch a store this week', p: 'Theme, apps and payments set up quickly.', art: art.rackArt(), cards: [['th-large', 'green', 'Theme', 'Ready-made'], ['puzzle-piece', 'blue', 'Apps', 'Monthly fees'], ['credit-card', 'orange', 'Payments', 'Built in'], ['chart-line', 'violet', 'Reports', 'Standard']] }),
    site({ t: 'violet', url: 'yourstore.in', brand: ['shopping-bag', 'Your Store'], cta: ['shopping-cart', 'Cart'], pill: ['Built for your business', 'violet'], h1: 'A store shaped around you', p: 'Your own design, features and integrations.', art: art.shoeArt(), cards: [['paint-brush', 'violet', 'Design', 'Your own'], ['plug', 'blue', 'Integrations', 'ERP & CRM'], ['bolt', 'green', 'Speed', 'Very fast'], ['key', 'orange', 'Ownership', 'Full code']] }),
    ['shopping-bag', 'Shopify', 'green'], ['code', 'Custom website', 'violet']),

  'wordpress-vs-custom-website': () => L.vsWindows('blue',
    dash({ t: 'blue', url: 'yourbusiness.in/wp-admin', logo: 'b:wordpress', nav: ['th-large', 'file-alt', 'plug', 'paint-brush', 'cog'], title: 'Dashboard', search: 'Search', btn: ['plus', 'New post'],
      kpis: [['file-alt', 'blue', 'Pages', '24'], ['plug', 'orange', 'Plugins', '18', '5 updates'], ['comments', 'green', 'Comments', '12'], ['shield-alt', 'red', 'Security', 'Check', '']],
      chart: { title: 'Visitors', type: 'line', legend: [['blue', 'Visits']] }, list: { title: 'Updates available', rows: [['plug', 'orange', 'Page builder', 'Version 3.2', ['Update', 'amber']], ['plug', 'orange', 'Contact form', 'Version 5.8', ['Update', 'amber']], ['paint-brush', 'blue', 'Theme', 'Version 2.1', ['Update', 'amber']]] } }),
    site({ t: 'violet', url: 'yourbusiness.in', brand: ['bolt', 'Your Business'], cta: ['phone', 'Call now'], pill: ['Hand-coded · very fast', 'violet'], h1: 'Fast pages, nothing extra', p: 'Built only with what your business needs.', art: iconArt('code', 'violet', [['bolt', 'green'], ['shield-alt', 'blue'], ['mobile-alt', 'orange']]), cards: [['bolt', 'green', 'Speed', '98 score'], ['shield-alt', 'blue', 'Security', 'No plugins'], ['paint-brush', 'violet', 'Design', 'Your own'], ['tools', 'orange', 'Upkeep', 'Low']] }),
    ['b:wordpress', 'WordPress', 'blue'], ['code', 'Custom website', 'violet']),

  'static-vs-dynamic-website': () => L.vsWindows('teal',
    code({ t: 'teal', file: 'index.html', tree: ['site', 'index.html', 'about.html', 'contact.html', 'styles.css'], code: ['<header>', '  <h1>Your Clinic</h1>', '  <a href="tel:+91...">Call us</a>', '</header>', '<section class="services">', '  <h2>Our treatments</h2>', '  <p>Check-ups, cleaning…</p>', '</section>', '<footer>© Your Clinic</footer>'], side: [['bolt', 'green', 'Very fast', 'Plain files'], ['lock', 'blue', 'Very secure', 'No database'], ['edit', 'orange', 'Edits', 'By a developer']] }),
    dash({ t: 'teal', url: 'admin.yourclinic.in', logo: 'database', title: 'Content manager', search: 'Search pages', btn: ['plus', 'New page'],
      kpis: [['file-alt', 'teal', 'Pages', '32'], ['user-md', 'blue', 'Doctors', '6'], ['calendar-check', 'green', 'Bookings', '48', '+12'], ['pen', 'violet', 'Posts', '15']],
      chart: { title: 'Bookings this week', type: 'bars' }, list: { title: 'Recent edits', rows: [['edit', 'teal', 'Timings updated', 'By reception', ['Live', 'green']], ['user-md', 'blue', 'New doctor added', 'Profile page', ['Live', 'green']], ['pen', 'violet', 'Blog post', 'Draft', ['Draft', 'amber']]] } }),
    ['file-code', 'Static website', 'teal'], ['database', 'Dynamic website', 'blue']),

  'domain-hosting-ssl-explained': () => L.win('blue', flow({ t: 'blue', title: 'How your website reaches a visitor', sub: 'Domain · DNS · Hosting · SSL', nodes: [
    [20, 40, 'user', 'orange', 'Visitor', 'Types yourbusiness.in'],
    [415, 40, 'globe', 'blue', 'Domain', 'yourbusiness.in · .in'],
    [810, 40, 'sitemap', 'violet', 'DNS', 'Points to your server'],
    [810, 300, 'server', 'teal', 'Hosting', 'Stores your website'],
    [415, 300, 'lock', 'green', 'SSL', 'https · padlock shown'],
    [20, 300, 'laptop', 'pink', 'Your website', 'Opens safely in 1 sec']
  ], links: [[0, 1, 'types'], [1, 2, 'looks up'], [2, 3], [3, 4, 'encrypts'], [4, 5]] }),
  [['lock', 'green', 'Secure padlock', 'Free SSL certificate', 'bl']], { h: 600 }),

  'website-accessibility-basics': webPost('violet', {
    url: 'yourbusiness.in', brand: ['universal-access', 'Your Business'], links: ['Services', 'About', 'Help', 'Contact'],
    cta: ['phone', 'Call us'], pill: ['Easy for everyone to use', 'violet'],
    h1: 'A website everyone can use, on any device', mh: 'A website everyone can use',
    p: 'Readable text, clear colours, keyboard support and screen-reader labels, built in from the start.',
    btns: [['arrow-right', 'Get started'], wa], trust: [['check-circle', 'WCAG AA contrast'], ['keyboard', 'Keyboard friendly']],
    art: iconArt('universal-access', 'violet', [['eye', 'blue'], ['keyboard', 'green'], ['volume-up', 'orange'], ['text-height', 'pink']]),
    cards: [['font', 'violet', 'Readable text', 'Large and clear'], ['adjust', 'blue', 'Good contrast', 'Easy on the eyes'], ['keyboard', 'green', 'Keyboard use', 'No mouse needed'], ['closed-captioning', 'orange', 'Alt text', 'For screen readers']]
  }, [['universal-access', 'violet', 'Accessibility score 100', 'Checked on every page', 'bl']]),

  'website-handover-checklist': () => L.docWin('green', doc({ t: 'green', url: 'handover.yourbusiness.in', icon: 'clipboard-check', title: 'Website handover checklist', sub: 'Everything is in your name',
    items: [['Domain registered in your name', 'done'], ['Hosting account and logins', 'done'], ['Full source code and files', 'done'], ['Admin panel access', 'done'], ['Google Analytics and Search Console', 'done'], ['Backups and support contact', 'doing']],
    ring: [92, 'Handed over'], side: [['key', 'green', 'Your keys', 'All logins shared'], ['file-archive', 'blue', 'Source code', 'Zip + Git'], ['book', 'violet', 'How-to guide', 'Edit your site']] }),
  [['user-shield', 'green', 'You own everything', 'No lock-in', 'bl']]),

  'website-redesign-checklist': () => L.docWin('orange', doc({ t: 'orange', url: 'redesign.yourbusiness.in', icon: 'sync-alt', title: 'Website redesign checklist', sub: 'Keep your rankings, improve the rest',
    items: [['List pages that bring traffic today', 'done'], ['Set up redirects for every old URL', 'done'], ['New design for mobile first', 'done'], ['Rewrite key pages and calls to action', 'doing'], ['Test speed, forms and tracking', 'todo'], ['Launch and watch Search Console', 'todo']],
    ring: [55, 'Redesign done'], side: [['chart-line', 'green', 'Traffic kept', 'Redirects mapped'], ['mobile-alt', 'blue', 'Mobile first', 'New layouts'], ['bolt', 'orange', 'Faster pages', 'Target 90+']] }),
  [['sync-alt', 'orange', 'Old site → new site', 'Without losing Google', 'bl']]),

  'website-maintenance-and-security': () => L.win('green', dash({ t: 'green', url: 'care.yourbusiness.in', logo: 'shield-alt', nav: ['th-large', 'shield-alt', 'database', 'sync-alt', 'cog'], title: 'Website health', search: 'Search logs', btn: ['sync-alt', 'Run check'],
    kpis: [['signal', 'green', 'Uptime', '99.98%', 'up'], ['database', 'blue', 'Last backup', '2 h ago'], ['lock', 'teal', 'SSL', 'Valid', '284 days'], ['bug', 'orange', 'Threats blocked', '1,204', 'this month']],
    chart: { title: 'Response time', tag: 'Last 30 days', type: 'line', legend: [['green', 'Home'], ['blue', 'Contact']] },
    list: { title: 'This month', tag: ['All good', 'green', 'check'], rows: [['sync-alt', 'blue', 'Software updated', '3 updates applied', ['Done', 'green']], ['database', 'teal', 'Daily backups', 'Stored off-site', ['Done', 'green']], ['shield-alt', 'green', 'Malware scan', 'No issues found', ['Clean', 'green']], ['bolt', 'orange', 'Speed check', 'Score 96', ['Good', 'green']]] } }),
  [['shield-alt', 'green', 'Protected 24/7', 'Backups every day', 'bl']]),

  'mobile-first-website-design': () => L.phones('blue',
    siteMobile({ t: 'blue', brand: ['coffee', 'Your Café'], pill: ['Open now · till 11 pm'], h1: 'Fresh coffee and bakes in Hauz Khas', art: art.bowlArt(), btns: [['map-marker-alt', 'Get directions'], wa], cards: [['coffee', 'orange', 'Coffee'], ['bread-slice', 'amber', 'Bakery'], ['leaf', 'green', 'Healthy'], ['gift', 'violet', 'Gift cards']] }),
    app({ t: 'blue', head: ['Menu', 'times', 'search'], tabs: ['Coffee', 'Bakes', 'Meals'], items: [['coffee', 'orange', 'Cappuccino', 'Hot · 6 min', 'fa:plus'], ['mug-hot', 'amber', 'Masala chai', 'Hot · 4 min', 'fa:plus'], ['bread-slice', 'red', 'Croissant', 'Fresh today', 'fa:plus'], ['blender', 'green', 'Cold coffee', 'Iced · 5 min', 'fa:plus']], cta: ['phone', 'Call to order'] }),
    [['hand-pointer', 'blue', 'Thumb-friendly', 'Big buttons', 'tl'], ['mobile-alt', 'green', '8 in 10 visitors', 'Come on a phone', 'br']]),

  'core-web-vitals-website-speed': () => L.win('green', report({ url: 'speed-check', scores: [[98, 'Performance'], [100, 'Accessibility'], [100, 'Best practices'], [100, 'SEO']],
    metrics: [['Largest Contentful Paint', '1.2 s', 'good'], ['Interaction to Next Paint', '90 ms', 'good'], ['Cumulative Layout Shift', '0', 'good'], ['First Contentful Paint', '0.9 s', 'good'], ['Total Blocking Time', '60 ms', 'good'], ['Speed Index', '1.4 s', 'good']] }),
  [['bolt', 'green', 'Loads in 1.2 s', 'On a 4G phone', 'bl'], ['arrow-up', 'blue', 'More enquiries', 'Fewer visitors leave', 'tr']], { h: 600 }),

  'next-js-website-development-india': () => L.win('blue', code({ t: 'blue', file: 'page.jsx', tabs: ['page.jsx', 'layout.jsx'], tree: ['app', 'page.jsx', 'layout.jsx', 'services', 'components', 'public'],
    code: ['import Image from "next/image";', 'import Hero from "@/components/Hero";', '', 'export const metadata = {', '  title: "Your Clinic | Dentist in Noida",', '};', '', 'export default function Home() {', '  return (', '    <main>', '      <Hero title="Gentle dental care" />', '      <Services />', '    </main>', '  );', '}'],
    score: ['98', 'Performance'], side: [['bolt', 'green', 'Pre-rendered', 'Pages load instantly'], ['search', 'blue', 'SEO ready', 'Titles & schema'], ['images', 'orange', 'Optimised images', 'WebP & AVIF']] }),
  [['bolt', 'green', 'Loads in under 1 s', 'Static + server rendering', 'bl']]),

  'landing-page-conversion-tips': webPost('orange', {
    url: 'yourbusiness.in/free-consultation', brand: ['solar-panel', 'Your Solar'], links: ['How it works', 'Savings', 'Reviews'],
    cta: ['phone', 'Call now'], pill: ['Free site survey this week', 'orange'],
    h1: 'Cut your electricity bill with rooftop solar', mh: 'Cut your electricity bill',
    p: 'Get a free survey and a written savings estimate for your home or factory within 48 hours.',
    btns: [['calendar-check', 'Book free survey'], wa], trust: [['stars', '4.9 · 85 reviews'], ['shield-alt', '25-year warranty']],
    art: iconArt('solar-panel', 'orange', [['sun', 'amber'], ['bolt', 'green'], ['home', 'blue']]),
    cards: [['clipboard-check', 'orange', '1. Free survey', 'At your site'], ['file-invoice', 'blue', '2. Written quote', 'Within 48 h'], ['tools', 'green', '3. Installation', 'In 7 days'], ['chart-line', 'violet', '4. Savings', 'From month 1']]
  }, [['arrow-up', 'green', 'Conversion rate up', 'One clear offer', 'tr'], ['user-plus', 'orange', '14 new leads today', 'From this page', 'bl']]),

  'get-more-enquiries-from-website': webPost('green', {
    url: 'yourpestcontrol.in', brand: ['bug', 'Your Pest Control'], links: ['Services', 'Areas', 'Reviews', 'Contact'],
    cta: ['phone', 'Call now'], pill: ['Same-day service in Delhi NCR'],
    h1: 'Safe pest control for homes and offices', mh: 'Safe pest control, same day',
    p: 'Cockroach, termite and mosquito treatment by trained staff. Call, WhatsApp or get a callback in 10 minutes.',
    btns: [['phone', 'Call now'], wa], trust: [['stars', '4.8 · 300 reviews'], ['leaf', 'Child-safe products']],
    art: iconArt('home', 'green', [['phone', 'blue'], ['b:whatsapp', 'green'], ['envelope', 'orange'], ['star', 'amber']]),
    cards: [['bug', 'green', 'Cockroach', 'Gel treatment'], ['home', 'orange', 'Termite', 'Pre & post build'], ['wind', 'blue', 'Mosquito', 'Fogging'], ['building', 'violet', 'Offices', 'AMC plans']]
  }, [['phone-volume', 'blue', '3 calls today', 'From the website', 'tr'], ['b:whatsapp', 'green', 'New WhatsApp chat', 'Termite enquiry', 'bl']]),

  'conversion-tracking-calls-whatsapp': () => L.win('violet', dash({ t: 'violet', url: 'reports.yourbusiness.in', logo: 'filter', nav: ['th-large', 'phone', 'b:whatsapp', 'envelope', 'cog'], title: 'Enquiries from your website', sub: 'Last 30 days', search: 'Filter by page', btn: ['download', 'Export'],
    kpis: [['phone', 'blue', 'Calls', '142', '+18%'], ['b:whatsapp', 'green', 'WhatsApp chats', '96', '+31%'], ['envelope', 'orange', 'Form enquiries', '58', '+9%'], ['percentage', 'violet', 'Conversion rate', '4.6%', '+0.8']],
    chart: { title: 'Enquiries by type', type: 'donut', data: [[48, 'blue'], [32, 'green'], [20, 'orange']], legend: [['blue', 'Phone calls'], ['green', 'WhatsApp'], ['orange', 'Forms']] },
    list: { title: 'Top pages for enquiries', rows: [['file-alt', 'blue', '/termite-control', '41 calls · 22 chats', ['Best', 'green']], ['file-alt', 'violet', '/home', '38 calls · 30 chats', ''], ['file-alt', 'orange', '/contact', '25 calls · 18 forms', ''], ['ad', 'red', 'Google Ads', '34 enquiries', ['Paid', 'amber']]] } }),
  [['bullseye', 'violet', 'Every enquiry counted', 'Calls, chats & forms', 'bl']]),

  'progressive-web-app-business': () => L.phones('blue',
    siteMobile({ t: 'blue', brand: ['shopping-basket', 'Your Grocer'], pill: ['Delivery in 30 min'], h1: 'Daily groceries, delivered fast', art: art.bowlArt(), btns: [['shopping-basket', 'Start shopping'], wa], cards: [['apple-alt', 'green', 'Fruits'], ['carrot', 'orange', 'Vegetables'], ['cheese', 'amber', 'Dairy'], ['bread-slice', 'red', 'Bakery']] }),
    app({ t: 'blue', brand: ['shopping-basket', 'Your Grocer', 'wifi'], banner: { icon: 'download', title: 'Add Your Grocer to your home screen', sub: 'Works offline · no app store needed', pill: ['Install app', 'blue'] }, label: 'Recently ordered',
      items: [['apple-alt', 'green', 'Fresh apples', '1 kg · reorder', 'fa:plus'], ['cheese', 'amber', 'Paneer', '200 g · reorder', 'fa:plus'], ['egg', 'orange', 'Eggs', '12 pack', 'fa:plus']], nav: ['home', 'search', 'shopping-cart', 'user'] }),
    [['download', 'blue', 'Installs from the browser', 'Like an app', 'tl'], ['wifi', 'green', 'Works offline', 'Fast on 3G and 4G', 'br']]),

  'digital-transformation-traditional-business': () => L.win('teal', flow({ t: 'teal', title: 'Going digital, one step at a time', sub: 'Your Traders · 12-month plan', nodes: [
    [20, 40, 'book', 'amber', 'Paper registers', 'Where you are today'],
    [415, 40, 'file-invoice', 'teal', 'Billing software', 'GST bills in seconds'],
    [810, 40, 'boxes', 'blue', 'Stock tracking', 'Know what to reorder'],
    [810, 300, 'users', 'violet', 'CRM', 'Every customer remembered'],
    [415, 300, 'globe', 'green', 'Website & orders', 'Customers order online'],
    [20, 300, 'chart-pie', 'pink', 'Dashboard', 'Decide with live numbers']
  ], links: [[0, 1, 'step 1'], [1, 2, 'step 2'], [2, 3, 'step 3'], [3, 4, 'step 4'], [4, 5, 'step 5']] }),
  [['chart-line', 'teal', 'Small steps, quick wins', 'No big-bang change', 'bl']], { h: 600 }),

  'how-to-choose-software-development-company': () => L.docWin('blue', doc({ t: 'blue', url: 'shortlist.yourcompany.in', icon: 'handshake', title: 'Choosing a development partner', sub: 'Your checklist before you sign',
    items: [['Written scope with clear deliverables', 'done'], ['Weekly demo you can click through', 'done'], ['You own the code and accounts', 'done'], ['Fixed price or clear rate card', 'done'], ['Support plan after launch', 'doing'], ['Talk to two past clients', 'todo']],
    ring: [75, 'Partner checked'], side: [['users', 'blue', 'Meet the team', 'Who will build it'], ['comments', 'green', 'Plain talk', 'No jargon'], ['file-contract', 'violet', 'Contract', 'IP and NDA']] }),
  [['handshake', 'blue', 'The right partner', 'Asks the right questions', 'bl']]),

  'custom-software-development-india': dashPhone('teal',
    { url: 'ops.yourbusiness.in', logo: 'cogs', nav: ['th-large', 'clipboard-list', 'boxes', 'users', 'chart-bar'], title: 'Operations', search: 'Search jobs', btn: ['plus', 'New job'],
      kpis: [['clipboard-list', 'teal', 'Open jobs', '38'], ['truck', 'orange', 'Dispatched today', '12', '+4'], ['file-invoice', 'blue', 'Invoices', '412'], ['clock', 'violet', 'Hours saved', '64', 'this month']],
      chart: { title: 'Jobs completed', tag: 'Weekly', type: 'bars' },
      list: { title: 'Jobs today', tag: ['Live', 'green', 'circle'], rows: [['tools', 'teal', 'AC service · Noida', 'Ravi · 11:00 am', ['On site', 'blue']], ['tools', 'orange', 'Installation · Saket', 'Imran · 1:00 pm', ['Travelling', 'amber']], ['check', 'green', 'Repair · Gurugram', 'Sunil · done', ['Closed', 'green']]] } },
    { head: ['Job #2041', 'chevron-left', 'phone'], banner: { icon: 'tools', title: 'AC service', sub: 'Sector 62, Noida', pill: ['On site', 'teal'] }, label: 'Checklist', items: [['check', 'green', 'Filter cleaned', 'Done', ''], ['check', 'green', 'Gas checked', 'Done', ''], ['camera', 'blue', 'Upload photo', 'Before & after', 'fa:camera']], cta: ['signature', 'Get customer sign-off'] },
    [['puzzle-piece', 'teal', 'Built around your process', 'Not the other way round', 'bl']])
};
