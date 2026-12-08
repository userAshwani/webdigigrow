// Vector illustrations drawn for WebDigiGrow: the pictures that appear inside
// the device screens, the industry cards and the Delhi NCR section.
// Every image is drawn here in code; nothing is downloaded.

const BLUE = '#1A73E8';
const BLUE_D = '#1557B0';
const GREEN = '#1E8E3E';
const GREEN_L = '#34A853';
const AMBER = '#FBBC04';
const ORANGE = '#E8710A';
const RED = '#D93025';
const VIOLET = '#9334E6';
const TEAL = '#12B5CB';
const PINK = '#D01884';
const INK = '#1F2A44';

export const svg = (w, h, body, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">${
    bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''
  }${body}</svg>`;

const star4 = (x, y, s, c) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-12C2-2 2-2 12 0 2 2 2 2 0 12-2 2-2 2-12 0-2-2-2-2 0-12Z" fill="${c}"/>`;
const shadow = (cx, cy, rx, ry, o = 0.12) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#0b1f44" opacity="${o}"/>`;
const leaf = (x, y, r, s, c = GREEN_L) =>
  `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C10-18 34-22 50-14 38 2 18 10 0 0Z" fill="${c}"/><path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C14-6 30-10 50-14" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
const plant = (x, y, s = 1, pot = ORANGE) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${leaf(0, -40, -70, 1.1)}${leaf(0, -40, -115, 1, GREEN)}${leaf(0, -30, -20, 0.9)}${leaf(0, -30, -160, 0.8, GREEN)}<path d="M-22-38H22L16 0H-16Z" fill="${pot}"/><rect x="-25" y="-44" width="50" height="9" rx="4" fill="${pot}"/></g>`;
const pin = (x, y, s, c) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-14-18-22-28-22-40A22 22 0 1 1 22-40C22-28 14-18 0 0Z" fill="${c}"/><circle cy="-40" r="9" fill="#fff"/></g>`;
const cloud = (x, y, s, c = '#fff') =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="18"/><circle cx="22" cy="-10" r="24"/><circle cx="48" cy="0" r="18"/><rect x="0" y="-2" width="48" height="20" rx="10"/></g>`;

export const TOOTH =
  'M60 40C40 40 30 60 32 85 34 110 45 125 50 150 54 170 58 185 68 185 80 185 80 150 100 150 120 150 120 185 132 185 142 185 146 170 150 150 155 125 166 110 168 85 170 60 160 40 140 40 122 40 115 50 100 50 85 50 78 40 60 40Z';

// ----- pictures used inside device screens ---------------------------------

export const clinicArt = () =>
  svg(
    430,
    290,
    `<circle cx="340" cy="60" r="110" fill="#D2E3FC"/><circle cx="70" cy="250" r="80" fill="#D2E3FC"/>
<rect x="0" y="232" width="430" height="58" fill="#C6DAFB"/>
${plant(66, 236, 1.1)}
${shadow(222, 246, 90, 12, 0.14)}
<g transform="translate(130 52) scale(.95)"><path d="${TOOTH}" fill="#fff"/><path d="M60 40C40 40 30 60 32 85 34 110 45 125 50 150 54 170 58 185 68 185 62 160 56 120 70 80 76 62 70 48 60 40Z" fill="#E8EEF8"/><path d="M58 62C50 66 48 78 50 90" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/></g>
${star4(118, 70, 1.4, AMBER)}${star4(330, 120, 1, AMBER)}${star4(300, 54, 0.8, '#fff')}
<g transform="translate(326 178) rotate(-30)"><rect x="-6" y="-70" width="14" height="120" rx="7" fill="${BLUE}"/><rect x="-10" y="-96" width="22" height="34" rx="6" fill="#fff"/><g fill="${TEAL}"><rect x="-8" y="-94" width="4" height="12" rx="2"/><rect x="-1" y="-94" width="4" height="12" rx="2"/><rect x="6" y="-94" width="4" height="12" rx="2"/></g></g>
<g transform="translate(372 50)"><circle r="30" fill="${GREEN}"/><rect x="-6" y="-18" width="12" height="36" rx="3" fill="#fff"/><rect x="-18" y="-6" width="36" height="12" rx="3" fill="#fff"/></g>`,
    '#E8F0FE'
  );

const roti = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#E9C48A"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="#F0D19C"/>${[
    [-8, -6], [6, 4], [-2, 10], [10, -8], [-12, 6]
  ].map(([a, b]) => `<circle cx="${x + a * r / 30}" cy="${y + b * r / 30}" r="${r / 12}" fill="#C9964F" opacity=".7"/>`).join('')}`;
