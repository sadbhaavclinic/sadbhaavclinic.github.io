const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const dir=process.argv[2],out=process.argv[3];fs.mkdirSync(out,{recursive:true});
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.svg'))){const s=fs.readFileSync(path.join(dir,f),'utf8');
const vb=s.match(/viewBox="0 0 (\d+) (\d+)"/);const w=+vb[1],h=+vb[2];const sc=f.startsWith('inst-')?1.5:2;
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:sc});
await p.setContent('<html><body style="margin:0;background:#fff"><div style="width:'+w+'px;height:'+h+'px">'+s.replace(/style="[^"]*width:100%[^"]*"/,'style="display:block"').replace('<svg ','<svg width="'+w+'" height="'+h+'" ')+'</div></body></html>');
await p.screenshot({path:path.join(out,f.replace('.svg','.jpg')),type:'jpeg',quality:86,clip:{x:0,y:0,width:w,height:h}});await p.close();}
await b.close();})();
