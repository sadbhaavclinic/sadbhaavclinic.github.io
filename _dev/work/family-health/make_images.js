// Draws images/family-health-line.svg (page banner) and images/family-health-planner-card.jpg (share picture). Original drawings.
// Run from the site root:  node _dev/work/family-health/make_images.js .     (needs Playwright with Chromium)
const fs = require('fs'), path = require('path'), site = path.resolve(process.argv[2] || '.');
const { chromium } = require(process.env.PW || 'playwright');
const skin = '#A9714A', dk = '#1E1712', gr = '#ECE7DD';
// a standing person, feet at (x, 0), height h; o: top colour, bottom colour, hair, long (dress or saree), extra drawing in a 100-high box
const P = (x, h, o) => `<g transform="translate(${x} 214) scale(${h / 100})">` +
  (o.long ? `<path d="M-13 -70Q0 -77 13 -70L20 -3H-20Z" fill="${o.top}"/><path d="M-7 -3v3h-5M7 -3v3h5" stroke="${skin}" stroke-width="4" stroke-linecap="round"/>`
    : `<path d="M-6 -36V-2M6 -36V-2" stroke="${o.bot}" stroke-width="10" stroke-linecap="round"/><path d="M-13 -66Q0 -76 13 -66L14 -${o.kurta ? 24 : 34}H-14Z" fill="${o.top}"/>`) +
  `<path d="M-12 -66L-${o.al || 18} -40M12 -66L${o.ar || 18} -40" stroke="${o.top}" stroke-width="7" stroke-linecap="round"/><circle cx="-${o.al || 18}" cy="-37" r="3.6" fill="${skin}"/><circle cx="${o.ar || 18}" cy="-37" r="3.6" fill="${skin}"/>` +
  `<path d="M0 -74v-8" stroke="${skin}" stroke-width="7"/><circle cy="-87" r="11" fill="${skin}"/>${o.hair}${o.extra || ''}</g>`;
const short = c => `<path d="M-11.500 -87a11.500 11.500 0 0 1 23 0Q5 -95 -2 -93T-11.500 -87Z" fill="${c}"/>`;
const bun = c => `<path d="M-12 -82a12 13.500 0 1 1 24 0Q10 -91 0 -93Q-10 -91 -12 -82Z" fill="${c}"/><circle cx="-11" cy="-93" r="5.500" fill="${c}"/>`;
const plait = c => `<path d="M-12 -82a12 13.500 0 1 1 24 0Q10 -91 0 -93Q-10 -91 -12 -82Z" fill="${c}"/><path d="M-11 -88Q-18 -76 -14 -62" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const fam = '<path d="M0 214H640" stroke="#7FB4BD" stroke-width="3"/>' +
  // baby in a hanging cradle (ghodiyu)
  '<g stroke="#D9B27A" stroke-width="5" stroke-linecap="round" fill="none"><path d="M18 212L34 132M50 212L34 132M94 212L110 132M126 212L110 132M34 132H110"/></g><path d="M44 134L52 172M100 134L92 172" stroke="#D5E8EB" stroke-width="2.500"/><path d="M42 168Q72 206 102 168Z" fill="#F0A53A"/><circle cx="60" cy="166" r="9" fill="' + skin + '"/><path d="M51 165a9 9 0 0 1 16 -5q-8 -1 -16 5Z" fill="' + dk + '"/>' +
  P(172, 74, { top: '#F27A54', bot: '#24474E', hair: short(dk) }) + P(242, 104, { top: '#F4C64F', long: 1, hair: plait(dk) }) +
  P(326, 150, { top: '#E8F3F4', bot: '#1C3A41', hair: short(dk) }) +
  P(414, 144, { top: '#D9532F', long: 1, hair: bun(dk), extra: '<path d="M12 -70L-15 -30L-19 -6L-11 -3Q-4 -34 13 -58Z" fill="#F4C64F"/>' }) +
  P(506, 140, { top: '#FBF6EA', bot: '#E3DAC5', kurta: 1, hair: short(gr) + '<path d="M-8 -84Q0 -80 8 -84" stroke="' + gr + '" stroke-width="2.500" fill="none"/>', ar: 21, extra: '<path d="M23 -44V0M23 -44q0 -6 -7 -5" stroke="#D9B27A" stroke-width="3.500" fill="none" stroke-linecap="round"/><g fill="none" stroke="' + dk + '" stroke-width="1.300"><circle cx="-4" cy="-87" r="3.200"/><circle cx="4.500" cy="-87" r="3.200"/></g>' }) +
  P(592, 130, { top: '#7DB98A', long: 1, hair: bun(gr), extra: '<path d="M12 -70L-15 -30L-19 -6L-11 -3Q-4 -34 13 -58Z" fill="#E8F3F4"/>' }) +
  '<g fill="#F4C64F">' + [72, 172, 242, 326, 414, 506, 592].map(x => `<circle cx="${x}" cy="226" r="6"/>`).join('') + '</g>';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250">${fam}</svg>`;
fs.writeFileSync(path.join(site, 'images/family-health-line.svg'), svg.replace(/(\.\d)00/g, '$1') + '\n');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const f = 'file://' + path.join(site, 'fonts/google/');
  await p.setContent(`<body style="margin:0;background:#0B5563;color:#fff;font-family:Poppins,Roboto,sans-serif"><div style="padding:56px 70px 0"><div style="font-size:66px;font-weight:700;line-height:1.15">Family Health Planner</div><div style="font-size:33px;margin-top:14px;color:#E6F2F3">Check-ups and vaccines at every age</div></div><div style="position:absolute;left:70px;right:70px;bottom:0">${svg}</div><div style="position:absolute;left:0;right:0;bottom:0;height:2px"></div></body>`);
  await p.screenshot({ path: path.join(site, 'images/family-health-planner-card.jpg'), type: 'jpeg', quality: 86 }); await b.close();
})();
