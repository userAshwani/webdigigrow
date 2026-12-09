// Places device screens on a 1200x630 blog cover: a light tinted backdrop
// with soft shapes, one or two devices, and floating chips. Colours stay
// light and bright (no dark covers).

import { chip as chipHtml } from '../art-kit/base.mjs';
import { tone } from './screens.mjs';

const wrap = (x, y, w, h, s, r, inner) =>
  `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${r}deg) scale(${s});transform-origin:0 0">${inner}</div>`;

// Windows take the height of their content.
export const windowAt = (html, x, y, s, r = 0) =>
  `<div class="abs" style="left:${x}px;top:${y}px;width:1100px;transform:rotate(${r}deg) scale(${s});transform-origin:0 0"><div class="window">${html}</div></div>`;
export const phoneAt = (html, x, y, s, r = 0) =>
  wrap(x, y, 390, 810, s, r, `<div class="phone" style="width:100%;height:100%"><div class="scr"><span class="island"></span>${html}</div></div>`);
export const paperAt = (html, x, y, s, r = 0) =>
  `<div class="abs" style="left:${x}px;top:${y}px;width:760px;transform:rotate(${r}deg) scale(${s});transform-origin:0 0"><div class="window">${html}</div></div>`;

const SLOTS = {
  tl: 'left:34px;top:30px',
  tr: 'right:34px;top:30px',
  bl: 'left:34px;bottom:30px',
  br: 'right:34px;bottom:30px',
  ml: 'left:24px;top:262px',
  mr: 'right:24px;top:262px',
  tc: 'left:440px;top:24px',
  bc: 'left:440px;bottom:24px'
};
// chips: [[icon, tone, title, text, slot]]
const chips = (list = []) => list.map(([ic, t, title, text, slot]) => chipHtml(ic, tone(t)[0], title, text, SLOTS[slot] || slot)).join('');

const backdrop = (t) => {
  const [c, bg] = tone(t);
  return `<div class="cv-bg" style="background:${bg}">
  <i class="cv-sun" style="background:#fff"></i>
  <i class="cv-ring" style="border-color:${c}"></i>
  <i class="cv-blob" style="background:${c}"></i>
  <i class="cv-grid" style="color:${c}"></i>
</div>`;
};

export const COVER_CSS = `
.cv-bg{position:absolute;inset:0;overflow:hidden}
.cv-bg i{position:absolute;display:block}
.cv-sun{width:760px;height:760px;border-radius:50%;left:220px;top:-60px;opacity:.75}
.cv-ring{width:300px;height:300px;border-radius:50%;border:3px dashed;opacity:.22;left:-90px;bottom:-120px}
.cv-blob{width:240px;height:240px;border-radius:50%;right:-70px;top:-80px;opacity:.12}
.cv-grid{width:170px;height:110px;right:70px;bottom:40px;opacity:.28;background-image:radial-gradient(currentColor 2.5px,transparent 2.5px);background-size:22px 22px}
.chip{transform:scale(.92);transform-origin:center}
.vs{position:absolute;left:556px;top:271px;width:88px;height:88px;border-radius:50%;background:#fff;display:grid;place-items:center;font-weight:700;font-size:28px;box-shadow:0 18px 40px -14px rgba(20,34,72,.45);z-index:30}
.vs-l{position:absolute;top:24px;background:#fff;border-radius:999px;padding:10px 20px;font-weight:700;font-size:20px;box-shadow:0 14px 30px -14px rgba(20,34,72,.4);z-index:30;display:flex;gap:10px;align-items:center}
`;

const cover = (t, body) => `${backdrop(t)}${body}`;

// Website in a browser window with the phone version beside it.
// h: natural height of the window content (bar included), used to centre it.
export const web = (t, win, mobile, c, h = 560) => cover(t, `${windowAt(win, 36, Math.round((630 - h * 0.78) / 2), 0.78)}${phoneAt(mobile, 880, 62, 0.64)}${chips(c)}`);
// A single large browser window.
export const win = (t, html, c, { h = 700, s = 0.82, x, y } = {}) =>
  cover(t, `${windowAt(html, x ?? Math.round((1200 - 1100 * s) / 2), y ?? Math.round((630 - h * s) / 2), s)}${chips(c)}`);
// Browser window plus one phone screen (not necessarily the same site).
export const winPhone = web;
// A checklist or document window (shorter than a dashboard).
export const docWin = (t, html, c) => win(t, html, c, { h: 590 });
// One phone in the middle.
export const phone = (t, html, c, x = 464, y = 36) => cover(t, `${phoneAt(html, x, y, 0.7)}${chips(c)}`);
// Two phones, slightly turned.
export const phones = (t, a, b, c) => cover(t, `${phoneAt(a, 330, 70, 0.66, -4)}${phoneAt(b, 610, 30, 0.66, 4)}${chips(c)}`);
// Two phones compared side by side, with labels and a "vs" badge.
export const vsPhones = (t, a, b, la, lb) =>
  cover(t, `${phoneAt(a, 250, 70, 0.66, -3)}${phoneAt(b, 700, 48, 0.66, 3)}<div class="vs">vs</div>${label(la, 'left:60px')}${label(lb, 'right:60px')}`);
// Two windows compared side by side.
export const vsWindows = (t, a, b, la, lb) =>
  cover(t, `${windowAt(a, 22, 150, 0.52)}${windowAt(b, 606, 150, 0.52)}<div class="vs">vs</div>${label(la, 'left:110px;top:70px')}${label(lb, 'right:110px;top:70px')}`);
// A document (invoice, plan) with a phone beside it.
export const paper = (t, doc, mobile, c) =>
  cover(t, `${paperAt(doc, 190, 50, 0.66, -3)}${mobile ? phoneAt(mobile, 790, 62, 0.64, 3) : ''}${chips(c)}`);

const label = ([icon, text, t], pos) => {
  const [c] = tone(t);
  return `<div class="vs-l" style="${pos};color:${c}"><i class="fa${icon.startsWith('b:') ? 'b' : 's'} fa-${icon.replace(/^b:/, '')}"></i>${text}</div>`;
};
