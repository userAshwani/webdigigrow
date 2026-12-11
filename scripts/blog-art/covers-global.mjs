// Cover scenes for articles aimed at clients outside India: outsourcing,
// time zones, GDPR, white-label work and engagement models.

import * as L from './layouts.mjs';
import { app, chat, dash, doc, flow } from './screens.mjs';

export const globalCovers = {
  'outsource-web-app-development-india': () => L.win('blue', flow({ t: 'blue', title: 'Your project, built in India', sub: 'Client in London · team in India', nodes: [
    [20, 40, 'globe-europe', 'blue', '1. Your brief', 'Goals, users, features'],
    [415, 40, 'file-signature', 'violet', '2. Scope & NDA', 'Written plan, fixed quote'],
    [810, 40, 'pencil-ruler', 'orange', '3. Design', 'Screens you approve'],
    [810, 300, 'code', 'teal', '4. Build', 'Weekly preview link'],
    [415, 300, 'vial', 'amber', '5. Test', 'Every device, every form'],
    [20, 300, 'key', 'green', '6. Launch & handover', 'Code and accounts in your name']
  ], links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]] }),
  [['handshake', 'blue', 'One team, start to finish', 'Clear plan, weekly demos', 'bl']], { h: 600 }),

  'offshore-development-team-time-zones': () => L.phones('teal',
    app({ t: 'teal', head: ['Shared hours', 'chevron-left', 'clock'], banner: { icon: 'globe-europe', title: '3 h 30 m overlap', sub: 'London ↔ India · today', pill: ['Live now', 'green'] }, label: 'Team clocks',
      items: [['globe-europe', 'blue', 'London', '9:30 am · Morning', 'Client'], ['globe-asia', 'teal', 'India (IST)', '3:00 pm · Afternoon', 'Team'], ['globe-americas', 'violet', 'New York', '4:30 am · Night', 'Email'], ['video', 'orange', 'Daily call', '10:00 am London', '']], nav: ['home', 'clock', 'comments', 'user'] }),
    chat({ t: 'blue', name: 'Project team', icon: 'users', sub: 'Daily update', msgs: [['bot', 'Morning! Today we finished the booking screen and the payment step. ✅'], ['bot', 'Next: the admin dashboard. One question on refunds, details below.'], ['me', 'Looks great. Refunds within 14 days, please.'], ['bot', 'Noted. It will be on tomorrow’s preview link.']], card: ['link', 'Preview link', 'Updated every Friday'] }),
    [['clock', 'teal', 'Work while you sleep', 'Wake up to progress', 'tl'], ['calendar-check', 'green', 'Weekly demo', 'Same time every week', 'br']]),

  'gdpr-compliant-website-development': () => L.docWin('green', doc({ t: 'green', url: 'privacy.yourcompany.eu', icon: 'user-shield', title: 'GDPR checklist for your website', sub: 'UK & EU visitors · privacy by design',
    items: [['Analytics load only after consent', 'done'], ['Accept and decline equally easy', 'done'], ['Forms ask only for what you need', 'done'], ['HTTPS on every page', 'done'], ['Hosting and backups in the UK / EU', 'doing'], ['Data processing agreement signed', 'todo']],
    ring: [80, 'Privacy ready'], side: [['cookie-bite', 'amber', 'Consent first', 'No tracking before yes'], ['lock', 'blue', 'Secure data', 'Encrypted in transit'], ['user-check', 'violet', 'User rights', 'Export and delete']] }),
  [['shield-alt', 'green', 'Built for GDPR', 'UK and EU customers', 'bl']]),

  'white-label-web-development-for-agencies': () => L.win('violet', dash({ t: 'violet', url: 'projects.youragency.com', logo: 'briefcase', nav: ['th-large', 'folder-open', 'users', 'comments', 'cog'], title: 'Client projects', sub: 'Your Agency · white-label', search: 'Search projects', btn: ['plus', 'New brief'],
    kpis: [['folder-open', 'violet', 'Live projects', '8', '+2'], ['check-double', 'green', 'Delivered', '23'], ['clock', 'blue', 'On schedule', '100%'], ['user-secret', 'orange', 'Your brand', 'Every file']],
    chart: { title: 'Projects by type', type: 'donut', data: [[45, 'violet'], [30, 'blue'], [25, 'green']], legend: [['violet', 'Websites'], ['blue', 'Apps'], ['green', 'Maintenance']] },
    list: { title: 'This week', rows: [['globe', 'violet', 'Bakery website', 'Client A · design approved', ['Build', 'blue']], ['mobile-alt', 'blue', 'Fitness app', 'Client B · beta on TestFlight', ['Test', 'amber']], ['shopping-bag', 'green', 'Fashion store', 'Client C · launched', ['Live', 'green']], ['tools', 'orange', 'Care plan', '6 client sites', ['Monthly', 'violet']]] } }),
  [['user-secret', 'violet', 'Invisible partner', 'NDA before any details', 'bl']]),

  'fixed-price-vs-dedicated-development-team': () => L.vsWindows('orange',
    doc({ t: 'blue', url: 'plan.yourproject.com', icon: 'bullseye', title: 'Fixed-price project', sub: 'Written scope · milestones',
      items: [['Scope and design approved', 'done', 'M1'], ['Working beta', 'done', 'M2'], ['Launch on both stores', 'doing', 'M3'], ['Handover and support', 'todo', 'M4']],
      ring: [70, 'On budget'], side: [['file-signature', 'blue', 'Known total', 'Agreed up front'], ['flag-checkered', 'green', 'Fixed date', 'Launch planned']] }),
    doc({ t: 'green', url: 'sprint.yourproduct.com', icon: 'users', title: 'Dedicated team', sub: 'Your priorities · this sprint',
      items: [['New onboarding flow', 'done', 'Mon'], ['Fix export bug', 'done', 'Tue'], ['Stripe invoices', 'doing', 'Wed'], ['Feature from user feedback', 'todo', 'Next']],
      ring: [60, 'Sprint done'], side: [['sync-alt', 'green', 'Flexible', 'Change weekly'], ['user-friends', 'violet', 'Same people', 'Deep knowledge']] }),
    ['bullseye', 'Fixed price', 'blue'], ['users', 'Dedicated team', 'green'])
};
