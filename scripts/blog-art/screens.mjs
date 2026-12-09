// Sample screens for the blog covers. Each function returns the HTML inside a
// device: a browser window is drawn at 1100x700, a phone at 390x810, and
// layouts.mjs scales them onto the 1200x630 cover. Content is passed in per
// article (see covers.mjs), and every business shown is a placeholder such
// as "Your Clinic", never a real client.

import { dots, i, stars, status } from '../art-kit/base.mjs';

export const TONES = {
  blue: ['#1a73e8', '#e8f0fe', '#1967d2'],
  green: ['#1e8e3e', '#e6f4ea', '#137333'],
  violet: ['#9334e6', '#f3e8fd', '#7627bb'],
  orange: ['#e8710a', '#feefe3', '#b8430a'],
  pink: ['#d01884', '#fde7f3', '#b3245a'],
  teal: ['#12b5cb', '#e4f7fb', '#00695c'],
  red: ['#d93025', '#fce8e6', '#c5221f'],
  amber: ['#f9ab00', '#fef7e0', '#8a5300'],
  ink: ['#1f2a44', '#eef1f6', '#1f2a44']
};
export const tone = (t) => TONES[t] || TONES.blue;
const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|#)/g, '&amp;').replace(/</g, '&lt;');

// Small square icon tile in a tone.
export const tile = (icon, t = 'blue', cls = 'tl') => {
  const [c, bg] = tone(t);
  return `<span class="${cls}" style="background:${bg};color:${c}">${i(icon)}</span>`;
};
// Round avatar with initials.
const av = (ini, t) => `<span class="av" style="background:${tone(t)[0]}">${ini}</span>`;
const pill = (text, t = 'green', icon) => {
  const [, bg, fg] = tone(t);
  return `<span class="pill" style="background:${bg};color:${fg}">${icon ? i(icon) : ''}${esc(text)}</span>`;
};
const btn = (text, t = 'blue', icon) => `<span class="btn" style="background:${tone(t)[0]}">${icon ? i(icon) : ''}${esc(text)}</span>`;
const bar = (url) => `<div class="bar">${dots}${url ? `<div class="url">${i('lock')} ${esc(url)}</div>` : ''}</div>`;

// Picture panel made of icons, for screens that have no illustration.
export const iconArt = (icon, t = 'blue', minis = []) => {
  const [c, bg] = tone(t);
  const spots = ['left:8%;top:12%', 'right:8%;top:16%', 'left:12%;bottom:12%', 'right:10%;bottom:14%'];
  return `<div class="ia" style="background:${bg}">
  <i class="ia-ring" style="border-color:${c}"></i><i class="ia-dot" style="background:${c}"></i>
  <span class="ia-big" style="color:${c}">${i(icon)}</span>
  ${minis.map(([ic, mt], k) => `<span class="ia-mini" style="${spots[k]};color:${tone(mt)[0]}">${i(ic)}</span>`).join('')}
</div>`;
};

// ----- 1. business website (window) -----------------------------------------
// o: { url, brand:[icon,name], t, links, cta:[icon,text], pill:[text,t], h1, p,
//      btns:[[icon,text,t]], trust:[[icon,text]], art, artNote:[icon,label,value], cards:[[icon,t,title,small]] }
export function site(o) {
  const t = o.t || 'blue';
  const [c, bg] = tone(t);
  return `${bar(o.url)}
<div class="ws" style="--c:${c};--bg:${bg}">
  <div class="ws-nav"><span class="ws-logo"><span>${i(o.brand[0])}</span>${esc(o.brand[1])}</span>
    <span class="ws-links">${(o.links || ['Home', 'Services', 'About', 'Contact']).map((l) => `<span>${esc(l)}</span>`).join('')}</span>
    ${btn(o.cta ? o.cta[1] : 'Get a quote', t, o.cta ? o.cta[0] : 'phone')}</div>
  <div class="ws-hero">
    <div class="ws-copy">
      ${o.pill ? pill(o.pill[0], o.pill[1] || 'green', 'circle') : ''}
      <h1>${esc(o.h1)}</h1>
      <p>${esc(o.p)}</p>
      <div class="ws-cta">${(o.btns || [['phone', 'Call now', t], ['b:whatsapp', 'WhatsApp', 'green']]).map(([ic, tx, bt]) => btn(tx, bt || t, ic)).join('')}</div>
      ${o.trust ? `<div class="ws-trust">${o.trust.map(([ic, tx]) => `<span>${ic === 'stars' ? stars() : i(ic)} ${esc(tx)}</span>`).join('')}</div>` : ''}
    </div>
    <div class="ws-art ph">${o.art}${o.artNote ? `<div class="ws-note">${tile(o.artNote[0], o.artNote[3] || 'green')}<div><small>${esc(o.artNote[1])}</small><b>${esc(o.artNote[2])}</b></div></div>` : ''}</div>
  </div>
  <div class="ws-cards">${o.cards.map(([ic, ct, tt, sm]) => `<div>${tile(ic, ct)}<b>${esc(tt)}</b><small>${esc(sm)}</small></div>`).join('')}</div>
</div>`;
}

// Same website on a phone.
export function siteMobile(o) {
  const t = o.t || 'blue';
  const [c, bg] = tone(t);
  return `${status()}
<div class="wm" style="--c:${c};--bg:${bg}">
  <div class="wm-nav"><span class="ws-logo"><span>${i(o.brand[0])}</span>${esc(o.brand[1])}</span>${i('bars')}</div>
  <div class="wm-art ph">${o.art}</div>
  <div class="wm-body">${o.pill ? pill(o.pill[0], o.pill[1] || 'green', 'circle') : ''}
    <h2>${esc(o.mh || o.h1)}</h2>
    ${(o.btns || [['phone', 'Call now', t], ['b:whatsapp', 'WhatsApp', 'green']]).slice(0, 2).map(([ic, tx, bt]) => `<span class="btn wm-btn" style="background:${tone(bt || t)[0]}">${i(ic)} ${esc(tx)}</span>`).join('')}
    <div class="wm-cards">${o.cards.slice(0, 4).map(([ic, ct, tt]) => `<div>${tile(ic, ct)}<b>${esc(tt)}</b></div>`).join('')}</div>
  </div>
</div>`;
}

