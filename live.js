(function(){
function LS(){if(!S.cfg.lives){S.cfg.lives=[];var o=S.cfg.live;if(o&&o.url)S.cfg.lives.push({id:'l'+Date.now().toString(36),on:!!o.on,url:o.url,title:o.title||'',m:o.m||'',a:{n:'',ph:'',pid:''},b:{n:'',ph:'',pid:''}});S.cfg.lnext=(o&&o.next)||''}return S.cfg.lives}
function tn(t){return t.id?nm(t.id):t.l}
function embed(u){u=(u||'').trim();var m;
 try{var p=new URL(u);if(p.protocol!=='https:')return null;var h=p.hostname.replace(/^(www\.|m\.)/,'');
  if(h==='youtu.be')m=p.pathname.slice(1,12);
  else if(h==='youtube.com'){if(p.pathname==='/watch')m=p.searchParams.get('v');else m=(p.pathname.match(/^\/(?:live|shorts|embed)\/([\w-]{11})/)||[])[1]}
  if(m&&/^[\w-]{11}$/.test(m))return{n:'YouTube',src:'https://www.youtube.com/embed/'+m+'?rel=0&playsinline=1',open:u};
  if(h==='facebook.com'||h==='fb.watch'||h==='fb.com')return{n:'Facebook',src:'https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(u)+'&show_text=false&autoplay=false',open:u};
  if(h==='twitch.tv'){var ch=p.pathname.split('/')[1]||'';if(/^\w{3,25}$/.test(ch))return{n:'Twitch',src:'https://player.twitch.tv/?channel='+ch+'&parent='+location.hostname+'&autoplay=false',open:u}}
 }catch(e){}return null}
function isOn(l){return !!(l.on&&embed(l.url))}
function find(id){var a=LS();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function mt(l){var c=l.m,a=null,b,sa,sb;if(!c)return null;
 if(c.indexOf('g:')===0){var x=S.m[+c.slice(2)];if(x){a={id:x.a};b={id:x.b};sa=x.sa;sb=x.sb}}
 else if(c.indexOf('k:')===0){var k=c.slice(2);rounds().forEach(function(r){r.ms.forEach(function(q){if(q.k===k){a=q.t[0];b=q.t[1];sa=q.res.sa;sb=q.res.sb}})})}
 if(!a)return null;return{a:{n:tn(a),ph:a.id?mm(a.id).ph:''},b:{n:tn(b),ph:b.id?mm(b.id).ph:''},sa:sa,sb:sb}}
function pl(l){var a=l.a||{},b=l.b||{};if(a.n||b.n)return[{n:a.n||'',ph:a.ph||''},{n:b.n||'',ph:b.ph||''}];var t=mt(l);return t?[t.a,t.b]:[{n:'',ph:''},{n:'',ph:''}]}
function sc(l){var t=mt(l);return t&&t.sa!=null&&t.sb!=null?t.sa+' - '+t.sb:'VS'}
function pb(p){var u=p.ph;return '<div class="lvp"><div class="lvc">'+(isImg(u)?'<img src="'+esc(u)+'" alt="">':esc(ini(p.n||'?')))+'</div><b>'+esc(p.n||'প্লেয়ার')+'</b></div>'}
function bar(l){var p=pl(l);return '<div class="lvb">'+pb(p[0])+'<div class="lvs">'+sc(l)+'</div>'+pb(p[1])+'</div>'}
function card(l){return '<div class="lvcard"><div class="lvh"><span class="lvd"></span><b>LIVE</b><span class="lvt">'+esc(l.title||'লাইভ ম্যাচ')+'</span></div>'+bar(l)+'<div class="row" style="justify-content:center"><button class="btn" onclick="lvWatch(\''+l.id+'\')">▶ লাইভ দেখুন</button></div></div>'}
var st=document.createElement('style');st.textContent='@keyframes glr{50%{box-shadow:0 0 42px rgba(255,59,59,.65)}}@keyframes blk{50%{opacity:.25}}@keyframes spn2{to{transform:rotate(360deg)}}'
+'.lvcard{background:linear-gradient(145deg,#1a0a0a,#0b0b10);border:2px solid #ff3b3b;border-radius:20px;padding:12px;margin:10px 0;color:#fff;box-shadow:0 0 26px rgba(255,59,59,.35);animation:glr 2.6s ease-in-out infinite}.lvsec{margin:14px 0}.lvn{border:2px dashed var(--ln);border-radius:16px;padding:10px 12px;margin:14px 0}.lvn p{margin:6px 0 0}'
+'.lvh{display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap}.lvd{width:12px;height:12px;border-radius:50%;background:#ff3b3b;animation:blk 1s infinite;display:inline-block}'
+'.lvh b{background:#ff3b3b;color:#fff;padding:2px 10px;border-radius:20px;font:800 13px "Saira Condensed",sans-serif;letter-spacing:2px}.lvt{font-weight:700}'
+'.lvf{position:relative;padding-top:56.25%;border-radius:14px;overflow:hidden;background:#000}.lvf iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
+'.lvb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin:8px 0 12px}.lvp{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;min-width:0}'
+'.lvc{width:56px;height:56px;border-radius:50%;border:2px solid #ff3b3b;display:grid;place-items:center;overflow:hidden;background:#1b0d0d;font:800 22px "Saira Condensed",sans-serif;color:#ff7a7a}.lvc img{width:100%;height:100%;object-fit:cover}'
+'.lvp b{font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lvs{font:800 30px "Saira Condensed",sans-serif;background:#ffffff14;padding:2px 14px;border-radius:12px}'
+'.lvo{display:block;text-align:center;margin-top:10px;color:#ff9c9c;font-size:14px}'
+'.vsx{position:relative;overflow:hidden;border-radius:18px;min-height:340px;background:radial-gradient(circle at 50% 40%,#3a0d0d,#0a0508 72%);display:grid;place-items:center;padding:18px;color:#fff;text-align:center}'
+'.vsx .rays{position:absolute;inset:-60%;background:repeating-conic-gradient(rgba(255,60,60,.14) 0 8deg,transparent 8deg 16deg);animation:spn2 14s linear infinite}.vsx .fl{position:absolute;inset:0;background:#fff;opacity:0;animation:flash .6s 1.15s ease-out}'
+'.vsx .row2{position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;width:100%}.vsx .pl{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}'
+'.vsx .pl.l{animation:inL .75s .2s cubic-bezier(.2,.9,.3,1.15) both}.vsx .pl.r{animation:inR .75s .45s cubic-bezier(.2,.9,.3,1.15) both}'
+'.vsx .ph{width:104px;height:104px;border-radius:50%;border:3px solid #ff3b3b;box-shadow:0 0 26px rgba(255,60,60,.75);overflow:hidden;display:grid;place-items:center;background:#1b0d0d;font:800 46px "Saira Condensed",sans-serif;color:#ff7a7a}.vsx .ph img{width:100%;height:100%;object-fit:cover}'
+'.vsx .nm{font-weight:800;font-size:17px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'.vsx .vs{font:900 66px "Saira Condensed",sans-serif;text-shadow:0 0 18px #ff3b3b,0 0 42px #ff3b3b;animation:slam .65s 1.1s cubic-bezier(.2,2,.4,1) both}'
+'.vsx .tt{position:relative;margin-top:16px;color:#ffb3b3;font-weight:700;animation:fup .6s 1.7s both}.vsx .go{position:relative;margin-top:8px;font:800 18px "Saira Condensed",sans-serif;letter-spacing:4px;animation:fup .6s 2.3s both}'
+'@keyframes inL{from{transform:translateX(-130%);opacity:0}to{transform:none;opacity:1}}@keyframes inR{from{transform:translateX(130%);opacity:0}to{transform:none;opacity:1}}@keyframes slam{from{transform:scale(5);opacity:0}to{transform:scale(1);opacity:1}}@keyframes fup{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}@keyframes flash{0%{opacity:.85}100%{opacity:0}}'
+'.lvwh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}.lvchips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.lvchip{background:var(--sf2);border:1px solid #ff3b3b;border-radius:20px;padding:6px 12px;font-size:13px}'
+'.lvfab{position:fixed;right:16px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:22;width:70px;height:70px;border:0;border-radius:50%;background:radial-gradient(circle at 30% 30%,#ff7a7a,#e11d1d);color:#fff;display:grid;place-items:center;cursor:pointer;font:800 14px "Saira Condensed",sans-serif;letter-spacing:1px;box-shadow:0 8px 22px rgba(255,40,40,.6),0 0 30px rgba(255,60,60,.55);animation:fbob 3s ease-in-out infinite}'
+'.lvfab[hidden]{display:none}.lvfab::before,.lvfab::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(255,80,80,.85);animation:fring 2.2s ease-out infinite;pointer-events:none}.lvfab::after{animation-delay:1.1s}'
+'@keyframes fring{from{transform:scale(1);opacity:.9}to{transform:scale(2.5);opacity:0}}@keyframes fbob{50%{transform:translateY(-8px)}}'
+'.lvfab i{display:block;width:10px;height:10px;border-radius:50%;background:#fff;margin:0 auto 3px;animation:blk 1s infinite}.lvfab small{display:block;font-size:11px;font-weight:700}'
+'.lvfab.off{background:radial-gradient(circle at 30% 30%,#7b8494,#374151);box-shadow:0 8px 20px rgba(0,0,0,.5)}.lvfab.off::before,.lvfab.off::after{display:none}'
+'.lvm details{background:var(--sf);border:1px solid var(--ln);border-radius:14px;padding:10px 12px;margin:8px 0}.lvm summary{display:flex;align-items:center;gap:10px;font-weight:700;cursor:pointer;list-style:none}.lvm summary::-webkit-details-marker{display:none}.lvm summary svg{width:36px;height:28px;flex:none}'
+'.lvm ol{margin:8px 0 0;padding-left:20px;font-size:14px}.lvm li{margin:5px 0}.lvm .tip{background:color-mix(in srgb,var(--ac) 12%,transparent);border-radius:12px;padding:8px 12px;font-size:13px;margin:8px 0}.lvm h3{margin:14px 0 6px;color:var(--ac);font-size:16px}'
+'.lvst{padding:6px 12px;border-radius:12px;background:var(--sf2);font-weight:700;font-size:14px}.lvst.on{background:#4a0f0f;color:#ff9c9c}.lvp2{background:var(--sf2);border-radius:12px;padding:8px 10px;margin-top:10px}.lvth{width:64px;height:64px;border-radius:50%;object-fit:cover;display:block;margin:6px 0}'
+'@media(prefers-reduced-motion:reduce){.lvcard,.lvd,.lvfab,.lvfab::before,.lvfab::after,.lvfab i,.vsx *{animation:none!important}}';
document.head.appendChild(st);
var root=document.getElementById('root'),box=document.createElement('div');box.id='lvbox';box.className='wrap';box.style.paddingBottom='0';root.parentNode.insertBefore(box,root);
var fab=document.createElement('button');fab.className='lvfab off';fab.id='lvfab';fab.setAttribute('aria-label','লাইভ');fab.onclick=function(){lvOpen()};document.body.appendChild(fab);
var ov=document.createElement('div');ov.className='dgb';ov.id='lvov';ov.onclick=function(e){if(e.target===ov)lvClose()};document.body.appendChild(ov);
var cur=null,timer=null,playing=false;
var LOGO={yt:'<svg viewBox="0 0 28 20"><rect width="28" height="20" rx="6" fill="#f00"/><path d="M11 5.5l8 4.5-8 4.5z" fill="#fff"/></svg>',fb:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#1877f2"/><text x="12" y="19" text-anchor="middle" font-size="19" font-weight="800" fill="#fff" font-family="Arial,sans-serif">f</text></svg>',tw:'<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#9146ff"/><path d="M6 5h12v8l-3 3h-3l-2 2v-2H6z" fill="#fff"/><rect x="11" y="8" width="1.6" height="4" fill="#9146ff"/><rect x="14.5" y="8" width="1.6" height="4" fill="#9146ff"/></svg>'};
function app(l,name,note,steps,open){return '<details'+(open?' open':'')+'><summary>'+l+'<span>'+name+'</span></summary>'+(note?'<div class="tip">'+note+'</div>':'')+'<ol>'+steps.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ol></details>'}
function manual(){return '<div class="lvm"><h3>✅ লাইভ শুরুর আগে</h3><div class="tip">১) ফোনে "বিরক্ত করবেন না" (Do Not Disturb) চালু করো, নইলে নোটিফিকেশন লাইভে সবাই দেখে ফেলবে।<br>২) Wi-Fi বা ভালো ইন্টারনেট রাখো আর চার্জ ৫০%-এর বেশি রাখো।<br>৩) লাইভ <b>পাবলিক</b> বা <b>আনলিস্টেড</b> রাখো, নইলে সাইটে দেখাবে না।<br>৪) লাইভ শুরু হলে লিংক কপি করে নিচের বাটন দিয়ে এডমিনকে পাঠাও।</div>'
 +'<h3>📱 যেকোনো একটা অ্যাপ বেছে নাও</h3>'
 +app(LOGO.yt,'YouTube','ফোন থেকে লাইভের জন্য চ্যানেলে কিছু শর্ত (যেমন সাবস্ক্রাইবার সংখ্যা) লাগতে পারে। অ্যাপের মেনুর নাম একটু আলাদা হতে পারে।',['YouTube অ্যাপ খোলো, নিচে <b>+</b> চেপে <b>লাইভ যাও</b> (Go live) বেছে নাও।','<b>মোবাইল গেমিং</b> বা <b>স্ক্রিন শেয়ার</b> অপশন বেছে নাও।','শিরোনাম লেখো (যেমন: "A গ্রুপ: Amit vs Fafiya"), গোপনীয়তা <b>পাবলিক</b> বা <b>আনলিস্টেড</b> রাখো।','<b>লাইভ শুরু</b> চাপো, তারপর eFootball গেমে ফিরে ম্যাচ খেলো।','শেয়ার → <b>লিংক কপি</b> করে নিচের ফর্ম দিয়ে এডমিনকে পাঠাও।'],true)
 +app(LOGO.fb,'Facebook','স্ক্রিন শেয়ার বা গেমিং লাইভের অপশন সব ফোনে থাকে না। না থাকলে YouTube বা Twitch ব্যবহার করো।',['Facebook অ্যাপে <b>লাইভ</b> (Live video) চাপো।','<b>স্ক্রিন শেয়ার</b> বা <b>গেমিং</b> অপশন থাকলে সেটা বেছে নাও।','শিরোনাম লেখো, দর্শক <b>পাবলিক</b> (সবাই) রাখো।','লাইভ শুরু করে eFootball গেমে ফিরে খেলো।','লাইভ ভিডিওর লিংক কপি করে এডমিনকে পাঠাও।'])
 +app(LOGO.tw,'Twitch','Twitch-এ সাবস্ক্রাইবার ছাড়াই লাইভ করা যায়। মেনুর নাম বদলাতে পারে।',['Twitch অ্যাপ খোলো, প্রোফাইল ছবিতে চেপে <b>Stream</b> (লাইভ যাও) বেছে নাও।','<b>মোবাইল গেমিং</b> বা <b>স্ক্রিন শেয়ার</b> বেছে শিরোনাম লেখো।','<b>Start stream</b> চাপো, তারপর eFootball গেমে ফিরে খেলো।','তোমার চ্যানেলের লিংক (twitch.tv/তোমার-নাম) এডমিনকে পাঠাও।'])
 +'<h3>📤 লিংক এডমিনকে পাঠাও</h3><div class="card"><label>তোমার নাম</label><input id="lvn1" oninput="lvLink()"><label>কোন ম্যাচ</label><input id="lvm1" placeholder="যেমন: A গ্রুপ, Amit vs Fafiya" oninput="lvLink()"><label>লাইভের লিংক</label><input id="lvl1" placeholder="https://..." oninput="lvLink()"><div class="row"><a class="btn" id="lvsend" target="_blank" rel="noopener" href="#">💬 WhatsApp-এ এডমিনকে পাঠাও</a></div></div></div>'}
window.lvLink=function(){var a=document.getElementById('lvsend');if(!a)return;var g=function(i){return (document.getElementById(i)||{}).value||''},w=(S.cfg.wa||'').replace(/\D/g,'');if(w&&w.indexOf('880')!==0)w='88'+w;
 var t='📺 লাইভ লিংক\nনাম: '+g('lvn1')+'\nম্যাচ: '+g('lvm1')+'\nলিংক: '+g('lvl1');a.href=w?'https://wa.me/'+w+'?text='+encodeURIComponent(t):'#'};
window.lvOpen=function(){var ons=LS().filter(isOn);
 ov.innerHTML='<div class="drs"><div class="lvwh"><h2 style="margin:0">📺 লাইভ সেন্টার</h2><button class="btn g" onclick="lvClose()">✕</button></div>'
  +(ons.length?'<div class="lvst on">🔴 এখন '+ons.length+'টি লাইভ চলছে</div>'+ons.map(card).join(''):'<div class="lvst">⚪ এখন কোনো লাইভ নেই'+(S.cfg.lnext?' · পরবর্তী: '+esc(S.cfg.lnext):'')+'</div>')
  +manual()+'</div>';ov.classList.add('o');cur=null;playing=false;clearTimeout(timer);lvLink()};
window.lvClose=function(){clearTimeout(timer);cur=null;playing=false;ov.classList.remove('o');ov.innerHTML=''};
function intro(l){var p=pl(l);function sd(x,c){return '<div class="pl '+c+'"><div class="ph">'+(isImg(x.ph)?'<img src="'+esc(x.ph)+'" alt="">':esc(ini(x.n||'?')))+'</div><div class="nm">'+esc(x.n||'প্লেয়ার')+'</div></div>'}
 return '<div class="vsx"><div class="rays"></div><div class="fl"></div><div class="row2">'+sd(p[0],'l')+'<div class="vs">VS</div>'+sd(p[1],'r')+'</div><div class="tt">'+esc(l.title||'লাইভ ম্যাচ')+'</div><div class="go">LIVE শুরু হচ্ছে…</div></div>'}
window.lvWatch=function(id,skip,pv){var l=find(id);if(!l)return;clearTimeout(timer);cur=id;playing=false;
 ov.innerHTML='<div class="drs"><div class="lvwh"><span class="lvh" style="margin:0"><span class="lvd"></span><b>LIVE</b><span class="lvt">'+esc(l.title||'')+'</span></span><button class="btn g" onclick="lvClose()">✕</button></div><div id="lvstage"></div><div id="lvchips"></div></div>';ov.classList.add('o');
 var stg=document.getElementById('lvstage'),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(skip||rm){lvPlay(pv);return}
 stg.innerHTML=intro(l)+'<div class="row" style="justify-content:center"><button class="btn g" onclick="lvPlay('+(pv?'true':'')+')">⏭ স্কিপ</button></div>';
 timer=setTimeout(function(){lvPlay(pv)},3900)};
window.lvPlay=function(pv){clearTimeout(timer);var l=find(cur),stg=document.getElementById('lvstage');if(!l||!stg)return;var e=embed(l.url);
 if(pv){stg.innerHTML=bar(l)+'<div class="lvst">👁 এটা প্রিভিউ ছিল। লাইভ চালু করলে এরপর ভিডিও দেখাবে।</div>';playing=false;return}
 if(!isOn(l)){stg.innerHTML='<div class="lvst">⚪ এই লাইভ এখন চালু নেই</div>';playing=false;return}
 playing=true;stg.innerHTML='<div class="lvf"><iframe src="'+esc(e.src)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="লাইভ ম্যাচ"></iframe></div><div id="lvsc2">'+bar(l)+'</div><a class="lvo" href="'+esc(e.open)+'" target="_blank" rel="noopener">▶ ভিডিও না চললে এখানে চাপুন</a>';lvChips()};
function lvChips(){var c=document.getElementById('lvchips');if(!c)return;var o=LS().filter(function(x){return isOn(x)&&x.id!==cur});c.innerHTML=o.length?'<div class="lvchips"><b>অন্য লাইভ:</b>'+o.map(function(x){var p=pl(x);return '<button class="lvchip" onclick="lvWatch(\''+x.id+'\')">🔴 '+esc((p[0].n||'?')+' vs '+(p[1].n||'?'))+'</button>'}).join('')+'</div>':''}
function lvRefresh(){if(!cur||!playing)return;var l=find(cur);if(!l||!isOn(l)){var s=document.getElementById('lvstage');if(s)s.innerHTML='<div class="lvst">⚪ এই লাইভ শেষ হয়েছে</div>';playing=false;return}var b=document.getElementById('lvsc2');if(b)b.innerHTML=bar(l);lvChips()}
function lvUpdate(){var ons=LS().filter(isOn);fab.hidden=!(pg==='home'&&S.cfg.fab!==false);fab.className='lvfab'+(ons.length?'':' off');fab.innerHTML=ons.length?'<span><i></i>LIVE'+(ons.length>1?'<small>×'+ons.length+'</small>':'')+'</span>':'<span>📺<small>লাইভ</small></span>';
 if(pg!=='home'){box.innerHTML='';return}
 if(ons.length)box.innerHTML='<div class="lvsec"><div class="lvh"><span class="lvd"></span><b>LIVE</b><span class="lvt">এখন লাইভ চলছে ('+ons.length+')</span></div>'+ons.map(card).join('')+'</div>';
 else if(S.cfg.lnext)box.innerHTML='<div class="lvn"><b>📅 পরবর্তী লাইভ</b><p>'+esc(S.cfg.lnext)+'</p></div>';
 else box.innerHTML='';
 lvRefresh()}
window.lvSet=function(i,k,v){LS()[i][k]=v;mk()};
window.lvName=function(i,s,v){var l=LS()[i];(l[s]||(l[s]={}))['n']=v;mk()};
window.lvPick=function(i,s,id){var l=LS()[i],m=S.members.filter(function(x){return x.id===id})[0],p=l[s]||(l[s]={n:'',ph:'',pid:''});if(m){p.n=m.n;p.ph=m.ph||'';p.pid=m.id}else p.pid='';mk()};
window.lvUp=async function(el,i,s){var f=el.files[0];if(!f)return;try{var u=await ghImg(f);var l=LS()[i];(l[s]||(l[s]={})).ph=u;mk()}catch(e){say('আপলোড হয়নি: '+e.message)}};
window.lvRm=function(i,s){LS()[i][s].ph='';mk()};
window.lvAdd=function(){LS().push({id:'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),on:false,url:'',title:'',m:'',a:{n:'',ph:'',pid:''},b:{n:'',ph:'',pid:''}});mk()};
window.lvDel=function(i){ask('এই লাইভটা মুছবেন?',function(){LS().splice(i,1);mk()})};
window.lvGo=function(i,on){var l=LS()[i];if(on&&!embed(l.url))return say('আগে সঠিক লাইভ লিংক দিন');l.on=on;mk();pub()};
window.lvAllOff=function(){LS().forEach(function(l){l.on=false});mk();pub()};
window.lvPrev=function(i){var l=LS()[i];if(l)lvWatch(l.id,false,true)};
window.lvGoAdmin=function(){nav('admin');setTimeout(function(){var e=document.getElementById('livesec');if(e)e.scrollIntoView({behavior:'smooth'})},80)};
function matchOpts(sel){var o='<option value="">— স্কোর দেখাবে না —</option>';
 S.m.forEach(function(x,i){var v='g:'+i;o+='<option value="'+v+'"'+(sel===v?' selected':'')+'>গ্রুপ '+esc(x.g)+': '+esc(nm(x.a))+' vs '+esc(nm(x.b))+'</option>'});
 rounds().forEach(function(r){r.ms.forEach(function(m){var v='k:'+m.k;o+='<option value="'+v+'"'+(sel===v?' selected':'')+'>'+esc(r.name)+': '+esc(tn(m.t[0]))+' vs '+esc(tn(m.t[1]))+'</option>'})});return o}
function memberOpts(sel){return '<option value="">— নিজে নাম লিখব —</option>'+S.members.map(function(m){return '<option value="'+esc(m.id)+'"'+(m.id===sel?' selected':'')+'>'+esc(m.n)+'</option>'}).join('')}
function pAdmin(l,i,s,label){var p=l[s]||(l[s]={n:'',ph:'',pid:''});return '<div class="lvp2"><b>'+label+'</b><label>প্লেয়ার বাছুন (ঐচ্ছিক)</label><select onchange="lvPick('+i+',\''+s+'\',this.value)">'+memberOpts(p.pid)+'</select><label>নাম</label><input value="'+esc(p.n||'')+'" onchange="lvName('+i+',\''+s+'\',this.value)"><label>ছবি</label>'+(isImg(p.ph)?'<img class="lvth" src="'+esc(p.ph)+'" alt="">':'')+'<input type="file" accept="image/*" onchange="lvUp(this,'+i+',\''+s+'\')" aria-label="ছবি">'+(isImg(p.ph)?'<div class="row"><button class="btn g" onclick="lvRm('+i+',\''+s+'\')">🗑️ ছবি মুছুন</button></div>':'')+'</div>'}
function liveCard(l,i){var e=embed(l.url),on=isOn(l),chk=l.url?(e?'<p class="hint">✅ '+e.n+' লিংক ঠিক আছে</p>':'<p class="hint">❌ লিংক চেনা যাচ্ছে না (https:// দিয়ে শুরু, YouTube/Facebook/Twitch)</p>'):'';
 return '<div class="card" style="border:2px solid '+(on?'#ff3b3b':'var(--ln)')+'"><b>লাইভ #'+(i+1)+'</b> <span class="lvst'+(on?' on':'')+'">'+(on?'🔴 চলছে':'⚪ বন্ধ')+'</span>'
 +'<div class="row"><button class="btn" onclick="lvGo('+i+',true)">▶ চালু ও প্রকাশ</button><button class="btn g" onclick="lvGo('+i+',false)">⏹ বন্ধ ও প্রকাশ</button><button class="btn g" onclick="lvPrev('+i+')">👁 VS প্রিভিউ</button></div>'
 +'<label>শিরোনাম</label><input value="'+esc(l.title)+'" onchange="lvSet('+i+',\'title\',this.value)">'
 +'<label>লাইভ লিংক (YouTube, Facebook বা Twitch)</label><input value="'+esc(l.url)+'" placeholder="https://www.youtube.com/live/..." onchange="lvSet('+i+',\'url\',this.value)">'+chk
 +pAdmin(l,i,'a','প্লেয়ার ১')+pAdmin(l,i,'b','প্লেয়ার ২')
 +'<label>কোন ম্যাচের স্কোর দেখাবে (ঐচ্ছিক)</label><select onchange="lvSet('+i+',\'m\',this.value)">'+matchOpts(l.m)+'</select>'
 +'<div class="row"><button class="btn g" onclick="lvDel('+i+')">🗑️ এই লাইভ মুছুন</button></div></div>'}
function adminSec(){var a=LS(),n=a.filter(isOn).length;
 return '<h2 id="livesec">🔴 লাইভ ম্যানেজমেন্ট</h2><div class="card"><div class="lvst'+(n?' on':'')+'">'+(n?'🔴 এখন '+n+'টি লাইভ চলছে':'⚪ এখন কোনো লাইভ নেই')+'</div>'
 +'<div class="row"><button class="btn" onclick="lvAdd()">+ নতুন লাইভ যোগ করুন</button><button class="btn g" onclick="lvAllOff()">⏹ সব লাইভ বন্ধ ও প্রকাশ</button></div>'
 +'<label>পরবর্তী লাইভের নোট (কোনো লাইভ না থাকলে দেখাবে)</label><input value="'+esc(S.cfg.lnext||'')+'" onchange="setC(\'lnext\',this.value)">'
 +'<label><input type="checkbox" style="width:auto" '+(S.cfg.fab!==false?'checked':'')+' onchange="setC(\'fab\',this.checked)"> ভাসমান লাইভ বাটন দেখাও</label>'
 +'<p class="hint">একসাথে যত ইচ্ছা লাইভ যোগ করা যায়। প্রতিটার জন্য আলাদা লিংক, শিরোনাম ও দুই প্লেয়ারের নাম-ছবি দাও। প্লেয়াররা "লাইভ দেখুন" চাপলে আগে VS অ্যানিমেশন, তারপর ভিডিও দেখবে।</p></div>'+a.map(liveCard).join('')}
var MK='<h2>🖼️ স্লাইড ব্যানার</h2>',_ad=window.adminPg;
window.adminPg=function(){var h=_ad(),s=adminSec();return h.indexOf(MK)>=0?h.replace(MK,s+MK):s+h};
var _r=window.render;
window.render=function(){_r();lvUpdate();if(isAdmin){var mn=document.getElementById('mn');if(mn)mn.insertAdjacentHTML('afterbegin','<button onclick="lvGoAdmin()">🔴 লাইভ ম্যানেজ</button>')}};
if(typeof render==='function')render();
})();
