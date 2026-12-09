// Cover scenes for SEO, marketing, content and branding articles.

import * as art from '../home-art/illustrations.mjs';
import { logos, packArt, webPost } from './kit.mjs';
import * as L from './layouts.mjs';
import { app, brand, chat, dash, doc, flow, mail, mapScreen, search, site, social } from './screens.mjs';

// Business listing as it looks in a maps app.
const listing = (t, name, icon, artHtml, cat) => app({ t, head: ['', 'chevron-left', 'share-alt'], banner: { art: artHtml, title: name, sub: cat }, label: '4.9 ★★★★★ · 127 reviews',
  items: [['phone', 'blue', 'Call', 'Open · closes 8 pm', 'fa:phone'], ['directions', 'green', 'Directions', '2.1 km · 8 min', 'fa:directions'], ['globe', 'violet', 'Website', 'yourbusiness.in', 'fa:external-link-alt'], ['star', 'amber', 'Reviews', '“Very gentle and caring”', 'fa:chevron-right']], cta: ['phone', 'Call now'] });
const seoDash = (o) => dash({ t: 'orange', url: 'seo.yourbusiness.in', logo: 'search', nav: ['th-large', 'search', 'map-marker-alt', 'link', 'chart-bar'], search: 'Search keywords', ...o });