// ----- 2. dashboard (window) ------------------------------------------------
// o: { url, t, logo, nav:[icons], sub, title, search, btn:[icon,text], kpis:[[icon,t,label,value,delta]],
//      chart:{title, tag, type:'line'|'bars'|'donut', legend:[[t,label]], data}, list:{title, tag:[text,t], rows:[[ini|icon,t,title,sub,[status,t]]]} }
export function dash(o) {
  const t = o.t || 'violet';
  const [c, bg] = tone(t);
  const ch = o.chart;
  let chart = '';
  if (ch.type === 'bars') {
    const d = ch.data || [40, 55, 48, 70, 62, 85, 78];
    chart = `<div class="db-bars">${d.map((h, k) => `<i style="height:${h}%;background:${k === d.length - 1 ? c : bg}"></i>`).join('')}</div>`;
  } else if (ch.type === 'donut') {
    const segs = ch.data || [[45, 'blue'], [30, 'green'], [25, 'amber']];
    let acc = 0;
    const arcs = segs.map(([v, st]) => {
      const s = `<circle r="60" cx="80" cy="80" fill="none" stroke="${tone(st)[0]}" stroke-width="26" stroke-dasharray="${(v / 100) * 377} 377" stroke-dashoffset="${-(acc / 100) * 377}" transform="rotate(-90 80 80)"/>`;
      acc += v;
      return s;
    }).join('');
    chart = `<div class="db-donut"><svg viewBox="0 0 160 160" width="160" height="160">${arcs}</svg><div>${(ch.legend || []).map(([lt, lb], k) => `<span><i style="background:${tone(lt)[0]}"></i>${esc(lb)}<b>${segs[k] ? segs[k][0] + '%' : ''}</b></span>`).join('')}</div></div>`;
  } else {
    const lines = (ch.legend || [[t, '']]).map(([lt], k) => {
      const paths = [
        'M0 120C40 110 60 90 100 95S160 60 200 70 260 40 300 45 360 20 400 18',
        'M0 135C50 130 80 120 120 122S190 100 240 104 320 80 400 72',
        'M0 142C60 140 100 132 160 134S260 118 400 110'
      ];
      return `${k === 0 ? `<path d="${paths[0]}L400 150 0 150Z" fill="${tone(lt)[0]}" opacity=".1"/>` : ''}<path d="${paths[k]}" fill="none" stroke="${tone(lt)[0]}" stroke-width="4" stroke-linecap="round"/>`;
    }).join('');
    chart = `<svg class="db-line" viewBox="0 0 400 150" preserveAspectRatio="none">${lines}</svg>`;
  }
  return `${bar(o.url)}
<div class="db" style="--c:${c};--bg:${bg}">
  <aside><span class="db-logo">${i(o.logo || 'layer-group')}</span>${(o.nav || ['th-large', 'users', 'tasks', 'chart-bar', 'cog']).map((n, k) => `<span class="${k === 0 ? 'on' : ''}">${i(n)}</span>`).join('')}</aside>
  <main>
    <div class="db-top"><div><small>${esc(o.sub || 'Today')}</small><b>${esc(o.title)}</b></div><div class="db-search">${i('search')} ${esc(o.search || 'Search')}</div>${o.btn ? btn(o.btn[1], t, o.btn[0]) : ''}</div>
    <div class="db-kpis">${o.kpis.map(([ic, kt, lb, v, d]) => `<div>${tile(ic, kt)}<small>${esc(lb)}</small><b>${esc(v)}</b>${d ? `<em class="${/^[+↑]|faster|up/i.test(d) ? 'up' : ''}">${esc(d)}</em>` : ''}</div>`).join('')}</div>
    <div class="db-row">
      <div class="db-card"><div class="db-h"><b>${esc(ch.title)}</b>${ch.tag ? pill(ch.tag, 'ink') : ''}</div>${chart}
        ${ch.type === 'donut' ? '' : `<div class="db-legend">${(ch.legend || []).map(([lt, lb]) => `<span><i style="background:${tone(lt)[0]}"></i>${esc(lb)}</span>`).join('')}</div>`}</div>
      <div class="db-card"><div class="db-h"><b>${esc(o.list.title)}</b>${o.list.tag ? pill(o.list.tag[0], o.list.tag[1] || 'green', o.list.tag[2]) : ''}</div>
        ${o.list.rows.map(([a, rt, tt, sb, st]) => `<div class="db-r">${a.length <= 2 ? av(a, rt) : tile(a, rt)}<div><b>${esc(tt)}</b><small>${esc(sb)}</small></div>${st ? pill(st[0], st[1]) : ''}</div>`).join('')}</div>
    </div>
  </main>
</div>`;
}

// ----- 3. phone app ---------------------------------------------------------
// o: { t, brand:[icon,name] | head:[title,leftIcon,rightIcon], search, banner:{art|icon, pill:[text,t], title, sub},
//      tabs:[...], items:[[icon|{art},t,title,sub,right]], cta:[icon,text], nav:[icons], dark }
export function app(o) {
  const t = o.t || 'blue';
  const [c, bg] = tone(t);
  const top = o.brand
    ? `<div class="ap-top"><span class="ws-logo"><span>${i(o.brand[0])}</span>${esc(o.brand[1])}</span><span class="ap-ic">${i(o.brand[2] || 'bell')}</span></div>`
    : `<div class="ap-head"><span class="ap-ic">${i(o.head[1] || 'chevron-left')}</span><b>${esc(o.head[0])}</b><span class="ap-ic">${i(o.head[2] || 'ellipsis-h')}</span></div>`;
  const bn = o.banner;
  const banner = bn
    ? `<div class="ap-banner ph" style="background:${bg}">${bn.art || `<span class="ap-bic" style="color:${c}">${i(bn.icon)}</span>`}<div>${bn.pill ? pill(bn.pill[0], bn.pill[1] || 'amber') : ''}<b>${esc(bn.title)}</b>${bn.sub ? `<small>${esc(bn.sub)}</small>` : ''}</div></div>`
    : '';
  return `${status()}
<div class="ap" style="--c:${c};--bg:${bg}">
  ${top}
  ${o.search ? `<div class="ap-search">${i('search')} ${esc(o.search)}</div>` : ''}
  ${banner}
  ${o.tabs ? `<div class="ap-tabs">${o.tabs.map((tb, k) => `<span class="${k === 0 ? 'on' : ''}">${esc(tb)}</span>`).join('')}</div>` : ''}
  ${o.label ? `<div class="ap-lbl">${esc(o.label)}</div>` : ''}
  <div class="ap-list">${(o.items || []).map(([ic, it, tt, sb, rt]) => `<div class="ap-it">${typeof ic === 'object' ? `<span class="ap-pic ph">${ic.art}</span>` : tile(ic, it)}<div><b>${esc(tt)}</b><small>${sb === 'stars' ? `${stars()} 4.8` : esc(sb)}</small></div>${rt ? (rt.startsWith('fa:') ? `<span class="ap-act">${i(rt.slice(3))}</span>` : `<em>${esc(rt)}</em>`) : ''}</div>`).join('')}</div>
  ${o.cta ? `<div class="ap-cta">${i(o.cta[0])} ${esc(o.cta[1])}</div>` : ''}
  ${o.nav ? `<div class="ap-nav">${o.nav.map((n, k) => `<span class="${k === 0 ? 'on' : ''}">${i(n)}</span>`).join('')}</div>` : ''}
</div>`;
}

// ----- 4. chat (phone) ------------------------------------------------------
// o: { t, name, icon, sub, msgs:[['me'|'bot', text]], card:[icon,title,sub], quick:[...] }
export function chat(o) {
  const [c] = tone(o.t || 'green');
  return `${status(true)}
<div class="ch" style="--c:${c}">
  <div class="ch-head"><span>${i('chevron-left')}</span><span class="ch-av">${i(o.icon || 'robot')}</span><div><b>${esc(o.name)}</b><small><i></i> ${esc(o.sub || 'Online · replies instantly')}</small></div></div>
  <div class="ch-body"><div class="ch-day">Today</div>
    ${o.msgs.map(([who, tx]) => `<p class="${who}">${tx}</p>`).join('')}
    ${o.card ? `<div class="ch-card">${i(o.card[0])}<span><b>${esc(o.card[1])}</b><small>${esc(o.card[2])}</small></span></div>` : ''}
    ${o.quick ? `<div class="ch-quick">${o.quick.map((q) => `<span>${esc(q)}</span>`).join('')}</div>` : ''}
  </div>
  <div class="ch-input"><span>Type a message…</span><i>${i('paper-plane')}</i></div>
</div>`;
}

