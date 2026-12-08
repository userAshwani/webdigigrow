// Generates a 1200x630 cover image for every blog post (also used as the
// social sharing image). Flat design in Chrome's colours, no gradients.
//
// Usage:  npm run blog-covers            (all posts)
//         npm run blog-covers -- <slug>  (one post)
// Output: public/assets/img/blog/<slug>.png

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Same reader the website uses: posts come from content/blog/*.md.
const { readBlogPosts } = await import(pathToFileURL(path.join(root, 'lib', 'blog-source.mjs')).href);
const blogPosts = readBlogPosts(root);
const outDir = path.join(root, 'public', 'assets', 'img', 'blog');
const asset = (p) => pathToFileURL(path.join(root, 'public', p)).href;
// Font Awesome is only used to draw the covers, so it lives outside public/.
const coverAsset = (p) => pathToFileURL(path.join(root, 'scripts', 'cover-assets', p)).href;

const CHROME = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
].filter(Boolean).find((p) => existsSync(p));

const BLUE = '#1A73E8';
const RED = '#EA4335';
const YELLOW = '#FBBC04';
const GREEN = '#34A853';
const ORANGE = '#E8710A';

const CATEGORY_COLOR = {
  Technology: BLUE,
  Marketing: GREEN,
  Business: RED,
  Design: YELLOW,
  Healthcare: ORANGE
};

// [main icon, chip icon, chip icon]; 'b:' prefix = brand icon
const ICONS = {
  'local-seo-google-business-profile-delhi': ['map-marker-alt', 'star', 'store'],
  'core-web-vitals-website-speed': ['tachometer-alt', 'bolt', 'mobile-alt'],
  'whatsapp-business-api-lead-automation': ['b:whatsapp', 'robot', 'user-plus'],
  'react-native-vs-flutter-business-app': ['mobile-alt', 'b:react', 'code'],
  'erp-software-for-manufacturing-sme': ['industry', 'boxes', 'chart-bar'],
  'social-media-marketing-small-business-india': ['hashtag', 'b:instagram', 'heart'],
  'google-ads-vs-meta-ads': ['bullhorn', 'b:google', 'b:facebook-f'],
  'website-redesign-checklist': ['tasks', 'sync-alt', 'globe'],
  'ui-ux-design-that-converts': ['mouse-pointer', 'pencil-ruler', 'check'],
  'brand-identity-for-startups': ['palette', 'font', 'rocket'],
  'landing-page-conversion-tips': ['bullseye', 'file-alt', 'arrow-up'],
  'ai-chatbot-for-business-website': ['robot', 'comments', 'clock'],
  'payment-gateway-crm-api-integration': ['plug', 'credit-card', 'database'],
  'content-marketing-b2b-india': ['pen-nib', 'book-open', 'handshake'],
  'technical-seo-checklist': ['search', 'sitemap', 'code'],
  'ecommerce-product-page-seo': ['shopping-cart', 'tag', 'search'],
  'how-to-choose-software-development-company': ['handshake', 'users', 'clipboard-check'],
  'mobile-first-website-design': ['mobile-alt', 'hand-pointer', 'th-large'],
  'website-maintenance-and-security': ['shield-alt', 'lock', 'server'],
  'digital-transformation-traditional-business': ['chart-line', 'store', 'laptop'],
  'custom-software-development-india': ['code', 'cogs', 'laptop-code'],
  'seo-strategy-india-2026': ['search', 'chart-line', 'trophy'],
  'healthcare-branding-india': ['heartbeat', 'clinic-medical', 'user-md'],
  'crm-system-for-sales-team-india': ['users', 'funnel-dollar', 'phone'],
  'next-js-website-development-india': ['globe', 'bolt', 'b:react'],
  'ai-automation-for-indian-sme': ['robot', 'cogs', 'chart-pie'],
  'digital-marketing-strategy-india': ['bullhorn', 'chart-pie', 'users'],
  'app-development-india-guide': ['mobile-alt', 'b:android', 'b:apple'],
  'website-development-cost-india': ['calculator', 'globe', 'clipboard-list'],
  'ecommerce-website-development-india': ['shopping-bag', 'credit-card', 'truck'],
  'app-development-cost-india': ['mobile-alt', 'calculator', 'layer-group'],
  'ecommerce-website-cost-india': ['shopping-cart', 'calculator', 'boxes'],
  'custom-crm-development-cost': ['users', 'calculator', 'sliders-h'],
  'website-developer-delhi-ncr': ['laptop-code', 'map-marker-alt', 'globe'],
  'app-developer-delhi-ncr': ['mobile-alt', 'map-marker-alt', 'code'],
  'seo-company-near-me-delhi-ncr': ['search', 'map-marker-alt', 'chart-line'],
  'website-development-company-delhi': ['laptop-code', 'building', 'check'],
  'shopify-vs-custom-website': ['shopping-bag', 'shopping-cart', 'code'],
  'wordpress-vs-custom-website': ['b:wordpress', 'code', 'bolt'],
  'static-vs-dynamic-website': ['server', 'file-code', 'bolt'],
  'pages-for-business-website': ['sitemap', 'th-large', 'globe'],
  'homepage-content-guide': ['home', 'pen-fancy', 'mouse-pointer'],
  'domain-hosting-ssl-explained': ['globe', 'server', 'lock'],
  'get-more-enquiries-from-website': ['inbox', 'phone', 'b:whatsapp'],
  'clinic-website-development': ['clinic-medical', 'user-md', 'calendar-check'],
  'real-estate-website-development': ['city', 'map-marked-alt', 'key'],
  'school-coaching-website-development': ['school', 'graduation-cap', 'chalkboard-teacher'],
  'restaurant-website-online-ordering': ['utensils', 'concierge-bell', 'motorcycle'],
  'manufacturer-exporter-website': ['industry', 'ship', 'file-invoice'],
  'multilingual-website-hindi-english': ['language', 'globe', 'font'],
  'website-accessibility-basics': ['universal-access', 'eye', 'keyboard'],
  'progressive-web-app-business': ['mobile-alt', 'download', 'wifi'],
  'website-handover-checklist': ['clipboard-check', 'key', 'user-shield'],
  'how-to-make-an-app-for-business': ['mobile-alt', 'lightbulb', 'tasks'],
  'android-app-development-business': ['b:android', 'mobile-alt', 'language'],
  'ios-app-development-india': ['b:apple', 'mobile-alt', 'shield-alt'],
  'native-vs-hybrid-app': ['layer-group', 'b:android', 'b:apple'],
  'app-requirements-document': ['file-alt', 'list-ul', 'users'],
  'mvp-app-development': ['rocket', 'flask', 'chart-line'],
  'publish-app-play-store-app-store': ['upload', 'b:google-play', 'b:app-store-ios'],
  'food-delivery-app-development': ['hamburger', 'motorcycle', 'map-marker-alt'],
  'ecommerce-app-vs-mobile-website': ['shopping-cart', 'mobile-alt', 'globe'],
  'healthcare-app-development-india': ['heartbeat', 'calendar-check', 'user-md'],
  'elearning-app-development': ['graduation-cap', 'play-circle', 'book-open'],
  'field-sales-tracking-app': ['route', 'map-marked-alt', 'clipboard-list'],
  'mobile-app-security': ['shield-alt', 'lock', 'user-shield'],
  'push-notification-strategy': ['bell', 'mobile-alt', 'envelope-open-text'],
  'app-maintenance-after-launch': ['tools', 'sync-alt', 'bug'],
  'upi-payment-integration-app': ['credit-card', 'qrcode', 'mobile-alt'],
  'app-admin-panel-features': ['tachometer-alt', 'users-cog', 'chart-bar'],
  'best-crm-for-real-estate-india': ['city', 'users', 'phone'],
  'crm-for-education-institutes': ['user-graduate', 'school', 'calendar-check'],
  'lead-management-system': ['funnel-dollar', 'inbox', 'bell'],
  'zoho-crm-vs-custom-crm': ['exchange-alt', 'users', 'sliders-h'],
  'inventory-management-software': ['boxes', 'warehouse', 'barcode'],
  'billing-software-gst-invoicing': ['file-invoice-dollar', 'receipt', 'calculator'],
  'attendance-hr-software': ['user-clock', 'calendar-alt', 'fingerprint'],
  'customer-portal-development': ['door-open', 'file-invoice', 'headset'],
  'saas-product-development': ['cloud', 'layer-group', 'credit-card'],
  'legacy-software-modernisation': ['history', 'laptop-code', 'sync-alt'],
  'online-booking-system': ['calendar-check', 'clock', 'bell'],
  'clinic-management-software': ['clinic-medical', 'notes-medical', 'prescription'],
  'business-dashboard-development': ['chart-pie', 'chart-line', 'tachometer-alt'],
  'business-workflow-automation': ['project-diagram', 'cogs', 'bolt'],
  'ai-customer-support-automation': ['robot', 'comments', 'language'],
  'ai-document-processing': ['file-alt', 'robot', 'check'],
  'generative-ai-for-business': ['magic', 'brain', 'pen-nib'],
  'seo-services-delhi': ['search', 'calendar-alt', 'chart-line'],
  'keyword-research-small-business': ['key', 'search-plus', 'list-ol'],
  'google-search-console-guide': ['b:google', 'search', 'chart-bar'],
  'google-analytics-4-guide': ['chart-bar', 'mouse-pointer', 'users'],
  'how-to-get-google-reviews': ['star', 'qrcode', 'b:whatsapp'],
  'seo-service-area-business': ['truck', 'map-marked-alt', 'map-marker-alt'],
  'business-blog-ideas': ['lightbulb', 'pen-fancy', 'list-ol'],
  'link-building-small-business': ['link', 'handshake', 'newspaper'],
  'seo-for-ai-overviews-chatgpt': ['robot', 'search', 'comments'],
  'youtube-marketing-local-business': ['b:youtube', 'video', 'mobile-alt'],
  'email-marketing-india': ['envelope-open-text', 'paper-plane', 'users'],
  'conversion-tracking-calls-whatsapp': ['filter', 'phone-volume', 'b:whatsapp'],
  'logo-design-process': ['pencil-ruler', 'vector-square', 'file-image'],
  'brand-guidelines': ['book', 'palette', 'font'],
  'rebranding-business': ['sync-alt', 'palette', 'star'],
  'packaging-design-d2c-india': ['box-open', 'gift', 'leaf'],
  'brand-colours-and-fonts': ['swatchbook', 'font', 'palette']
};

const icon = (name) => (name.startsWith('b:') ? `fab fa-${name.slice(2)}` : `fas fa-${name}`);
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function coverHtml(post) {
  const color = CATEGORY_COLOR[post.category] || BLUE;
  const onColor = color === YELLOW ? '#202124' : '#FFFFFF';
  const others = [BLUE, RED, YELLOW, GREEN].filter((c) => c !== color);
  const [main, chipA, chipB] = ICONS[post.slug] || ['lightbulb', 'chart-line', 'globe'];

  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${coverAsset('css/font-awesome-all.css')}">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:#F8F9FA;font-family:Poppins,Arial,sans-serif;color:#202124;position:relative}
.left{position:absolute;left:72px;top:64px;width:600px;height:502px;display:flex;flex-direction:column}
.chip{align-self:flex-start;background:${color};color:${onColor};font-weight:600;font-size:20px;padding:8px 20px;border-radius:999px}
h1{font-weight:800;font-size:56px;line-height:1.12;margin-top:26px;letter-spacing:-0.5px}
.bars{display:flex;gap:8px;margin-top:28px}
.bars span{width:44px;height:8px;border-radius:4px}
.foot{margin-top:auto;display:flex;align-items:center;gap:18px}
.foot img{height:58px}
.foot div{font-size:18px;color:#5F6368;font-weight:500;line-height:1.4}
.foot b{color:#202124;font-weight:600}
.panel{position:absolute;right:64px;top:64px;width:420px;height:502px;border-radius:40px;background:${color}}
.dot{position:absolute;border-radius:50%}
.big{position:absolute;left:100px;top:141px;width:220px;height:220px;border-radius:50%;background:#FFFFFF;display:flex;align-items:center;justify-content:center}
.big i{font-size:104px;color:${color === YELLOW ? '#202124' : color}}
.mini{position:absolute;width:104px;height:104px;border-radius:28px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(32,33,36,.18)}
.mini i{font-size:46px}
</style></head><body>
<div class="left">
  <div class="chip">${escape(post.category)} &middot; ${escape(post.tag)}</div>
  <h1>${escape(post.shortTitle)}</h1>
  <div class="bars"><span style="background:${BLUE}"></span><span style="background:${RED}"></span><span style="background:${YELLOW}"></span><span style="background:${GREEN}"></span></div>
  <div class="foot">
    <img src="${asset('brand/webdigigrow-logo.png')}" alt="">
    <div><b>webdigigrow.com/blog</b><br>${escape(post.date)}</div>
  </div>
</div>
<div class="panel">
  <div class="dot" style="width:120px;height:120px;right:-30px;top:-30px;background:${others[0]}"></div>
  <div class="dot" style="width:46px;height:46px;left:40px;bottom:46px;background:${others[1]}"></div>
  <div class="dot" style="width:22px;height:22px;right:70px;bottom:120px;background:#FFFFFF;opacity:.55"></div>
  <div class="big"><i class="${icon(main)}"></i></div>
  <div class="mini" style="left:-34px;top:70px"><i class="${icon(chipA)}" style="color:${others[1]}"></i></div>
  <div class="mini" style="right:-30px;bottom:56px"><i class="${icon(chipB)}" style="color:${others[2]}"></i></div>
</div>
</body></html>`;
}

if (!CHROME) {
  console.error('Chrome or Edge not found. Set CHROME_PATH.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(path.join(tmpdir(), 'covers-'));
const only = process.argv[2];
const posts = only ? blogPosts.filter((p) => p.slug === only) : blogPosts;

for (const post of posts) {
  const htmlPath = path.join(work, `${post.slug}.html`);
  const outPath = path.join(outDir, `${post.slug}.png`);
  writeFileSync(htmlPath, coverHtml(post));
  spawnSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1200,630', '--force-device-scale-factor=1',
    '--virtual-time-budget=5000', `--screenshot=${outPath}`,
    pathToFileURL(htmlPath).href
  ], { stdio: 'ignore', timeout: 60000 });
  console.log(existsSync(outPath) ? 'ok  ' : 'FAIL', post.slug);
}