const katori = (x, y, r, fill, extra = '') =>
  `<circle cx="${x}" cy="${y + 3}" r="${r}" fill="#0b1f44" opacity=".08"/><circle cx="${x}" cy="${y}" r="${r}" fill="#C9CED6"/><circle cx="${x}" cy="${y}" r="${r - 5}" fill="${fill}"/>${extra}`;

export const thaliArt = () =>
  svg(
    420,
    220,
    `<circle cx="60" cy="40" r="70" fill="#FCDDBE"/>
${shadow(290, 196, 130, 14, 0.12)}
<circle cx="290" cy="110" r="112" fill="#DADFE6"/><circle cx="290" cy="110" r="100" fill="#EEF1F5"/>
${katori(245, 58, 30, '#F2B632', `<circle cx="238" cy="52" r="4" fill="#E37400"/><circle cx="252" cy="64" r="3" fill="#E37400"/>`)}
${katori(320, 50, 28, ORANGE, `<rect x="308" y="40" width="9" height="9" rx="2" fill="#FFF3E0"/><rect x="322" y="52" width="9" height="9" rx="2" fill="#FFF3E0"/><circle cx="330" cy="40" r="3" fill="${GREEN}"/>`)}
${katori(352, 118, 27, '#F7F7F2', `<circle cx="346" cy="112" r="3" fill="${GREEN_L}"/><circle cx="358" cy="122" r="3" fill="${GREEN_L}"/><circle cx="350" cy="126" r="2" fill="${GREEN_L}"/>`)}
${katori(320, 172, 26, '#5AA02C', `<circle cx="312" cy="168" r="5" fill="#8BC34A"/><circle cx="326" cy="176" r="5" fill="#8BC34A"/>`)}
<ellipse cx="248" cy="138" rx="44" ry="34" fill="#fff"/>${[[232, 128], [250, 122], [262, 136], [240, 146], [256, 150], [228, 140]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="4" ry="2" fill="#E6E2D6"/>`).join('')}
${roti(200, 96, 30)}${roti(214, 74, 26)}
${leaf(392, 196, -60, 0.6)}${leaf(396, 192, -120, 0.5, GREEN)}`,
    '#FBE9D7'
  );

export const samosaArt = () =>
  svg(
    80,
    80,
    `<circle cx="40" cy="44" r="30" fill="#fff"/><path d="M18 56L34 22 46 56Z" fill="#E9A23B"/><path d="M34 22L46 56 40 56Z" fill="#C97F1D"/><path d="M36 56L52 26 62 56Z" fill="#F0B451"/><path d="M52 26L62 56 56 56Z" fill="#C97F1D"/>${[[30, 44], [52, 46], [40, 50]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.5" fill="#8a5a17"/>`).join('')}${leaf(20, 62, -10, 0.25)}`,
    '#FFF3E0'
  );

export const bowlArt = () =>
  svg(
    80,
    80,
    `<circle cx="40" cy="42" r="30" fill="#fff"/><circle cx="40" cy="42" r="25" fill="#7CB342"/><path d="M22 34A20 20 0 0 1 40 18L40 42Z" fill="#8E44AD" opacity=".85"/>${[[48, 30], [54, 44]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${RED}"/>`).join('')}${[[30, 48], [38, 54], [44, 44]].map(([a, b]) => `<rect x="${a}" y="${b}" width="7" height="7" rx="1.5" fill="#FFF3D6"/>`).join('')}${[[52, 56], [56, 52], [24, 42], [28, 38]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.2" fill="${AMBER}"/>`).join('')}`,
    '#E6F4EA'
  );

export const spaArt = () =>
  svg(
    400,
    190,
    `<circle cx="330" cy="30" r="90" fill="#EADBFB"/>
<rect x="0" y="150" width="400" height="40" fill="#E4D2FA"/>
${shadow(160, 152, 70, 8, 0.12)}
<ellipse cx="160" cy="138" rx="66" ry="18" fill="#8E8A9E"/><ellipse cx="160" cy="132" rx="66" ry="16" fill="#A9A5B8"/>
<ellipse cx="156" cy="108" rx="50" ry="15" fill="#7E7A90"/><ellipse cx="156" cy="103" rx="50" ry="13" fill="#9A96AC"/>
<ellipse cx="162" cy="82" rx="36" ry="12" fill="#8E8A9E"/><ellipse cx="162" cy="78" rx="36" ry="10" fill="#B4B0C4"/>
${leaf(200, 72, -40, 1.1)}${leaf(196, 74, -110, 0.9, GREEN)}
<g transform="translate(290 120)"><rect x="-22" y="-10" width="44" height="40" rx="6" fill="#fff"/><rect x="-22" y="-10" width="44" height="10" rx="5" fill="#F3E8FD"/><rect x="-2" y="-24" width="4" height="14" fill="${INK}"/><path d="M0-50C10-38 8-30 0-26-8-30-10-38 0-50Z" fill="${AMBER}"/><path d="M0-42C5-36 4-32 0-30-4-32-5-36 0-42Z" fill="#fff" opacity=".7"/></g>
${[[70, 70, 0], [70, 70, 72], [70, 70, 144], [70, 70, 216], [70, 70, 288]].map(([x, y, r]) => `<ellipse transform="translate(${x} ${y}) rotate(${r})" cx="0" cy="-14" rx="9" ry="15" fill="${PINK}" opacity=".85"/>`).join('')}<circle cx="70" cy="70" r="7" fill="${AMBER}"/>
<path d="M70 85V150" stroke="${GREEN}" stroke-width="4"/>${star4(360, 90, 0.8, '#fff')}`,
    '#F3E8FD'
  );

const shirt = (x, y, c) =>
  `<g transform="translate(${x} ${y})"><path d="M-6-6Q0-16 6-6" stroke="#8a8f98" stroke-width="3" fill="none"/><path d="M-26 0L-10-4H10L26 0 34 22 22 26V70H-22V26L-34 22Z" fill="${c}"/><path d="M-10-4Q0 8 10-4" fill="#fff" opacity=".35"/></g>`;
const dress = (x, y, c) =>
  `<g transform="translate(${x} ${y})"><path d="M-6-6Q0-16 6-6" stroke="#8a8f98" stroke-width="3" fill="none"/><path d="M-14-2H14L18 24 34 80H-34L-18 24Z" fill="${c}"/><rect x="-18" y="20" width="36" height="7" fill="#fff" opacity=".4"/></g>`;

export const rackArt = () =>
  svg(
    400,
    190,
    `<circle cx="320" cy="20" r="100" fill="#FAD2CF"/>
<rect x="0" y="160" width="400" height="30" fill="#F6C6C1"/>
<rect x="150" y="34" width="250" height="6" rx="3" fill="${INK}"/><rect x="390" y="34" width="6" height="130" fill="${INK}"/>
${shirt(200, 48, BLUE)}${dress(262, 48, AMBER)}${shirt(326, 48, GREEN)}${dress(380, 48, VIOLET)}
<g transform="translate(100 120)"><rect x="-26" y="0" width="52" height="44" rx="6" fill="${RED}"/><path d="M-12 0V-10A12 12 0 0 1 12-10V0" stroke="${RED}" stroke-width="5" fill="none"/><rect x="2" y="10" width="36" height="34" rx="6" fill="${AMBER}"/><path d="M12 10V2A8 8 0 0 1 28 2V10" stroke="${AMBER}" stroke-width="4" fill="none"/></g>`,
    '#FCE8E6'
  );

export const watchArt = () =>
  svg(
    120,
    120,
    `<circle cx="60" cy="60" r="50" fill="#E8EAED"/><rect x="45" y="8" width="30" height="104" rx="10" fill="${INK}"/>${[24, 32, 88, 96].map((y) => `<rect x="47" y="${y}" width="26" height="2" fill="#3a4562"/>`).join('')}<circle cx="60" cy="60" r="28" fill="#C9CED6"/><circle cx="60" cy="60" r="23" fill="#fff"/><path d="M60 60V44M60 60L71 66" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="60" r="3" fill="${RED}"/><rect x="87" y="56" width="6" height="8" rx="2" fill="#C9CED6"/>`,
    '#F1F3F4'
  );

export const headphonesArt = () =>
  svg(
    120,
    120,
    `<circle cx="60" cy="62" r="50" fill="#FDE293"/><path d="M28 70V58A32 32 0 0 1 92 58V70" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="18" y="62" width="22" height="34" rx="10" fill="${INK}"/><rect x="80" y="62" width="22" height="34" rx="10" fill="${INK}"/><rect x="24" y="66" width="10" height="26" rx="5" fill="#3a4562"/><rect x="86" y="66" width="10" height="26" rx="5" fill="#3a4562"/>`,
    '#FEF7E0'
  );

export const shoeArt = () =>
  svg(
    120,
    120,
    `<circle cx="60" cy="60" r="50" fill="#CEEAD6"/>${shadow(60, 88, 44, 5, 0.12)}<path d="M14 80C14 70 20 60 30 56L50 46C56 52 64 54 72 52L92 66C102 68 108 74 108 80Z" fill="${BLUE}"/><path d="M12 80H108V86C108 88 106 90 104 90H16C14 90 12 88 12 86Z" fill="#fff"/><path d="M12 84H108" stroke="#E0E4EA" stroke-width="2"/>${[0, 1, 2].map((n) => `<path d="M${50 + n * 7} ${52 + n * 3}L${56 + n * 7} ${48 + n * 3}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`).join('')}<path d="M30 70H80" stroke="${BLUE_D}" stroke-width="4" stroke-linecap="round"/>`,
    '#E6F4EA'
  );

export const booksArt = () =>
  svg(
    120,
    120,
    `<circle cx="60" cy="60" r="50" fill="#D2E3FC"/>${shadow(60, 96, 40, 5, 0.12)}${[
      [24, 78, 72, 16, RED], [30, 62, 62, 16, GREEN], [20, 46, 70, 16, BLUE], [28, 30, 58, 16, AMBER]
    ].map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x + w - 10}" y="${y + 2}" width="8" height="${h - 4}" rx="1" fill="#fff" opacity=".85"/><rect x="${x + 6}" y="${y + 6}" width="${w * 0.4}" height="3" rx="1.5" fill="#fff" opacity=".6"/>`).join('')}`,
    '#E8F0FE'
  );

// ----- industry pictures (640 x 420) ----------------------------------------

const ground = (c) => `<rect x="0" y="350" width="640" height="70" fill="${c}"/>`;
const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const windowGrid = (x, y, cols, rows, w, h, gap, c) =>
  Array.from({ length: cols * rows }, (_, n) => `<rect x="${x + (n % cols) * (w + gap)}" y="${y + Math.floor(n / cols) * (h + gap)}" width="${w}" height="${h}" rx="4" fill="${c}"/>`).join('');
const card = (x, y, w, h, body, r = 18) =>
  `<g transform="translate(${x} ${y})"><rect x="4" y="8" width="${w}" height="${h}" rx="${r}" fill="#0b1f44" opacity=".1"/><rect width="${w}" height="${h}" rx="${r}" fill="#fff"/>${body}</g>`;

export const industryArt = {
  clinic: () =>
    svg(640, 420, `${sun(520, 90, 120, '#FAD7E6')}${ground('#F7C6DB')}${cloud(80, 90, 1.2)}
