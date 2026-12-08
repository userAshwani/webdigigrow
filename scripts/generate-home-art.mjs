// Generates the homepage artwork: device scenes (laptops, phones, dashboards
// with sample screens), industry illustrations and the Delhi NCR skyline.
// Everything is drawn in code (see scripts/home-art/illustrations.mjs);
// nothing is downloaded. Sample screens use placeholder businesses such as
// "Your Clinic", never a real client.
//
// Usage:  npm run home-art            (everything)
//         npm run home-art -- <name>  (one image)
// Output: public/assets/img/home/<name>.webp

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import * as art from './home-art/illustrations.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'assets', 'img', 'home');
const faCss = pathToFileURL(path.join(root, 'scripts', 'cover-assets', 'css', 'font-awesome-all.css')).href;

const CHROME = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
].filter(Boolean).find((p) => existsSync(p));

const i = (name) => `<i class="fa${name.startsWith('b:') ? 'b' : 's'} fa-${name.replace(/^b:/, '')}"></i>`;
const stars = () => `<span class="stars">${i('star').repeat(5)}</span>`;
const status = (dark = false) =>
  `<div class="status${dark ? ' status--dark' : ''}"><b>9:41</b><span>${i('signal')} ${i('wifi')} ${i('battery-full')}</span></div>`;
const chip = (icon, color, title, text, pos) =>
  `<div class="chip" style="${pos}"><span class="chip__ic" style="background:${color}">${i(icon)}</span><span><b>${title}</b><small>${text}</small></span></div>`;
const dots = `<i class="d" style="background:#ff5f57"></i><i class="d" style="background:#febc2e"></i><i class="d" style="background:#28c840"></i>`;

