// Draws the four banners (images/*-banner.svg) and share pictures (images/*-card.jpg). Original drawings.
// Run from the site root:  node _dev/work/explore/make_images.js .     (needs Playwright with Chromium)
const fs = require('fs'), path = require('path'), site = path.resolve(process.argv[2] || '.');
const { chromium } = require(process.env.PW || 'playwright');
const g = (a, b, c) => `<defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="1600" height="500" fill="url(#k)"/>`;
const person = (x, y, s, body, hair, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0V-58Q-34 -92 0 -92T34 -58V0Z" fill="${body}"/><circle cx="0" cy="-116" r="25" fill="#9A6440"/><path d="M-25 -118a25 25 0 0 1 50 0q-24 -16 -50 0Z" fill="${hair}"/>${extra}</g>`;
const specs = '<g fill="none" stroke="#1E1A17" stroke-width="3"><circle cx="-9" cy="-114" r="7"/><circle cx="9" cy="-114" r="7"/></g>';
const S = {
  explore: g('#4A1E10', '#A7430A', '#EDA24A') +
    '<path d="M700 500Q900 380 1130 410T1600 330V500Z" fill="#6B2A12"/><path d="M860 500Q1040 440 1180 455T1600 400V500Z" fill="#4A1E10"/>' +
    '<path d="M1000 500Q1090 450 1060 420T1130 372T1230 350" stroke="#F8DDB4" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="2 30"/>' +
    '<g><path d="M1230 352V210" stroke="#F8DDB4" stroke-width="13" stroke-linecap="round"/><path d="M1232 222h118l28 24-28 24h-118Z" fill="#1864AB"/><path d="M1228 284h-108l-28 24 28 24h108Z" fill="#1F5F4A"/><path d="M1232 160h96l28 24-28 24h-96Z" fill="#9B2226"/></g>' +
    '<circle cx="1470" cy="130" r="58" fill="#FFDf9A"/>' + person(1430, 440, .82, '#F6B73C', '#2B211C') + person(1500, 446, .62, '#C2255C', '#2B211C'),
  today: g('#6B2412', '#C2580F', '#FBCB6A') +
    '<circle cx="1210" cy="330" r="120" fill="#FFE7AE"/><g stroke="#FFE7AE" stroke-width="12" stroke-linecap="round">' + [-80, -55, -30, 0, 30, 55, 80].map(a => `<path transform="rotate(${a} 1210 330)" d="M1210 176V130"/>`).join('') + '</g>' +
    '<path d="M700 500Q960 350 1240 380T1600 350V500Z" fill="#7A2E14"/>' +
    '<g transform="translate(1010 330)"><path d="M0 0h42a16 16 0 1 1 32 0h42v42a16 16 0 1 0 0 32v42H0V74a16 16 0 1 1 0-32Z" fill="#1864AB" stroke="#fff" stroke-width="5"/></g>' +
    '<g transform="translate(1390 420)"><path d="M-74 0Q0 84 74 0Z" fill="#9B2226" stroke="#FFE7AE" stroke-width="5"/><path d="M0 -92C34 -50 30 -14 0 -6C-30 -14 -34 -50 0 -92Z" fill="#FFB52E"/><path d="M0 -58C14 -38 12 -20 0 -14C-12 -20 -14 -38 0 -58Z" fill="#FFF3C9"/></g>',
  // the courtyard of an old Gujarati house: carved door, swing with two elders, tulsi planter, a child bringing flowers. Flat marigold, so that dark text sits on it.
  elders: '<rect width="1600" height="500" fill="#F2B233"/>' +
    '<circle cx="1010" cy="150" r="70" fill="#FFE39A"/>' +
    '<path d="M1130 120H1600V452H1130Z" fill="#FFF3D1"/><path d="M1096 122L1150 52H1600V122Z" fill="#A83A1E"/><path d="M1096 122H1600" stroke="#7A2814" stroke-width="10"/><g stroke="#7A2814" stroke-width="4"><path d="M1130 98H1600M1150 74H1600"/></g>' +
    '<rect x="1482" y="190" width="104" height="246" fill="#1C4A33"/><path d="M1482 190h104M1534 190v246" stroke="#F2B233" stroke-width="7"/><g fill="none" stroke="#F2B233" stroke-width="4"><path d="M1496 212h26v88h-26zM1546 212h26v88h-26zM1496 322h26v92h-26zM1546 322h26v92h-26z"/></g><path d="M1470 178q64 34 128 0" fill="none" stroke="#4E8A53" stroke-width="6"/><g fill="#E0662A">' + [1484, 1509, 1534, 1559, 1584].map((x, n) => `<circle cx="${x}" cy="${[186, 194, 197, 194, 186][n]}" r="8"/>`).join('') + '</g>' +
    '<path d="M1150 122V436M1448 122V436" stroke="#7A4A22" stroke-width="20"/><path d="M1134 146h32M1432 146h32M1132 424h36M1430 424h36" stroke="#5A3413" stroke-width="12"/>' +
    '<path d="M760 452H1600V500H760Q700 500 680 500Q700 462 760 452Z" fill="#C9702F"/><path d="M1080 436H1600V468H1080Z" fill="#E9C58A"/><path d="M1080 468H1600" stroke="#A8642A" stroke-width="6"/>' +
    '<g stroke="#5A3413" stroke-width="5"><path d="M1206 122V380M1392 122V380"/></g><path d="M1190 380H1408V398H1190Z" fill="#7A4A22"/><path d="M1196 330H1402" stroke="#7A4A22" stroke-width="8"/>' +
    // grandfather
    '<g><path d="M1240 384q-2 -92 34 -92t36 92Z" fill="#FFFDF6" stroke="#D9C9A3" stroke-width="3"/><path d="M1246 378h50v16l-2 40h-20l-2 -34h-26Z" fill="#E9E2CF"/><circle cx="1274" cy="264" r="25" fill="#9A6440"/><path d="M1249 262a25 25 0 0 1 50 0q-10 -13 -25 -13t-25 13Z" fill="#F4F1EA"/><path d="M1262 278q12 -8 24 0q-12 5 -24 0Z" fill="#F4F1EA"/><g fill="none" stroke="#1E1A17" stroke-width="3"><circle cx="1265" cy="266" r="7"/><circle cx="1284" cy="266" r="7"/></g></g>' +
    // grandmother
    '<g><path d="M1306 384q-4 -90 34 -90t36 90Z" fill="#1C6E63"/><path d="M1312 378h54l4 56h-22l-4 -36h-32Z" fill="#175A51"/><path d="M1312 266q0 -34 29 -34t29 34q8 40 10 62q-20 -20 -39 -20t-34 18q0 -30 5 -60Z" fill="#1C6E63"/><circle cx="1341" cy="266" r="23" fill="#A9714A"/><path d="M1319 260q4 -20 22 -20t22 20q-22 -12 -44 0Z" fill="#EFEBE4"/><circle cx="1341" cy="256" r="3.5" fill="#A83A1E"/><path d="M1333 276q8 7 16 0" stroke="#5A2B14" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M1312 300q28 24 60 6" stroke="#F2B233" stroke-width="5" fill="none"/></g>' +
    // open book between them
    '<path d="M1276 346q20 -10 34 0q16 -10 34 0v24q-18 -8 -34 2q-14 -10 -34 -2Z" fill="#fff" stroke="#A83A1E" stroke-width="3"/><g fill="#9A6440"><circle cx="1278" cy="362" r="8"/><circle cx="1342" cy="362" r="8"/></g>' +
    // tulsi planter
    '<g><path d="M1058 330V292" stroke="#5A3413" stroke-width="6"/><g fill="#3F7D46"><ellipse cx="1058" cy="268" rx="22" ry="30"/><ellipse cx="1034" cy="292" rx="22" ry="17"/><ellipse cx="1083" cy="292" rx="22" ry="17"/></g><path d="M1058 236v-18M1040 262l-8 -14M1076 262l8 -14" stroke="#7B4E8F" stroke-width="5" stroke-linecap="round"/><path d="M1016 330h84v20h-84ZM1026 350h64v84h-64ZM1012 434h92v24h-92Z" fill="#FFF3D1" stroke="#A83A1E" stroke-width="5"/><path d="M1046 420v-30q12 -18 24 0v30Z" fill="#A83A1E"/><path d="M1058 396q7 9 0 17q-7 -8 0 -17Z" fill="#FFE39A"/></g>' +
    // child with flowers
    '<g transform="translate(950 474)"><path d="M-14 -8v-32M14 -8v-32" stroke="#8A5533" stroke-width="11" stroke-linecap="round"/><path d="M-34 -34L-20 -100h40l14 66Z" fill="#C2255C"/><path d="M-20 -72L34 -84M18 -90L44 -80" stroke="#8A5533" stroke-width="10" stroke-linecap="round"/><circle cy="-124" r="24" fill="#8A5533"/><path d="M-24 -122a24 24 0 0 1 48 -2q-20 -14 -48 2Z" fill="#2B211C"/><circle cx="-26" cy="-116" r="10" fill="#2B211C"/><path d="M34 -92h32l-6 22h-20Z" fill="#7A4A22"/><g fill="#E0662A"><circle cx="42" cy="-97" r="8"/><circle cx="56" cy="-99" r="8"/><circle cx="49" cy="-105" r="8"/></g></g>',
  school: g('#1C2C55', '#3D5FA8', '#C7D6F3') +
    '<rect x="1010" y="90" width="430" height="230" rx="10" fill="#1F4A3A" stroke="#A8743F" stroke-width="14"/><g fill="#fff"><path d="M1075 155h64v13h-51v13h51v13h-51v13h51v13h-64Z"/><path transform="rotate(90 1225 187)" d="M1193 155h64v13h-51v13h51v13h-51v13h51v13h-64Z"/><path transform="rotate(180 1343 187)" d="M1311 155h64v13h-51v13h51v13h-51v13h51v13h-64Z"/></g><path d="M1075 265h300" stroke="#fff" stroke-width="6" stroke-dasharray="26 14"/>' +
    '<path d="M700 500V440H1600V500Z" fill="#14213F"/>' + person(1060, 470, .86, '#F6B73C', '#2B211C') + person(1180, 470, .86, '#C2255C', '#2B211C') + person(1300, 470, .86, '#F2E3C6', '#2B211C') + person(1500, 470, 1.25, '#7A2E5E', '#2B211C', specs)
};
const TITLE = { explore: ['Explore Sadbhaav', 'Clinic, family, learning and school'], today: ["Today's Puzzle and Shloka", 'New every morning'], elders: ["Elders' Corner", 'Games, gentle exercise and care'], school: ['School Eye Kit', 'Checklist, poster and parent letters'] };
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const k in S) {
    if (process.env.ONLY && process.env.ONLY !== k) continue;
    fs.writeFileSync(path.join(site, 'images', k + '-banner.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 500" preserveAspectRatio="xMaxYMid slice">${S[k]}</svg>\n`);
    await p.setContent(`<body style="margin:0;background:#fff;font-family:Poppins,Inter,sans-serif"><svg viewBox="830 0 770 500" preserveAspectRatio="xMidYMid slice" style="display:block;width:1200px;height:430px">${S[k]}</svg><div style="padding:22px 50px;color:#2B211C"><div style="font-size:62px;font-weight:700;line-height:1.15">${TITLE[k][0]}</div><div style="font-size:30px;margin-top:6px">${TITLE[k][1]} &nbsp;|&nbsp; Sadbhaav Eye &amp; Dental Clinic</div></div>`);
    await p.screenshot({ path: path.join(site, 'images', k + '-card.jpg'), type: 'jpeg', quality: 84 });
  }
  await b.close();
})();