export const growthCovers = {
  'local-seo-google-business-profile-delhi': () => L.web('blue',
    search({ query: 'dentist near me', map: true, results: [['Your Clinic', 'stars', 'Dentist · Lajpat Nagar', true], [], []], side: [['line', 'Calls from search', 'Rising'], ['bars', 'Keywords in top 3', '24'], ['num', 'Direction requests', '+68%']] }),
    listing('blue', 'Your Clinic', 'tooth', art.clinicArt(), 'Dentist · Lajpat Nagar, Delhi'),
    [['map-marker-alt', 'blue', 'Top 3 on the map', 'For “dentist near me”', 'bl']], 700),

  'seo-company-near-me-delhi-ncr': () => L.win('orange', search({ query: 'seo company near me', map: true, results: [['Your SEO Partner', 'stars', 'Marketing agency · Delhi NCR', true], [], []], side: [['line', 'Organic visits', '+142%'], ['bars', 'Keywords on page 1', '38'], ['score', 'Site health', '96']], scoreNote: 'Technical SEO' }),
  [['handshake', 'orange', 'Ask for a plan', 'Not a promise of #1', 'bl'], ['chart-line', 'green', 'Monthly reports', 'Clear numbers', 'tr']]),

  'seo-services-delhi': () => L.docWin('orange', doc({ t: 'orange', url: 'seo.yourbusiness.in/plan', icon: 'calendar-alt', title: 'Your monthly SEO plan', sub: 'December · Your Clinic',
    items: [['Week 1 · Technical check and fixes', 'done'], ['Week 1 · Google Business Profile posts', 'done'], ['Week 2 · Two new service pages', 'done'], ['Week 3 · Local citations and links', 'doing'], ['Week 4 · Blog post on a top question', 'todo'], ['Week 4 · Report and next month’s plan', 'todo']],
    ring: [60, 'This month'], side: [['chart-line', 'green', '+38% visits', 'vs last month'], ['map-marker-alt', 'blue', 'Map pack', 'Top 3 for 12 keywords'], ['file-alt', 'violet', 'Clear report', 'Every month']] }),
  [['tasks', 'orange', 'Work you can see', 'Every week', 'bl']]),

  'seo-strategy-india-2026': () => L.win('orange', seoDash({ title: 'SEO strategy 2026', sub: 'Your Business · organic growth', btn: ['download', 'Report'],
    kpis: [['chart-line', 'green', 'Organic visits', '18.4K', '+64%'], ['key', 'orange', 'Keywords top 10', '142', '+38'], ['map-marker-alt', 'blue', 'Map views', '9.2K', '+41%'], ['robot', 'violet', 'AI answer mentions', '23', 'new']],
    chart: { title: 'Organic traffic', tag: '12 months', type: 'line', legend: [['orange', 'Search'], ['blue', 'Maps'], ['violet', 'AI answers']] },
    list: { title: '2026 priorities', rows: [['map-marker-alt', 'blue', 'Local SEO and reviews', 'Every location', ['Q1', 'blue']], ['file-alt', 'orange', 'Helpful service pages', 'One per service', ['Q1', 'blue']], ['robot', 'violet', 'Answers for AI search', 'FAQs and schema', ['Q2', 'violet']], ['bolt', 'green', 'Speed and mobile', 'Core Web Vitals', ['Ongoing', 'green']]] } }),
  [['rocket', 'orange', 'Plan for 2026', 'Search, maps and AI', 'bl']]),

  'technical-seo-checklist': () => L.docWin('green', doc({ t: 'green', url: 'audit.yourbusiness.in', icon: 'search', title: 'Technical SEO checklist', sub: 'yourbusiness.in · 124 pages crawled',
    items: [['XML sitemap submitted', 'done'], ['robots.txt allows key pages', 'done'], ['One canonical URL per page', 'done'], ['Structured data (schema) added', 'done'], ['Fast on mobile (Core Web Vitals)', 'doing'], ['Fix 3 broken internal links', 'todo']],
    ring: [88, 'Site health'], side: [['sitemap', 'green', 'Crawlable', '124 pages indexed'], ['code', 'blue', 'Schema', 'Business, FAQ, articles'], ['bolt', 'orange', 'Speed', 'LCP 1.4 s']] }),
  [['check-double', 'green', '42 checks passed', '3 to fix', 'bl']]),

  'keyword-research-small-business': () => L.win('orange', seoDash({ title: 'Keyword research', sub: 'Your Pest Control · Delhi NCR', btn: ['plus', 'Add to plan'],
    kpis: [['key', 'orange', 'Keywords found', '486'], ['map-marker-alt', 'blue', 'Local intent', '212'], ['bullseye', 'green', 'Easy wins', '38'], ['file-alt', 'violet', 'Pages planned', '12']],
    chart: { title: 'Searches by intent', type: 'donut', data: [[45, 'blue'], [35, 'green'], [20, 'orange']], legend: [['blue', 'Near me'], ['green', 'Service + city'], ['orange', 'Questions']] },
    list: { title: 'Best keywords', tag: ['Monthly searches', 'ink'], rows: [['search', 'blue', 'pest control near me', 'Local · high intent', ['2,400', 'green']], ['search', 'green', 'termite treatment noida', 'Service + city', ['880', 'green']], ['search', 'orange', 'cockroach control cost', 'Question', ['590', 'amber']], ['search', 'violet', 'pest control for office', 'Commercial', ['320', 'amber']]] } }),
  [['key', 'orange', 'Keywords that bring calls', 'Not just traffic', 'bl']]),

  'google-search-console-guide': () => L.win('blue', dash({ t: 'blue', url: 'search-performance', logo: 'search', nav: ['th-large', 'chart-line', 'file-alt', 'link', 'cog'], title: 'Search performance', sub: 'yourbusiness.in · last 3 months', search: 'Filter queries', btn: ['download', 'Export'],
    kpis: [['mouse-pointer', 'blue', 'Total clicks', '6.8K', '+32%'], ['eye', 'violet', 'Impressions', '214K', '+48%'], ['percentage', 'green', 'Average CTR', '3.2%', '+0.4'], ['sort-amount-up', 'orange', 'Average position', '8.4', 'up']],
    chart: { title: 'Clicks and impressions', type: 'line', legend: [['blue', 'Clicks'], ['violet', 'Impressions']] },
    list: { title: 'Top queries', rows: [['search', 'blue', 'dentist near me', 'Position 3.1', ['1,240', 'green']], ['search', 'blue', 'teeth cleaning delhi', 'Position 4.6', ['620', 'green']], ['search', 'blue', 'braces cost', 'Position 7.9', ['410', 'amber']], ['search', 'blue', 'root canal pain', 'Position 9.2', ['280', 'amber']]] } }),
  [['b:google', 'blue', 'Free from Google', 'Set up in 10 minutes', 'bl']]),

  'google-analytics-4-guide': () => L.win('amber', dash({ t: 'amber', url: 'analytics.yourbusiness.in', logo: 'chart-bar', nav: ['th-large', 'users', 'mouse-pointer', 'bullseye', 'cog'], title: 'Reports snapshot', sub: 'Last 28 days', search: 'Search reports', btn: ['calendar-alt', 'Last 28 days'],
    kpis: [['users', 'blue', 'Users', '9,420', '+21%'], ['user-plus', 'green', 'New users', '7,880', '+18%'], ['clock', 'violet', 'Engagement time', '1m 42s', 'up'], ['bullseye', 'orange', 'Key events', '412', '+26%']],
    chart: { title: 'Users by channel', type: 'donut', data: [[46, 'green'], [24, 'blue'], [18, 'orange'], [12, 'violet']], legend: [['green', 'Organic search'], ['blue', 'Direct'], ['orange', 'Paid search'], ['violet', 'Social']] },
    list: { title: 'Key events', rows: [['phone', 'blue', 'click_to_call', 'Phone button taps', ['182', 'green']], ['b:whatsapp', 'green', 'whatsapp_click', 'WhatsApp button taps', ['136', 'green']], ['envelope', 'orange', 'generate_lead', 'Form submitted', ['94', 'green']]] } }),
  [['bullseye', 'amber', 'Track what matters', 'Calls, chats, forms', 'bl']]),

  'how-to-get-google-reviews': () => L.phones('amber',
    chat({ t: 'green', name: 'Your Clinic', icon: 'tooth', sub: 'Business account', msgs: [['bot', 'Thank you for visiting Your Clinic today, Anil! 😊'], ['bot', 'If you were happy with your visit, would you leave us a quick review? It helps other families find us.'], ['me', 'Sure, done! Great experience.'], ['bot', 'Thank you so much, it means a lot to our team!']], card: ['star', 'Leave a review', 'Takes 30 seconds'] }),
    app({ t: 'amber', head: ['Reviews', 'chevron-left', 'filter'], banner: { icon: 'star', title: '4.9 out of 5', sub: '127 reviews · 18 this month', pill: ['Rising', 'green'] },
      items: [['user', 'blue', 'Anil S. ★★★★★', '“Very gentle and caring”', 'fa:reply'], ['user', 'green', 'Ritu K. ★★★★★', '“Painless root canal”', 'fa:reply'], ['user', 'violet', 'Mohan J. ★★★★★', '“Clean and on time”', 'fa:reply'], ['user', 'orange', 'Priya T. ★★★★☆', '“Good, a short wait”', 'fa:reply']], nav: ['home', 'star', 'chart-bar', 'user'] }),
    [['qrcode', 'blue', 'QR at the counter', 'Scan and review', 'tl'], ['star', 'amber', '+18 reviews', 'This month', 'br']]),

  'seo-service-area-business': () => L.web('teal',
    search({ query: 'ac repair near me', map: true, results: [['Your AC Service', 'stars', 'AC repair · serves Delhi NCR', true], [], []], side: [['line', 'Calls from maps', 'Rising'], ['num', 'Areas served', '6 cities'], ['bars', 'Area pages ranking', '18']] }),
    mapScreen({ t: 'teal', title: 'Service area', tags: [['Noida', 230, 250], ['Gurugram', 20, 140], ['Delhi', 150, 60]], sheet: ['tools', 'Your AC Service', 'Serves Delhi NCR · address hidden', 'Call now', 'phone'] }),
    [['truck', 'teal', 'We come to you', 'No shop address needed', 'bl']], 700),

  'business-blog-ideas': () => L.docWin('pink', doc({ t: 'pink', url: 'content.yourbusiness.in', icon: 'lightbulb', title: 'Blog ideas that bring leads', sub: 'Content calendar · Q1',
    items: [['How much does a modular kitchen cost?', 'done', 'Cost'], ['10 kitchen layouts for small flats', 'done', 'Ideas'], ['Laminate vs acrylic: which lasts?', 'doing', 'Compare'], ['Before and after: a Noida kitchen', 'todo', 'Story'], ['Questions to ask your interior designer', 'todo', 'Guide'], ['Kitchen care tips for monsoon', 'todo', 'Tips']],
    ring: [35, 'Published'], side: [['question-circle', 'pink', 'Answer real questions', 'From sales calls'], ['search', 'blue', 'Match searches', 'Keyword per post'], ['phone', 'green', 'End with an offer', 'Call or WhatsApp']] }),
  [['pen-fancy', 'pink', '2 posts a month', 'Each one answers a buyer', 'bl']]),

  'link-building-small-business': () => L.win('violet', flow({ t: 'violet', title: 'Links that point to your site', sub: 'Safe, local and relevant', nodes: [
    [20, 40, 'newspaper', 'blue', 'Local news', 'Story about your work'],
    [415, 40, 'handshake', 'green', 'Suppliers', 'Partner page link'],
    [810, 40, 'list-alt', 'orange', 'Directories', 'Trusted local listings'],
    [415, 300, 'globe', 'violet', 'yourbusiness.in', 'More trust from Google'],
    [20, 300, 'users', 'teal', 'Associations', 'Member listing'],
    [810, 300, 'pen-nib', 'pink', 'Guest articles', 'Expert tips you wrote']
  ], links: [[0, 3], [1, 3], [2, 3], [4, 3], [5, 3]] }),
  [['link', 'violet', 'Quality over quantity', 'No paid link schemes', 'bl']], { h: 600 }),

  'seo-for-ai-overviews-chatgpt': () => L.web('violet',
    search({ query: 'best dentist for kids in south delhi', ai: ['AI overview', 'Your Clinic in Lajpat Nagar is often recommended for children’s dental care, with gentle check-ups, a kids’ play corner and weekend slots.', 'yourclinic.in'], results: [['Your Clinic', 'stars', 'Dentist · Lajpat Nagar', true], []], side: [['num', 'Mentions in AI answers', '23'], ['line', 'Visits from AI', '+86%']] }),
    chat({ t: 'violet', name: 'AI assistant', icon: 'robot', sub: 'Answering your question', msgs: [['me', 'Which dentist is good for kids in South Delhi?'], ['bot', 'Families often recommend <b>Your Clinic</b> in Lajpat Nagar. It has gentle check-ups for children and weekend slots. You can book on yourclinic.in.']], card: ['link', 'Source: yourclinic.in', 'Kids’ dental care page'] }),
    [['robot', 'violet', 'Named in AI answers', 'Clear facts, FAQs, schema', 'bl']], 700),

  'youtube-marketing-local-business': () => L.phones('red',
    social({ t: 'red', platform: ['b:youtube', 'Your Interiors'], handle: 'yourinteriors', art: art.industryArt.retail(), video: '8:24', caption: 'Small kitchen, big storage: a 10 × 8 ft kitchen makeover in Noida', stats: ['12K views', '248 comments'] }),
    app({ t: 'red', head: ['Channel stats', 'chevron-left', 'calendar-alt'], banner: { icon: 'b:youtube', title: 'Your Interiors', sub: '4,820 subscribers', pill: ['+620 this month', 'green'] }, label: 'Top videos',
      items: [['play-circle', 'red', 'Kitchen makeover · Noida', '12K views · 18 enquiries', ''], ['play-circle', 'red', 'Wardrobe ideas for 2 BHK', '8.4K views', ''], ['play-circle', 'red', 'Laminate vs acrylic', '6.1K views', '']], nav: ['home', 'video', 'chart-bar', 'user'] }),
    [['video', 'red', 'Show your work', 'Before and after', 'tl'], ['phone', 'green', '18 enquiries', 'From one video', 'br']]),

  'email-marketing-india': () => L.win('blue', mail({ t: 'blue', list: [['YK', 'orange', 'Your Kitchen', 'New winter menu is here', '9:00'], ['YS', 'red', 'Your Store', 'Your cart is waiting', 'Mon'], ['YA', 'violet', 'Your Academy', 'Admissions open 2027', 'Sun'], ['YC', 'blue', 'Your Clinic', 'Time for your check-up', 'Sat'], ['YI', 'green', 'Your Interiors', '5 kitchen ideas', 'Fri']],
    subject: 'New winter menu is here 🍲', from: 'Your Kitchen · to 4,820 subscribers', hero: { art: art.thaliArt(), title: 'Warm thalis for cold evenings' }, body: 'Hi Anil, our winter specials are now on the menu: sarson ka saag, makki di roti and gajar halwa. Order today and get free delivery in Sector 18.', btn: 'See the menu' }),
  [['envelope-open-text', 'blue', '42% opened', 'Sent at 9 am', 'bl'], ['mouse-pointer', 'green', '312 clicks', 'To the menu', 'tr']]),

  'social-media-marketing-small-business-india': () => L.phones('pink',
    social({ t: 'pink', platform: ['b:instagram', 'Your Kitchen'], handle: 'yourkitchen', art: art.thaliArt(), caption: 'Sunday special: our North Indian thali is back! Book a table or order online.', stats: ['2,140 likes', 'View all 132 comments'] }),
    social({ t: 'blue', platform: ['b:facebook', 'Your Kitchen'], handle: 'Your Kitchen', art: art.samosaArt(), caption: 'Rainy day = samosa day. Hot samosa platters delivered in 30 minutes!', stats: ['864 reactions', '96 comments · 41 shares'] }),
    [['heart', 'pink', '+1,200 followers', 'This month', 'tl'], ['b:whatsapp', 'green', '64 orders', 'From posts', 'br']]),

  'google-ads-vs-meta-ads': () => L.vsPhones('blue',
    app({ t: 'blue', head: ['', 'chevron-left', 'microphone'], search: 'modular kitchen noida', label: 'Sponsored',
      items: [['ad', 'blue', 'Your Interiors · Modular kitchens', 'Free home visit · 45-day delivery', 'fa:phone'], ['star', 'amber', '4.9 rating · 120 reviews', 'yourinteriors.in', ''], ['map-marker-alt', 'green', 'Sector 63, Noida', '2.1 km away', 'fa:directions']], cta: ['phone', 'Call now'] }),
    social({ t: 'blue', platform: ['b:facebook', 'Sponsored'], handle: 'Your Interiors', art: art.industryArt.retail(), caption: 'Dream kitchen in 45 days. Book a free design visit this week.', stats: ['Sponsored · Learn more', '1,820 people reached today'] }),
    ['b:google', 'Google Ads', 'blue'], ['b:facebook-f', 'Meta Ads', 'violet']),

  'digital-marketing-strategy-india': () => L.win('green', dash({ t: 'green', url: 'marketing.yourbusiness.in', logo: 'bullhorn', nav: ['th-large', 'search', 'ad', 'hashtag', 'envelope'], title: 'Marketing plan · Q1', sub: 'Your Business', search: 'Search channels', btn: ['download', 'Report'],
    kpis: [['users', 'blue', 'Leads this month', '286', '+34%'], ['search', 'orange', 'From SEO', '112'], ['ad', 'red', 'From ads', '96'], ['hashtag', 'pink', 'From social', '78']],
    chart: { title: 'Leads by channel', tag: '6 months', type: 'line', legend: [['orange', 'SEO'], ['red', 'Ads'], ['pink', 'Social']] },
    list: { title: 'This quarter', rows: [['map-marker-alt', 'blue', 'Google Business Profile', 'Weekly posts, reviews', ['Live', 'green']], ['search', 'orange', 'SEO service pages', '6 new pages', ['In progress', 'amber']], ['ad', 'red', 'Google Ads', 'Call campaigns', ['Live', 'green']], ['b:instagram', 'pink', 'Instagram reels', '3 a week', ['Live', 'green']]] } }),
  [['bullhorn', 'green', 'One plan, all channels', 'Measured by leads', 'bl']]),

  'content-marketing-b2b-india': webPost('teal', {
    url: 'yourindustries.com/insights', brand: ['industry', 'Your Industries'], links: ['Products', 'Insights', 'Case studies', 'Contact'],
    cta: ['file-alt', 'Request a quote'], pill: ['Guides for procurement teams', 'teal'],
    h1: 'Practical guides for industrial buyers', mh: 'Guides for industrial buyers',
    p: 'Material choices, tolerances, testing and export paperwork, explained by our engineers.',
    btns: [['download', 'Get the buyer’s guide'], ['envelope', 'Subscribe', 'blue']], trust: [['users', '2,400 subscribers'], ['file-pdf', '18 guides']],
    art: art.industryArt.manufacturing(), cards: [['book-open', 'teal', 'Buyer’s guide', 'Choosing a supplier'], ['ruler-combined', 'blue', 'Tolerances', 'Explained simply'], ['vial', 'green', 'Testing', 'Reports you need'], ['ship', 'orange', 'Export', 'Paperwork checklist']]
  }, [['handshake', 'teal', 'RFQ after reading', '3 guides · then a call', 'bl']]),

  'ecommerce-product-page-seo': () => L.web('red',
    site({ t: 'red', url: 'yourstore.in/running-shoes', brand: ['shopping-bag', 'Your Store'], links: ['New', 'Men', 'Women', 'Sale'], cta: ['shopping-cart', 'Cart (2)'], pill: ['In stock · ships today', 'green'],
      h1: 'Lightweight running shoes for daily runs', p: 'Breathable mesh, cushioned sole and a grip made for Indian roads. Sizes 6 to 11, free returns in 7 days.',
      btns: [['shopping-cart', 'Add to cart'], ['bolt', 'Buy now', 'orange']], trust: [['stars', '4.8 · 214 reviews'], ['undo', '7-day returns']],
      art: art.shoeArt(), cards: [['ruler', 'red', 'Size guide', 'Fits true'], ['feather', 'blue', 'Weight', '220 g'], ['water', 'teal', 'Mesh', 'Breathable'], ['question-circle', 'violet', 'FAQs', '12 answers']] }),
    app({ t: 'blue', head: ['', 'chevron-left', 'microphone'], search: 'running shoes for men', label: 'Results', items: [[{ art: art.shoeArt() }, 'blue', 'Lightweight running shoes', '★ 4.8 · 214 reviews · In stock', ''], ['search', 'blue', 'yourstore.in › running-shoes', 'Size guide · FAQs · returns', ''], ['question-circle', 'violet', 'Do they fit true to size?', 'Answered on the page', ''], ['star', 'amber', '214 reviews', 'Shown in search', ''], ['truck', 'green', 'Ships today', 'In stock', '']] }),
    [['star', 'amber', 'Rich results', 'Price, rating, stock', 'bl']]),

  'healthcare-branding-india': () => L.win('teal', brand({ mark: 'yc', name: 'Your Care', colors: [['#0F9D8A', 'Teal'], ['#0B2B3C', 'Navy'], ['#7FD1C3', 'Mint', true], ['#E6F6F3', 'Calm', true]], line: 'Gentle care,<br>every visit.', art: art.clinicArt(), email: 'hello@yourcare.in', iconLabel: 'App icon' }),
  [['heartbeat', 'teal', 'Calm and trustworthy', 'For patients and families', 'bl']]),

  'brand-identity-for-startups': () => L.win('violet', brand({ mark: 'nv', name: 'Nova', colors: [['#6C3BEA', 'Violet'], ['#160E33', 'Night'], ['#FFC53D', 'Spark', true], ['#EFE9FF', 'Haze', true]], line: 'Ideas that<br>move fast.', art: art.booksArt(), email: 'hello@novaapp.in', iconLabel: 'App icon' }),
  [['rocket', 'violet', 'Launch-ready brand', 'Logo, colours, type', 'bl']]),

  'logo-design-process': () => L.win('orange', logos({ t: 'orange', mark: 'yb', name: 'Your Bakery', pick: 1, title: 'Logo concepts · Your Bakery' }),
  [['pencil-ruler', 'orange', 'Sketch to final', '3 rounds of feedback', 'bl']], { h: 620 }),

  'brand-guidelines': () => L.docWin('blue', doc({ t: 'blue', url: 'brand.yourbusiness.in', icon: 'book', title: 'Brand guidelines', sub: 'Your Brand · v2.0 · 24 pages',
    items: [['Logo: versions, spacing, what not to do', 'done', 'p. 3'], ['Colours with HEX, RGB and CMYK', 'done', 'p. 8'], ['Fonts for headings and body', 'done', 'p. 11'], ['Photo and illustration style', 'done', 'p. 14'], ['Tone of voice with examples', 'done', 'p. 18'], ['Templates: social, cards, letterhead', 'doing', 'p. 21']],
    ring: [90, 'Guide ready'], side: [['palette', 'orange', 'Colours', '4 brand colours'], ['font', 'violet', 'Type', '2 font families'], ['download', 'green', 'One PDF', 'Share with vendors']] }),
  [['book', 'blue', 'Same look everywhere', 'Print, web and social', 'bl']]),

  'rebranding-business': () => L.vsWindows('orange',
    brand({ mark: 'st', name: 'Sharma Traders', colors: [['#8A8F98', 'Grey'], ['#3C4048', 'Charcoal'], ['#B5B9C0', 'Silver', true], ['#E4E6EA', 'Mist', true]], line: 'Since 1998.', art: art.industryArt.retail(), email: 'sharmatraders@mail.com' }),
    brand({ mark: 'sh', name: 'Sharma & Co', colors: [['#E8710A', 'Saffron'], ['#1A1F36', 'Ink'], ['#12B5CB', 'Teal'], ['#FDE7D3', 'Sand', true]], line: 'Trusted since<br>1998.', art: art.industryArt.retail(), email: 'hello@sharmaco.in' }),
    ['history', 'Old brand', 'ink'], ['magic', 'New brand', 'orange']),

  'packaging-design-d2c-india': () => L.win('orange', brand({ mark: 'yb', name: 'Your Bites', colors: [['#E8710A', 'Saffron'], ['#3B1F0E', 'Cocoa'], ['#34A853', 'Leaf'], ['#FFF1E0', 'Cream', true]], line: 'Real snacks.<br>Real taste.', art: packArt('#E8710A', '#B8430A', '#FDE7D3', 'yb'), email: 'hello@yourbites.in', iconLabel: 'Box label' }),
  [['box-open', 'orange', 'Shelf-ready packaging', 'Box, pouch and labels', 'bl']]),

  'brand-colours-and-fonts': () => L.win('pink', brand({ mark: 'ys', name: 'Your Studio', colors: [['#D01884', 'Rose'], ['#24113A', 'Plum'], ['#F9AB00', 'Gold', true], ['#FDE7F3', 'Blush', true]], line: 'Bold colour.<br>Clear type.', art: art.spaArt(), email: 'hello@yourstudio.in', iconLabel: 'Favicon' }),
  [['palette', 'pink', '4 colours, 2 fonts', 'Used everywhere', 'bl']])
};