const BASE = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:transparent}
body{font-family:'Google Sans',Arial,sans-serif;color:#1f2937;position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}
svg{display:block}
b{font-weight:700}
.abs{position:absolute}
.laptop .lid{background:#1c2230;border-radius:26px 26px 8px 8px;padding:18px 18px 22px;box-shadow:0 50px 90px -30px rgba(20,34,72,.55),inset 0 0 0 2px #303849;position:relative}
.laptop .lid:before{content:'';position:absolute;top:7px;left:50%;width:7px;height:7px;margin-left:-3px;border-radius:50%;background:#3b4456}
.laptop .screen{background:#fff;border-radius:6px;overflow:hidden;position:relative}
.laptop .base{height:28px;margin:0 -64px;background:linear-gradient(180deg,#f1f3f7,#cfd5de 60%,#a9b1bd);border-radius:3px 3px 30px 30px;position:relative;box-shadow:0 34px 40px -24px rgba(10,20,40,.5)}
.laptop .base:before{content:'';position:absolute;left:50%;top:0;width:180px;height:11px;margin-left:-90px;background:#bfc6d0;border-radius:0 0 14px 14px}
.phone{background:#121826;border-radius:54px;padding:13px;box-shadow:0 50px 90px -30px rgba(16,24,48,.6),inset 0 0 0 3px #343c4e}
.phone .scr{border-radius:42px;overflow:hidden;background:#fff;height:100%;position:relative}
.phone .island{position:absolute;top:13px;left:50%;width:100px;height:30px;margin-left:-50px;background:#121826;border-radius:20px;z-index:9}
.tablet{background:#1c2230;border-radius:38px;padding:20px;box-shadow:0 50px 90px -30px rgba(20,34,72,.55),inset 0 0 0 3px #303849}
.tablet .scr{border-radius:20px;overflow:hidden;background:#fff;height:100%;position:relative}
.window{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 50px 90px -30px rgba(20,34,72,.5),0 0 0 1px rgba(20,34,72,.06)}
.bar{height:40px;background:#f1f4f9;display:flex;align-items:center;gap:8px;padding:0 16px;border-bottom:1px solid #e5e9f0}
.bar i.d{width:12px;height:12px;border-radius:50%;display:inline-block}
.bar .url{margin-left:18px;flex:1;max-width:420px;height:26px;border-radius:13px;background:#fff;border:1px solid #e2e7ef;font-size:13px;color:#5f6b7a;display:flex;align-items:center;gap:8px;padding:0 12px}
.bar .url .fas{color:#1e8e3e;font-size:11px}
.status{height:50px;display:flex;justify-content:space-between;align-items:flex-end;padding:0 28px 8px;font-size:15px;color:#111827}
.status span{display:flex;gap:6px;font-size:13px}
.status--dark{color:#fff}
.chip{position:absolute;background:#fff;border-radius:20px;padding:14px 22px 14px 14px;display:flex;gap:14px;align-items:center;box-shadow:0 24px 50px -16px rgba(20,34,72,.35),0 0 0 1px rgba(20,34,72,.05);z-index:20}
.chip__ic{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;color:#fff;font-size:20px;flex:none}
.chip b{display:block;font-size:18px;color:#111827}
.chip small{display:block;font-size:14px;color:#6b7280;margin-top:2px}
.stars{color:#fbbc04;font-size:11px;display:inline-flex;gap:2px}
.btn{display:inline-flex;align-items:center;gap:8px;border-radius:999px;font-weight:700;padding:0 18px;height:38px;font-size:14px;color:#fff;background:#1a73e8}
.btn--g{background:#1e8e3e}
.pill{display:inline-flex;align-items:center;gap:6px;border-radius:999px;font-size:12px;font-weight:700;padding:5px 11px}
.pill .fa-circle{font-size:7px}
.ph{border-radius:16px;overflow:hidden;position:relative}
`;

// ----- sample screens -------------------------------------------------------

const clinicSite = `
<div class="bar">${dots}<div class="url">${i('lock')} yourclinic.in</div></div>
<div class="cs-nav"><span class="cs-logo"><span>${i('tooth')}</span>Your Clinic</span>
  <span class="cs-links"><span>Home</span><span>Treatments</span><span>Doctors</span><span>Contact</span></span>
  <span class="btn">${i('calendar-check')} Book appointment</span></div>
<div class="cs-hero">
  <div class="cs-copy">
    <span class="pill" style="background:#e6f4ea;color:#137333">${i('circle')} Open today · 10 am – 8 pm</span>
    <h1>Gentle dental care for the whole family</h1>
    <p>Check-ups, cleaning, braces and implants in a calm, modern clinic. Book online in under a minute.</p>
    <div class="cs-cta"><span class="btn">${i('calendar-check')} Book a visit</span><span class="btn btn--g">${i('b:whatsapp')} WhatsApp</span></div>
    <div class="cs-trust"><span>${stars()} <b>4.9</b> rating</span><span>${i('shield-alt')} Sterilised tools</span></div>
  </div>
  <div class="cs-photo ph">${art.clinicArt()}<div class="cs-slot"><span>${i('clock')}</span><div><small>Next free slot</small><b>Today, 5:30 pm</b></div></div></div>
</div>
<div class="cs-cards">
  <div><span style="background:#e8f0fe;color:#1a73e8">${i('tooth')}</span><b>Check-up &amp; cleaning</b><small>Every 6 months</small></div>
  <div><span style="background:#e6f4ea;color:#1e8e3e">${i('smile')}</span><b>Braces &amp; aligners</b><small>Straighter smiles</small></div>
  <div><span style="background:#fef7e0;color:#e37400">${i('x-ray')}</span><b>Digital X-ray</b><small>Results in minutes</small></div>
  <div><span style="background:#f3e8fd;color:#9334e6">${i('star')}</span><b>Implants</b><small>Long-lasting care</small></div>
</div>`;

const clinicCss = `
.cs-nav{display:flex;align-items:center;justify-content:space-between;padding:16px 34px}
.cs-logo{display:flex;align-items:center;gap:10px;font-weight:700;font-size:20px;color:#0b3d91}
.cs-logo span{width:36px;height:36px;border-radius:11px;background:#1a73e8;color:#fff;display:grid;place-items:center;font-size:17px}
.cs-links{display:flex;gap:28px;font-size:14px;color:#4b5563;font-weight:500}
.cs-hero{display:grid;grid-template-columns:1.05fr 1fr;gap:34px;padding:12px 34px 0;align-items:center}
.cs-copy h1{font-size:40px;line-height:1.1;letter-spacing:-.8px;margin:16px 0 12px;color:#0f172a}
.cs-copy p{font-size:15px;line-height:1.55;color:#5b6474}
.cs-cta{display:flex;gap:10px;margin-top:20px}
.cs-trust{display:flex;gap:18px;margin-top:20px;font-size:13px;color:#4b5563;align-items:center}
.cs-trust span{display:flex;gap:6px;align-items:center}
.cs-trust .fa-shield-alt{color:#1e8e3e}
.cs-photo{height:290px;border-radius:22px}
.cs-slot{position:absolute;left:16px;bottom:16px;background:#fff;border-radius:14px;padding:10px 14px;display:flex;gap:10px;align-items:center;box-shadow:0 10px 30px -10px rgba(0,0,0,.3)}
.cs-slot span{width:34px;height:34px;border-radius:10px;background:#e6f4ea;color:#1e8e3e;display:grid;place-items:center}
.cs-slot small{display:block;font-size:11px;color:#6b7280}.cs-slot b{font-size:14px}
.cs-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:22px 34px}
.cs-cards div{border:1px solid #e8ecf2;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:4px}
.cs-cards span{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;font-size:16px;margin-bottom:6px}
.cs-cards b{font-size:14px}.cs-cards small{font-size:12px;color:#6b7280}
.cm-nav{display:flex;justify-content:space-between;align-items:center;padding:6px 18px 12px;font-size:18px}
.cm-nav .cs-logo{font-size:16px}.cm-nav .cs-logo span{width:30px;height:30px;font-size:14px}
.cm-photo{height:170px;margin:0 14px;border-radius:18px}
.cm-body{padding:14px 18px}
.cm-body h2{font-size:21px;line-height:1.2;margin:10px 0 14px;color:#0f172a}
`;

const clinicMobile = `
${status()}
<div class="cm-nav"><span class="cs-logo"><span>${i('tooth')}</span>Your Clinic</span>${i('bars')}</div>
<div class="cm-photo ph">${art.clinicArt()}</div>
<div class="cm-body"><span class="pill" style="background:#e6f4ea;color:#137333">${i('circle')} Open today</span>
<h2>Gentle dental care for the whole family</h2>
<span class="btn" style="width:100%;justify-content:center">${i('calendar-check')} Book a visit</span>
<span class="btn btn--g" style="width:100%;justify-content:center;margin-top:8px">${i('b:whatsapp')} WhatsApp us</span></div>`;

const foodApp = `
${status()}
<div class="fo-top"><div><small>Deliver to</small><b>${i('map-marker-alt')} Home · Sector 18</b></div><span class="fo-bell">${i('bell')}</span></div>
<div class="fo-search">${i('search')} Search dishes, cuisines…</div>
<div class="fo-banner ph">${art.thaliArt()}<div><span class="pill" style="background:#fbbc04;color:#3c2a00">Today’s special</span><b>North Indian thali</b><small>Fresh from Your Kitchen</small></div></div>
<div class="fo-cats"><span class="on">${i('utensils')} All</span><span>${i('fire')} Popular</span><span>${i('leaf')} Veg</span></div>
<div class="fo-item"><div class="ph">${art.samosaArt()}</div><div><b>Samosa platter</b><small>${stars()} 4.8 · 20 min</small></div><span class="fo-add">${i('plus')}</span></div>
<div class="fo-item"><div class="ph">${art.bowlArt()}</div><div><b>Paneer power bowl</b><small>${stars()} 4.7 · 15 min</small></div><span class="fo-add">${i('plus')}</span></div>
<div class="fo-cart"><span>${i('shopping-bag')} 2 items</span><b>View cart ${i('arrow-right')}</b></div>`;

const foodCss = `
.fo-top{display:flex;justify-content:space-between;align-items:center;padding:4px 20px 12px}
.fo-top small{font-size:12px;color:#6b7280;display:block}.fo-top b{font-size:15px}.fo-top .fa-map-marker-alt{color:#ea4335}
.fo-bell{width:38px;height:38px;border-radius:12px;background:#f1f4f9;display:grid;place-items:center;color:#374151}
.fo-search{margin:0 18px;height:42px;border-radius:14px;background:#f1f4f9;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:13px;color:#8a94a3}
.fo-banner{margin:14px 18px 0;height:150px;border-radius:20px}
.fo-banner>div{position:absolute;inset:0 auto 0 0;padding:16px;display:flex;flex-direction:column;justify-content:flex-end;color:#3c2a00}
.fo-banner b{display:block;font-size:18px;margin-top:6px;max-width:130px;line-height:1.15}.fo-banner small{font-size:11px;color:#7a4a1c}
.fo-cats{display:flex;gap:8px;padding:14px 18px 6px}
.fo-cats span{font-size:12px;font-weight:700;padding:7px 12px;border-radius:999px;background:#f1f4f9;color:#4b5563;display:flex;gap:6px;align-items:center}
.fo-cats .on{background:#e8710a;color:#fff}
.fo-item{display:flex;gap:12px;align-items:center;margin:8px 18px;padding:8px;border-radius:16px;border:1px solid #eef1f5}
.fo-item .ph{width:64px;height:64px;border-radius:13px;flex:none}
.fo-item b{display:block;font-size:14px}.fo-item small{font-size:12px;color:#6b7280;display:flex;gap:4px;align-items:center;margin-top:4px}
.fo-item>div:nth-child(2){flex:1}
.fo-add{width:32px;height:32px;border-radius:10px;background:#e8710a;color:#fff;display:grid;place-items:center;font-size:13px}
.fo-cart{position:absolute;left:16px;right:16px;bottom:20px;height:54px;border-radius:18px;background:#1e8e3e;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:0 20px;font-size:14px}
`;

const bookingApp = `
${status()}
<div class="bk-head"><span>${i('chevron-left')}</span><b>Book a visit</b><span>${i('heart')}</span></div>
<div class="bk-photo ph">${art.spaArt()}<span class="pill" style="background:#fff;color:#1f2937">${stars()} 4.9</span></div>
<div class="bk-body"><b class="bk-name">Your Spa &amp; Salon</b><small>Relaxing massage · 60 min</small>
<div class="bk-lbl">Choose a date</div>
<div class="bk-dates"><span><small>Mon</small>12</span><span class="on"><small>Tue</small>13</span><span><small>Wed</small>14</span><span><small>Thu</small>15</span><span><small>Fri</small>16</span></div>
<div class="bk-lbl">Available times</div>
<div class="bk-times"><span>11:00</span><span>12:30</span><span class="on">17:30</span><span>18:00</span><span class="off">19:00</span><span>19:30</span></div></div>
<div class="bk-cta">${i('check-circle')} Confirm booking</div>`;

const bookingCss = `
.bk-head{display:flex;justify-content:space-between;align-items:center;padding:4px 20px 10px;font-size:16px}
.bk-head span{width:36px;height:36px;border-radius:12px;background:#f1f4f9;display:grid;place-items:center;font-size:14px}
.bk-head .fa-heart{color:#d93025}
.bk-photo{height:170px;margin:0 16px;border-radius:20px}
.bk-photo .pill{position:absolute;left:12px;bottom:12px}
.bk-body{padding:14px 18px}
.bk-name{font-size:19px;display:block}.bk-body>small{font-size:13px;color:#6b7280}
.bk-lbl{font-size:13px;font-weight:700;margin:16px 0 8px;color:#374151}
.bk-dates{display:flex;gap:8px}
.bk-dates span{flex:1;border-radius:14px;background:#f1f4f9;text-align:center;padding:8px 0;font-weight:700;font-size:16px}
.bk-dates small{display:block;font-size:11px;color:#6b7280;font-weight:500}
.bk-dates .on{background:#9334e6;color:#fff}.bk-dates .on small{color:#eadcff}
.bk-times{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.bk-times span{border-radius:12px;border:1.5px solid #e5e7eb;text-align:center;padding:8px 0;font-size:13px;font-weight:700}
.bk-times .on{border-color:#9334e6;background:#f3e8fd;color:#7627bb}.bk-times .off{color:#c0c6cf;text-decoration:line-through}
.bk-cta{position:absolute;left:16px;right:16px;bottom:20px;height:54px;border-radius:18px;background:#9334e6;color:#fff;display:flex;justify-content:center;gap:10px;align-items:center;font-weight:700;font-size:15px}
`;

const storeApp = `
${status()}
<div class="st-top"><span class="st-logo"><span>${i('shopping-bag')}</span>Your Store</span><span class="st-ic">${i('search')}</span><span class="st-ic st-cart">${i('shopping-cart')}<em>2</em></span></div>
<div class="st-banner ph">${art.rackArt()}<div><span class="pill" style="background:#fff;color:#c5221f">New arrivals</span><b>Fresh styles every week</b><span class="btn" style="background:#111827;height:30px;font-size:12px;padding:0 14px">Shop now ${i('arrow-right')}</span></div></div>
<div class="st-cats"><span class="on">All</span><span>Watches</span><span>Audio</span><span>Shoes</span></div>
<div class="st-grid">
  <div><div class="ph">${art.watchArt()}<span class="st-heart">${i('heart')}</span></div><b>Classic watch</b><small>${stars()} 4.8</small></div>
  <div><div class="ph">${art.headphonesArt()}<span class="st-heart">${i('heart')}</span></div><b>Wireless headphones</b><small>${stars()} 4.7</small></div>
  <div><div class="ph">${art.shoeArt()}</div><b>Running shoes</b><small>${stars()} 4.9</small></div>
  <div><div class="ph">${art.booksArt()}</div><b>Book bundle</b><small>${stars()} 4.6</small></div>
</div>
<div class="st-nav"><span class="on">${i('home')}</span><span>${i('th-large')}</span><span>${i('heart')}</span><span>${i('user')}</span></div>`;

const storeCss = `
.st-top{display:flex;align-items:center;gap:10px;padding:4px 18px 12px}
.st-logo{flex:1;display:flex;align-items:center;gap:8px;font-weight:700;font-size:17px}
.st-logo span{width:32px;height:32px;border-radius:10px;background:#d93025;color:#fff;display:grid;place-items:center;font-size:14px}
.st-ic{width:36px;height:36px;border-radius:12px;background:#f1f4f9;display:grid;place-items:center;font-size:14px;position:relative}
.st-cart em{position:absolute;top:-4px;right:-4px;width:18px;height:18px;border-radius:50%;background:#d93025;color:#fff;font-size:10px;font-style:normal;font-weight:700;display:grid;place-items:center}
.st-banner{height:150px;margin:0 16px;border-radius:20px}
.st-banner>div{position:absolute;inset:0 auto 0 0;padding:14px;color:#3c0d0a;display:flex;flex-direction:column;align-items:flex-start;gap:8px;justify-content:center}
.st-banner b{font-size:17px;max-width:120px;line-height:1.2}
.st-cats{display:flex;gap:8px;padding:14px 16px 4px}
.st-cats span{font-size:12px;font-weight:700;padding:7px 12px;border-radius:999px;background:#f1f4f9;color:#4b5563}
.st-cats .on{background:#111827;color:#fff}
.st-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:10px 16px}
.st-grid>div .ph{height:118px;border-radius:16px}
.st-grid b{display:block;font-size:13px;margin-top:7px}.st-grid small{font-size:11px;color:#6b7280}
.st-heart{position:absolute;top:8px;right:8px;width:26px;height:26px;border-radius:50%;background:#fff;color:#d93025;display:grid;place-items:center;font-size:11px}
.st-nav{position:absolute;left:0;right:0;bottom:0;height:70px;background:#fff;border-top:1px solid #eef1f5;display:flex;justify-content:space-around;align-items:center;padding-bottom:10px;color:#9aa3af;font-size:18px}
.st-nav .on{color:#d93025}
`;

const lead = (bg, ini, title, src) => `<p><i style="background:${bg}">${ini}</i><span><b>${title}</b><em>${src}</em></span></p>`;
const crmScreen = `
<div class="crm">
  <aside><span class="crm-logo">${i('layer-group')}</span><span class="on">${i('th-large')}</span><span>${i('users')}</span><span>${i('tasks')}</span><span>${i('chart-bar')}</span><span>${i('b:whatsapp')}</span><span>${i('cog')}</span></aside>
  <main>
    <div class="crm-top"><div><small>Today</small><b>Sales dashboard</b></div><div class="crm-search">${i('search')} Search leads</div><span class="btn">${i('plus')} New lead</span></div>
    <div class="crm-kpis">
      <div><span style="background:#e8f0fe;color:#1a73e8">${i('user-plus')}</span><small>New leads</small><b>128</b><em class="up">${i('arrow-up')} 18%</em></div>
      <div><span style="background:#fef7e0;color:#e37400">${i('phone')}</span><small>Follow-ups today</small><b>24</b><em>8 done</em></div>
      <div><span style="background:#e6f4ea;color:#1e8e3e">${i('handshake')}</span><small>Deals won</small><b>36</b><em class="up">${i('arrow-up')} 12%</em></div>
      <div><span style="background:#f3e8fd;color:#9334e6">${i('stopwatch')}</span><small>Avg. reply time</small><b>6 min</b><em class="up">faster</em></div>
    </div>
    <div class="crm-row">
      <div class="crm-chart"><div class="crm-h"><b>Leads by source</b><span class="pill" style="background:#f1f4f9;color:#4b5563">This month</span></div>
        <svg viewBox="0 0 400 150" preserveAspectRatio="none"><path d="M0 120C40 110 60 90 100 95S160 60 200 70 260 40 300 45 360 20 400 18L400 150 0 150Z" fill="#1a73e8" opacity=".1"/><path d="M0 120C40 110 60 90 100 95S160 60 200 70 260 40 300 45 360 20 400 18" fill="none" stroke="#1a73e8" stroke-width="4" stroke-linecap="round"/><path d="M0 135C50 130 80 120 120 122S190 100 240 104 320 80 400 72" fill="none" stroke="#1e8e3e" stroke-width="4" stroke-linecap="round"/><path d="M0 142C60 140 100 132 160 134S260 118 400 110" fill="none" stroke="#fbbc04" stroke-width="4" stroke-linecap="round"/></svg>
        <div class="crm-legend"><span><i style="background:#1a73e8"></i>Website</span><span><i style="background:#1e8e3e"></i>WhatsApp</span><span><i style="background:#fbbc04"></i>Google Ads</span></div></div>
      <div class="crm-pipe"><div class="crm-h"><b>Pipeline</b><span class="pill" style="background:#e6f4ea;color:#137333">${i('bolt')} Auto follow-up on</span></div>
        <div class="crm-cols">
          <div><small>New</small>${lead('#1a73e8', 'RS', 'Website enquiry', 'Website')}${lead('#fbbc04', 'AK', 'Ad enquiry', 'Google Ads')}</div>
          <div><small>Contacted</small>${lead('#1e8e3e', 'PM', 'Quote request', 'WhatsApp')}${lead('#e8710a', 'NJ', 'Callback', 'Phone call')}</div>
          <div><small>Won</small>${lead('#9334e6', 'VG', 'Order confirmed', 'Website')}</div>
        </div></div>
    </div>
  </main>
</div>`;

const crmCss = `
.crm{display:flex;height:100%;background:#f6f8fc}
.crm aside{width:74px;background:#fff;border-right:1px solid #e8ecf2;display:flex;flex-direction:column;align-items:center;gap:12px;padding:18px 0;color:#9aa3af;font-size:17px}
.crm aside span{width:44px;height:44px;border-radius:14px;display:grid;place-items:center}
.crm aside .crm-logo{background:#9334e6;color:#fff;margin-bottom:10px}
.crm aside .on{background:#f3e8fd;color:#9334e6}
.crm main{flex:1;padding:22px 26px}
.crm-top{display:flex;align-items:center;gap:16px}
.crm-top>div:first-child{flex:1}.crm-top small{font-size:13px;color:#6b7280}.crm-top b{display:block;font-size:24px}
.crm-search{width:230px;height:40px;border-radius:12px;background:#fff;border:1px solid #e5e9f0;display:flex;align-items:center;gap:8px;padding:0 14px;font-size:13px;color:#9aa3af}
.crm-top .btn{background:#9334e6}
.crm-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:20px}
.crm-kpis>div{background:#fff;border-radius:18px;padding:16px;border:1px solid #edf0f5;position:relative}
.crm-kpis span{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:15px}
.crm-kpis small{display:block;font-size:12px;color:#6b7280;margin-top:12px}.crm-kpis b{font-size:26px}
.crm-kpis em{position:absolute;right:14px;top:18px;font-style:normal;font-size:11px;font-weight:700;color:#6b7280;background:#f1f4f9;border-radius:999px;padding:3px 8px}
.crm-kpis em.up{color:#137333;background:#e6f4ea}
.crm-row{display:grid;grid-template-columns:1fr 1.25fr;gap:14px;margin-top:14px}
.crm-row>div{background:#fff;border-radius:18px;padding:16px;border:1px solid #edf0f5}
.crm-h{display:flex;justify-content:space-between;align-items:center;font-size:15px;margin-bottom:12px}
.crm-chart svg{width:100%;height:150px}
.crm-legend{display:flex;gap:14px;font-size:12px;color:#6b7280;margin-top:10px}.crm-legend i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:5px}
.crm-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.crm-cols>div{background:#f6f8fc;border-radius:14px;padding:10px}
.crm-cols small{font-size:12px;font-weight:700;color:#4b5563;display:block;margin-bottom:8px}
.crm-cols p{background:#fff;border-radius:12px;padding:9px;display:flex;gap:9px;align-items:center;margin-bottom:8px;box-shadow:0 2px 6px rgba(20,34,72,.06)}
.crm-cols p>i{width:30px;height:30px;border-radius:50%;color:#fff;font-size:11px;font-style:normal;font-weight:700;display:grid;place-items:center;flex:none}
.crm-cols b{display:block;font-size:12px}.crm-cols em{font-style:normal;font-size:11px;color:#6b7280}
`;

const invoiceRow = ([no, kind, st, bg, fg]) =>
  `<div class="pt-r"><span>${i('file-alt')}</span><b>${no}</b><em>${kind}</em><small>GST invoice</small><i style="background:${bg};color:${fg}">${st}</i></div>`;
const stockBar = ([name, v, c]) => `<div class="pt-bar"><span>${name}<em>${v}%</em></span><i><s style="width:${v}%;background:${c}"></s></i></div>`;
const portalScreen = `
<div class="pt">
  <div class="pt-top"><span class="pt-logo"><span>${i('boxes')}</span>Your Business · Operations</span><span class="pt-tabs"><span class="on">Invoices</span><span>Inventory</span><span>Orders</span><span>Reports</span></span><span class="pt-av">${i('user')}</span></div>
  <div class="pt-body">
    <div>
      <div class="pt-stats"><div><small>Invoices this month</small><b>412</b></div><div><small>Paid on time</small><b>94%</b></div><div><small>Items in stock</small><b>2,380</b></div></div>
      <div class="pt-table"><div class="pt-h"><b>Recent invoices</b><span class="btn" style="background:#12b5cb;height:32px;font-size:12px">${i('file-invoice')} New invoice</span></div>
        ${[['INV-2041', 'Retail order', 'Paid', '#e6f4ea', '#137333'], ['INV-2040', 'Dealer order', 'Sent', '#e8f0fe', '#1967d2'], ['INV-2039', 'Online order', 'Paid', '#e6f4ea', '#137333'], ['INV-2038', 'Bulk order', 'Due', '#fef7e0', '#b06000']].map(invoiceRow).join('')}
      </div>
    </div>
    <div>
      <div class="pt-card"><b>Stock levels</b>${[['Packaging boxes', 82, '#12b5cb'], ['Raw material', 58, '#1a73e8'], ['Labels', 18, '#e37400']].map(stockBar).join('')}</div>
      <div class="pt-alert">${i('exclamation-triangle')}<span><b>Low stock: Labels</b><small>Reorder sent to supplier</small></span></div>
    </div>
  </div>
</div>`;

const portalCss = `
.pt{height:100%;background:#f6f8fc;display:flex;flex-direction:column}
.pt-top{display:flex;align-items:center;gap:20px;padding:16px 24px;background:#fff;border-bottom:1px solid #e8ecf2}
.pt-logo{flex:1;display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px}
.pt-logo span{width:34px;height:34px;border-radius:10px;background:#12b5cb;color:#fff;display:grid;place-items:center;font-size:15px}
.pt-tabs{display:flex;gap:6px}.pt-tabs span{font-size:13px;font-weight:700;color:#6b7280;padding:8px 14px;border-radius:999px}
.pt-tabs .on{background:#e4f7fb;color:#098591}
.pt-av{width:36px;height:36px;border-radius:50%;background:#f1f4f9;display:grid;place-items:center;color:#6b7280}
.pt-body{flex:1;display:grid;grid-template-columns:1.6fr 1fr;gap:16px;padding:18px 24px}
.pt-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.pt-stats div{background:#fff;border-radius:16px;padding:14px;border:1px solid #edf0f5}
.pt-stats small{font-size:12px;color:#6b7280;display:block}.pt-stats b{font-size:24px}
.pt-table{background:#fff;border-radius:16px;padding:14px;border:1px solid #edf0f5;margin-top:12px}
.pt-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:15px}
.pt-r{display:grid;grid-template-columns:30px 80px 1fr 90px 60px;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #f0f2f6;font-size:13px}
.pt-r span{width:30px;height:30px;border-radius:9px;background:#f1f4f9;display:grid;place-items:center;color:#6b7280}
.pt-r em{font-style:normal;color:#4b5563}.pt-r small{color:#9aa3af;font-size:12px}
.pt-r i{font-style:normal;font-size:11px;font-weight:700;border-radius:999px;padding:4px 0;text-align:center}
.pt-card{background:#fff;border-radius:16px;padding:16px;border:1px solid #edf0f5;font-size:15px}
.pt-bar{margin-top:14px}.pt-bar span{display:flex;justify-content:space-between;font-size:12px;color:#4b5563;margin-bottom:6px}.pt-bar em{font-style:normal;font-weight:700}
.pt-bar i{display:block;height:9px;border-radius:9px;background:#eef1f5;overflow:hidden}.pt-bar s{display:block;height:100%;border-radius:9px}
.pt-alert{margin-top:12px;background:#fef7e0;border-radius:16px;padding:14px;display:flex;gap:12px;align-items:center;color:#b06000;font-size:18px}
.pt-alert b{display:block;font-size:14px;color:#5f3b00}.pt-alert small{font-size:12px;color:#8a5a00}
`;

const chatApp = `
${status(true)}
<div class="ch-head"><span>${i('chevron-left')}</span><span class="ch-av">${i('robot')}</span><div><b>Your Clinic Assistant</b><small><i></i> Online · replies instantly</small></div></div>
<div class="ch-body">
  <div class="ch-day">Today</div>
  <p class="me">Hi, do you have a slot tomorrow evening?</p>
  <p class="bot">Yes! Tomorrow we have <b>5:30 pm</b> and <b>7:00 pm</b> free with the dentist. Shall I book 5:30 pm for you?</p>
  <p class="me">Yes please, 5:30 works.</p>
  <p class="bot">Done! Your visit is booked for tomorrow, 5:30 pm. I’ll send a reminder 2 hours before.</p>
  <div class="ch-card">${i('calendar-check')}<span><b>Appointment booked</b><small>Tomorrow · 5:30 pm</small></span></div>
  <div class="ch-quick"><span>Get directions</span><span>Talk to the team</span></div>
</div>
<div class="ch-input"><span>Type a message…</span><i>${i('paper-plane')}</i></div>`;

const chatCss = `
.ch-head{background:#0b8043;color:#fff;display:flex;align-items:center;gap:12px;padding:4px 18px 16px}
.ch-av{width:42px;height:42px;border-radius:50%;background:#fff;color:#0b8043;display:grid;place-items:center;font-size:19px}
.ch-head b{display:block;font-size:16px}.ch-head small{font-size:12px;opacity:.9;display:flex;align-items:center;gap:6px}
.ch-head small i{width:8px;height:8px;border-radius:50%;background:#a8f0c0;display:inline-block}
.ch-body{background:#eef3ee;padding:12px 14px;position:absolute;top:116px;bottom:70px;left:0;right:0;display:flex;flex-direction:column;gap:9px}
.ch-day{align-self:center;font-size:11px;background:#fff;border-radius:8px;padding:4px 10px;color:#6b7280}
.ch-body p{max-width:82%;font-size:13.5px;line-height:1.45;padding:10px 13px;border-radius:16px}
.ch-body .me{align-self:flex-end;background:#d3f5dd;border-bottom-right-radius:4px}
.ch-body .bot{align-self:flex-start;background:#fff;border-bottom-left-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.ch-card{align-self:flex-start;background:#fff;border-radius:14px;padding:10px 12px;display:flex;gap:10px;align-items:center;border-left:4px solid #1e8e3e;color:#1e8e3e}
.ch-card b{display:block;font-size:13px;color:#111827}.ch-card small{font-size:12px;color:#6b7280}
.ch-quick{display:flex;gap:8px}.ch-quick span{font-size:12px;font-weight:700;color:#0b8043;background:#fff;border:1.5px solid #bfe5cc;border-radius:999px;padding:6px 11px}
.ch-input{position:absolute;left:0;right:0;bottom:0;height:70px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 14px 8px}
.ch-input span{flex:1;height:42px;border-radius:21px;background:#f1f4f9;font-size:13px;color:#9aa3af;display:flex;align-items:center;padding:0 16px}
.ch-input i{width:42px;height:42px;border-radius:50%;background:#0b8043;color:#fff;display:grid;place-items:center;font-style:normal}
`;

const seoScreen = `
<div class="bar">${dots}</div>
<div class="se">
  <div class="se-q">${i('search')} <b>dentist near me</b><span>${i('microphone')}</span></div>
  <div class="se-tabs"><span class="on">All</span><span>Maps</span><span>Images</span><span>News</span></div>
  <div class="se-grid">
    <div>
      <div class="se-map">
        <svg viewBox="0 0 520 190" preserveAspectRatio="none"><rect width="520" height="190" fill="#e8f0e3"/><path d="M0 60L520 90M0 150L520 120M120 0L160 190M330 0L300 190M450 0L470 190" stroke="#fff" stroke-width="12"/><path d="M0 60L520 90M120 0L160 190" stroke="#fde68a" stroke-width="6"/><circle cx="380" cy="40" r="26" fill="#cfe8c4"/><rect x="200" y="130" width="70" height="40" rx="8" fill="#c7dcf7"/></svg>
        <span class="pin pin--a" style="left:44%;top:42%">${i('map-marker-alt')}</span><span class="pin" style="left:20%;top:70%">${i('map-marker-alt')}</span><span class="pin" style="left:75%;top:68%">${i('map-marker-alt')}</span>
      </div>
      <div class="se-res on"><span class="se-rank">1</span><div><b>Your Clinic</b><small>${stars()} 4.9 · Dentist</small><small class="g">Open · Closes 8 pm</small></div><span class="se-act">${i('phone')}</span><span class="se-act">${i('directions')}</span></div>
      <div class="se-res"><span class="se-rank">2</span><div><b class="sk" style="width:150px"></b><small class="sk" style="width:110px"></small></div></div>
      <div class="se-res"><span class="se-rank">3</span><div><b class="sk" style="width:130px"></b><small class="sk" style="width:90px"></small></div></div>
    </div>
    <div>
      <div class="se-card"><small>Calls from search</small><b>${i('arrow-up')} Rising</b><svg viewBox="0 0 200 70"><path d="M0 60L30 52 60 55 90 40 120 42 150 25 200 10" fill="none" stroke="#1e8e3e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="se-card"><small>Keywords in top 10</small><b>38</b><div class="se-bars">${[30, 45, 40, 62, 70, 88].map((h) => `<i style="height:${h}%"></i>`).join('')}</div></div>
      <div class="se-card se-score"><span>98</span><div><b>Page speed</b><small>Fast on mobile</small></div></div>
    </div>
  </div>
</div>`;

const seoCss = `
.se{padding:20px 26px}
.se-q{height:52px;border-radius:26px;box-shadow:0 2px 10px rgba(20,34,72,.12);display:flex;align-items:center;gap:14px;padding:0 22px;font-size:17px;color:#9aa3af}
.se-q b{flex:1;color:#1f2937;font-weight:500}.se-q span{color:#1a73e8}
.se-tabs{display:flex;gap:24px;font-size:14px;color:#6b7280;padding:14px 10px 10px;border-bottom:1px solid #eef1f5}
.se-tabs .on{color:#1a73e8;font-weight:700;border-bottom:3px solid #1a73e8;padding-bottom:8px}
.se-grid{display:grid;grid-template-columns:1.55fr 1fr;gap:18px;margin-top:16px}
.se-map{height:190px;border-radius:16px;overflow:hidden;position:relative}
.se-map svg{width:100%;height:100%}
.pin{position:absolute;color:#d93025;font-size:26px;transform:translate(-50%,-100%)}.pin--a{color:#1a73e8;font-size:38px}
.se-res{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;margin-top:8px;border:1px solid #eef1f5}
.se-res.on{border:2px solid #1a73e8;background:#f5f9ff}
.se-res>div{flex:1}.se-res b{display:block;font-size:16px}.se-res small{display:flex;gap:6px;align-items:center;font-size:12px;color:#6b7280;margin-top:4px}
.se-res small.g{color:#137333;font-weight:700}
.se-rank{width:30px;height:30px;border-radius:50%;background:#f1f4f9;display:grid;place-items:center;font-weight:700;font-size:13px;color:#6b7280}
.se-res.on .se-rank{background:#1a73e8;color:#fff}
.se-act{width:38px;height:38px;border-radius:50%;border:1.5px solid #c9dafb;color:#1a73e8;display:grid;place-items:center}
.sk{display:block;height:11px;border-radius:6px;background:#eceff4;margin:4px 0}
.se-card{background:#fff;border:1px solid #edf0f5;border-radius:16px;padding:14px 16px;margin-bottom:12px;box-shadow:0 6px 18px -10px rgba(20,34,72,.2)}
.se-card small{font-size:12px;color:#6b7280;display:block}.se-card b{font-size:24px;color:#111827}
.se-card b .fas{color:#1e8e3e;font-size:18px}
.se-card svg{width:100%;height:56px;margin-top:4px}
.se-bars{display:flex;gap:8px;align-items:flex-end;height:56px;margin-top:6px}.se-bars i{flex:1;background:#e8710a;border-radius:6px 6px 2px 2px;opacity:.85}
.se-score{display:flex;gap:14px;align-items:center}
.se-score span{width:58px;height:58px;border-radius:50%;border:6px solid #1e8e3e;display:grid;place-items:center;font-weight:700;font-size:18px;color:#137333}
.se-score b{font-size:16px}
`;

const brandBoard = `
<div class="bb">
  <div class="bb-logo"><span class="bb-mark">yb</span><b>Your Brand</b><small>Primary logo</small></div>
  <div class="bb-cols">${[['#E8710A', 'Saffron'], ['#1A1F36', 'Ink'], ['#12B5CB', 'Teal'], ['#FDE7D3', 'Sand']].map(([c, n]) => `<div style="background:${c};color:${n === 'Sand' ? '#7a4a1c' : '#fff'}"><b>${n}</b><small>${c}</small></div>`).join('')}</div>
  <div class="bb-type"><b>Aa</b><div><span>Headline</span><small>Bold · 700</small></div><div><span style="font-weight:400">Body text</span><small>Regular · 400</small></div></div>
  <div class="bb-card"><span class="bb-mark sm">yb</span><div><b>Your Brand</b><small>hello@yourbrand.in</small></div></div>
  <div class="bb-icon"><span class="bb-mark">yb</span><small>App icon</small></div>
  <div class="bb-post ph">${art.bowlArt()}<span>Fresh. Local.<br>Every day.</span></div>
</div>`;

const brandCss = `
.bb{position:absolute;inset:0;display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:22px;padding:30px}
.bb>div{border-radius:26px;box-shadow:0 30px 60px -24px rgba(20,34,72,.4);overflow:hidden;position:relative}
.bb-mark{width:96px;height:96px;border-radius:28px;background:#E8710A;color:#fff;display:grid;place-items:center;font-weight:700;font-size:44px;letter-spacing:-2px}
.bb-mark.sm{width:52px;height:52px;border-radius:15px;font-size:24px}
.bb-logo{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.bb-logo b{font-size:30px;color:#1A1F36}.bb-logo small{font-size:13px;color:#9aa3af}
.bb-cols{display:grid;grid-template-columns:repeat(4,1fr)}
.bb-cols div{display:flex;flex-direction:column;justify-content:flex-end;padding:14px 10px;gap:2px}
.bb-cols b{font-size:14px}.bb-cols small{font-size:11px;opacity:.85}
.bb-type{background:#1A1F36;color:#fff;padding:22px;display:flex;flex-direction:column;gap:10px}
.bb-type>b{font-size:64px;line-height:1;color:#E8710A}
.bb-type div{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(255,255,255,.15);padding-top:8px}
.bb-type span{font-size:18px;font-weight:700}.bb-type small{font-size:12px;opacity:.6}
.bb-card{background:#FDE7D3;display:flex;align-items:center;gap:16px;padding:26px;transform:rotate(-4deg) scale(.92)}
.bb-card b{display:block;font-size:20px;color:#1A1F36}.bb-card small{font-size:13px;color:#7a4a1c}
.bb-icon{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.bb-icon small{font-size:13px;color:#9aa3af}
.bb-post span{position:absolute;left:18px;bottom:18px;color:#fff;font-weight:700;font-size:22px;line-height:1.15;background:#E8710A;padding:8px 12px;border-radius:12px}
`;

// ----- images ---------------------------------------------------------------

const picture = (fn) => ({ css: '', html: `<div style="position:absolute;inset:0">${fn()}</div>` });

const images = {
  // Laptop with a business website, and the same site on a phone.
  'web-laptop': {
    w: 1240, h: 860, css: clinicCss,
    html: `
<div class="laptop abs" style="left:70px;top:40px;width:1020px"><div class="lid"><div class="screen" style="height:620px">${clinicSite}</div></div><div class="base"></div></div>
<div class="phone abs" style="right:40px;bottom:30px;width:270px;height:560px"><div class="scr"><span class="island"></span>${clinicMobile}</div></div>
${chip('calendar-check', '#1e8e3e', 'New booking', 'From your website', 'left:14px;top:690px')}`
  },
  // Two app screens: food ordering and appointment booking.
  'app-phones': {
    w: 1000, h: 960, css: foodCss + bookingCss,
    html: `
<div class="phone abs" style="left:90px;top:120px;width:380px;height:790px;transform:rotate(-4deg)"><div class="scr"><span class="island"></span>${foodApp}</div></div>
<div class="phone abs" style="right:80px;top:40px;width:380px;height:790px;transform:rotate(4deg)"><div class="scr"><span class="island"></span>${bookingApp}</div></div>
${chip('check', '#1e8e3e', 'Order placed', 'Paid with UPI', 'left:20px;top:60px')}
${chip('bell', '#9334e6', 'Reminder sent', 'Visit tomorrow, 5:30 pm', 'right:24px;bottom:40px')}`
  },
  // Online store app with order updates.
  'store-phone': {
    w: 980, h: 900, css: storeCss,
    html: `
<div class="phone abs" style="left:300px;top:40px;width:390px;height:810px"><div class="scr"><span class="island"></span>${storeApp}</div></div>
${chip('shopping-cart', '#d93025', 'Added to cart', 'Classic watch', 'left:30px;top:170px')}
${chip('qrcode', '#1a73e8', 'Pay with UPI', 'Cards, wallets &amp; COD', 'right:24px;top:420px')}
${chip('truck', '#1e8e3e', 'Out for delivery', 'Live order tracking', 'left:50px;bottom:120px')}`
  },
  // CRM dashboard with a new-lead alert.
  'crm-dashboard': {
    w: 1240, h: 840, css: crmCss,
    html: `
<div class="window abs" style="left:40px;top:40px;width:1140px;height:720px"><div class="bar">${dots}<div class="url">${i('lock')} crm.yourbusiness.in</div></div><div style="height:680px">${crmScreen}</div></div>
${chip('b:whatsapp', '#1e8e3e', 'New lead from WhatsApp', 'Assigned to sales · follow-up set', 'right:24px;bottom:24px')}`
  },
  // Billing and inventory portal on a tablet.
  'software-portal': {
    w: 1200, h: 860, css: portalCss,
    html: `
<div class="tablet abs" style="left:50px;top:50px;width:1090px;height:740px"><div class="scr">${portalScreen}</div></div>
${chip('paper-plane', '#12b5cb', 'Invoice sent', 'By email &amp; WhatsApp', 'left:16px;bottom:30px')}`
  },
  // AI assistant answering and booking in a chat.
  'ai-chat': {
    w: 980, h: 900, css: chatCss,
    html: `
<div class="phone abs" style="left:290px;top:40px;width:400px;height:820px"><div class="scr" style="background:#0b8043"><span class="island"></span>${chatApp}</div></div>
${chip('robot', '#d01884', 'Answered in 2 sec', 'Day and night', 'left:24px;top:200px')}
${chip('user-check', '#1a73e8', 'Lead saved to CRM', 'Team notified', 'right:30px;bottom:180px')}`
  },
  // Local search results with the business at the top.
  'seo-search': {
    w: 1200, h: 840, css: seoCss,
    html: `
<div class="window abs" style="left:40px;top:40px;width:1100px;height:740px">${seoScreen}</div>
${chip('chart-line', '#e8710a', 'More calls from search', 'Local SEO &amp; Maps', 'right:20px;top:14px')}`
  },
  // Brand identity board.
  'brand-board': { w: 1200, h: 840, css: brandCss, html: brandBoard },

  // Single phones for the homepage banner tiles.
  'hero-app': {
    w: 460, h: 880, css: foodCss,
    html: `<div class="phone abs" style="left:35px;top:30px;width:390px;height:810px"><div class="scr"><span class="island"></span>${foodApp}</div></div>`
  },
  'hero-store': {
    w: 460, h: 880, css: storeCss,
    html: `<div class="phone abs" style="left:35px;top:30px;width:390px;height:810px"><div class="scr"><span class="island"></span>${storeApp}</div></div>`
  },

  // Industry illustrations and the Delhi NCR skyline.
  'ind-clinic': { w: 640, h: 420, ...picture(art.industryArt.clinic) },
  'ind-school': { w: 640, h: 420, ...picture(art.industryArt.school) },
  'ind-real-estate': { w: 640, h: 420, ...picture(art.industryArt.realEstate) },
  'ind-restaurant': { w: 640, h: 420, ...picture(art.industryArt.restaurant) },
  'ind-retail': { w: 640, h: 420, ...picture(art.industryArt.retail) },
  'ind-salon': { w: 640, h: 420, ...picture(art.industryArt.salon) },
  'ind-travel': { w: 640, h: 420, ...picture(art.industryArt.travel) },
  'ind-logistics': { w: 640, h: 420, ...picture(art.industryArt.logistics) },
  'ind-manufacturing': { w: 640, h: 420, ...picture(art.industryArt.manufacturing) },
  'delhi-ncr': { w: 1200, h: 640, ...picture(art.delhiArt) }
};

// ----- render ---------------------------------------------------------------

const page = (img) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${faCss}">
<style>${BASE}${img.css}body{width:${img.w}px;height:${img.h}px}</style></head>
<body>${img.html}</body></html>`;

if (!CHROME) throw new Error('Chrome or Edge not found. Set CHROME_PATH.');
mkdirSync(outDir, { recursive: true });
const tmp = mkdtempSync(path.join(tmpdir(), 'wdg-art-'));
const only = process.argv.slice(2);
const names = only.length ? only : Object.keys(images);

for (const name of names) {
  const img = images[name];
  if (!img) throw new Error(`Unknown image: ${name}`);
  const htmlPath = path.join(tmp, `${name}.html`);
  const pngPath = path.join(tmp, `${name}.png`);
  writeFileSync(htmlPath, page(img));
  spawnSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', `--window-size=${img.w},${img.h}`,
    '--default-background-color=00000000', '--virtual-time-budget=8000',
    `--screenshot=${pngPath}`, pathToFileURL(htmlPath).href
  ], { stdio: 'ignore', timeout: 60000 });
  if (!existsSync(pngPath)) throw new Error(`Render failed: ${name}`);
  await sharp(pngPath).webp({ quality: 86, alphaQuality: 92, effort: 6 }).toFile(path.join(outDir, `${name}.webp`));
  console.log('ok', name);
}
