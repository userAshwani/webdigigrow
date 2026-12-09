// Helpers shared by the cover scene files.

import { i } from '../art-kit/base.mjs';
import { svg } from '../home-art/illustrations.mjs';
import * as L from './layouts.mjs';
import { app, dash, site, siteMobile, tone } from './screens.mjs';

// Business website on a window, the same site on a phone.
export const webPost = (t, o, c) => () => L.web(t, site({ t, ...o }), siteMobile({ t, ...o }), c);
// Website on a window with a different phone screen beside it.
export const sitePhone = (t, o, phoneHtml, c) => () => L.web(t, site({ t, ...o }), phoneHtml, c);
// Dashboard on a window with an app screen beside it.
export const dashPhone = (t, d, a, c) => () => L.web(t, dash({ t, ...d }), app({ t, ...a }), c, 700);

// Logo concepts board (window body, about 600px tall).
export const logos = (o) => {
  const [c, bg] = tone(o.t || 'orange');
  const card = ([style, label], k) => {
    const mark =
      style === 'round' ? `<span class="lg-m" style="background:${c};border-radius:50%">${o.mark}</span>` :
      style === 'outline' ? `<span class="lg-m" style="background:#fff;color:${c};border:5px solid ${c}">${o.mark}</span>` :
      style === 'word' ? `<span class="lg-w" style="color:${c}">${o.name.toLowerCase()}<i style="background:${c}"></i></span>` :
      `<span class="lg-m" style="background:${c}">${o.mark}</span>`;
    return `<div class="lg-card${k === o.pick ? ' on' : ''}" style="--c:${c}">${k === o.pick ? `<span class="lg-pick">${i('check')} Chosen</span>` : ''}<div class="lg-art">${mark}${style !== 'word' ? `<b>${o.name}</b>` : ''}</div><small>${label}</small></div>`;
  };
  return `<div class="bar"><i class="d" style="background:#ff5f57"></i><i class="d" style="background:#febc2e"></i><i class="d" style="background:#28c840"></i></div>
<div class="lg">
  <div class="lg-top"><div><b>${o.title || 'Logo concepts'}</b><small>${o.sub || 'Round 2 · 3 directions'}</small></div><span class="pill" style="background:${bg};color:${c}">${i('comment')} 4 comments</span></div>
  <div class="lg-grid">${(o.styles || [['round', 'Concept A · Friendly'], ['square', 'Concept B · Bold'], ['word', 'Concept C · Wordmark']]).map(card).join('')}</div>
  <div class="lg-sk">${['Sketch 1', 'Sketch 2', 'Sketch 3', 'Sketch 4', 'Sketch 5'].map((s, k) => `<div><span style="border-radius:${k % 2 ? '50%' : '14px'}">${i('pencil-alt')}</span><small>${s}</small></div>`).join('')}</div>
</div>`;
};

export const KIT_CSS = `
.lg{padding:22px 28px 28px;background:#f6f8fc}
.lg-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
.lg-top b{display:block;font-size:22px}.lg-top small{font-size:13px;color:#6b7280}
.lg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.lg-card{background:#fff;border-radius:22px;padding:18px;border:2px solid #edf0f5;position:relative}
.lg-card.on{border-color:var(--c);box-shadow:0 20px 40px -20px rgba(20,34,72,.35)}
.lg-art{height:210px;border-radius:16px;background:#f8f9fb;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.lg-m{width:96px;height:96px;border-radius:26px;color:#fff;display:grid;place-items:center;font-weight:700;font-size:42px;letter-spacing:-2px}
.lg-art b{font-size:22px;color:#1f2937}
.lg-w{font-size:40px;font-weight:700;letter-spacing:-1.5px;display:flex;align-items:flex-end;gap:4px}.lg-w i{width:14px;height:14px;border-radius:50%;margin-bottom:9px}
.lg-card>small{display:block;margin-top:12px;font-size:14px;font-weight:700;color:#374151}
.lg-pick{position:absolute;right:14px;top:14px;background:var(--c);color:#fff;font-size:12px;font-weight:700;border-radius:999px;padding:5px 10px;z-index:2}
.lg-sk{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:18px}
.lg-sk div{background:#fff;border-radius:16px;border:2px dashed #d5dbe5;height:110px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#9aa3af}
.lg-sk span{width:46px;height:46px;border:3px solid #c4ccd8;display:grid;place-items:center;font-size:16px}
.lg-sk small{font-size:12px}
`;

// Product packaging: a box and a pouch with the brand label.
export const packArt = (main = '#E8710A', side = '#B8430A', label = '#FDE7D3', mark = 'yb') =>
  svg(600, 420, `
<rect width="600" height="420" fill="#FFF6EC"/>
<circle cx="470" cy="90" r="70" fill="${label}"/>
<ellipse cx="300" cy="372" rx="230" ry="20" fill="#0b1f44" opacity=".1"/>
<path d="M120 150L250 110 370 150 240 192Z" fill="${label}"/>
<path d="M120 150L240 192V372L120 330Z" fill="${main}"/>
<path d="M240 192L370 150V330L240 372Z" fill="${side}"/>
<circle cx="180" cy="255" r="34" fill="#fff"/><text x="180" y="266" font-family="Arial" font-weight="700" font-size="30" text-anchor="middle" fill="${main}">${mark}</text>
<rect x="150" y="305" width="60" height="8" rx="4" fill="#fff" opacity=".7"/>
<path d="M395 130H505L515 360H385Z" fill="#fff"/><path d="M395 130H505L507 160H393Z" fill="${main}"/>
<circle cx="450" cy="245" r="30" fill="${main}"/><text x="450" y="255" font-family="Arial" font-weight="700" font-size="26" text-anchor="middle" fill="#fff">${mark}</text>
<rect x="415" y="295" width="70" height="8" rx="4" fill="${main}" opacity=".5"/><rect x="425" y="312" width="50" height="8" rx="4" fill="${main}" opacity=".3"/>
<path d="M60 360C70 330 90 320 100 300 110 330 100 350 60 360Z" fill="#34A853"/>`);
