// Share picture images/healthy-yatra-travel.jpg (1200x630).  node _dev/work/yatra/make_picture.js <site>   needs Playwright
const p=require('path'),fs=require('fs');const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const site=p.resolve(process.argv[2]);const font=n=>`data:font/woff2;base64,${fs.readFileSync(p.join(site,'fonts/sanskrit',n)).toString('base64')}`;
const F=fs.readdirSync(p.join(site,'fonts/sanskrit')).filter(f=>/^mukta.*\.woff2$/i.test(f));
const html=`<style>${F.map((f,i)=>`@font-face{font-family:f${i};src:url(${font(f)});font-weight:100 900}`).join('')}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#14506A;color:#fff;font-family:${F.map((f,i)=>'f'+i).join(',')};position:relative;overflow:hidden}
h1{font-size:88px;line-height:1.08;font-weight:600}p{font-size:42px;line-height:1.45;margin-top:16px}.t{position:absolute;left:80px;top:64px}.s{font-size:29px;color:#F6C40E}svg{position:absolute;left:0;bottom:0}</style>
<svg width="1200" height="250" viewBox="0 0 1200 250"><path d="M0 225 L200 215 L380 190 L560 160 L720 170 L900 70 L980 100 L1060 60 L1200 130 V250 H0Z" fill="#E6EFF2"/><path d="M900 70 L980 100 L1060 60 L1090 76 L1040 104 L985 128 L930 100 L872 92Z" fill="#fff"/></svg>
<svg style="left:auto;right:90px;bottom:0" width="230" height="330" viewBox="0 0 230 330"><path d="M10 330V115a105 105 0 0 1 210 0V330Z" fill="#fff" stroke="#0E3A4E" stroke-width="6"/><path d="M10 130V115a105 105 0 0 1 210 0v15Z" fill="#F6C40E" stroke="#0E3A4E" stroke-width="6"/><text x="115" y="215" text-anchor="middle" font-size="42" font-weight="600" fill="#17262D">केदारनाथ</text><text x="115" y="282" text-anchor="middle" font-size="50" font-weight="600" fill="#17262D">3,580 m</text></svg>
<div class="t"><h1>Healthy Yatra<br>and Travel</h1><p>स्वस्थ यात्रा और सफ़र &nbsp; સ્વસ્થ યાત્રા અને પ્રવાસ</p><p class="s">Sadbhaav Eye &amp; Dental Clinic, Ahmedabad</p></div>`;
(async()=>{const b=await chromium.launch(),c=await b.newPage({viewport:{width:1200,height:630}});await c.setContent(html);await c.evaluate(()=>document.fonts.ready);await c.waitForTimeout(200);
await c.screenshot({path:p.join(site,'images/healthy-yatra-travel.jpg'),type:'jpeg',quality:86});await b.close()})();