<rect x="150" y="130" width="270" height="220" rx="10" fill="#fff"/><rect x="150" y="130" width="270" height="34" rx="10" fill="${PINK}"/>
<g transform="translate(285 112)"><circle r="40" fill="#fff"/><circle r="34" fill="${PINK}"/><rect x="-7" y="-22" width="14" height="44" rx="3" fill="#fff"/><rect x="-22" y="-7" width="44" height="14" rx="3" fill="#fff"/></g>
${windowGrid(176, 186, 4, 2, 46, 40, 14, '#D2E3FC')}<rect x="258" y="290" width="54" height="60" rx="6" fill="${INK}"/><rect x="262" y="294" width="21" height="56" fill="#3a4562"/><rect x="287" y="294" width="21" height="56" fill="#3a4562"/>
${plant(130, 350, 1.1, GREEN)}${plant(450, 350, 0.9)}
${card(440, 170, 150, 130, `<rect width="150" height="34" rx="18" fill="${BLUE}"/><rect y="18" width="150" height="16" fill="${BLUE}"/>${windowGrid(16, 48, 4, 2, 22, 18, 10, '#EEF1F5')}<rect x="80" y="76" width="22" height="18" rx="4" fill="${GREEN}"/><path d="M85 85L89 89 97 80" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="16" y="106" width="118" height="12" rx="6" fill="${GREEN}"/>`)}
<path d="M14 220H50L62 192 76 248 88 206 98 220H136" stroke="${PINK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, '#FDEEF5'),

  school: () =>
    svg(640, 420, `${sun(110, 90, 110, '#D2E3FC')}${ground('#C6DAFB')}${cloud(470, 80, 1.1)}
<path d="M140 170L300 90 460 170Z" fill="${BLUE}"/><rect x="160" y="170" width="280" height="180" fill="#fff"/><rect x="150" y="166" width="300" height="12" rx="4" fill="${BLUE_D}"/>
<circle cx="300" cy="140" r="18" fill="#fff"/><path d="M300 130V140L308 144" stroke="${INK}" stroke-width="3" stroke-linecap="round" fill="none"/>
<rect x="298" y="40" width="4" height="56" fill="${INK}"/><path d="M302 42H340L332 54 340 66H302Z" fill="${ORANGE}"/>
${windowGrid(182, 196, 5, 2, 36, 34, 16, '#FEF7E0')}<rect x="272" y="290" width="56" height="60" rx="28" fill="${INK}"/>
<g transform="translate(500 300)">${shadow(0, 52, 70, 8)}<path d="M-70 40C-40 26-10 26 0 40 10 26 40 26 70 40V-10C40-24 10-24 0-10-10-24-40-24-70-10Z" fill="#fff"/><path d="M0-10V40" stroke="#C9CED6" stroke-width="3"/>${[-50, -34, 16, 32].map((x) => `<rect x="${x}" y="0" width="${x < 0 ? 40 : 34}" height="4" rx="2" fill="#D2E3FC" transform="translate(0 ${x % 3})"/>`).join('')}</g>
<g transform="translate(90 250)"><path d="M-60 0L0-26 60 0 0 26Z" fill="${INK}"/><path d="M-34 12V40C-14 52 14 52 34 40V12L0 26Z" fill="#3a4562"/><path d="M60 0V40" stroke="${AMBER}" stroke-width="4"/><circle cx="60" cy="44" r="6" fill="${AMBER}"/></g>`, '#E8F0FE'),

  realEstate: () =>
    svg(640, 420, `${sun(520, 80, 110, '#C7F0E6')}${ground('#B5E6D9')}${cloud(60, 80, 1)}${cloud(380, 60, 0.8)}
<path d="M120 200L250 100 380 200Z" fill="${TEAL}"/><path d="M250 100L380 200H340L250 130Z" fill="#0E8FA1"/><rect x="140" y="196" width="220" height="154" fill="#fff"/>
<rect x="306" y="112" width="26" height="50" fill="#E0E4EA"/>${windowGrid(162, 226, 2, 1, 50, 46, 14, '#D2E3FC')}<rect x="280" y="262" width="56" height="88" rx="6" fill="${ORANGE}"/><circle cx="324" cy="306" r="4" fill="#fff"/>
<path d="M162 248H212M187 226V272" stroke="#fff" stroke-width="4"/>
${plant(110, 350, 1)}${plant(390, 350, 0.8, BLUE)}
<g transform="translate(470 230)"><rect x="-4" y="0" width="8" height="120" fill="${INK}"/><rect x="-70" y="10" width="140" height="70" rx="10" fill="#fff"/><rect x="-70" y="10" width="140" height="22" rx="10" fill="${RED}"/><rect x="-70" y="22" width="140" height="10" fill="${RED}"/><rect x="-54" y="44" width="80" height="8" rx="4" fill="#E0E4EA"/><rect x="-54" y="60" width="54" height="8" rx="4" fill="#E0E4EA"/></g>
<g transform="translate(560 120) rotate(30)"><circle r="22" fill="none" stroke="${AMBER}" stroke-width="10"/><rect x="18" y="-5" width="60" height="10" rx="4" fill="${AMBER}"/><rect x="56" y="5" width="8" height="14" fill="${AMBER}"/><rect x="68" y="5" width="8" height="10" fill="${AMBER}"/></g>
${pin(250, 70, 1, RED)}`, '#E4F7F2'),

  restaurant: () =>
    svg(640, 420, `${sun(100, 80, 110, '#FEDDBA')}${ground('#FBD3A9')}
<rect x="60" y="300" width="520" height="16" rx="8" fill="#C97F1D"/>
<g transform="translate(250 230)">${shadow(0, 70, 150, 12, 0.12)}<circle r="118" fill="#DADFE6" transform="scale(1 .5)"/><ellipse rx="118" ry="56" fill="#DADFE6"/><ellipse rx="106" ry="48" fill="#EEF1F5"/>
<ellipse cx="-50" cy="-12" rx="30" ry="15" fill="#C9CED6"/><ellipse cx="-50" cy="-14" rx="25" ry="12" fill="#F2B632"/>
<ellipse cx="10" cy="-26" rx="28" ry="14" fill="#C9CED6"/><ellipse cx="10" cy="-28" rx="23" ry="11" fill="${ORANGE}"/>
<ellipse cx="62" cy="-4" rx="27" ry="13" fill="#C9CED6"/><ellipse cx="62" cy="-6" rx="22" ry="10" fill="#5AA02C"/>
<ellipse cx="-6" cy="18" rx="40" ry="18" fill="#fff"/><ellipse cx="-74" cy="20" rx="26" ry="12" fill="#E9C48A"/><ellipse cx="54" cy="26" rx="24" ry="11" fill="#E9C48A"/></g>
<g transform="translate(470 210)"><path d="M-80 70A80 80 0 0 1 80 70Z" fill="${ORANGE}"/><path d="M-60 70A60 62 0 0 1 0 8" stroke="#fff" stroke-width="6" opacity=".35" fill="none"/><rect x="-92" y="68" width="184" height="14" rx="7" fill="#C2410C"/><circle cy="-2" r="10" fill="#C2410C"/></g>
${[0, 1, 2].map((n) => `<path d="M${224 + n * 26} 110C${214 + n * 26} 96 ${234 + n * 26} 86 ${224 + n * 26} 70" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>`).join('')}
${card(40, 120, 110, 150, `<rect x="10" y="12" width="90" height="56" rx="10" fill="#FBE9D7"/><path d="M30 56L50 30 70 56Z" fill="#E9A23B"/><rect x="10" y="80" width="70" height="8" rx="4" fill="#E0E4EA"/><rect x="10" y="96" width="50" height="8" rx="4" fill="#E0E4EA"/><rect x="10" y="116" width="90" height="22" rx="11" fill="${GREEN}"/>`)}`, '#FFF1E3'),

  retail: () =>
    svg(640, 420, `${sun(520, 90, 120, '#EADBFB')}${ground('#DCC6F8')}
<rect x="110" y="120" width="300" height="230" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map((n) => `<path d="M${110 + n * 50} 120h50v30a25 25 0 0 1-50 0Z" fill="${n % 2 ? '#fff' : VIOLET}"/>`).join('')}<rect x="100" y="104" width="320" height="20" rx="6" fill="${INK}"/>
<rect x="136" y="200" width="120" height="110" rx="8" fill="#F3E8FD"/>${shirt(196, 222, BLUE)}<rect x="280" y="200" width="104" height="150" rx="8" fill="${INK}"/><circle cx="370" cy="280" r="4" fill="#fff"/>
<g transform="translate(470 250)">${shadow(30, 102, 90, 10)}<rect x="-40" y="0" width="80" height="100" rx="8" fill="${RED}"/><path d="M-18 0V-18A18 18 0 0 1 18-18V0" stroke="${RED}" stroke-width="7" fill="none"/>
<rect x="20" y="30" width="70" height="70" rx="8" fill="${AMBER}"/><path d="M38 30V14A17 17 0 0 1 72 14V30" stroke="${AMBER}" stroke-width="6" fill="none"/>
<rect x="-80" y="40" width="60" height="60" rx="8" fill="${BLUE}"/><path d="M-64 40V28A14 14 0 0 1-36 28V40" stroke="${BLUE}" stroke-width="5" fill="none"/></g>
<g transform="translate(560 150) rotate(20)"><path d="M0 0H44L60 20 44 40H0Z" fill="${GREEN}"/><circle cx="46" cy="20" r="5" fill="#fff"/></g>`, '#F5EEFE'),

  salon: () =>
    svg(640, 420, `${sun(110, 80, 110, '#CEEAD6')}${ground('#B7E1C1')}
<g transform="translate(250 200)"><ellipse rx="90" ry="120" fill="#C9CED6"/><ellipse rx="78" ry="108" fill="#E6F4EA"/><path d="M-40-60C-20-80 10-84 30-70" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><rect x="-10" y="118" width="20" height="40" fill="${INK}"/><rect x="-60" y="150" width="120" height="14" rx="7" fill="${INK}"/></g>
<g transform="translate(470 150) rotate(-35)"><circle cx="-18" cy="40" r="16" fill="none" stroke="${GREEN}" stroke-width="9"/><circle cx="18" cy="40" r="16" fill="none" stroke="${GREEN}" stroke-width="9"/><path d="M-10 26L14-50M10 26L-14-50" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle r="5" cy="-6" fill="#fff"/></g>
<g transform="translate(470 310)"><rect x="-60" y="-8" width="120" height="16" rx="8" fill="#3a4562"/><rect x="-80" y="-30" width="26" height="60" rx="8" fill="${ORANGE}"/><rect x="54" y="-30" width="26" height="60" rx="8" fill="${ORANGE}"/><rect x="-96" y="-20" width="18" height="40" rx="6" fill="${ORANGE}"/><rect x="78" y="-20" width="18" height="40" rx="6" fill="${ORANGE}"/></g>
<g transform="translate(90 300)">${[0, 1, 2, 3, 4, 5, 6].map((n) => `<rect x="${-30 + n * 9}" y="-60" width="5" height="40" rx="2" fill="${PINK}"/>`).join('')}<rect x="-36" y="-24" width="72" height="24" rx="8" fill="${PINK}"/></g>
${star4(380, 90, 1.2, AMBER)}${star4(150, 140, 0.8, '#fff')}`, '#EAF6EE'),

  travel: () =>
    svg(640, 420, `${sun(500, 100, 60, AMBER)}${ground('#FBD9A8')}${cloud(90, 90, 1.1)}${cloud(380, 60, 0.8)}
<g transform="translate(250 350)"><rect x="-150" y="-170" width="300" height="170" fill="#F28B50"/><rect x="-120" y="-220" width="240" height="56" fill="#F6A06A"/><rect x="-80" y="-262" width="160" height="46" fill="#F28B50"/><rect x="-40" y="-300" width="80" height="42" fill="#F6A06A"/>
${[-110, -55, 0, 55, 110].map((x) => `<path d="M${x - 16}-120V-150A16 16 0 0 1 ${x + 16}-150V-120Z" fill="#B94A1C"/>`).join('')}
${[-90, -45, 0, 45, 90].map((x) => `<path d="M${x - 12}-176V-196A12 12 0 0 1 ${x + 12}-196V-176Z" fill="#B94A1C"/>`).join('')}
${[-50, 0, 50].map((x) => `<path d="M${x - 10}-222V-240A10 10 0 0 1 ${x + 10}-240V-222Z" fill="#B94A1C"/>`).join('')}
<path d="M-22 0V-60A22 22 0 0 1 22-60V0Z" fill="#7A2E10"/>${[-150, 150].map((x) => `<path d="M${x - 18}-170A18 18 0 0 1 ${x + 18}-170Z" fill="#F6A06A"/>`).join('')}</g>
<g transform="translate(520 300)">${shadow(0, 50, 60, 6)}<rect x="-40" y="-50" width="80" height="100" rx="12" fill="${BLUE}"/><rect x="-16" y="-66" width="32" height="20" rx="6" fill="none" stroke="${INK}" stroke-width="6"/><rect x="-40" y="-14" width="80" height="10" fill="${BLUE_D}"/><circle cx="-24" cy="54" r="6" fill="${INK}"/><circle cx="24" cy="54" r="6" fill="${INK}"/></g>
<g transform="translate(160 120) rotate(-15)"><path d="M-60 0C-60-8 40-12 60-4 66 0 60 6 50 6L-60 8Z" fill="#fff"/><path d="M-10 0L-40-40H-26L20 0Z" fill="${BLUE}"/><path d="M-10 6L-30 40H-18L20 6Z" fill="${BLUE}"/><path d="M-50 0L-66-20H-56L-36 0Z" fill="${BLUE}"/></g>`, '#FFF4E0'),

  logistics: () =>
    svg(640, 420, `${sun(110, 90, 110, '#FEEFC3')}${ground('#FDE29A')}
<path d="M60 380C180 300 320 400 440 330S600 300 640 320" stroke="#fff" stroke-width="8" stroke-dasharray="18 14" fill="none"/>
<g transform="translate(300 320)">${shadow(0, 38, 190, 10)}<rect x="-170" y="-140" width="220" height="140" rx="10" fill="${AMBER}"/><rect x="-150" y="-118" width="60" height="10" rx="5" fill="#fff" opacity=".7"/><path d="M50-100H120L170-50V0H50Z" fill="${BLUE}"/><path d="M70-86H114L146-52H70Z" fill="#D2E3FC"/><rect x="-170" y="-10" width="340" height="16" rx="6" fill="${INK}"/>
${[-120, -60, 110].map((x) => `<circle cx="${x}" cy="10" r="26" fill="${INK}"/><circle cx="${x}" cy="10" r="11" fill="#C9CED6"/>`).join('')}</g>
${[[480, 210, 60, BLUE], [540, 230, 44, ORANGE], [500, 160, 44, GREEN]].map(([x, y, s, c]) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="6" fill="${c}"/><rect x="${x + s / 2 - 5}" y="${y}" width="10" height="${s}" fill="#fff" opacity=".45"/>`).join('')}
${pin(90, 340, 1, RED)}${pin(560, 330, 0.9, GREEN)}`, '#FFF8E1'),

  manufacturing: () =>
    svg(640, 420, `${sun(520, 90, 110, '#D2E3FC')}${ground('#C6DAFB')}${cloud(340, 60, 0.9)}
