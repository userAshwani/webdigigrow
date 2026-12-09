// Cover scenes for mobile app articles.

import * as art from '../home-art/illustrations.mjs';
import { dashPhone } from './kit.mjs';
import * as L from './layouts.mjs';
import { app, chat, dash, doc, flow, mapScreen } from './screens.mjs';

// Sample app screens reused across several covers.
const food = (t = 'orange') => app({ t, brand: ['utensils', 'Your Kitchen', 'bell'], search: 'Search dishes, cuisines…', banner: { art: art.thaliArt(), pill: ['Today’s special', 'amber'], title: 'North Indian thali', sub: 'Fresh from Your Kitchen' }, tabs: ['All', 'Popular', 'Veg'],
  items: [[{ art: art.samosaArt() }, t, 'Samosa platter', 'stars', 'fa:plus'], [{ art: art.bowlArt() }, t, 'Paneer power bowl', 'stars', 'fa:plus']], cta: ['shopping-bag', 'View cart · 2 items'] });
const booking = (t = 'violet') => app({ t, head: ['Book a visit', 'chevron-left', 'heart'], banner: { art: art.spaArt(), title: 'Your Spa & Salon', sub: 'Relaxing massage · 60 min' }, label: 'Available today',
  items: [['clock', t, '11:00 am', 'With Neha', 'fa:plus'], ['clock', t, '5:30 pm', 'With Priya', 'fa:check'], ['clock', t, '7:00 pm', 'With Neha', 'fa:plus']], cta: ['check-circle', 'Confirm booking'] });
const store = (t = 'red') => app({ t, brand: ['shopping-bag', 'Your Store', 'shopping-cart'], search: 'Search products…', banner: { art: art.rackArt(), pill: ['New arrivals', 'red'], title: 'Fresh styles every week' }, tabs: ['All', 'Watches', 'Audio'],
  items: [[{ art: art.watchArt() }, t, 'Classic watch', 'stars', 'fa:heart'], [{ art: art.headphonesArt() }, t, 'Wireless headphones', 'stars', 'fa:heart']], nav: ['home', 'th-large', 'heart', 'user'] });
const doctor = (t = 'teal') => app({ t, brand: ['heartbeat', 'Your Hospital', 'bell'], search: 'Search doctors, tests…', banner: { art: art.clinicArt(), pill: ['Video consult', 'teal'], title: 'See a doctor from home' }, label: 'Available today',
  items: [['user-md', 'teal', 'Dr. Mehta · Physician', '12 yrs · 4:30 pm', 'fa:video'], ['user-md', 'blue', 'Dr. Rao · Dentist', '9 yrs · 6:00 pm', 'fa:calendar-check'], ['vial', 'orange', 'Blood test at home', 'Report in 24 h', 'fa:plus']], nav: ['home', 'calendar-alt', 'file-medical', 'user'] });