// ----- 5. checklist / document (window) -------------------------------------
// o: { url, t, icon, title, sub, items:[[text, 'done'|'doing'|'todo', note]], ring:[value,label], stats:[[label,value]], side:[[icon,t,title,sub]] }
export function doc(o) {
  const t = o.t || 'blue';
  const [c, bg] = tone(t);
  const v = o.ring ? o.ring[0] : 70;
  return `${bar(o.url)}
<div class="dc" style="--c:${c};--bg:${bg}">
  <div class="dc-main">
    <div class="dc-head">${tile(o.icon, t)}<div><b>${esc(o.title)}</b><small>${esc(o.sub)}</small></div></div>
    ${o.items.map(([tx, st, nt]) => `<div class="dc-it dc-${st}"><span class="dc-box">${st === 'done' ? i('check') : st === 'doing' ? i('circle-notch') : ''}</span><b>${esc(tx)}</b>${nt ? `<em>${esc(nt)}</em>` : ''}</div>`).join('')}
  </div>
  <div class="dc-side">
    <div class="dc-ring"><svg viewBox="0 0 120 120" width="150" height="150"><circle r="50" cx="60" cy="60" fill="none" stroke="${bg}" stroke-width="14"/><circle r="50" cx="60" cy="60" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(v / 100) * 314} 314" transform="rotate(-90 60 60)"/></svg><div><b>${esc(o.ring ? o.ring[2] || v + '%' : v + '%')}</b><small>${esc(o.ring ? o.ring[1] : 'Complete')}</small></div></div>
    ${(o.side || []).map(([ic, st, tt, sb]) => `<div class="dc-card">${tile(ic, st)}<div><b>${esc(tt)}</b><small>${esc(sb)}</small></div></div>`).join('')}
  </div>
</div>`;
}

