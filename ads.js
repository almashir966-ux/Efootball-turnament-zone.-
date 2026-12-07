(function(){
var KL='adsLast',KC='adsCfg';
function AD(){return S.cfg.ads||(S.cfg.ads={on:false,gate:{on:false,sec:10,min:10,code:'',msg:''},pop:{on:false,code:''},sb:{on:false,code:''},b1:{on:false,code:'',pos:'top'},b2:{on:false,code:'',pos:'bottom'}})}
function adminDev(){try{return !!localStorage.getItem('gh')}catch(e){return false}}
function due(g){var m=Math.max(0,+g.min||0),l=0;try{l=+localStorage.getItem(KL)||0}catch(e){}return !l||Date.now()-l>=m*60000}
var st=document.createElement('style');st.textContent='.adg{position:fixed;inset:0;z-index:90;background:rgba(3,10,5,.93);display:flex;align-items:center;justify-content:center;padding:16px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'
+'.adc{background:var(--sf);border:2px solid var(--ac);border-radius:22px;padding:16px;max-width:360px;width:100%;text-align:center;box-shadow:0 0 40px color-mix(in srgb,var(--ac) 28%,transparent);max-height:96vh;overflow:auto}'
+'.adh{font:800 20px "Saira Condensed","Hind Siliguri",sans-serif;color:var(--ac);letter-spacing:1px}.adm{margin:4px 0 10px;color:var(--mu);font-size:14px}'
+'.adbox{display:flex;justify-content:center;align-items:center;min-height:120px;background:var(--sf2);border-radius:14px;overflow:hidden;margin-bottom:12px}.adph{color:var(--mu);padding:30px 10px}'
+'.adt{position:relative;width:64px;height:64px;margin:0 auto 12px}.adt svg{width:64px;height:64px}.adt b{position:absolute;inset:0;display:grid;place-items:center;font:800 22px "Saira Condensed",sans-serif}'
+'.adc .btn[disabled]{opacity:.5;cursor:not-allowed}.adb{margin:12px auto;text-align:center}.adb small{display:block;color:var(--mu);font-size:11px;margin-bottom:4px}.adb iframe{border:0;border-radius:10px;max-width:100%;background:transparent}'
+'.adn{padding:0;margin:0}';
document.head.appendChild(st);
var root=document.getElementById('root'),top=document.createElement('div'),bot=document.createElement('div');top.className='wrap adn';bot.className='wrap adn';top.style.paddingBottom='0';bot.style.paddingBottom='0';
root.parentNode.insertBefore(top,root);root.parentNode.insertBefore(bot,root.nextSibling);
var gateEl=null,gateDone=false,injected={},started=performance.now();
function frame(code,w,h){var doc='<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;display:flex;justify-content:center;background:transparent">'+code+'</body></html>';
 return '<iframe width="'+w+'" height="'+h+'" scrolling="no" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" srcdoc="'+esc(doc)+'" title="বিজ্ঞাপন" loading="lazy"></iframe>'}
function inject(code){var d=new DOMParser().parseFromString(code,'text/html'),ns=[].slice.call(d.head.childNodes).concat([].slice.call(d.body.childNodes));
 ns.forEach(function(n){if(n.nodeName==='SCRIPT'){var s=document.createElement('script');for(var i=0;i<n.attributes.length;i++)s.setAttribute(n.attributes[i].name,n.attributes[i].value);s.text=n.textContent;document.body.appendChild(s)}else if(n.nodeType===1)document.body.appendChild(document.importNode(n,true))})}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h}
function closeGate(set){if(!gateEl)return;if(gateEl._iv)clearInterval(gateEl._iv);gateEl.remove();gateEl=null;document.documentElement.style.overflow='';if(set){gateDone=true;try{localStorage.setItem(KL,String(Date.now()))}catch(e){}}}
function showGate(cfg,pv){if(gateEl)return;var g=cfg.gate||{},sec=Math.min(60,Math.max(3,+g.sec||10)),code=((g.code||(cfg.b2&&cfg.b2.code)||'')+'').trim();if(!pv&&!code)return;if(pv)sec=Math.min(sec,5);
 gateEl=document.createElement('div');gateEl.className='adg';gateEl.setAttribute('role','dialog');gateEl.setAttribute('aria-modal','true');
 gateEl.innerHTML='<div class="adc"><div class="adh">📢 বিজ্ঞাপন</div><p class="adm">'+esc(g.msg||'বিজ্ঞাপনটি দেখার পর সাইটে ঢুকুন')+'</p><div class="adbox">'+(code&&!pv?frame(code,300,250):'<div class="adph">'+(pv?'এখানে আপনার বিজ্ঞাপন আসবে (প্রিভিউ)':'বিজ্ঞাপন')+'</div>')+'</div>'
 +'<div class="adt"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="none" stroke="var(--ln)" stroke-width="5"/><circle id="adring" cx="32" cy="32" r="28" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round" stroke-dasharray="176" stroke-dashoffset="0" transform="rotate(-90 32 32)"/></svg><b id="adnum">'+sec+'</b></div>'
 +'<button class="btn" id="adclose" disabled>⏳ অপেক্ষা করুন…</button></div>';
 document.body.appendChild(gateEl);document.documentElement.style.overflow='hidden';
 var t0=Date.now(),btn=gateEl.querySelector('#adclose'),ring=gateEl.querySelector('#adring'),num=gateEl.querySelector('#adnum');
 gateEl._iv=setInterval(function(){var left=Math.max(0,sec-(Date.now()-t0)/1000);ring.setAttribute('stroke-dashoffset',String(176*(1-left/sec)));num.textContent=String(Math.ceil(left));
  if(left<=0){clearInterval(gateEl._iv);btn.disabled=false;btn.textContent='✕ বন্ধ করে সাইটে ঢুকুন';num.textContent='✓'}},150);
 btn.onclick=function(){if(btn.disabled)return;closeGate(!pv);if(!pv)adsApply(cfgNow())}}
function cfgNow(){return S.cfg.ads||cached}
function banners(cfg){var show=pg==='home';[['b1',320,50],['b2',300,250]].forEach(function(b){var c=cfg[b[0]];if(!c)return;var key=b[0]+'|'+hash((c.code||'')+c.pos+c.on),host=(c.pos==='bottom'?bot:top),other=(c.pos==='bottom'?top:bot);
  var old=document.getElementById('adb_'+b[0]);if(old&&old.dataset.key!==key){old.remove();old=null}
  if(!(cfg.on&&c.on&&(c.code||'').trim())){if(old)old.remove();return}
  if(!old){old=document.createElement('div');old.id='adb_'+b[0];old.className='adb';old.dataset.key=key;old.innerHTML='<small>বিজ্ঞাপন</small>'+frame(c.code,b[1],b[2]);host.appendChild(old)}
  old.style.display=show?'':'none'})}
function adsApply(cfg){
 if(!cfg||!cfg.on||adminDev()||isAdmin){if(gateEl)closeGate(false);[top,bot].forEach(function(h){h.innerHTML=''});return}
 if(cfg.gate&&cfg.gate.on&&!gateDone&&!gateEl&&due(cfg.gate))showGate(cfg);
 else if(gateEl&&!(cfg.gate&&cfg.gate.on))closeGate(false);
 banners(cfg);
 if(!gateEl){['pop','sb'].forEach(function(k){var c=cfg[k];if(c&&c.on&&(c.code||'').trim()){var key=k+hash(c.code);if(!injected[key]){injected[key]=1;try{inject(c.code)}catch(e){}}}})}}
var cached=null;try{cached=JSON.parse(localStorage.getItem(KC)||'null')}catch(e){}
if(cached)adsApply(cached);
var _r=window.render,saved='';
window.render=function(){_r();var c=S.cfg.ads;
 if(c&&performance.now()-started<12000){var j=JSON.stringify(c);if(j!==saved){saved=j;if(!adminDev()){try{localStorage.setItem(KC,j)}catch(e){}}}adsApply(c)}
 else if(c)banners(c)};
window.adS=function(p,v){var a=AD(),k=p.split('.');if(k.length===2){(a[k[0]]||(a[k[0]]={}))[k[1]]=v}else a[k[0]]=v;mk()};
window.adPreview=function(){closeGate(false);showGate(AD(),true)};
function txt(p,v,ph){return '<textarea rows="4" placeholder="'+esc(ph||'Adsterra থেকে পাওয়া কোড এখানে পেস্ট করুন')+'" onchange="adS(\''+p+'\',this.value)" style="font-family:monospace;font-size:12px">'+esc(v||'')+'</textarea>'}
function chk(p,v,l){return '<label><input type="checkbox" style="width:auto" '+(v?'checked':'')+' onchange="adS(\''+p+'\',this.checked)"> '+l+'</label>'}
function pos(p,v){return '<label>কোথায় দেখাবে</label><select onchange="adS(\''+p+'\',this.value)"><option value="top"'+(v!=='bottom'?' selected':'')+'>হোম পেজের উপরে</option><option value="bottom"'+(v==='bottom'?' selected':'')+'>হোম পেজের নিচে</option></select>'}
function adminSec(){var a=AD(),g=a.gate||{};
 return '<h2 id="adsec">📢 বিজ্ঞাপন (Adsterra)</h2><div class="card">'+chk('on',a.on,'<b>বিজ্ঞাপন চালু</b> (মাস্টার সুইচ, বন্ধ করলে সব বিজ্ঞাপন বন্ধ)')
 +'<p class="hint">Adsterra থেকে পাওয়া কোড হুবহু পেস্ট করুন। যে ফোনে GitHub টোকেন দেওয়া আছে (এডমিনের ফোন) সেখানে বিজ্ঞাপন লোড হয় না, তাই নিজের বিজ্ঞাপনে ভুল ক্লিক হবে না। বিজ্ঞাপন দেখতে অন্য ফোনে সাইট খুলুন। পরিবর্তনের পর প্রকাশ করুন চাপুন।</p></div>'
 +'<div class="card"><b>⏱️ প্রবেশের আগে বিজ্ঞাপন (টাইমার)</b>'+chk('gate.on',g.on,'চালু')
 +'<label>কত সেকেন্ড দেখাবে (৩ থেকে ৬০)</label><input type="number" min="3" max="60" value="'+esc(g.sec==null?10:g.sec)+'" onchange="adS(\'gate.sec\',+this.value)">'
 +'<label>আবার কত মিনিট পরে দেখাবে (০ = প্রতিবার ঢুকলে)</label><input type="number" min="0" max="1440" value="'+esc(g.min==null?10:g.min)+'" onchange="adS(\'gate.min\',+this.value)">'
 +'<label>বার্তা (ঐচ্ছিক)</label><input value="'+esc(g.msg||'')+'" placeholder="বিজ্ঞাপনটি দেখার পর সাইটে ঢুকুন" onchange="adS(\'gate.msg\',this.value)">'
 +'<label>এই বিজ্ঞাপনের কোড (খালি রাখলে নিচের ৩০০×২৫০ ব্যানারের কোড ব্যবহার হবে)</label>'+txt('gate.code',g.code)
 +'<div class="row"><button class="btn g" onclick="adPreview()">👁 গেট প্রিভিউ</button></div></div>'
 +'<div class="card"><b>🪟 Popunder</b>'+chk('pop.on',(a.pop||{}).on,'চালু')+txt('pop.code',(a.pop||{}).code)+'</div>'
 +'<div class="card"><b>📌 Social Bar</b>'+chk('sb.on',(a.sb||{}).on,'চালু')+txt('sb.code',(a.sb||{}).code)+'</div>'
 +'<div class="card"><b>🖼️ ব্যানার ৩২০×৫০ (মোবাইল)</b>'+chk('b1.on',(a.b1||{}).on,'চালু')+pos('b1.pos',(a.b1||{}).pos)+txt('b1.code',(a.b1||{}).code)+'</div>'
 +'<div class="card"><b>🖼️ ব্যানার ৩০০×২৫০</b>'+chk('b2.on',(a.b2||{}).on,'চালু')+pos('b2.pos',(a.b2||{}).pos)+txt('b2.code',(a.b2||{}).code)+'</div>'}
var MK='<h2>🖼️ স্লাইড ব্যানার</h2>',_ad=window.adminPg;
window.adminPg=function(){var h=_ad(),s=adminSec();return h.indexOf(MK)>=0?h.replace(MK,s+MK):s+h};
})();
