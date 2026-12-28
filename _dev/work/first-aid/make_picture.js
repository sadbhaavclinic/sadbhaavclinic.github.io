// Share picture images/home-first-aid.jpg (1200x630).  node _dev/work/first-aid/make_picture.js <site>   needs Playwright
const p=require('path'),fs=require('fs');const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const site=p.resolve(process.argv[2]);const font=n=>`data:font/woff2;base64,${fs.readFileSync(p.join(site,'fonts/sanskrit',n)).toString('base64')}`;
const F=fs.readdirSync(p.join(site,'fonts/sanskrit')).filter(f=>/^mukta.*\.woff2$/i.test(f));
const html=`<style>${F.map((f,i)=>`@font-face{font-family:f${i};src:url(${font(f)});font-weight:100 900}`).join('')}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#00704A;color:#fff;font-family:${F.map((f,i)=>'f'+i).join(',')};display:flex;align-items:center;gap:64px;padding:0 80px}
h1{font-size:92px;line-height:1.05;font-weight:600}p{font-size:46px;line-height:1.45;margin-top:18px}.s{font-size:32px;color:#FFD23F}</style>
<svg width="330" height="330" viewBox="0 0 40 40"><rect width="40" height="40" rx="6" fill="#fff"/><path d="M15 5h10v10h10v10H25v10H15V25H5V15h10Z" fill="#00704A"/></svg>
<div><h1>Home First Aid</h1><p>घर पर प्राथमिक उपचार<br>ઘરે પ્રાથમિક સારવાર</p><p class="s">Sadbhaav Eye &amp; Dental Clinic, Ahmedabad</p></div>`;
(async()=>{const b=await chromium.launch(),c=await b.newPage({viewport:{width:1200,height:630}});await c.setContent(html);await c.evaluate(()=>document.fonts.ready);await c.waitForTimeout(200);
await c.screenshot({path:p.join(site,'images/home-first-aid.jpg'),type:'jpeg',quality:86});await b.close()})();