// ----- 6. code editor (window, light theme) ---------------------------------
// o: { file, tabs, code:[lines], side:[[icon,t,title,sub]], score:[value,label] }
const hl = (line) => {
  let s = esc(line);
  s = s.replace(/(\/\/.*)$/, '<span class="k-c">$1</span>');
  s = s.replace(/('[^']*'|"[^"]*"|`[^`]*`)/g, '<span class="k-s">$1</span>');
  s = s.replace(/\b(import|from|export|default|const|let|async|await|return|function|if|else|new|true|false)\b/g, '<span class="k-k">$1</span>');
  s = s.replace(/(&lt;\/?)([A-Za-z]+)/g, '$1<span class="k-t">$2</span>');
  return s;
};
export function code(o) {
  const t = o.t || 'blue';
  const [c, bg] = tone(t);
  return `${bar()}
<div class="cd" style="--c:${c};--bg:${bg}">
  <div class="cd-tree">${(o.tree || ['app', 'page.jsx', 'layout.jsx', 'components', 'lib']).map((f, k) => `<span class="${k === 1 ? 'on' : ''}">${i(f.includes('.') ? 'file-code' : 'folder')} ${esc(f)}</span>`).join('')}</div>
  <div class="cd-ed">
    <div class="cd-tabs">${(o.tabs || [o.file]).map((f, k) => `<span class="${k === 0 ? 'on' : ''}">${esc(f)}</span>`).join('')}</div>
    <div class="cd-code">${o.code.map((l, k) => `<div><em>${k + 1}</em><code>${hl(l)}</code></div>`).join('')}</div>
  </div>
  <div class="cd-side">${o.score ? `<div class="cd-score"><span>${esc(o.score[0])}</span><small>${esc(o.score[1])}</small></div>` : ''}${(o.side || []).map(([ic, st, tt, sb]) => `<div class="dc-card">${tile(ic, st)}<div><b>${esc(tt)}</b><small>${esc(sb)}</small></div></div>`).join('')}</div>
</div>`;
}

// ----- 7. workflow / integration diagram (window) ---------------------------
// o: { title, sub, t, nodes:[[x,y,icon,t,title,sub]], links:[[a,b,label]] }   (x,y in a 1060x560 area)
export function flow(o) {
  const t = o.t || 'teal';
  const [c] = tone(t);
  const W = 230, H = 84;
  const paths = o.links.map(([a, b, lb]) => {
    const A = o.nodes[a], B = o.nodes[b];
    const x1 = A[0] + W, y1 = A[1] + H / 2, x2 = B[0], y2 = B[1] + H / 2;
    let d, mx, my;
    if (x2 > x1 + 20) {
      d = `M${x1} ${y1}C${x1 + 60} ${y1} ${x2 - 60} ${y2} ${x2} ${y2}`;
      [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
    } else if (B[0] + W < A[0] - 20) {
      const bx = B[0] + W;
      d = `M${A[0]} ${y1}C${A[0] - 60} ${y1} ${bx + 60} ${y2} ${bx} ${y2}`;
      [mx, my] = [(A[0] + bx) / 2, (y1 + y2) / 2];
    } else {
      const down = B[1] > A[1];
      const ya = down ? A[1] + H : A[1], yb = down ? B[1] : B[1] + H, k = down ? 50 : -50;
      d = `M${A[0] + W / 2} ${ya}C${A[0] + W / 2} ${ya + k} ${B[0] + W / 2} ${yb - k} ${B[0] + W / 2} ${yb}`;
      [mx, my] = [(A[0] + B[0]) / 2 + W / 2, (ya + yb) / 2];
    }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="8 7" opacity=".7"/>${lb ? `<foreignObject x="${mx - 60}" y="${my - 15}" width="120" height="30"><div class="fl-lb">${esc(lb)}</div></foreignObject>` : ''}`;
  }).join('');
  return `${bar()}
<div class="fl" style="--c:${c}">
  <div class="fl-top"><div><b>${esc(o.title)}</b><small>${esc(o.sub || '')}</small></div>${pill('Running', 'green', 'circle')}</div>
  <div class="fl-area"><svg class="fl-svg" viewBox="0 0 1060 560" width="1060" height="560">${paths}</svg>
    ${o.nodes.map(([x, y, ic, nt, tt, sb]) => `<div class="fl-n" style="left:${x}px;top:${y}px">${tile(ic, nt)}<div><b>${esc(tt)}</b><small>${esc(sb)}</small></div></div>`).join('')}
  </div>
</div>`;
}

// ----- 8. search results (window) -------------------------------------------
// o: { query, tabs, map:bool, results:[[title, sub, extra, on]], ai:[title,text], side:[['line'|'bars'|'score'|'num', label, value]] }
export function search(o) {
  const res = o.results.map(([tt, sb, ex, on], k) =>
    tt ? `<div class="se-res${on ? ' on' : ''}"><span class="se-rank">${k + 1}</span><div><b>${esc(tt)}</b><small>${sb === 'stars' ? `${stars()} 4.9 · ${esc(ex || '')}` : esc(sb)}</small>${on && ex && sb !== 'stars' ? `<small class="g">${esc(ex)}</small>` : ''}</div>${on ? `<span class="se-act">${i('phone')}</span><span class="se-act">${i('directions')}</span>` : ''}</div>`
      : `<div class="se-res"><span class="se-rank">${k + 1}</span><div><b class="sk" style="width:${150 - k * 15}px"></b><small class="sk" style="width:${110 - k * 10}px"></small></div></div>`
  ).join('');
  const side = (o.side || []).map(([type, lb, v]) => {
    if (type === 'line') return `<div class="se-card"><small>${esc(lb)}</small><b>${i('arrow-up')} ${esc(v)}</b><svg viewBox="0 0 200 70"><path d="M0 60L30 52 60 55 90 40 120 42 150 25 200 10" fill="none" stroke="#1e8e3e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
    if (type === 'bars') return `<div class="se-card"><small>${esc(lb)}</small><b>${esc(v)}</b><div class="se-bars">${[30, 45, 40, 62, 70, 88].map((h) => `<i style="height:${h}%"></i>`).join('')}</div></div>`;
    if (type === 'score') return `<div class="se-card se-score"><span>${esc(v)}</span><div><b>${esc(lb)}</b><small>${esc(o.scoreNote || 'Fast on mobile')}</small></div></div>`;
    return `<div class="se-card"><small>${esc(lb)}</small><b>${esc(v)}</b></div>`;
  }).join('');
  return `${bar()}
<div class="se">
  <div class="se-q">${i('search')} <b>${esc(o.query)}</b><span>${i('microphone')}</span></div>
  <div class="se-tabs">${(o.tabs || ['All', 'Maps', 'Images', 'News']).map((tb, k) => `<span class="${k === 0 ? 'on' : ''}">${esc(tb)}</span>`).join('')}</div>
  <div class="se-grid">
    <div>
      ${o.ai ? `<div class="se-ai"><b>${i('magic')} ${esc(o.ai[0])}</b><p>${esc(o.ai[1])}</p><span>${i('link')} Source: ${esc(o.ai[2] || 'yourbusiness.in')}</span></div>` : ''}
      ${o.map ? `<div class="se-map"><svg viewBox="0 0 520 190" preserveAspectRatio="none"><rect width="520" height="190" fill="#e8f0e3"/><path d="M0 60L520 90M0 150L520 120M120 0L160 190M330 0L300 190M450 0L470 190" stroke="#fff" stroke-width="12"/><path d="M0 60L520 90M120 0L160 190" stroke="#fde68a" stroke-width="6"/><circle cx="380" cy="40" r="26" fill="#cfe8c4"/><rect x="200" y="130" width="70" height="40" rx="8" fill="#c7dcf7"/></svg>
        <span class="pin pin--a" style="left:44%;top:42%">${i('map-marker-alt')}</span><span class="pin" style="left:20%;top:70%">${i('map-marker-alt')}</span><span class="pin" style="left:75%;top:68%">${i('map-marker-alt')}</span></div>` : ''}
      ${res}
    </div>
    <div>${side}</div>
  </div>
</div>`;
}

// ----- 9. map with route (phone) --------------------------------------------
// o: { t, title, sheet:[icon,title,sub,btnText], stops:[[label]] }
export function mapScreen(o) {
  const t = o.t || 'blue';
  const [c] = tone(t);
  return `${status()}
<div class="mp" style="--c:${c}">
  <div class="mp-head"><span class="ap-ic">${i('chevron-left')}</span><b>${esc(o.title)}</b><span class="ap-ic">${i('layer-group')}</span></div>
  <div class="mp-map"><svg viewBox="0 0 364 520" preserveAspectRatio="none" width="100%" height="100%"><rect width="364" height="520" fill="#eaf1e4"/>
    <path d="M0 120L364 160M0 330L364 290M90 0L120 520M260 0L240 520M0 450L364 470" stroke="#fff" stroke-width="16"/>
    <path d="M0 120L364 160M260 0L240 520" stroke="#fde68a" stroke-width="7"/>
    <rect x="140" y="190" width="80" height="70" rx="10" fill="#cfe3c4"/><rect x="20" y="360" width="60" height="60" rx="10" fill="#c7dcf7"/><circle cx="310" cy="380" r="34" fill="#cfe3c4"/>
    <path d="M70 420C90 360 110 330 170 300S250 220 250 150 290 90 300 70" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 14"/>
    <path d="M70 420C90 360 110 330 170 300" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
  </svg>
    <span class="mp-me" style="left:62px;top:408px"></span>
    <span class="pin" style="left:174px;top:300px;color:${c}">${i('map-marker-alt')}</span>
    <span class="pin pin--a" style="left:300px;top:74px">${i('map-marker-alt')}</span>
    ${(o.tags || []).map(([tx, x, y]) => `<span class="mp-tag" style="left:${x}px;top:${y}px">${esc(tx)}</span>`).join('')}
  </div>
  <div class="mp-sheet">${tile(o.sheet[0], t)}<div><b>${esc(o.sheet[1])}</b><small>${esc(o.sheet[2])}</small></div></div>
  <div class="ap-cta">${i(o.sheet[4] || 'check-circle')} ${esc(o.sheet[3])}</div>
</div>`;
}

// ----- 10. brand board (window body) ----------------------------------------
// o: { mark, name, colors:[[hex,name,light]], line, art, font }
export function brand(o) {
  const main = o.colors[0][0];
  return `<div style="position:relative;height:660px"><div class="bb" style="--m:${main}">
  <div class="bb-logo"><span class="bb-mark">${esc(o.mark)}</span><b>${esc(o.name)}</b><small>Primary logo</small></div>
  <div class="bb-cols">${o.colors.map(([hex, n, light]) => `<div style="background:${hex};color:${light ? '#3c2a14' : '#fff'}"><b>${esc(n)}</b><small>${hex}</small></div>`).join('')}</div>
  <div class="bb-type" style="background:${o.colors[1][0]}"><b style="color:${o.colors[2] ? o.colors[2][0] : main}">Aa</b><div><span>Headline</span><small>Bold · 700</small></div><div><span style="font-weight:400">Body text</span><small>Regular · 400</small></div></div>
  <div class="bb-card" style="background:${o.colors[3] ? o.colors[3][0] : '#fde7d3'}"><span class="bb-mark sm">${esc(o.mark)}</span><div><b>${esc(o.name)}</b><small>${esc(o.email || 'hello@yourbrand.in')}</small></div></div>
  <div class="bb-icon"><span class="bb-mark">${esc(o.mark)}</span><small>${esc(o.iconLabel || 'App icon')}</small></div>
  <div class="bb-post ph">${o.art}<span style="background:${main}">${o.line}</span></div>
</div></div>`;
}

// ----- 11. email (window) ---------------------------------------------------
// o: { t, list:[[ini,t,from,subject,time]], from, subject, hero:{art|icon,title}, body, btn }
export function mail(o) {
  const t = o.t || 'blue';
  const [c, bg] = tone(t);
  return `${bar()}
<div class="ml" style="--c:${c};--bg:${bg}">
  <aside>${btn('Compose', t, 'pen')}${['inbox', 'star', 'paper-plane', 'chart-bar'].map((n, k) => `<span class="${k === 0 ? 'on' : ''}">${i(n)} ${['Inbox', 'Starred', 'Sent', 'Reports'][k]}</span>`).join('')}</aside>
  <div class="ml-list">${o.list.map(([ini, lt, fr, sj, tm], k) => `<div class="${k === 0 ? 'on' : ''}">${av(ini, lt)}<div><b>${esc(fr)}</b><small>${esc(sj)}</small></div><em>${esc(tm)}</em></div>`).join('')}</div>
  <div class="ml-read">
    <div class="ml-h"><b>${esc(o.subject)}</b><small>${esc(o.from)}</small></div>
    <div class="ml-hero ph" style="background:${bg}">${o.hero.art || `<span class="ap-bic" style="color:${c}">${i(o.hero.icon)}</span>`}<b>${esc(o.hero.title)}</b></div>
    <p>${esc(o.body)}</p>
    ${btn(o.btn, t, 'arrow-right')}
  </div>
</div>`;
}

// ----- 12. social post / video (phone) --------------------------------------
// o: { t, platform:[icon,name], handle, art, caption, stats:[likes,comments], video }
export function social(o) {
  const [c] = tone(o.t || 'pink');
  return `${status()}
<div class="so" style="--c:${c}">
  <div class="so-top"><b>${i(o.platform[0])} ${esc(o.platform[1])}</b><span>${i('heart')} ${i('paper-plane')}</span></div>
  <div class="so-user">${av('YB', o.t || 'pink')}<div><b>${esc(o.handle)}</b><small>${esc(o.place || 'Delhi NCR')}</small></div>${i('ellipsis-h')}</div>
  <div class="so-media ph">${o.art}${o.video ? `<span class="so-play">${i('play')}</span><span class="so-time">${esc(o.video)}</span>` : ''}</div>
  <div class="so-acts">${i('heart')} ${i('comment')} ${i('paper-plane')}<span>${i('bookmark')}</span></div>
  <div class="so-cap"><b>${esc(o.stats[0])}</b><p><b>${esc(o.handle)}</b> ${esc(o.caption)}</p><small>${esc(o.stats[1])}</small></div>
  <div class="ap-nav"><span class="on">${i('home')}</span><span>${i('search')}</span><span>${i('plus-square')}</span><span>${i('play-circle')}</span><span>${i('user')}</span></div>
</div>`;
}

// ----- 13. invoice (paper) --------------------------------------------------
// o: { brand:[icon,name], no, to, rows:[[item,qty,amount]], tax, total }
export function invoice(o) {
  return `<div class="iv">
  <div class="iv-h"><span class="ws-logo"><span>${i(o.brand[0])}</span>${esc(o.brand[1])}</span><div><b>TAX INVOICE</b><small>${esc(o.no)}</small></div></div>
  <div class="iv-to"><div><small>Billed to</small><b>${esc(o.to)}</b><small>GSTIN: 07ABCDE1234F1Z5</small></div><div><small>Date</small><b>08 Dec 2026</b></div></div>
  <div class="iv-t"><div class="iv-th"><span>Item</span><span>Qty</span><span>Amount</span></div>
    ${o.rows.map(([it, q, a]) => `<div><span>${esc(it)}</span><span>${esc(q)}</span><span>${esc(a)}</span></div>`).join('')}</div>
  <div class="iv-sum">${o.tax.map(([l, v]) => `<div><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join('')}<div class="iv-tot"><span>Total</span><b>${esc(o.total)}</b></div></div>
  <div class="iv-foot"><span class="iv-qr">${i('qrcode')}</span><div><b>Scan to pay with UPI</b><small>Thank you for your business</small></div>${pill('Paid', 'green', 'check')}</div>
</div>`;
}

// ----- 14. speed / quality report (window) ----------------------------------
// o: { url, scores:[[value,label]], metrics:[[label,value,'good'|'ok']], note }
export function report(o) {
  const ring = (v, lb) => {
    const col = v >= 90 ? '#1e8e3e' : v >= 50 ? '#e8710a' : '#d93025';
    const bg = v >= 90 ? '#e6f4ea' : v >= 50 ? '#feefe3' : '#fce8e6';
    return `<div class="rp-ring"><svg viewBox="0 0 120 120" width="120" height="120"><circle r="50" cx="60" cy="60" fill="${bg}" stroke="${bg}" stroke-width="10"/><circle r="50" cx="60" cy="60" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(v / 100) * 314} 314" transform="rotate(-90 60 60)"/></svg><b style="color:${col}">${v}</b><small>${esc(lb)}</small></div>`;
  };
  return `${bar(o.url)}
<div class="rp">
  <div class="rp-q">${i('globe')} <b>${esc(o.page || 'https://yourbusiness.in')}</b><span class="btn">${esc(o.action || 'Analyse')}</span></div>
  <div class="rp-tabs"><span class="on">${i('mobile-alt')} Mobile</span><span>${i('desktop')} Desktop</span></div>
  <div class="rp-rings">${o.scores.map(([v, lb]) => ring(v, lb)).join('')}</div>
  <div class="rp-mets">${o.metrics.map(([lb, v, st]) => `<div><i class="rp-${st}"></i><small>${esc(lb)}</small><b>${esc(v)}</b></div>`).join('')}</div>
</div>`;
}