export const appCovers = {
  'android-app-development-business': () => L.phones('green', store('green'), food('orange'),
    [['b:android', 'green', 'Built for Android', 'Fast on budget phones', 'tl'], ['b:google-play', 'blue', 'Live on Google Play', '4.8 rating', 'br']]),

  'ios-app-development-india': () => L.phones('blue', booking('blue'),
    app({ t: 'blue', head: ['Sign in', 'chevron-left', 'question'], banner: { icon: 'user-shield', title: 'Welcome back to Your Spa', sub: 'Sign in with Face ID' }, label: 'Your bookings',
      items: [['calendar-check', 'blue', 'Massage · 60 min', 'Tomorrow, 5:30 pm', 'fa:chevron-right'], ['gift', 'violet', 'Gift card', 'Balance available', ''], ['star', 'amber', 'Rate your visit', 'Last Sunday', 'fa:chevron-right']], cta: ['fingerprint', 'Continue with Face ID'] }),
    [['b:apple', 'ink', 'Made for iPhone', 'App Store ready', 'tl'], ['shield-alt', 'green', 'Face ID login', 'Secure and quick', 'br']]),

  'app-development-india-guide': () => L.phones('orange', food('orange'), booking('violet'),
    [['check', 'green', 'Order placed', 'Paid with UPI', 'tl'], ['bell', 'violet', 'Reminder sent', 'Visit tomorrow, 5:30 pm', 'br']]),

  'app-development-cost-india': () => L.docWin('violet', doc({ t: 'violet', url: 'scope.yourapp.in', icon: 'mobile-alt', title: 'What shapes your app’s cost', sub: 'Scope agreed before the quote',
    items: [['Android, iOS or both', 'done', 'Both'], ['Number of screens and user types', 'done', '24 screens'], ['Login, payments and maps', 'done', 'UPI + maps'], ['Admin panel for your team', 'done', 'Included'], ['Chat, video or offline mode', 'doing', 'Chat only'], ['Support after launch', 'todo', '6 months']],
    ring: [100, 'Scope ready', 'Fixed'], side: [['layer-group', 'violet', 'Phase 1 first', 'Launch, then grow'], ['file-signature', 'blue', 'Written quote', 'Milestone payments'], ['code-branch', 'green', 'One codebase', 'Android + iOS']] }),
  [['calculator', 'violet', 'Clear cost', 'Feature by feature', 'bl']]),

  'app-developer-delhi-ncr': () => L.phones('blue', doctor('teal'), store('red'),
    [['map-marker-alt', 'blue', 'Delhi NCR team', 'Meet us in person', 'tl'], ['b:google-play', 'green', 'Launched on both stores', 'Android &amp; iOS', 'br']]),

  'how-to-make-an-app-for-business': () => L.win('blue', flow({ t: 'blue', title: 'From idea to app store', sub: 'Your app · 6 steps', nodes: [
    [20, 40, 'lightbulb', 'amber', '1. Idea', 'What problem it solves'],
    [415, 40, 'clipboard-list', 'blue', '2. Plan', 'Features and screens'],
    [810, 40, 'pencil-ruler', 'violet', '3. Design', 'Clickable prototype'],
    [810, 300, 'code', 'teal', '4. Build', 'Weekly test builds'],
    [415, 300, 'vial', 'orange', '5. Test', 'Real phones, real users'],
    [20, 300, 'rocket', 'green', '6. Launch', 'Play Store & App Store']
  ], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] }),
  [['mobile-alt', 'blue', 'Your app, step by step', 'Clear at every stage', 'bl']], { h: 600 }),

  'native-vs-hybrid-app': () => L.vsPhones('violet', store('blue'), store('violet'), ['b:android', 'Native apps', 'blue'], ['layer-group', 'Hybrid apps', 'violet']),

  'react-native-vs-flutter-business-app': () => L.vsPhones('teal', food('blue'), booking('teal'), ['b:react', 'React Native', 'blue'], ['feather-alt', 'Flutter', 'teal']),

  'app-requirements-document': () => L.docWin('blue', doc({ t: 'blue', url: 'docs.yourapp.in', icon: 'file-alt', title: 'App requirements · v1.2', sub: 'Your Delivery App · shared with the team',
    items: [['Who uses the app: customers, riders, admin', 'done'], ['Main journeys: order, pay, track', 'done'], ['Screens list with rough sketches', 'done'], ['Payments, maps and notifications', 'done'], ['Admin reports and settings', 'doing'], ['Launch date and success measures', 'todo']],
    ring: [70, 'Document ready'], side: [['users', 'blue', '3 user types', 'Customer · rider · admin'], ['th-large', 'violet', '24 screens', 'Sketched'], ['comments', 'green', '12 comments', 'Resolved']] }),
  [['file-signature', 'blue', 'Signed off', 'Ready for a quote', 'bl']]),

  'mvp-app-development': () => L.docWin('orange', doc({ t: 'orange', url: 'mvp.yourstartup.in', icon: 'rocket', title: 'MVP feature list', sub: 'Launch small, learn fast',
    items: [['Sign up with phone OTP', 'done', 'Must have'], ['Browse and book a service', 'done', 'Must have'], ['Pay with UPI', 'done', 'Must have'], ['Ratings and reviews', 'doing', 'Must have'], ['Referral rewards', 'todo', 'Later'], ['Loyalty points and wallet', 'todo', 'Later']],
    ring: [65, 'MVP built'], side: [['calendar-alt', 'orange', '8 weeks', 'To first release'], ['users', 'blue', '200 beta users', 'Feedback weekly'], ['chart-line', 'green', 'Learn, then add', 'Data-led roadmap']] }),
  [['flask', 'orange', 'Test the idea', 'Before building it all', 'bl']]),

  'publish-app-play-store-app-store': () => L.phones('green',
    app({ t: 'green', head: ['', 'chevron-left', 'search'], banner: { icon: 'utensils', title: 'Your Kitchen', sub: 'Food & drink · 4.8 ★ · 10K+ downloads' }, label: 'What’s new',
      items: [['star', 'amber', '4.8 rating', '2,140 reviews', ''], ['download', 'green', '10K+ downloads', 'Rated for 3+', ''], ['shield-alt', 'blue', 'Data safety', 'Encrypted in transit', 'fa:chevron-right']], cta: ['download', 'Install'] }),
    food('orange'),
    [['b:google-play', 'green', 'Approved on Google Play', 'Live in 2 days', 'tl'], ['b:app-store-ios', 'blue', 'Approved on App Store', 'Review passed', 'br']]),

  'food-delivery-app-development': () => L.phones('orange', food('orange'),
    mapScreen({ t: 'orange', title: 'Track order', tags: [['Your Kitchen', 30, 440], ['Home', 250, 40]], sheet: ['motorcycle', 'Arriving in 12 min', 'Rahul is on the way', 'Call rider', 'phone'] }),
    [['check', 'green', 'Order placed', 'Paid with UPI', 'tl'], ['motorcycle', 'orange', 'Live tracking', 'Rider on the map', 'br']]),

  'ecommerce-app-vs-mobile-website': () => L.vsPhones('red', store('red'),
    app({ t: 'blue', head: ['yourstore.in', 'lock', 'redo'], search: 'Search products…', banner: { art: art.rackArt(), title: 'Fresh styles every week' }, items: [[{ art: art.shoeArt() }, 'blue', 'Running shoes', 'stars', 'fa:shopping-cart'], [{ art: art.booksArt() }, 'blue', 'Book bundle', 'stars', 'fa:shopping-cart']], cta: ['b:whatsapp', 'Order on WhatsApp'] }),
    ['mobile-alt', 'Store app', 'red'], ['globe', 'Mobile website', 'blue']),

  'healthcare-app-development-india': () => L.phones('teal', doctor('teal'),
    chat({ t: 'teal', name: 'Dr. Mehta', icon: 'user-md', sub: 'Video consult · today', msgs: [['bot', 'Hello! I have checked your reports. Your sugar levels are much better.'], ['me', 'Thank you doctor. Should I continue the same medicine?'], ['bot', 'Yes, continue for one more month. I have sent the prescription.']], card: ['file-prescription', 'Prescription sent', 'Download PDF'] }),
    [['video', 'teal', 'Video consults', 'From home', 'tl'], ['shield-alt', 'green', 'Records kept private', 'Encrypted storage', 'br']]),

  'elearning-app-development': () => L.phones('violet',
    app({ t: 'violet', brand: ['graduation-cap', 'Your Academy', 'bell'], banner: { art: art.booksArt(), pill: ['Continue', 'violet'], title: 'Physics · Class 11', sub: 'Lesson 8 of 24' }, label: 'Today’s lessons',
      items: [['play-circle', 'violet', 'Laws of motion', 'Video · 18 min', 'fa:play'], ['file-pdf', 'red', 'Notes: Friction', 'PDF · 6 pages', 'fa:download'], ['tasks', 'green', 'Weekly test', '20 questions', 'fa:chevron-right']], nav: ['home', 'book-open', 'trophy', 'user'] }),
    app({ t: 'green', head: ['Weekly test', 'times', 'clock'], banner: { icon: 'question', title: 'Question 7 of 20', sub: 'A block slides down a smooth slope…', pill: ['12:40 left', 'amber'] },
      items: [['circle', 'blue', 'A. 4.9 m/s²', '', ''], ['check-circle', 'green', 'B. 9.8 m/s²', 'Your answer', ''], ['circle', 'blue', 'C. 2.5 m/s²', '', ''], ['circle', 'blue', 'D. 0 m/s²', '', '']], cta: ['arrow-right', 'Next question'] }),
    [['play-circle', 'violet', 'Learn anywhere', 'Videos, notes, tests', 'tl'], ['trophy', 'amber', 'Rank 12 of 340', 'Weekly test', 'br']]),

  'field-sales-tracking-app': () => L.phones('blue',
    mapScreen({ t: 'blue', title: 'Today’s route', tags: [['Gupta Stores', 120, 260], ['Sharma Traders', 210, 40]], sheet: ['store', 'Next visit: Sharma Traders', '2.4 km · 9 min', 'Check in here', 'map-marker-alt'] }),
    app({ t: 'blue', head: ['My visits', 'bars', 'plus'], tabs: ['Today', 'Week', 'Orders'], items: [['check-circle', 'green', 'Gupta Stores', 'Order taken · 10:20 am', 'Done'], ['check-circle', 'green', 'Mehta Agencies', 'Payment collected', 'Done'], ['map-marker-alt', 'blue', 'Sharma Traders', 'Next · 2.4 km', 'Go'], ['clock', 'orange', 'Kapoor Mart', '4:30 pm', 'Later']], cta: ['plus', 'New order'] }),
    [['route', 'blue', 'Live location', 'Visits checked in', 'tl'], ['clipboard-check', 'green', '8 orders today', 'Synced to office', 'br']]),

  'mobile-app-security': () => L.phones('green',
    app({ t: 'green', head: ['Verify it’s you', 'chevron-left', 'question'], banner: { icon: 'shield-alt', title: 'Enter the OTP sent to +91 98••• ••210', sub: 'Code expires in 0:45' }, label: 'Security',
      items: [['fingerprint', 'green', 'Fingerprint login', 'On', 'fa:toggle-on'], ['lock', 'blue', 'Data encrypted', 'On this phone and server', ''], ['mobile-alt', 'orange', 'Trusted devices', '1 device', 'fa:chevron-right']], cta: ['check-circle', 'Verify and continue'] }),
    app({ t: 'red', head: ['Security alerts', 'bars', 'cog'], items: [['shield-alt', 'green', 'Login from new phone', 'Approved by you', 'OK'], ['ban', 'red', 'Blocked: 5 wrong PINs', 'Account locked 30 min', 'Safe'], ['key', 'blue', 'Password changed', 'Yesterday', 'OK'], ['bug', 'orange', 'Security update', 'Version 2.4.1 installed', 'Done']], nav: ['home', 'shield-alt', 'bell', 'user'] }),
    [['lock', 'green', 'Encrypted end to end', 'Data in transit and at rest', 'tl'], ['user-shield', 'blue', 'OTP + biometrics', 'Safe logins', 'br']]),

  'push-notification-strategy': () => L.phones('pink',
    app({ t: 'pink', head: ['Notifications', 'chevron-left', 'cog'], tabs: ['All', 'Offers', 'Orders'], items: [['shopping-bag', 'pink', 'Your order is on its way', 'Arriving by 7 pm · now', 'fa:chevron-right'], ['heart', 'red', 'Back in stock', 'The watch you saved · 1 h', 'fa:chevron-right'], ['gift', 'violet', 'Birthday offer for you', 'Valid this week · 3 h', 'fa:chevron-right'], ['star', 'amber', 'How was your order?', 'Rate it · yesterday', 'fa:chevron-right']], nav: ['home', 'bell', 'heart', 'user'] }),
    store('pink'),
    [['bell', 'pink', 'Back in stock', 'The watch you saved', 'tl'], ['chart-line', 'green', 'Opened by 38%', 'Personal and timely', 'br']]),

  'app-maintenance-after-launch': dashPhone('blue',
    { url: 'console.yourapp.in', logo: 'tools', nav: ['th-large', 'bug', 'sync-alt', 'users', 'cog'], title: 'App health', search: 'Search issues', btn: ['upload', 'New release'],
      kpis: [['shield-alt', 'green', 'Crash-free users', '99.8%', 'up'], ['users', 'blue', 'Active users', '12.4K', '+8%'], ['star', 'amber', 'Store rating', '4.8'], ['code-branch', 'violet', 'Version', '2.4.1', 'latest']],
      chart: { title: 'Daily active users', tag: '30 days', type: 'line', legend: [['blue', 'Android'], ['green', 'iOS']] },
      list: { title: 'Maintenance log', rows: [['sync-alt', 'blue', 'Android 15 update', 'Tested and released', ['Done', 'green']], ['bug', 'orange', 'Fixed login bug', 'Affected 0.2% users', ['Fixed', 'green']], ['shield-alt', 'teal', 'Security patch', 'Libraries updated', ['Done', 'green']], ['star', 'amber', 'New feature', 'Saved addresses', ['In test', 'amber']]] } },
    { head: ['What’s new', 'chevron-left', 'share-alt'], banner: { icon: 'rocket', title: 'Version 2.4.1', sub: 'Faster checkout and bug fixes', pill: ['Updated today', 'green'] }, items: [['bolt', 'green', 'Checkout 2x faster', '', ''], ['bug', 'orange', 'Login issue fixed', '', ''], ['map-marker-alt', 'blue', 'Saved addresses', 'New', '']], cta: ['sync-alt', 'Update now'] },
    [['wrench', 'blue', 'Updates every month', 'Same team that built it', 'bl']]),

  'upi-payment-integration-app': () => L.phones('violet',
    app({ t: 'violet', head: ['Payment', 'chevron-left', 'lock'], banner: { icon: 'qrcode', title: 'Pay Your Store', sub: 'Order #4821 · 2 items' }, label: 'Pay using',
      items: [['mobile-alt', 'violet', 'Any UPI app', 'Pay with your UPI ID', 'fa:check-circle'], ['qrcode', 'blue', 'Scan QR code', 'From another phone', 'fa:chevron-right'], ['credit-card', 'orange', 'Debit or credit card', 'Visa, Mastercard, RuPay', 'fa:chevron-right'], ['university', 'teal', 'Net banking', 'All major banks', 'fa:chevron-right']], cta: ['lock', 'Pay securely'] }),
    app({ t: 'green', head: ['', 'times', 'share-alt'], banner: { icon: 'check', title: 'Payment successful', sub: 'UPI ref 4128 7730 2219', pill: ['Paid', 'green'] }, label: 'Order summary',
      items: [['shopping-bag', 'green', 'Order #4821', 'Confirmed', ''], ['truck', 'blue', 'Delivery', 'Tomorrow by 7 pm', ''], ['file-invoice', 'orange', 'Invoice', 'Sent on WhatsApp', 'fa:download']], cta: ['home', 'Back to shop'] }),
    [['bolt', 'violet', 'Paid in 5 seconds', 'Any UPI app', 'tl'], ['check-circle', 'green', 'Auto-confirmed', 'No screenshots needed', 'br']]),

  'app-admin-panel-features': dashPhone('violet',
    { url: 'admin.yourapp.in', logo: 'user-cog', nav: ['th-large', 'shopping-bag', 'users', 'bell', 'cog'], title: 'Admin panel', search: 'Search orders, users', btn: ['bell', 'Send offer'],
      kpis: [['shopping-bag', 'violet', 'Orders today', '284', '+12%'], ['users', 'blue', 'New users', '96', '+20%'], ['motorcycle', 'orange', 'Riders online', '22'], ['star', 'amber', 'Avg. rating', '4.7']],
      chart: { title: 'Orders by hour', tag: 'Today', type: 'bars', data: [20, 35, 60, 85, 70, 45, 90] },
      list: { title: 'Live orders', tag: ['Live', 'green', 'circle'], rows: [['RS', 'blue', '#4821 · 2 items', 'Sector 18 · rider assigned', ['On the way', 'blue']], ['AK', 'orange', '#4820 · 4 items', 'Sector 62 · preparing', ['Preparing', 'amber']], ['PM', 'green', '#4819 · 1 item', 'Delivered 2 min ago', ['Delivered', 'green']]] } },
    { head: ['Orders', 'bars', 'filter'], tabs: ['New', 'Preparing', 'Done'], items: [['shopping-bag', 'violet', '#4822 · Paneer bowl', 'Accept within 2 min', 'fa:check'], ['shopping-bag', 'violet', '#4821 · Thali', 'Rider assigned', ''], ['shopping-bag', 'violet', '#4820 · Samosa', 'Preparing', '']], nav: ['th-large', 'shopping-bag', 'chart-bar', 'cog'] },
    [['user-cog', 'violet', 'Run it all from one place', 'Orders, users, offers', 'bl']]),

  'saas-product-development': () => L.win('blue', dash({ t: 'blue', url: 'app.yoursaas.in', logo: 'cloud', nav: ['th-large', 'users', 'credit-card', 'chart-line', 'cog'], title: 'Your SaaS · Overview', search: 'Search accounts', btn: ['user-plus', 'Invite team'],
    kpis: [['users', 'blue', 'Active accounts', '1,240', '+9%'], ['sync-alt', 'green', 'Renewal rate', '94%', 'up'], ['user-plus', 'violet', 'Trials this week', '86'], ['headset', 'orange', 'Open tickets', '7']],
    chart: { title: 'Accounts by plan', type: 'donut', data: [[50, 'blue'], [35, 'violet'], [15, 'green']], legend: [['blue', 'Starter'], ['violet', 'Growth'], ['green', 'Enterprise']] },
    list: { title: 'New sign-ups', rows: [['AC', 'blue', 'Acme Clinics', 'Growth plan · 12 users', ['Trial', 'amber']], ['SK', 'green', 'Sharma Kitchens', 'Starter · 3 users', ['Paid', 'green']], ['MD', 'violet', 'Metro Distributors', 'Enterprise · 40 users', ['Paid', 'green']], ['NI', 'orange', 'Nova Interiors', 'Starter · 2 users', ['Trial', 'amber']]] } }),
  [['cloud', 'blue', 'Multi-tenant cloud', 'Scales as you grow', 'bl']]),

  'ui-ux-design-that-converts': () => L.phones('pink',
    app({ t: 'pink', head: ['Checkout', 'chevron-left', 'lock'], banner: { art: art.shoeArt(), title: 'Running shoes · Size 9', sub: 'Delivery by tomorrow' }, label: 'Step 2 of 2',
      items: [['map-marker-alt', 'blue', 'Home · Sector 18, Noida', 'Change', 'fa:check-circle'], ['mobile-alt', 'pink', 'Pay with UPI', 'Saved', 'fa:check-circle'], ['undo', 'green', 'Free 7-day returns', 'No questions asked', '']], cta: ['lock', 'Place order'] }),
    store('pink'),
    [['mouse-pointer', 'pink', 'One clear action', 'Per screen', 'tl'], ['arrow-up', 'green', 'Checkout in 2 steps', 'Fewer drop-offs', 'br']])
};
