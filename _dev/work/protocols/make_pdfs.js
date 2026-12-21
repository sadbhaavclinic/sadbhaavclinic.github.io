// Optional, for the owner's own use (PDFs are NOT hosted on the site): makes <out>/<slug>.pdf for every protocol, plus one combined PDF.
// Usage: serve the site folder on http://localhost:8765 (python3 -m http.server 8765), then
//        NODE_PATH=$(npm root -g) node make_pdfs.js <site folder> <output folder>
const {chromium} = require('playwright'); const fs = require('fs'); const path = require('path'); const {execFileSync} = require('child_process');
(async () => {
  const site = process.argv[2]; const out = process.argv[3] || '/tmp/protocol-pdfs'; fs.mkdirSync(out, {recursive: true});
  const hub = fs.readFileSync(path.join(site, 'clinical-protocols.html'), 'utf8');
  const files = [...new Set([...hub.matchAll(/href="([a-z0-9-]+-protocol\.html)"/g)].map(m => m[1]))];
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route(/googletagmanager|google-analytics|googlesyndication/, r => r.abort());
  const foot = '<div style="font-size:7.5px;width:100%;padding:0 11mm;color:#555;display:flex;justify-content:space-between;font-family:Arial,sans-serif"><span>RPC Rounds clinical protocols · www.sadbhaavclinic.com</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>';
  const opts = {format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot, margin: {top: '12mm', bottom: '14mm', left: '11mm', right: '11mm'}};
  const made = [];
  for (const f of files) {
    await p.goto('http://localhost:8765/' + f, {waitUntil: 'load'});
    // plain system fonts keep each PDF small (the web fonts embed as large Type 3 fonts)
    await p.addStyleTag({content: 'body, body *:not(.fa):not([class*=" fa-"]):not([class^="fa-"]){font-family:Arial,"Liberation Sans",Helvetica,sans-serif!important}'}); await p.waitForTimeout(300);
    const o = path.join(out, f.replace('.html', '.pdf')); await p.pdf({...opts, path: o}); made.push(o); console.log('pdf', f);
  }
  // cover page for the combined PDF
  const titles = await Promise.all(files.map(async f => (fs.readFileSync(path.join(site, f), 'utf8').match(/<h1[^>]*>(.*?)<\/h1>/s) || [, f])[1].replace(/\s*\(with PDF\)/, '')));
  await p.setContent(`<html><body style="font-family:Arial,sans-serif;color:#1c2733"><h1 style="color:#1D4E89;font-size:26px;margin:30px 0 4px">RPC Rounds clinical protocols</h1><p style="margin:0 0 4px">Sadbhaav Eye &amp; Dental Clinic, Ahmedabad · www.sadbhaavclinic.com/clinical-protocols.html</p><p style="font-size:12px;color:#555;margin:0 0 18px">Teaching guides written to support, not replace, clinical judgement. Check every dose against the patient's weight, age, kidney and liver function and allergies.</p><ol style="font-size:13px;line-height:1.6">${titles.map(t => '<li>' + t + '</li>').join('')}</ol></body></html>`);
  const cover = path.join(out, '_cover.pdf'); await p.pdf({...opts, path: cover});
  await b.close();
  execFileSync('pdfunite', [cover, ...made, path.join(out, 'rpc-rounds-clinical-protocols-all.pdf')]); fs.unlinkSync(cover);
  console.log('combined', made.length);
})();