<g transform="translate(90 350)"><rect x="0" y="-170" width="40" height="170" fill="${INK}"/><rect x="60" y="-130" width="34" height="130" fill="#3a4562"/>${cloud(4, -200, 0.7, '#E0E4EA')}${cloud(64, -160, 0.6, '#E0E4EA')}
<path d="M0-100L80-140V-100L160-140V-100L240-140V-100L320-140V0H0Z" fill="${BLUE}"/>${windowGrid(24, -80, 6, 2, 34, 26, 16, '#D2E3FC')}<rect x="250" y="-60" width="50" height="60" fill="${INK}"/></g>
<g transform="translate(500 250)"><circle r="56" fill="${GREEN}"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<rect transform="rotate(${r})" x="-12" y="-72" width="24" height="24" rx="4" fill="${GREEN}"/>`).join('')}<circle r="22" fill="#E8F0FE"/></g>
<g transform="translate(578 170)"><circle r="30" fill="${AMBER}"/>${[0, 60, 120, 180, 240, 300].map((r) => `<rect transform="rotate(${r})" x="-8" y="-42" width="16" height="16" rx="3" fill="${AMBER}"/>`).join('')}<circle r="11" fill="#E8F0FE"/></g>
${[[440, 320, 50, ORANGE], [490, 320, 50, '#C97F1D']].map(([x, y, s, c]) => `<rect x="${x}" y="${y - s}" width="${s}" height="${s}" rx="5" fill="${c}"/><rect x="${x + s / 2 - 4}" y="${y - s}" width="8" height="${s}" fill="#fff" opacity=".4"/>`).join('')}`, '#E8F0FE')
};

