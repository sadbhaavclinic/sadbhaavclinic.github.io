// Share picture images/caring-for-someone-at-home.jpg (1200x630).  node _dev/work/home-care/make_card.js <site>   needs Playwright
const p=require('path'),fs=require('fs');const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const site=p.resolve(process.argv[2]);const dir=p.join(site,'fonts/sanskrit');
const F=fs.readdirSync(dir).filter(f=>/^mukta.*(400|600).*\.woff2$/i.test(f));
const page=fs.readFileSync(p.join(site,'home-care-feeding-swallowing.html'),'utf8');const art=page.match(/<figure class="hc-pic">(<svg[\s\S]*?<\/svg>)/)[1];
const html=`<style>${F.map((f,i)=>`@font-face{font-family:f${i};src:url(data:font/woff2;base64,${fs.readFileSync(p.join(dir,f)).toString('base64')});font-weight:${/600/.test(f)?600:400}}`).join('')}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#7E2742;color:#fff;font-family:${F.map((f,i)=>'f'+i).join(',')};position:relative}
.r{display:flex;align-items:center;gap:56px;height:582px;padding:0 64px}svg{width:500px;flex:none}h1{font-size:68px;line-height:1.1;font-weight:600}p{font-size:36px;line-height:1.45;margin-top:18px}.s{font-size:25px}
.g{position:absolute;left:0;right:0;bottom:0;height:48px;background-color:#fff;background-image:repeating-linear-gradient(90deg,rgba(126,39,66,.78) 0 24px,transparent 24px 48px),repeating-linear-gradient(0deg,rgba(126,39,66,.5) 0 24px,transparent 24px 48px)}</style>
<div class="r">${art}<div><h1>Caring for Someone at Home</h1><p>घर पर किसी की देखभाल<br>ઘરે કોઈની સંભાળ</p><p class="s">Sadbhaav Eye &amp; Dental Clinic, Ahmedabad</p></div></div><div class="g"></div>`;
(async()=>{const b=await chromium.launch(),c=await b.newPage({viewport:{width:1200,height:630}});await c.setContent(html);await c.evaluate(()=>document.fonts.ready);await c.waitForTimeout(200);
await c.screenshot({path:p.join(site,'images/caring-for-someone-at-home.jpg'),type:'jpeg',quality:86});await b.close()})();