export const CSS = `
.tl{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:17px;flex:none}
.av{width:34px;height:34px;border-radius:50%;color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center;flex:none}
.ia{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden}
.ia-ring{position:absolute;width:62%;aspect-ratio:1;border-radius:50%;border:3px dashed;opacity:.35}
.ia-dot{position:absolute;right:-30px;bottom:-30px;width:120px;height:120px;border-radius:50%;opacity:.14}
.ia-big{width:46%;max-width:150px;aspect-ratio:1;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:58px;box-shadow:0 20px 40px -18px rgba(20,34,72,.35);position:relative}
.ia-mini{position:absolute;width:54px;height:54px;border-radius:16px;background:#fff;display:grid;place-items:center;font-size:23px;box-shadow:0 14px 30px -12px rgba(20,34,72,.35)}
.ws-nav{display:flex;align-items:center;justify-content:space-between;padding:16px 34px}
.ws-logo{display:flex;align-items:center;gap:10px;font-weight:700;font-size:20px;color:#0f172a}
.ws-logo span{width:36px;height:36px;border-radius:11px;background:var(--c);color:#fff;display:grid;place-items:center;font-size:16px}
.ws-links{display:flex;gap:28px;font-size:14px;color:#4b5563;font-weight:500}
.ws-hero{display:grid;grid-template-columns:1.05fr 1fr;gap:34px;padding:10px 34px 0;align-items:center}
.ws-copy h1{font-size:40px;line-height:1.1;letter-spacing:-.8px;margin:16px 0 12px;color:#0f172a}
.ws-copy p{font-size:15px;line-height:1.55;color:#5b6474}
.ws-cta{display:flex;gap:10px;margin-top:20px}
.ws-trust{display:flex;gap:18px;margin-top:18px;font-size:13px;color:#4b5563;align-items:center}
.ws-trust span{display:flex;gap:6px;align-items:center}.ws-trust .fas{color:#1e8e3e}
.ws-art{height:300px;border-radius:22px;background:var(--bg)}
.ws-note{position:absolute;left:16px;bottom:16px;background:#fff;border-radius:14px;padding:10px 14px;display:flex;gap:10px;align-items:center;box-shadow:0 10px 30px -10px rgba(0,0,0,.3)}
.ws-note .tl{width:34px;height:34px;font-size:14px}.ws-note small{display:block;font-size:11px;color:#6b7280}.ws-note b{font-size:14px}
.ws-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:22px 34px}
.ws-cards div{border:1px solid #e8ecf2;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:4px}
.ws-cards .tl{width:36px;height:36px;font-size:15px;margin-bottom:6px}
.ws-cards b{font-size:14px}.ws-cards small{font-size:12px;color:#6b7280}
.wm-nav{display:flex;justify-content:space-between;align-items:center;padding:6px 18px 12px;font-size:18px}
.wm-nav .ws-logo{font-size:16px}.wm-nav .ws-logo span{width:30px;height:30px;font-size:13px}
.wm-art{height:190px;margin:0 14px;border-radius:18px;background:var(--bg)}
.wm-body{padding:14px 18px}
.wm-body h2{font-size:22px;line-height:1.2;margin:10px 0 14px;color:#0f172a}
.wm-btn{width:100%;justify-content:center;margin-top:8px}
.wm-cards{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
.wm-cards div{border:1px solid #e8ecf2;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px}
.wm-cards .tl{width:30px;height:30px;font-size:13px;border-radius:9px}.wm-cards b{font-size:12px}
.db{display:flex;height:660px;background:#f6f8fc}
.db aside{width:74px;background:#fff;border-right:1px solid #e8ecf2;display:flex;flex-direction:column;align-items:center;gap:12px;padding:18px 0;color:#9aa3af;font-size:17px}
.db aside span{width:44px;height:44px;border-radius:14px;display:grid;place-items:center}
.db aside .db-logo{background:var(--c);color:#fff;margin-bottom:10px}
.db aside .on{background:var(--bg);color:var(--c)}
.db main{flex:1;padding:22px 26px}
.db-top{display:flex;align-items:center;gap:16px}
.db-top>div:first-child{flex:1}.db-top small{font-size:13px;color:#6b7280}.db-top b{display:block;font-size:24px}
.db-search{width:230px;height:40px;border-radius:12px;background:#fff;border:1px solid #e5e9f0;display:flex;align-items:center;gap:8px;padding:0 14px;font-size:13px;color:#9aa3af}
.db-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:20px}
.db-kpis>div{background:#fff;border-radius:18px;padding:16px;border:1px solid #edf0f5;position:relative}
.db-kpis .tl{width:38px;height:38px;font-size:15px}
.db-kpis small{display:block;font-size:12px;color:#6b7280;margin-top:12px}.db-kpis b{font-size:26px}
.db-kpis em{position:absolute;right:14px;top:18px;font-style:normal;font-size:11px;font-weight:700;color:#6b7280;background:#f1f4f9;border-radius:999px;padding:3px 8px}
.db-kpis em.up{color:#137333;background:#e6f4ea}
.db-row{display:grid;grid-template-columns:1fr 1.15fr;gap:14px;margin-top:14px}
.db-card{background:#fff;border-radius:18px;padding:16px;border:1px solid #edf0f5;height:330px;overflow:hidden}
.db-h{display:flex;justify-content:space-between;align-items:center;font-size:15px;margin-bottom:12px}
.db-line{width:100%;height:200px}
.db-bars{display:flex;gap:12px;align-items:flex-end;height:210px;padding-top:10px}.db-bars i{flex:1;border-radius:8px 8px 3px 3px}
.db-donut{display:flex;gap:22px;align-items:center;padding-top:16px}
.db-donut>div{display:flex;flex-direction:column;gap:12px;font-size:13px;color:#4b5563;flex:1}
.db-donut span{display:flex;align-items:center;gap:8px}.db-donut b{margin-left:auto}.db-donut i{width:10px;height:10px;border-radius:3px}
.db-legend{display:flex;gap:14px;font-size:12px;color:#6b7280;margin-top:12px}.db-legend i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:5px}
.db-r{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #f0f2f6}
.db-r .tl{width:34px;height:34px;font-size:14px}
.db-r>div{flex:1}.db-r b{display:block;font-size:14px}.db-r small{font-size:12px;color:#6b7280}
.ap-top{display:flex;align-items:center;justify-content:space-between;padding:4px 18px 12px}
.ap-top .ws-logo{font-size:17px}.ap-top .ws-logo span{width:32px;height:32px;font-size:14px}
.ap-head{display:flex;justify-content:space-between;align-items:center;padding:4px 18px 12px;font-size:17px}
.ap-ic{width:38px;height:38px;border-radius:12px;background:#f1f4f9;display:grid;place-items:center;color:#374151;font-size:15px}
.ap-search{margin:0 16px 12px;height:42px;border-radius:14px;background:#f1f4f9;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:13px;color:#8a94a3}
.ap-banner{margin:0 16px;height:160px;border-radius:20px}
.ap-banner>div{position:absolute;left:10px;bottom:10px;padding:9px 12px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;max-width:72%;background:rgba(255,255,255,.94);border-radius:14px}
.ap-banner b{display:block;font-size:16px;line-height:1.15;color:#111827}.ap-banner small{font-size:12px;color:#4b5563}
.ap-bic{position:absolute;right:18px;top:50%;margin-top:-46px;width:92px;height:92px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:40px;box-shadow:0 14px 30px -14px rgba(20,34,72,.4)}
.ap-tabs{display:flex;gap:8px;padding:14px 16px 4px}
.ap-tabs span{font-size:12px;font-weight:700;padding:7px 12px;border-radius:999px;background:#f1f4f9;color:#4b5563}
.ap-tabs .on{background:var(--c);color:#fff}
.ap-lbl{font-size:14px;font-weight:700;padding:14px 18px 2px;color:#374151}
.ap-list{padding:6px 16px}
.ap-it{display:flex;gap:12px;align-items:center;padding:10px;border-radius:16px;border:1px solid #eef1f5;margin-top:8px;background:#fff}
.ap-it .tl{width:46px;height:46px;font-size:18px;border-radius:14px}
.ap-pic{width:58px;height:58px;border-radius:13px;flex:none}
.ap-it>div{flex:1}.ap-it b{display:block;font-size:14px}.ap-it small{font-size:12px;color:#6b7280;display:flex;gap:4px;align-items:center;margin-top:3px}
.ap-it em{font-style:normal;font-size:13px;font-weight:700;color:var(--c)}
.ap-act{width:32px;height:32px;border-radius:10px;background:var(--c);color:#fff;display:grid;place-items:center;font-size:13px}
.ap-cta{position:absolute;left:16px;right:16px;bottom:20px;height:54px;border-radius:18px;background:var(--c);color:#fff;display:flex;justify-content:center;gap:10px;align-items:center;font-weight:700;font-size:15px;z-index:3}
.ap-nav{position:absolute;left:0;right:0;bottom:0;height:70px;background:#fff;border-top:1px solid #eef1f5;display:flex;justify-content:space-around;align-items:center;padding-bottom:10px;color:#9aa3af;font-size:18px}
.ap-nav .on{color:var(--c)}
.ch-head{background:var(--c);color:#fff;display:flex;align-items:center;gap:12px;padding:4px 18px 16px}
.ch-av{width:42px;height:42px;border-radius:50%;background:#fff;color:var(--c);display:grid;place-items:center;font-size:19px}
.ch-head b{display:block;font-size:16px}.ch-head small{font-size:12px;opacity:.9;display:flex;align-items:center;gap:6px}
.ch-head small i{width:8px;height:8px;border-radius:50%;background:#a8f0c0;display:inline-block}
.ch-body{background:#eef3ee;padding:12px 14px;position:absolute;top:116px;bottom:70px;left:0;right:0;display:flex;flex-direction:column;gap:9px}
.ch-day{align-self:center;font-size:11px;background:#fff;border-radius:8px;padding:4px 10px;color:#6b7280}
.ch-body p{max-width:84%;font-size:13.5px;line-height:1.45;padding:10px 13px;border-radius:16px}
.ch-body .me{align-self:flex-end;background:#d3f5dd;border-bottom-right-radius:4px}
.ch-body .bot{align-self:flex-start;background:#fff;border-bottom-left-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.ch-card{align-self:flex-start;background:#fff;border-radius:14px;padding:10px 12px;display:flex;gap:10px;align-items:center;border-left:4px solid var(--c);color:var(--c)}
.ch-card b{display:block;font-size:13px;color:#111827}.ch-card small{font-size:12px;color:#6b7280}
.ch-quick{display:flex;gap:8px;flex-wrap:wrap}.ch-quick span{font-size:12px;font-weight:700;color:var(--c);background:#fff;border:1.5px solid #cfe3d6;border-radius:999px;padding:6px 11px}
.ch-input{position:absolute;left:0;right:0;bottom:0;height:70px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 14px 8px}
.ch-input span{flex:1;height:42px;border-radius:21px;background:#f1f4f9;font-size:13px;color:#9aa3af;display:flex;align-items:center;padding:0 16px}
.ch-input i{width:42px;height:42px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-style:normal}
.dc{display:grid;grid-template-columns:1.55fr 1fr;gap:22px;padding:28px 30px 32px;background:#f6f8fc}
.dc-main{background:#fff;border-radius:20px;padding:22px 24px;border:1px solid #edf0f5}
.dc-head{display:flex;gap:14px;align-items:center;margin-bottom:12px}.dc-head .tl{width:48px;height:48px;font-size:20px}
.dc-head b{display:block;font-size:26px}.dc-head small{font-size:13px;color:#6b7280}
.dc-it{display:flex;align-items:center;gap:14px;padding:17px 4px;border-top:1px solid #f0f2f6;font-size:19px}
.dc-it b{flex:1;font-weight:500;color:#111827}.dc-it em{font-style:normal;font-size:12px;font-weight:700;color:#6b7280;background:#f1f4f9;border-radius:999px;padding:4px 10px}
.dc-box{width:30px;height:30px;border-radius:9px;border:2px solid #d1d7e0;display:grid;place-items:center;font-size:13px;color:#fff;flex:none}
.dc-done .dc-box{background:var(--c);border-color:var(--c)}.dc-done b{color:#6b7280}
.dc-doing .dc-box{border-color:var(--c);color:var(--c)}
.dc-side{display:flex;flex-direction:column;gap:14px;justify-content:space-between}
.dc-ring{background:#fff;border-radius:20px;border:1px solid #edf0f5;display:flex;align-items:center;gap:18px;padding:18px 22px}
.dc-ring b{display:block;font-size:34px;color:#111827}.dc-ring small{font-size:13px;color:#6b7280}
.dc-card{background:#fff;border-radius:18px;border:1px solid #edf0f5;display:flex;gap:14px;align-items:center;padding:20px 18px}
.dc-card b{display:block;font-size:17px}.dc-card small{font-size:12px;color:#6b7280}
.cd{display:grid;grid-template-columns:190px 1fr 280px;height:660px;background:#fafbfd}
.cd-tree{border-right:1px solid #eef1f5;padding:18px 14px;display:flex;flex-direction:column;gap:6px;font-size:13px;color:#4b5563}
.cd-tree span{padding:7px 10px;border-radius:9px;display:flex;gap:8px;align-items:center}.cd-tree .fa-folder{color:#f9ab00}.cd-tree .fa-file-code{color:var(--c)}
.cd-tree .on{background:var(--bg);color:var(--c);font-weight:700}
.cd-ed{background:#fff;border-right:1px solid #eef1f5}
.cd-tabs{display:flex;border-bottom:1px solid #eef1f5}.cd-tabs span{padding:12px 18px;font-size:13px;color:#6b7280}
.cd-tabs .on{color:#111827;font-weight:700;border-bottom:3px solid var(--c)}
.cd-code{padding:14px 0;font-family:Consolas,'Courier New',monospace;font-size:15px;line-height:1.9}
.cd-code div{display:flex;gap:18px}.cd-code em{width:40px;text-align:right;color:#b8c0cc;font-style:normal}
.cd-code code{font-family:inherit;color:#1f2937;white-space:pre}
.k-k{color:#9334e6}.k-s{color:#1e8e3e}.k-c{color:#9aa3af;font-style:italic}.k-t{color:#1a73e8}
.cd-side{padding:18px;display:flex;flex-direction:column;gap:12px}
.cd-score{background:#fff;border-radius:18px;border:1px solid #edf0f5;padding:16px;display:flex;align-items:center;gap:14px}
.cd-score span{width:70px;height:70px;border-radius:50%;border:7px solid #1e8e3e;display:grid;place-items:center;font-weight:700;font-size:22px;color:#137333}
.cd-score small{font-size:14px;color:#374151;font-weight:700}
.fl{height:560px;background:#f6f8fc;background-image:radial-gradient(#dfe5ee 1.4px,transparent 1.4px);background-size:22px 22px;position:relative}
.fl-top{display:flex;justify-content:space-between;align-items:center;padding:18px 26px;background:#fff;border-bottom:1px solid #eef1f5}
.fl-top b{display:block;font-size:20px}.fl-top small{font-size:13px;color:#6b7280}
.fl-area{position:absolute;left:20px;top:84px;width:1060px;height:560px}
.fl-svg{position:absolute;inset:0}
.fl-lb{font-size:11px;font-weight:700;color:#4b5563;background:#fff;border-radius:999px;border:1px solid #e5e9f0;text-align:center;padding:4px 6px;white-space:nowrap}
.fl-n{position:absolute;width:230px;height:84px;background:#fff;border-radius:18px;display:flex;gap:12px;align-items:center;padding:0 16px;box-shadow:0 14px 30px -16px rgba(20,34,72,.35),0 0 0 1px rgba(20,34,72,.06)}
.fl-n .tl{width:46px;height:46px;font-size:19px}.fl-n b{display:block;font-size:15px}.fl-n small{font-size:12px;color:#6b7280}
.se{padding:20px 26px}
.se-q{height:52px;border-radius:26px;box-shadow:0 2px 10px rgba(20,34,72,.12);display:flex;align-items:center;gap:14px;padding:0 22px;font-size:17px;color:#9aa3af}
.se-q b{flex:1;color:#1f2937;font-weight:500}.se-q span{color:#1a73e8}
.se-tabs{display:flex;gap:24px;font-size:14px;color:#6b7280;padding:14px 10px 10px;border-bottom:1px solid #eef1f5}
.se-tabs .on{color:#1a73e8;font-weight:700;border-bottom:3px solid #1a73e8;padding-bottom:8px}
.se-grid{display:grid;grid-template-columns:1.55fr 1fr;gap:18px;margin-top:16px}
.se-ai{background:#f3f6fd;border-radius:16px;padding:14px 16px;margin-bottom:8px;border:1px solid #dfe7f7}
.se-ai b{font-size:15px;color:#1a73e8;display:flex;gap:8px;align-items:center}.se-ai p{font-size:13.5px;line-height:1.5;color:#374151;margin:8px 0}
.se-ai span{font-size:12px;font-weight:700;color:#137333;background:#fff;border-radius:999px;padding:4px 10px;border:1px solid #d5e8dc}
.se-map{height:170px;border-radius:16px;overflow:hidden;position:relative}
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
.mp-head{display:flex;justify-content:space-between;align-items:center;padding:4px 18px 10px;font-size:17px}
.mp-map{position:absolute;left:0;right:0;top:104px;height:520px}
.mp-me{position:absolute;width:22px;height:22px;border-radius:50%;background:#1a73e8;border:4px solid #fff;box-shadow:0 0 0 10px rgba(26,115,232,.2)}
.mp-tag{position:absolute;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;box-shadow:0 6px 16px -8px rgba(0,0,0,.35)}
.mp-sheet{position:absolute;left:14px;right:14px;bottom:88px;background:#fff;border-radius:20px;padding:14px;display:flex;gap:12px;align-items:center;box-shadow:0 18px 40px -16px rgba(20,34,72,.45)}
.mp-sheet .tl{width:46px;height:46px;font-size:19px}.mp-sheet b{display:block;font-size:15px}.mp-sheet small{font-size:12px;color:#6b7280}
.bb{position:absolute;inset:0;display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:22px;padding:30px;background:#f6f8fc}
.bb>div{border-radius:26px;box-shadow:0 30px 60px -24px rgba(20,34,72,.4);overflow:hidden;position:relative}
.bb-mark{width:96px;height:96px;border-radius:28px;background:var(--m);color:#fff;display:grid;place-items:center;font-weight:700;font-size:44px;letter-spacing:-2px}
.bb-mark.sm{width:52px;height:52px;border-radius:15px;font-size:24px}
.bb-logo{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.bb-logo b{font-size:30px;color:#1A1F36}.bb-logo small{font-size:13px;color:#9aa3af}
.bb-cols{display:grid;grid-template-columns:repeat(4,1fr)}
.bb-cols div{display:flex;flex-direction:column;justify-content:flex-end;padding:14px 10px;gap:2px}
.bb-cols b{font-size:14px}.bb-cols small{font-size:11px;opacity:.85}
.bb-type{color:#fff;padding:22px;display:flex;flex-direction:column;gap:10px}
.bb-type>b{font-size:64px;line-height:1}
.bb-type div{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(255,255,255,.2);padding-top:8px}
.bb-type span{font-size:18px;font-weight:700}.bb-type small{font-size:12px;opacity:.7}
.bb-card{display:flex;align-items:center;gap:16px;padding:26px;transform:rotate(-4deg) scale(.92)}
.bb-card b{display:block;font-size:20px;color:#1A1F36}.bb-card small{font-size:13px;color:#4b5563}
.bb-icon{background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.bb-icon small{font-size:13px;color:#9aa3af}
.bb-post span{position:absolute;left:18px;bottom:18px;color:#fff;font-weight:700;font-size:22px;line-height:1.15;padding:8px 12px;border-radius:12px}
.ml{display:grid;grid-template-columns:190px 330px 1fr;height:660px}
.ml aside{background:#f6f8fc;padding:18px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#4b5563}
.ml aside .btn{margin-bottom:10px;justify-content:center}.ml aside span{padding:9px 12px;border-radius:12px;display:flex;gap:10px;align-items:center}
.ml aside .on{background:var(--bg);color:var(--c);font-weight:700}
.ml-list{border-right:1px solid #eef1f5}
.ml-list>div{display:flex;gap:12px;align-items:center;padding:14px 16px;border-bottom:1px solid #f0f2f6}
.ml-list>div.on{background:#f5f9ff;border-left:4px solid var(--c)}
.ml-list>div>div{flex:1;min-width:0}.ml-list b{display:block;font-size:14px}.ml-list small{display:block;font-size:12px;color:#6b7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ml-list em{font-style:normal;font-size:11px;color:#9aa3af}
.ml-read{padding:22px 26px}
.ml-h b{display:block;font-size:22px}.ml-h small{font-size:13px;color:#6b7280}
.ml-hero{height:220px;border-radius:18px;margin:16px 0}
.ml-hero>b{position:absolute;left:20px;bottom:18px;font-size:24px;max-width:55%;line-height:1.15;color:#111827}
.ml-read p{font-size:14px;line-height:1.6;color:#4b5563;margin-bottom:16px}
.so-top{display:flex;justify-content:space-between;align-items:center;padding:4px 18px 10px;font-size:18px}
.so-top b{display:flex;gap:8px;align-items:center;color:var(--c)}.so-top span{display:flex;gap:16px;color:#374151}
.so-user{display:flex;gap:10px;align-items:center;padding:6px 16px 10px}.so-user>div{flex:1}.so-user b{display:block;font-size:14px}.so-user small{font-size:12px;color:#6b7280}
.so-media{height:330px;border-radius:0}
.so-play{position:absolute;left:50%;top:50%;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;background:rgba(255,255,255,.95);color:var(--c);display:grid;place-items:center;font-size:26px;box-shadow:0 10px 30px -10px rgba(0,0,0,.4)}
.so-time{position:absolute;right:12px;bottom:12px;background:#111827;color:#fff;font-size:12px;font-weight:700;border-radius:6px;padding:3px 7px}
.so-acts{display:flex;gap:18px;padding:12px 16px;font-size:21px;color:#1f2937}.so-acts .fa-heart:first-child{color:#d93025}.so-acts span{margin-left:auto}
.so-cap{padding:0 16px}.so-cap>b{font-size:14px}.so-cap p{font-size:13.5px;line-height:1.45;margin:6px 0;color:#374151}.so-cap small{font-size:12px;color:#9aa3af}
.iv{background:#fff;padding:34px 38px;display:flex;flex-direction:column;gap:20px}
.iv-h{display:flex;justify-content:space-between;align-items:center}.iv-h .ws-logo span{background:#12b5cb}
.iv-h>div{text-align:right}.iv-h>div b{display:block;font-size:20px;letter-spacing:1px;color:#0f172a}.iv-h small{font-size:13px;color:#6b7280}
.iv-to{display:flex;justify-content:space-between;background:#f6f8fc;border-radius:16px;padding:16px 18px}
.iv-to small{display:block;font-size:12px;color:#6b7280}.iv-to b{display:block;font-size:16px;margin:3px 0}
.iv-t>div{display:grid;grid-template-columns:1fr 70px 120px;padding:11px 4px;border-bottom:1px solid #f0f2f6;font-size:15px}
.iv-t>div span:nth-child(n+2){text-align:right}.iv-th{font-size:12px!important;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.5px}
.iv-sum{align-self:flex-end;width:330px;display:flex;flex-direction:column;gap:8px;font-size:14px}
.iv-sum div{display:flex;justify-content:space-between;color:#4b5563}
.iv-tot{border-top:2px solid #0f172a;padding-top:10px;font-size:20px;color:#0f172a!important}
.iv-foot{margin-top:10px;display:flex;gap:14px;align-items:center;border-top:1px dashed #d1d7e0;padding-top:18px}
.iv-foot>div{flex:1}.iv-foot b{display:block;font-size:15px}.iv-foot small{font-size:12px;color:#6b7280}
.iv-qr{width:64px;height:64px;border-radius:12px;border:2px solid #e5e9f0;display:grid;place-items:center;font-size:40px;color:#0f172a}
.rp{padding:22px 30px 30px}
.rp-q{height:54px;border-radius:14px;border:1.5px solid #e2e7ef;display:flex;align-items:center;gap:12px;padding:0 8px 0 18px;font-size:16px;color:#6b7280}
.rp-q b{flex:1;color:#1f2937;font-weight:500}
.rp-tabs{display:flex;gap:10px;margin:18px 0}.rp-tabs span{font-size:14px;font-weight:700;color:#6b7280;padding:8px 16px;border-radius:999px;display:flex;gap:8px;align-items:center}
.rp-tabs .on{background:#e8f0fe;color:#1967d2}
.rp-rings{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:10px 0 22px;border-bottom:1px solid #eef1f5}
.rp-ring{display:flex;flex-direction:column;align-items:center;position:relative}
.rp-ring>b{position:absolute;top:38px;font-size:34px}.rp-ring small{margin-top:10px;font-size:14px;font-weight:700;color:#374151}
.rp-mets{display:grid;grid-template-columns:1fr 1fr;gap:12px 30px;padding-top:20px}
.rp-mets div{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #f0f2f6;font-size:15px}
.rp-mets small{flex:1;font-size:15px;color:#374151}.rp-mets b{font-size:18px}
.rp-mets i{width:14px;height:14px;border-radius:50%}.rp-good{background:#1e8e3e}.rp-ok{background:#e8710a;border-radius:3px!important}
`;
