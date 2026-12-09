// Cover scenes for CRM, business software, automation and AI articles.

import * as art from '../home-art/illustrations.mjs';
import { dashPhone, sitePhone } from './kit.mjs';
import * as L from './layouts.mjs';
import { app, chat, dash, doc, flow, iconArt, invoice, site, social } from './screens.mjs';

const crmKpis = [['user-plus', 'blue', 'New leads', '128', '+18%'], ['phone', 'orange', 'Follow-ups today', '24', '8 done'], ['handshake', 'green', 'Deals won', '36', '+12%'], ['stopwatch', 'violet', 'Avg. reply time', '6 min', 'faster']];

export const softwareCovers = {
  'best-crm-for-real-estate-india': dashPhone('violet',
    { url: 'crm.yourrealty.in', logo: 'building', nav: ['th-large', 'users', 'city', 'calendar-alt', 'b:whatsapp'], title: 'Property leads', search: 'Search buyers', btn: ['plus', 'Add lead'],
      kpis: [['user-plus', 'blue', 'New leads', '86', '+24%'], ['calendar-check', 'orange', 'Site visits', '19', 'this week'], ['handshake', 'green', 'Bookings', '7', '+3'], ['city', 'violet', 'Projects', '4', 'live']],
      chart: { title: 'Leads by source', tag: 'This month', type: 'donut', data: [[40, 'blue'], [25, 'green'], [20, 'orange'], [15, 'violet']], legend: [['blue', 'Property portals'], ['green', 'WhatsApp'], ['orange', 'Website'], ['violet', 'Walk-in']] },
      list: { title: 'Site visits today', tag: ['Auto reminders on', 'green', 'bell'], rows: [['RS', 'blue', '3 BHK · Sector 150', '11:00 am · Noida', ['Confirmed', 'green']], ['AK', 'orange', '2 BHK · Golf Course Rd', '1:30 pm · Gurugram', ['Pending', 'amber']], ['PM', 'green', 'Plot · Greater Noida', '4:00 pm', ['Confirmed', 'green']], ['VG', 'violet', 'Office · Saket', '6:00 pm', ['New', 'blue']]] } },
    { head: ['Lead details', 'chevron-left', 'phone'], banner: { art: art.industryArt.realEstate(), title: '3 BHK · Sector 150', sub: 'Ready to move' }, label: 'Follow-ups', items: [['phone', 'green', 'Call back', 'Today, 6 pm', 'fa:phone'], ['b:whatsapp', 'green', 'Brochure sent', 'WhatsApp · read', ''], ['car', 'orange', 'Site visit', 'Sat, 11 am', '']], cta: ['calendar-check', 'Book site visit'] },
    [['bell', 'violet', 'Follow-up due', 'Call Rahul at 6 pm', 'bl']]),

  'crm-for-education-institutes': dashPhone('orange',
    { url: 'admissions.youracademy.in', logo: 'graduation-cap', nav: ['th-large', 'user-graduate', 'calendar-alt', 'b:whatsapp', 'chart-bar'], title: 'Admissions 2027', search: 'Search students', btn: ['plus', 'Add enquiry'],
      kpis: [['user-plus', 'orange', 'Enquiries', '312', '+22%'], ['chalkboard-teacher', 'blue', 'Demo classes', '64'], ['file-signature', 'green', 'Admissions', '118', '+15%'], ['rupee-sign', 'violet', 'Fees pending', '23']],
      chart: { title: 'Enquiries by course', type: 'donut', data: [[40, 'orange'], [35, 'blue'], [25, 'green']], legend: [['orange', 'NEET'], ['blue', 'JEE'], ['green', 'Class 9–10']] },
      list: { title: 'Follow-ups today', tag: ['Auto WhatsApp on', 'green', 'b:whatsapp'], rows: [['AS', 'orange', 'Aarav S. · NEET', 'Parent asked about fees', ['Call', 'amber']], ['RK', 'blue', 'Riya K. · JEE', 'Demo class Sat 11 am', ['Booked', 'green']], ['MJ', 'green', 'Manav J. · Class 10', 'Form submitted', ['New', 'blue']], ['PT', 'violet', 'Pooja T. · NEET', 'Admission confirmed', ['Won', 'green']]] } },
    { head: ['Enquiry', 'chevron-left', 'phone'], banner: { art: art.industryArt.school(), title: 'Aarav Sharma · NEET', sub: 'Parent: +91 98••• ••210' }, label: 'Timeline', items: [['globe', 'blue', 'Website form', 'Mon, 10:20 am', ''], ['b:whatsapp', 'green', 'Brochure sent', 'Auto · read', ''], ['calendar-check', 'orange', 'Demo class', 'Sat, 11 am', 'fa:bell']], cta: ['phone', 'Call parent'] },
    [['user-graduate', 'orange', 'No enquiry missed', 'Every parent followed up', 'bl']]),

  'lead-management-system': dashPhone('blue',
    { url: 'leads.yourbusiness.in', logo: 'funnel-dollar', nav: ['th-large', 'inbox', 'users', 'bell', 'chart-bar'], title: 'Lead pipeline', search: 'Search leads', btn: ['plus', 'New lead'], kpis: crmKpis,
      chart: { title: 'Leads by source', tag: 'This month', type: 'line', legend: [['blue', 'Website'], ['green', 'WhatsApp'], ['amber', 'Google Ads']] },
      list: { title: 'Assigned to you', tag: ['Auto follow-up on', 'green', 'bolt'], rows: [['RS', 'blue', 'Rohit S. · Website', 'Quote request · 10 min ago', ['New', 'blue']], ['AK', 'amber', 'Anita K. · Google Ads', 'Call back at 4 pm', ['Due', 'amber']], ['PM', 'green', 'Pawan M. · WhatsApp', 'Sent price list', ['Contacted', 'violet']], ['VG', 'violet', 'Vikas G. · Referral', 'Order confirmed', ['Won', 'green']]] } },
    { head: ['New lead', 'chevron-left', 'ellipsis-h'], banner: { icon: 'user-plus', title: 'Rohit Sharma', sub: 'Website · Quote request', pill: ['Hot lead', 'red'] }, label: 'Next steps', items: [['phone', 'green', 'Call within 10 min', 'Assigned to you', 'fa:phone'], ['b:whatsapp', 'green', 'Send brochure', 'Template ready', 'fa:paper-plane'], ['calendar-alt', 'blue', 'Follow-up', 'Tomorrow, 11 am', 'fa:bell']], cta: ['check', 'Mark as contacted'] },
    [['inbox', 'blue', 'All leads in one place', 'Website, ads, WhatsApp', 'bl']]),

  'zoho-crm-vs-custom-crm': () => L.vsWindows('violet',
    dash({ t: 'blue', url: 'crm.example.com', logo: 'cubes', nav: ['th-large', 'users', 'tasks', 'chart-bar', 'puzzle-piece'], title: 'Ready-made CRM', search: 'Search', btn: ['plus', 'New'],
      kpis: [['users', 'blue', 'Users', '10', 'per seat'], ['puzzle-piece', 'orange', 'Add-ons', '6'], ['th-large', 'teal', 'Modules', '28'], ['cog', 'violet', 'Setup', 'Settings']],
      chart: { title: 'Deals', type: 'bars' }, list: { title: 'Fields to fill', rows: [['list', 'blue', 'Lead source', 'Required', ''], ['list', 'blue', 'Industry', 'Required', ''], ['list', 'blue', 'Annual revenue', 'Optional', '']] } }),
    dash({ t: 'violet', url: 'crm.yourbusiness.in', logo: 'layer-group', nav: ['th-large', 'users', 'b:whatsapp', 'file-invoice', 'chart-bar'], title: 'Your CRM', search: 'Search leads', btn: ['plus', 'New lead'], kpis: crmKpis,
      chart: { title: 'Leads', type: 'line', legend: [['violet', 'Website'], ['green', 'WhatsApp']] }, list: { title: 'Today', rows: [['RS', 'blue', 'Website enquiry', 'Call at 4 pm', ['Due', 'amber']], ['PM', 'green', 'WhatsApp order', 'Invoice sent', ['Won', 'green']], ['AK', 'orange', 'Dealer lead', 'Visit tomorrow', ['New', 'blue']]] } }),
    ['cubes', 'Zoho CRM', 'blue'], ['layer-group', 'Custom CRM', 'violet']),

  'custom-crm-development-cost': () => L.docWin('violet', doc({ t: 'violet', url: 'scope.yourcrm.in', icon: 'users-cog', title: 'Your CRM scope', sub: 'Modules that shape the cost',
    items: [['Leads from website, ads and WhatsApp', 'done', 'Phase 1'], ['Pipeline, follow-ups and reminders', 'done', 'Phase 1'], ['Quotes and GST invoices', 'done', 'Phase 1'], ['Mobile app for field staff', 'doing', 'Phase 2'], ['Reports and owner dashboard', 'done', 'Phase 1'], ['Accounting software sync', 'todo', 'Phase 2']],
    ring: [100, 'Scope agreed', 'Fixed'], side: [['users', 'violet', '15 users', 'No per-seat fees'], ['layer-group', 'blue', '2 phases', 'Launch in 6 weeks'], ['key', 'green', 'You own it', 'Code and data']] }),
  [['calculator', 'violet', 'Clear written quote', 'Module by module', 'bl']]),

  'crm-system-for-sales-team-india': dashPhone('blue',
    { url: 'sales.yourbusiness.in', logo: 'chart-line', nav: ['th-large', 'users', 'tasks', 'trophy', 'chart-bar'], title: 'Sales team', search: 'Search deals', btn: ['plus', 'New deal'],
      kpis: [['handshake', 'green', 'Deals won', '36', '+12%'], ['phone', 'blue', 'Calls made', '418'], ['calendar-check', 'orange', 'Meetings', '52'], ['percentage', 'violet', 'Win rate', '28%', '+4']],
      chart: { title: 'Team performance', tag: 'This month', type: 'bars', data: [55, 72, 48, 88, 64] },
      list: { title: 'Leaderboard', tag: ['Month', 'ink'], rows: [['NS', 'green', 'Neha S.', '12 deals · North zone', ['#1', 'green']], ['RV', 'blue', 'Rahul V.', '9 deals · South zone', ['#2', 'blue']], ['IA', 'orange', 'Imran A.', '8 deals · East zone', ['#3', 'amber']], ['PK', 'violet', 'Priya K.', '7 deals · West zone', ['#4', 'violet']]] } },
    { head: ['My day', 'bars', 'bell'], tabs: ['Calls', 'Meetings', 'Tasks'], items: [['phone', 'green', 'Call Mehta Agencies', '10:30 am · quote follow-up', 'fa:phone'], ['phone', 'green', 'Call Kapoor Mart', '12:00 pm · new order', 'fa:phone'], ['handshake', 'blue', 'Meet Gupta Stores', '3:00 pm · Sector 18', 'fa:map-marker-alt'], ['file-invoice', 'orange', 'Send quote', 'Sharma Traders', 'fa:paper-plane']], nav: ['home', 'users', 'tasks', 'user'] },
    [['trophy', 'amber', 'Target 82% done', '6 days left', 'bl']]),

  'inventory-management-software': dashPhone('teal',
    { url: 'stock.yourbusiness.in', logo: 'boxes', nav: ['th-large', 'boxes', 'warehouse', 'truck', 'chart-bar'], title: 'Inventory', search: 'Search SKU or barcode', btn: ['barcode', 'Scan item'],
      kpis: [['boxes', 'teal', 'Items in stock', '2,380'], ['exclamation-triangle', 'orange', 'Low stock', '14', 'reorder'], ['truck', 'blue', 'Inward today', '320'], ['warehouse', 'violet', 'Warehouses', '3']],
      chart: { title: 'Stock by category', type: 'bars', data: [82, 58, 70, 18, 64, 45] },
      list: { title: 'Reorder soon', tag: ['Auto PO on', 'green', 'bolt'], rows: [['tag', 'orange', 'Labels (roll)', '18 left · min 50', ['Low', 'red']], ['box', 'amber', 'Boxes 12×12', '42 left · min 100', ['Low', 'amber']], ['tape', 'teal', 'Packing tape', '230 left', ['OK', 'green']], ['pallet', 'blue', 'Pallets', '64 left', ['OK', 'green']]] } },
    { head: ['Scan item', 'chevron-left', 'bolt'], banner: { icon: 'barcode', title: 'Labels (roll) · SKU 2041', sub: 'Rack B-4 · Warehouse 1', pill: ['Low stock', 'red'] }, items: [['plus', 'green', 'Stock in', 'Add received items', 'fa:chevron-right'], ['minus', 'orange', 'Stock out', 'Dispatch to order', 'fa:chevron-right'], ['exchange-alt', 'blue', 'Transfer', 'To Warehouse 2', 'fa:chevron-right']], cta: ['shopping-cart', 'Create purchase order'] },
    [['barcode', 'teal', 'Scan with any phone', 'Stock updates live', 'bl']]),

  'attendance-hr-software': dashPhone('green',
    { url: 'hr.yourbusiness.in', logo: 'user-clock', nav: ['th-large', 'users', 'calendar-alt', 'file-invoice-dollar', 'cog'], title: 'Attendance today', search: 'Search staff', btn: ['download', 'Export'],
      kpis: [['user-check', 'green', 'Present', '142', '94%'], ['user-clock', 'orange', 'Late', '6'], ['umbrella-beach', 'blue', 'On leave', '4'], ['map-marker-alt', 'violet', 'In the field', '18']],
      chart: { title: 'Attendance this week', type: 'bars', data: [92, 95, 90, 96, 94, 88] },
      list: { title: 'Leave requests', tag: ['3 pending', 'amber'], rows: [['NS', 'blue', 'Neha S. · 2 days', 'Family function', ['Approve', 'green']], ['RV', 'orange', 'Rahul V. · 1 day', 'Medical', ['Approve', 'green']], ['IA', 'violet', 'Imran A. · half day', 'Bank work', ['Pending', 'amber']]] } },
    { brand: ['user-clock', 'Your Company HR', 'bell'], banner: { icon: 'fingerprint', title: 'Good morning, Neha', sub: 'Shift 9:30 am – 6:30 pm', pill: ['Office · in range', 'green'] }, label: 'This month', items: [['calendar-check', 'green', 'Present', '21 days', ''], ['umbrella-beach', 'blue', 'Leave balance', '8 days', 'fa:plus'], ['file-invoice-dollar', 'violet', 'Payslip', 'November ready', 'fa:download']], cta: ['fingerprint', 'Check in · 9:24 am'] },
    [['map-marker-alt', 'green', 'Check in by location', 'Selfie + GPS', 'bl']]),

  'customer-portal-development': () => L.web('blue',
    dash({ t: 'blue', url: 'my.yourbusiness.in', logo: 'door-open', nav: ['th-large', 'shopping-bag', 'file-invoice', 'headset', 'user'], title: 'Welcome back, Sharma Traders', sub: 'Customer portal', search: 'Search orders', btn: ['plus', 'Place order'],
      kpis: [['shopping-bag', 'blue', 'Open orders', '3'], ['truck', 'green', 'In transit', '2'], ['file-invoice', 'orange', 'Invoices due', '1'], ['headset', 'violet', 'Open tickets', '1']],
      chart: { title: 'Your orders', tag: '6 months', type: 'bars', data: [40, 55, 48, 70, 62, 85] },
      list: { title: 'Recent activity', rows: [['truck', 'green', 'Order #2041 shipped', 'Arrives Thursday', ['In transit', 'blue']], ['file-invoice', 'orange', 'Invoice INV-2040', 'Download GST copy', ['Due', 'amber']], ['headset', 'violet', 'Ticket #118', 'Reply from support', ['Answered', 'green']], ['redo', 'blue', 'Reorder last order', 'One click', ['Quick', 'blue']]] } }),
    app({ t: 'blue', head: ['Order #2041', 'chevron-left', 'share-alt'], banner: { icon: 'truck', title: 'Shipped · arrives Thursday', sub: '12 cartons · Delhi to Pune', pill: ['In transit', 'blue'] }, label: 'Tracking', items: [['check-circle', 'green', 'Order confirmed', 'Mon, 10:20 am', ''], ['check-circle', 'green', 'Packed', 'Tue, 4:00 pm', ''], ['truck', 'blue', 'Shipped', 'Wed, 9:00 am', ''], ['home', 'orange', 'Delivery', 'Thu, expected', '']], cta: ['file-invoice', 'Download invoice'] }),
    [['door-open', 'blue', 'Self-service 24/7', 'Fewer calls to your team', 'bl']], 700),

  'legacy-software-modernisation': () => L.vsWindows('blue',
    doc({ t: 'ink', url: 'old-system', icon: 'history', title: 'Old system · 2009', sub: 'Desktop only · one office PC', items: [['Manual backups on a pen drive', 'todo'], ['Reports in Excel by hand', 'todo'], ['No mobile access', 'todo'], ['Only one user at a time', 'todo']], ring: [20, 'Up to date'], side: [['exclamation-triangle', 'red', 'Unsupported', 'No security updates']] }),
    dash({ t: 'blue', url: 'app.yourbusiness.in', logo: 'rocket', title: 'New system', search: 'Search', btn: ['plus', 'New'],
      kpis: [['cloud', 'blue', 'Cloud', 'Backed up'], ['mobile-alt', 'green', 'Mobile', 'Any device'], ['users', 'violet', 'Users', '25'], ['bolt', 'orange', 'Reports', 'Live']],
      chart: { title: 'Orders', type: 'line', legend: [['blue', 'This year']] }, list: { title: 'Migrated', tag: ['Data moved', 'green', 'check'], rows: [['database', 'blue', '12 years of records', 'Checked and moved', ['Done', 'green']], ['users', 'violet', 'Customer list', '8,400 customers', ['Done', 'green']], ['file-invoice', 'orange', 'Invoices', 'All history', ['Done', 'green']]] } }),
    ['history', 'Old software', 'ink'], ['rocket', 'Modern system', 'blue']),

  'online-booking-system': sitePhone('violet', {
    url: 'yourspa.in/book', brand: ['spa', 'Your Spa & Salon'], links: ['Services', 'Stylists', 'Offers', 'Book'],
    cta: ['calendar-check', 'Book now'], pill: ['Open 7 days · 10 am – 9 pm', 'violet'],
    h1: 'Book your next visit in 30 seconds', mh: 'Book in 30 seconds',
    p: 'Pick a service, a stylist and a time that suits you. Pay online or at the salon, and get a reminder on WhatsApp.',
    btns: [['calendar-check', 'Book a slot'], ['b:whatsapp', 'WhatsApp', 'green']], trust: [['stars', '4.9 rating'], ['bell', 'WhatsApp reminders']],
    art: art.spaArt(), artNote: ['clock', 'Next free slot', 'Today, 5:30 pm', 'violet'],
    cards: [['spa', 'violet', 'Massage', '60 min'], ['cut', 'pink', 'Hair', 'Cut & colour'], ['hand-paper', 'teal', 'Nails', 'Manicure'], ['gift', 'amber', 'Packages', 'Bridal & more']]
  }, app({ t: 'violet', head: ['Book a visit', 'chevron-left', 'heart'], banner: { art: art.spaArt(), title: 'Relaxing massage · 60 min' }, label: 'Choose a time · Tue 13', items: [['clock', 'violet', '11:00 am', 'With Neha', 'fa:plus'], ['clock', 'violet', '5:30 pm', 'With Priya', 'fa:check'], ['clock', 'violet', '7:00 pm', 'With Neha', 'fa:plus']], cta: ['check-circle', 'Confirm booking'] }),
  [['bell', 'violet', 'Reminder sent', 'Visit tomorrow, 5:30 pm', 'bl']]),

  'clinic-management-software': dashPhone('teal',
    { url: 'clinic.yourclinic.in', logo: 'clinic-medical', nav: ['th-large', 'calendar-alt', 'user-injured', 'prescription', 'file-invoice'], title: 'Clinic today', search: 'Search patients', btn: ['plus', 'New appointment'],
      kpis: [['calendar-check', 'teal', 'Appointments', '42'], ['user-injured', 'blue', 'Walk-ins', '9'], ['prescription', 'violet', 'Prescriptions', '38'], ['file-invoice', 'green', 'Bills', '40']],
      chart: { title: 'Patients this week', type: 'bars', data: [60, 72, 55, 80, 90, 45] },
      list: { title: 'Queue', tag: ['Live', 'green', 'circle'], rows: [['AS', 'teal', 'Anil S. · Check-up', 'Dr. Mehta · Room 1', ['In room', 'blue']], ['RK', 'orange', 'Ritu K. · Follow-up', 'Dr. Mehta · next', ['Waiting', 'amber']], ['MJ', 'violet', 'Mohan J. · Cleaning', 'Dr. Rao · Room 2', ['Waiting', 'amber']], ['PT', 'green', 'Priya T. · X-ray', 'Report ready', ['Done', 'green']]] } },
    { head: ['Patient record', 'chevron-left', 'ellipsis-h'], banner: { art: art.clinicArt(), title: 'Anil Sharma · 42 y', sub: 'Last visit 12 Nov' }, label: 'Today’s visit', items: [['notes-medical', 'teal', 'Notes', 'Mild sensitivity, left side', ''], ['prescription', 'violet', 'Prescription', '2 medicines', 'fa:paper-plane'], ['calendar-plus', 'blue', 'Next visit', 'In 2 weeks', 'fa:bell']], cta: ['file-invoice', 'Create bill'] },
    [['b:whatsapp', 'green', 'Prescription on WhatsApp', 'Sent to patient', 'bl']]),

  'business-dashboard-development': () => L.win('blue', dash({ t: 'blue', url: 'dashboard.yourbusiness.in', logo: 'chart-pie', nav: ['th-large', 'chart-line', 'shopping-bag', 'users', 'cog'], title: 'Business overview', sub: 'Live · updated 2 min ago', search: 'Search reports', btn: ['download', 'Export PDF'],
    kpis: [['shopping-bag', 'blue', 'Orders this month', '1,284', '+14%'], ['users', 'green', 'New customers', '312', '+9%'], ['box', 'orange', 'Items low on stock', '14'], ['star', 'amber', 'Avg. rating', '4.7']],
    chart: { title: 'Sales by channel', tag: 'This month', type: 'line', legend: [['blue', 'Website'], ['green', 'Store'], ['amber', 'Dealers']] },
    list: { title: 'Top products', rows: [['box', 'blue', 'Packaging boxes', '2,340 units', ['+18%', 'green']], ['tag', 'orange', 'Printed labels', '1,920 units', ['+9%', 'green']], ['tape', 'teal', 'Packing tape', '1,410 units', ['-3%', 'red']], ['pallet', 'violet', 'Pallets', '820 units', ['+5%', 'green']]] } }),
  [['chart-pie', 'blue', 'One screen, live numbers', 'Sales, stock, customers', 'bl']]),

  'business-workflow-automation': () => L.win('teal', flow({ t: 'teal', title: 'Enquiry to invoice, automatically', sub: 'Your Business · workflow', nodes: [
    [20, 40, 'inbox', 'blue', 'New enquiry', 'Website or WhatsApp'],
    [415, 40, 'user-tag', 'violet', 'Assign', 'To the right salesperson'],
    [810, 40, 'file-alt', 'orange', 'Quote', 'Made from a template'],
    [810, 300, 'check-double', 'green', 'Approval', 'Manager approves in 1 tap'],
    [415, 300, 'file-invoice', 'teal', 'Invoice', 'GST invoice created'],
    [20, 300, 'b:whatsapp', 'green', 'Customer', 'Gets invoice on WhatsApp']
  ], links: [[0, 1, 'instantly'], [1, 2], [2, 3], [3, 4], [4, 5]] }),
  [['clock', 'teal', '20 hours saved a week', 'No manual follow-up', 'bl']], { h: 600 }),

  'erp-software-for-manufacturing-sme': dashPhone('orange',
    { url: 'erp.yourindustries.com', logo: 'industry', nav: ['th-large', 'cogs', 'boxes', 'truck', 'file-invoice'], title: 'Production · Plant 1', search: 'Search work orders', btn: ['plus', 'Work order'],
      kpis: [['cogs', 'orange', 'Work orders', '46', '12 today'], ['boxes', 'teal', 'Raw material', '82%'], ['check-double', 'green', 'Output today', '4,820', '+6%'], ['truck', 'blue', 'Dispatches', '9']],
      chart: { title: 'Daily output', tag: 'Units', type: 'bars', data: [62, 70, 58, 85, 78, 90] },
      list: { title: 'Work orders', tag: ['On schedule', 'green', 'check'], rows: [['cog', 'orange', 'WO-418 · Brackets', 'Machine 3 · 70% done', ['Running', 'blue']], ['cog', 'teal', 'WO-417 · Flanges', 'Quality check', ['QC', 'amber']], ['cog', 'green', 'WO-416 · Shafts', '2,000 units packed', ['Done', 'green']], ['cog', 'violet', 'WO-419 · Bushes', 'Starts 2 pm', ['Queued', 'violet']]] } },
    { head: ['Shop floor', 'bars', 'qrcode'], banner: { art: art.industryArt.manufacturing(), title: 'Machine 3 · WO-418', sub: 'Brackets · 1,400 / 2,000' }, label: 'Shift updates', items: [['play', 'green', 'Started', '8:00 am', ''], ['pause', 'amber', 'Tool change', '10:15 am · 12 min', ''], ['check', 'blue', 'QC sample passed', '11:30 am', '']], cta: ['plus', 'Log output'] },
    [['industry', 'orange', 'Plant to dispatch', 'One connected system', 'bl']]),

  'whatsapp-business-api-lead-automation': () => L.phones('green',
    chat({ t: 'green', name: 'Your Interiors', icon: 'couch', sub: 'Business account · replies instantly', msgs: [['me', 'Hi, I want a quote for a modular kitchen'], ['bot', 'Thanks for reaching out! What is your kitchen size and city?'], ['me', '10 × 8 ft, Noida'], ['bot', 'Got it. Our designer Neha will call you today. Here is our kitchen brochure.']], card: ['file-pdf', 'Kitchen brochure.pdf', '2.4 MB'], quick: ['Book free visit', 'See designs'] }),
    app({ t: 'green', head: ['Leads · WhatsApp', 'bars', 'filter'], tabs: ['New', 'Assigned', 'Won'], items: [['user-plus', 'green', 'Kitchen quote · Noida', 'Assigned to Neha · now', 'New'], ['user-plus', 'blue', 'Wardrobe · Gurugram', 'Brochure sent', 'Sent'], ['user-check', 'violet', 'Full home · Delhi', 'Site visit Sat', 'Visit'], ['handshake', 'orange', 'TV unit · Noida', 'Order confirmed', 'Won']], nav: ['inbox', 'users', 'chart-bar', 'cog'] }),
    [['bolt', 'green', 'Instant reply', 'Day and night', 'tl'], ['user-check', 'blue', 'Lead saved to CRM', 'Team notified', 'br']]),

  'ai-chatbot-for-business-website': sitePhone('green', {
    url: 'yourclinic.in', brand: ['tooth', 'Your Clinic'], links: ['Home', 'Treatments', 'Doctors', 'Contact'],
    cta: ['calendar-check', 'Book appointment'], pill: ['Chat with us 24/7'],
    h1: 'Ask us anything, any time of day', mh: 'Ask us anything',
    p: 'Our assistant answers questions about treatments, timings and fees, and books your visit in the chat.',
    btns: [['comments', 'Chat now'], ['b:whatsapp', 'WhatsApp', 'green']], trust: [['stars', '4.9 rating'], ['clock', 'Replies in seconds']],
    art: art.clinicArt(), cards: [['tooth', 'blue', 'Check-up', 'Every 6 months'], ['smile', 'green', 'Braces', 'Straighter smiles'], ['x-ray', 'orange', 'Digital X-ray', 'Results in minutes'], ['star', 'violet', 'Implants', 'Long-lasting care']]
  }, chat({ t: 'green', name: 'Your Clinic Assistant', msgs: [['me', 'Hi, do you have a slot tomorrow evening?'], ['bot', 'Yes! Tomorrow we have <b>5:30 pm</b> and <b>7:00 pm</b> free. Shall I book 5:30 pm?'], ['me', 'Yes please'], ['bot', 'Done! I will send a reminder 2 hours before.']], card: ['calendar-check', 'Appointment booked', 'Tomorrow · 5:30 pm'] }),
  [['robot', 'green', 'Answered in 2 sec', 'Trained on your clinic', 'bl']]),

  'ai-document-processing': () => L.paper('blue',
    invoice({ brand: ['truck', 'Metro Suppliers'], no: 'INV-7730', to: 'Your Business', rows: [['Packaging boxes (100)', '4', '₹ 3,200'], ['Printed labels', '10', '₹ 1,500'], ['Delivery', '1', '₹ 400']], tax: [['Subtotal', '₹ 5,100'], ['CGST 9%', '₹ 459'], ['SGST 9%', '₹ 459']], total: '₹ 6,018' }),
    app({ t: 'blue', head: ['AI extraction', 'chevron-left', 'robot'], banner: { icon: 'magic', title: 'Read in 3 seconds', sub: 'INV-7730 · Metro Suppliers', pill: ['99% confident', 'green'] }, label: 'Fields found',
      items: [['hashtag', 'blue', 'Invoice no.', 'INV-7730', 'fa:check'], ['id-card', 'violet', 'Supplier GSTIN', '07ABCDE1234F1Z5', 'fa:check'], ['calendar-alt', 'orange', 'Invoice date', '08 Dec 2026', 'fa:check'], ['calculator', 'green', 'Tax and total', 'Matched', 'fa:check']], cta: ['cloud-upload-alt', 'Send to accounts'] }),
    [['robot', 'blue', 'No manual typing', 'Invoices, forms, KYC', 'bl']]),

  'generative-ai-for-business': () => L.phones('violet',
    chat({ t: 'violet', name: 'Your AI Writer', icon: 'magic', sub: 'Trained on your brand voice', msgs: [['me', 'Write an Instagram caption for our new paneer bowl'], ['bot', 'Protein-packed, freshly made, ready in 15 minutes. 🥗 Our new Paneer Power Bowl is here. Order now from Your Kitchen!'], ['me', 'Make a Hindi version too'], ['bot', 'ताज़ा, हेल्दी और सिर्फ़ 15 मिनट में तैयार! आज ही ऑर्डर करें।']], card: ['images', '3 image ideas ready', 'Tap to view'] }),
    social({ t: 'violet', platform: ['b:instagram', 'Your Kitchen'], handle: 'yourkitchen', art: art.bowlArt(), caption: 'Protein-packed, freshly made, ready in 15 minutes. Our new Paneer Power Bowl is here!', stats: ['1,204 likes', 'View all 86 comments'] }),
    [['magic', 'violet', 'Draft in seconds', 'Posts, emails, product text', 'tl'], ['user-check', 'green', 'You approve it', 'Human in the loop', 'br']]),

  'ai-automation-for-indian-sme': () => L.win('pink', flow({ t: 'pink', title: 'AI working across your business', sub: 'Your Business · automations', nodes: [
    [20, 40, 'b:whatsapp', 'green', 'WhatsApp query', 'Customer asks for price'],
    [415, 40, 'robot', 'pink', 'AI assistant', 'Answers in Hindi or English'],
    [810, 40, 'user-plus', 'blue', 'CRM', 'Lead saved and scored'],
    [810, 300, 'file-alt', 'orange', 'AI reads invoice', 'Fields filled for you'],
    [415, 300, 'chart-line', 'violet', 'AI forecast', 'Stock to reorder'],
    [20, 300, 'bell', 'teal', 'Owner alert', 'Daily summary at 8 pm']
  ], links: [[0, 1], [1, 2, 'hot lead'], [2, 3], [3, 4], [4, 5]] }),
  [['robot', 'pink', '6 tasks on autopilot', 'Your team does the rest', 'bl']], { h: 600 }),

  'ai-customer-support-automation': () => L.phones('pink',
    chat({ t: 'pink', name: 'Your Store Support', icon: 'headset', msgs: [['me', 'Where is my order #4821?'], ['bot', 'Your order left our warehouse today and will reach you <b>tomorrow by 7 pm</b>.'], ['me', 'Can I change the delivery address?'], ['bot', 'Sure. I am connecting you to Priya from our team, she will update it for you.']], card: ['user-check', 'Handed to an agent', 'Full chat shared'] }),
    app({ t: 'pink', head: ['Support inbox', 'bars', 'filter'], tabs: ['All', 'AI solved', 'Needs agent'], items: [['b:whatsapp', 'green', 'Order status', 'Answered by AI · 2 sec', 'Solved'], ['envelope', 'blue', 'Refund request', 'Sorted: Billing', 'Agent'], ['comments', 'violet', 'Size exchange', 'Answered in Hindi', 'Solved'], ['phone', 'orange', 'Callback asked', 'Assigned to Priya', 'Agent'], ['globe', 'teal', 'Website chat', 'Delivery question', 'Solved']], nav: ['inbox', 'robot', 'chart-bar', 'cog'] }),
    [['bolt', 'pink', 'Replied in 2 sec', 'Day and night', 'tl'], ['language', 'blue', 'Hindi &amp; English', 'Same quality', 'br']]),

  'billing-software-gst-invoicing': () => L.paper('teal',
    invoice({ brand: ['boxes', 'Your Business'], no: 'INV-2041', to: 'Sharma Traders', rows: [['Packaging boxes (100)', '4', '₹ 3,200'], ['Printed labels', '10', '₹ 1,500'], ['Delivery', '1', '₹ 400']], tax: [['Subtotal', '₹ 5,100'], ['CGST 9%', '₹ 459'], ['SGST 9%', '₹ 459']], total: '₹ 6,018' }),
    app({ t: 'teal', head: ['Invoices', 'bars', 'plus'], tabs: ['All', 'Paid', 'Due'], items: [['file-invoice', 'teal', 'INV-2041', 'Sharma Traders', 'Paid'], ['file-invoice', 'blue', 'INV-2040', 'Gupta Stores', 'Sent'], ['file-invoice', 'amber', 'INV-2039', 'Due in 3 days', 'Due'], ['file-invoice', 'green', 'INV-2038', 'Paid by UPI', 'Paid']], cta: ['paper-plane', 'Send on WhatsApp'] }),
    [['check-circle', 'green', 'GST ready', 'CGST, SGST &amp; IGST', 'bl']]),

  'payment-gateway-crm-api-integration': () => L.win('teal', flow({ t: 'teal', title: 'Order to invoice, automatically', sub: 'Website · Payment gateway · CRM · Accounts', nodes: [
    [20, 40, 'shopping-cart', 'blue', 'Website order', 'New order #4821'],
    [415, 40, 'credit-card', 'violet', 'Payment gateway', 'UPI payment received'],
    [810, 40, 'users', 'pink', 'CRM', 'Customer updated'],
    [810, 300, 'file-invoice', 'teal', 'Accounts', 'GST invoice created'],
    [415, 300, 'b:whatsapp', 'green', 'WhatsApp', 'Receipt sent'],
    [20, 300, 'truck', 'orange', 'Courier', 'Pickup booked']
  ], links: [[0, 1, 'webhook'], [1, 2, 'API'], [2, 3], [3, 4], [4, 5]] }),
  [['plug', 'teal', 'Systems connected', 'No copy and paste', 'bl']], { h: 600 })
};
