/* Dental problem guide and WhatsApp booking. Nothing is stored or sent by this page:
   the booking opens a ready message in the patient's own WhatsApp. */
(function(){
'use strict';
var d=document;
/* ---- problem guide ---- */
var pg=d.getElementById('pg');
if(pg){
  d.documentElement.classList.add('js');
  var tiles=[].slice.call(pg.querySelectorAll('button')),panels=[].slice.call(d.querySelectorAll('.pp'));
  var show=function(id,move){
    var hit=null;
    panels.forEach(function(p){var on=p.id===id;p.hidden=!on;if(on)hit=p;});
    tiles.forEach(function(t){t.setAttribute('aria-expanded',String(!!hit&&t.getAttribute('aria-controls')===id));});
    if(hit&&move){hit.focus({preventScroll:true});hit.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
    return hit;
  };
  tiles.forEach(function(t){t.addEventListener('click',function(){var id=t.getAttribute('aria-controls');show(id,true);try{history.replaceState(null,'','#'+id);}catch(e){}});});
  d.querySelectorAll('[data-back]').forEach(function(b){b.hidden=false;b.addEventListener('click',function(){var id=b.closest('.pp').id;pg.scrollIntoView({block:'start'});var t=tiles.filter(function(x){return x.getAttribute('aria-controls')===id;})[0];if(t)t.focus({preventScroll:true});});});
  var fromHash=function(){var id=location.hash.slice(1);show(id,!!id&&panels.some(function(p){return p.id===id;}));};
  addEventListener('hashchange',fromHash);fromHash();
}
/* ---- booking ---- */
var f=d.getElementById('bk');
if(!f)return;
f.hidden=false;
var DEPT={dental:'Dental (Dr. Dhara Patel)',eye:'Eye (Dr. Dhaval Patel)',both:'Eye and dental, same visit'};
var URG={'swelling':1,'knocked-out':1,'sudden-vision':1,'eye-injury':1};
var DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* clinic time is India time, wherever the patient's phone is */
var now=new Date(Date.now()+330*60000),hour=now.getUTCHours()+now.getUTCMinutes()/60;
var dayBox=d.getElementById('bk-days'),n=0,i=0,html='<label><input type="radio" name="day" value="Earliest possible" checked><span>Earliest possible</span></label>';
while(n<8){
  var t=new Date(now.getTime()+i*864e5),w=t.getUTCDay();
  if(w!==0&&!(i===0&&hour>=19)){
    var lab=DAYS[w]+', '+t.getUTCDate()+' '+MON[t.getUTCMonth()],rel=i===0?'Today':i===1?'Tomorrow':'';
    html+='<label><input type="radio" name="day" data-i="'+i+'" value="'+lab+' '+t.getUTCFullYear()+'"><span>'+lab+(rel?'<small>'+rel+'</small>':'')+'</span></label>';n++;
  }
  i++;
}
dayBox.innerHTML=html;
var val=function(name){var e=f.querySelector('input[name="'+name+'"]:checked');return e?e.value:'';};
var probLabel=function(n){var e=f.querySelector('input[name="'+n+'"]:checked');return e?e.getAttribute('data-t'):'';};
var text='';
var draw=function(){
  var dept=val('dept'),day=f.querySelector('input[name="day"]:checked'),today=day&&day.getAttribute('data-i')==='0';
  f.querySelectorAll('[data-dept]').forEach(function(g){var on=dept==='both'||g.getAttribute('data-dept')===dept;g.hidden=!on;if(!on)g.querySelectorAll('input').forEach(function(x){x.checked=false;});});
  f.querySelectorAll('input[name="time"][data-end]').forEach(function(x){var off=today&&hour>=+x.getAttribute('data-end')-0.5;x.disabled=off;x.parentNode.hidden=off;if(off&&x.checked)f.querySelector('input[name="time"]').checked=true;});
  d.getElementById('bk-urgent').hidden=!(URG[val('prob')]||URG[val('eprob')]);
  var name=d.getElementById('bk-name').value.trim(),note=d.getElementById('bk-note').value.trim(),L=['Hello Sadbhaav Clinic, I would like an appointment.',''];
  if(name)L.push('Name: '+name);
  L.push('Department: '+DEPT[dept]);
  var pd=probLabel('prob'),pe=probLabel('eprob');
  if(pd)L.push((dept==='both'?'Dental problem: ':'Problem: ')+pd);
  if(pe)L.push((dept==='both'?'Eye problem: ':'Problem: ')+pe);
  L.push('Patient: '+val('who'),'Day: '+val('day'),'Time: '+val('time'),'Visited before: '+val('old'));
  if(note)L.push('Note: '+note);
  L.push('','Please confirm my time.');
  text=L.join('\n');
  d.getElementById('bk-msg').textContent=text;
  d.getElementById('bk-go').href='https://api.whatsapp.com/send?phone=917016912180&text='+encodeURIComponent(text);
};
/* links such as book-appointment.html#dental/tooth-pain choose the answers beforehand */
var pick=function(){
  var h=location.hash.slice(1).split('/'),a;
  if(DEPT[h[0]]){f.querySelector('input[name="dept"][value="'+h[0]+'"]').checked=true;draw();}
  if(h[1]){a=[].filter.call(f.querySelectorAll('input[name="prob"],input[name="eprob"]'),function(x){return x.value===h[1];})[0];if(a)a.checked=true;}
  draw();
};
f.addEventListener('input',draw);f.addEventListener('change',draw);f.addEventListener('submit',function(e){e.preventDefault();});
d.getElementById('bk-go').addEventListener('click',function(){if(window.gtag)gtag('event','book_appointment_click',{department:val('dept'),click_location:'booking_page'});});
d.getElementById('bk-copy').addEventListener('click',function(){var b=this,s=d.getElementById('bk-copied'),ok=function(){s.textContent='Message copied.';},no=function(){var r=d.createRange();r.selectNodeContents(d.getElementById('bk-msg'));var q=getSelection();q.removeAllRanges();q.addRange(r);s.textContent='Message selected. Press and hold to copy it.';};
  if(navigator.clipboard)navigator.clipboard.writeText(text).then(ok,no);else no();});
addEventListener('hashchange',pick);pick();
})();
