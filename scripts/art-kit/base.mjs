// Shared drawing kit for the site artwork (homepage scenes and blog covers):
// device frames, floating chips and small helpers. Everything is drawn with
// HTML/CSS and Font Awesome icons, then screenshotted by headless Chrome.

import { existsSync } from 'node:fs';

export const CHROME = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
].filter(Boolean).find((p) => existsSync(p));

export const i = (name) => `<i class="fa${name.startsWith('b:') ? 'b' : 's'} fa-${name.replace(/^b:/, '')}"></i>`;
export const stars = () => `<span class="stars">${i('star').repeat(5)}</span>`;
export const status = (dark = false) =>
  `<div class="status${dark ? ' status--dark' : ''}"><b>9:41</b><span>${i('signal')} ${i('wifi')} ${i('battery-full')}</span></div>`;
export const chip = (icon, color, title, text, pos) =>
  `<div class="chip" style="${pos}"><span class="chip__ic" style="background:${color}">${i(icon)}</span><span><b>${title}</b><small>${text}</small></span></div>`;
export const dots = `<i class="d" style="background:#ff5f57"></i><i class="d" style="background:#febc2e"></i><i class="d" style="background:#28c840"></i>`;

export const BASE = `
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

// The HTML page Chrome screenshots.
export const page = ({ w, h, css = '', html, faCss }) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${faCss}">
<style>${BASE}${css}body{width:${w}px;height:${h}px}</style></head>
<body>${html}</body></html>`;