// ----- Delhi NCR skyline (1200 x 640) ---------------------------------------

export const delhiArt = () => {
  const towers = [
    [820, 210, 70, BLUE], [900, 160, 80, '#4A8FEA'], [990, 240, 60, TEAL], [1060, 190, 70, BLUE_D], [1140, 260, 60, '#4A8FEA']
  ]
    .map(([x, top, w, c]) => `<rect x="${x}" y="${top}" width="${w}" height="${520 - top}" rx="6" fill="${c}"/>${windowGrid(x + 10, top + 16, 3, Math.floor((480 - top) / 34), (w - 34) / 3, 18, 7, '#fff').replace(/fill="#fff"/g, 'fill="#fff" opacity=".35"')}`)
    .join('');
  return svg(
    1200,
    640,
    `${sun(600, 220, 150, '#FFE7B0')}${sun(600, 220, 100, '#FFD580')}
${cloud(120, 120, 1.6)}${cloud(860, 90, 1.3)}${cloud(460, 60, 0.9)}
<g fill="#8BC4A0">${[60, 170, 300, 720, 790].map((x) => `<circle cx="${x}" cy="500" r="${40 + (x % 3) * 8}"/>`).join('')}</g>
<!-- Qutub Minar -->
<g transform="translate(150 520)"><path d="M-34 0L-24-330H24L34 0Z" fill="#C8693A"/>${[-80, -160, -240].map((y) => `<rect x="${-38 + (-y / 330) * 10}" y="${y - 8}" width="${76 - (-y / 330) * 20}" height="14" rx="4" fill="#A5512A"/>`).join('')}<path d="M-14-330V-360H14V-330Z" fill="#A5512A"/><rect x="-4" y="-384" width="8" height="26" fill="#A5512A"/></g>
<!-- India Gate -->
<g transform="translate(470 520)"><rect x="-150" y="-260" width="300" height="260" fill="#E8B07A"/><path d="M-70 0V-150A70 70 0 0 1 70-150V0Z" fill="#FFF4E0"/><rect x="-170" y="-290" width="340" height="40" fill="#D9955A"/><rect x="-140" y="-330" width="280" height="44" fill="#E8B07A"/><rect x="-100" y="-362" width="200" height="34" fill="#D9955A"/><path d="M-60-362A60 34 0 0 1 60-362Z" fill="#E8B07A"/>
${[-120, 120].map((x) => `<rect x="${x - 14}" y="-240" width="28" height="200" rx="4" fill="#D9955A" opacity=".5"/>`).join('')}<rect x="-190" y="-12" width="380" height="16" rx="6" fill="#C98349"/></g>
<!-- Lotus Temple -->
<g transform="translate(680 520)">${[-70, -40, 0, 40, 70].map((x, n) => `<path d="M${x} 0C${x - 40} -60 ${x - 20} -120 ${x} -${150 - Math.abs(x)}C${x + 20} -120 ${x + 40} -60 ${x} 0Z" fill="${n % 2 ? '#F4F6FA' : '#fff'}" stroke="#D5DCE6" stroke-width="3"/>`).join('')}<rect x="-110" y="-10" width="220" height="14" rx="6" fill="#C9CED6"/></g>
${towers}
<rect x="0" y="516" width="1200" height="124" fill="#9DD3AE"/><rect x="0" y="560" width="1200" height="80" fill="#7CC292"/>
<path d="M0 600C300 570 600 620 1200 580" stroke="#fff" stroke-width="10" stroke-dasharray="26 20" fill="none" opacity=".8"/>`,
    '#E8F0FE'
  );
};
