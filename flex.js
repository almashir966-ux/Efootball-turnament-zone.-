/* flex.js : যত জন ইচ্ছা প্লেয়ার + ৩য় স্থান ম্যাচ ও কার্ড + কার্ডের ফল্ট ঠিক + অনুমোদনে WhatsApp কনফার্মেশন */
(function(){
var F='"Hind Siliguri",sans-serif',BRZ='#cd7f32',LET=['A','B','C','D','E','F','G','H'];
function rrect(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)}
function fit(x,t,max,size,wt){var s=size;x.font=wt+' '+s+'px '+F;while(x.measureText(t).width>max&&s>12){s-=1;x.font=wt+' '+s+'px '+F}}
function tn(t){return t.id?nm(t.id):t.l}
function tc(){var s=0;L.forEach(function(g){s+=(S.groups[g]||[]).length});return s||S.cfg.groups*S.cfg.per}
function autoG(n){return n<=8?2:n<=16?4:8}
function split(n,G){var b=Math.floor(n/G),r=n%G,o=[];for(var i=0;i<G;i++)o.push(b+(i<r?1:0));return o}
function fxApply(){if(S.m.length)return;var c=S.cfg,N=+c.cap||S.members.filter(function(m){return m.sel}).length;if(N<4)return;var G=c.dg||autoG(N);c.groups=G;L=LET.slice(0,G);S.groups={};L.forEach(function(g){S.groups[g]=[]});c.gs=split(N,G);c.per=Math.max.apply(null,c.gs);
 if(c.slides&&c.slides[0])c.slides[0]=Object.assign({},c.slides[0],{s:'এন্ট্রি ফি '+c.fee+' · '+N+' জন · '+G+' গ্রুপ'});if(L.indexOf(grp)<0)grp='A'}
window.fxCap=function(v){v=Math.min(42,Math.max(0,+v||0));S.cfg.cap=v;fxApply();mk()};
window.fxDG=function(v){S.cfg.dg=v?+v:null;fxApply();mk()};
function capOpts(){var o='',cur=+S.cfg.cap||16;for(var i=4;i<=42;i++)o+='<option value="'+i+'"'+(i===cur?' selected':'')+'>'+i+' জন</option>';return o}
var st=document.createElement('style');st.textContent='.rgs{text-align:left;margin:10px 0;padding-left:20px}.rgs li{margin:6px 0;color:var(--mu)}.rgs li.dn{color:#22c55e;font-weight:700}';document.head.appendChild(st);
/* ---------- যত জন ইচ্ছা প্লেয়ার ---------- */
window.selAll=function(v){var cap=+S.cfg.cap||0;S.members.forEach(function(m,i){m.sel=v&&(!cap||i<cap)});mk()};
window.draw=function(){var a=S.members.filter(function(m){return m.sel}).map(function(m){return m.id}),G=S.cfg.dg||(+S.cfg.cap?autoG(+S.cfg.cap):autoG(a.length));
 var cap=+S.cfg.cap||0;if(cap&&a.length>cap)return say('সীমা '+cap+' জন, কিন্তু '+a.length+' জন নির্বাচিত। সীমা বাড়ান বা প্লেয়ার কমান');
 if(a.length<2*G)return say('গ্রুপ সংখ্যা '+G+' হলে কমপক্ষে '+(2*G)+' জন প্লেয়ার নির্বাচন করুন');
 var go=function(){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}
  var c=S.cfg;c.groups=G;L=LET.slice(0,G);S.groups={};L.forEach(function(g){S.groups[g]=[]});S.m=[];S.ko={};
  a.forEach(function(id,i){S.groups[L[i%G]].push(id)});
  c.per=Math.max.apply(null,L.map(function(g){return S.groups[g].length}));c.gs=L.map(function(g){return S.groups[g].length});
  L.forEach(function(g){var t=S.groups[g];for(var i=0;i<t.length;i++)for(var j=i+1;j<t.length;j++)S.m.push({g:g,a:t[i],b:t[j],sa:null,sb:null})});
  if(c.slides&&c.slides[0])c.slides[0]=Object.assign({},c.slides[0],{s:'এন্ট্রি ফি '+c.fee+' · '+a.length+' জন · '+G+' গ্রুপ'});
  grp='A';dirty=true;playDraw()};
 S.m.length?ask('আগের ড্র ও ফলাফল মুছে যাবে। আবার ড্র করবেন?',go):go()};
window.newT=function(){ask('নতুন টুর্নামেন্ট তৈরি করলে বর্তমান প্লেয়ার, গ্রুপ ও ফলাফল মুছে যাবে। চালিয়ে যাবেন?',function(){var R=rounds(),f=R[R.length-1].ms[0],cw=f.w!=null?nm(f.t[f.w].id):null;
 if(S.m.length)(S.hist=S.hist||[]).unshift({t:S.cfg.title,c:cw});
 var c=S.cfg;c.title=$('#tn').value.trim()||c.title;c.fee=$('#tf').value.trim()||c.fee;c.dg=null;var cp=$('#tcap');c.cap=Math.min(42,Math.max(4,cp?(+cp.value||16):16));
 S.members=[];S.groups={};S.m=[];S.ko={};grp='A';
 if(c.slides&&c.slides[0])c.slides[0]=Object.assign({},c.slides[0],{t:c.title});fxApply();mk()})};
window.drawPg=function(){var sel=S.members.filter(function(m){return m.sel}),n=sel.length,cap=+S.cfg.cap||0,G=S.cfg.dg||autoG(n),ST={2:'সেমি ফাইনাল',4:'কোয়ার্টার ফাইনাল',8:'রাউন্ড ১৬'};
 var list=S.members.map(function(m){return '<div class="mi sel'+(m.sel?' on':'')+'" onclick="tog(\''+m.id+'\')" onkeydown="if(event.key===\'Enter\')tog(\''+m.id+'\')" role="checkbox" aria-checked="'+!!m.sel+'" tabindex="0">'+av(m.n,m.ph,'lg')+'<div><b>'+esc(m.n)+'</b><br><small>🎮 '+esc(m.gid||'-')+'</small></div><span class="ck">'+(m.sel?'✓':'')+'</span><button class="x" onclick="event.stopPropagation();delM(\''+m.id+'\')" aria-label="মুছুন">✕</button></div>'}).join('')||'<p class="q">কোনো এন্ট্রি নেই। এডমিন পেজ থেকে প্লেয়ার যোগ করুন।</p>';
 var res=L.map(function(g){return '<div class="card"><b class="gt">গ্রুপ '+g+'</b>'+((S.groups[g]||[]).map(function(id){return '<div class="mi" style="margin-top:6px">'+av(nm(id),mm(id).ph)+'<b>'+esc(nm(id))+'</b></div>'}).join('')||'<p class="q">ড্র বাকি</p>')+'</div>'}).join('');
 return '<h2>🎲 ড্র</h2><div class="card"><p>নির্বাচিত প্লেয়ার: <b>'+n+'</b>'+(cap?' / সীমা '+cap:'')+' · এন্ট্রি '+S.members.length+'</p>'
  +'<label>কত জনের টুর্নামেন্ট (৪ থেকে ৪২)</label><input type="number" min="4" max="42" value="'+(cap||'')+'" onchange="fxCap(this.value)">'
  +'<label>গ্রুপ সংখ্যা (নকআউট কোথা থেকে শুরু হবে)</label><select onchange="fxDG(this.value)"><option value="">অটো — প্রস্তাবিত '+autoG(n)+' গ্রুপ</option>'+[2,4,8].map(function(g){return '<option value="'+g+'"'+(S.cfg.dg===g?' selected':'')+'>'+g+' গ্রুপ → '+ST[g]+' থেকে'+(n?' ('+split(n,g).join(', ')+' জন)':'')+'</option>'}).join('')+'</select>'
  +'<label><input type="checkbox" style="width:auto" '+(S.cfg.third?'checked':'')+' onchange="setC(\'third\',this.checked)"> ৩য় স্থান নির্ধারণী ম্যাচ রাখো</label>'
  +'<label><input type="checkbox" style="width:auto" '+(S.cfg.capClose?'checked':'')+' onchange="setC(\'capClose\',this.checked)"> সিট পূর্ণ হলে রেজিস্ট্রেশন বন্ধ</label>'
  +'<div class="row"><button class="btn g" onclick="selAll(true)">সব নির্বাচন</button><button class="btn g" onclick="selAll(false)">বাতিল</button><button class="btn" onclick="draw()">🎲 ড্র শুরু করুন</button></div><p class="hint">যত জন ইচ্ছা প্লেয়ার টিক দিন (কমপক্ষে '+(2*G)+' জন)। ১৬ জন পর্যন্ত রাউন্ড ১৬ লাগে না (৪ গ্রুপ → কোয়ার্টার থেকে)। ১৬ জনের বেশি হলে ৮ গ্রুপ বাছলে রাউন্ড ১৬ থেকে নকআউট শুরু। প্রতি গ্রুপ থেকে সেরা ২ জন যায়: গ্রুপ বিজয়ী বনাম বিজয়ী, রানার-আপ বনাম রানার-আপ।</p></div><h2>এন্ট্রি করা প্লেয়ার</h2><div class="ml">'+list+'</div><h2>ড্রের ফল</h2>'+res};
var _gt=window.grpTable;
window.grpTable=function(g){var old=S.cfg.per,n=(S.groups[g]||[]).length||((S.cfg.gs||[])[L.indexOf(g)])||0;if(n>0)S.cfg.per=n;try{return _gt(g)}finally{S.cfg.per=old}};
var _ad=window.adminPg;
window.adminPg=function(){return _ad().replace(/<label>মোট দল<\/label><select id="tg">[\s\S]*?<\/select>/,function(){return '<label>কত জনের টুর্নামেন্ট (৪ থেকে ৪২)</label><select id="tcap">'+capOpts()+'</select><p class="hint">৪–৮ জন → ২ গ্রুপ (সেমি ফাইনাল থেকে) · ৯–১৬ জন → ৪ গ্রুপ (কোয়ার্টার থেকে) · ১৭–৪২ জন → ৮ গ্রুপ (রাউন্ড ১৬ থেকে)। হোম পেজের চার্ট এই সংখ্যা অনুযায়ী নিজে সাজবে। ড্র পেজে গ্রুপ সংখ্যা বদলানো যায়।</p>'})};
/* ---------- ৩য় স্থান ম্যাচ ---------- */
var _rd=window.rounds;
window.rounds=function(){var R=_rd();if(S.cfg.third&&R.length>=2){var t=R[R.length-2].ms.map(function(m){return m.w!=null?m.t[1-m.w]:{id:null,l:'পরাজিত'}});
 if(t.length===2){var res=S.ko.third||{},w=null;if(t[0].id&&t[1].id&&res.sa!=null&&res.sb!=null){w=res.sa>res.sb?0:res.sb>res.sa?1:(res.pa>res.pb?0:res.pb>res.pa?1:null)}R.third={k:'third',t:t,res:res,w:w}}}return R};
var _b=window.bracket;
window.bracket=function(e){var h=_b(e),R=rounds();if(!R.third)return h;var M='<div class="vr"><h3>চ্যাম্পিয়ন</h3>';
 return h.replace(M,'<div class="vr"><h3>৩য় স্থান নির্ধারণী</h3><div class="vg one">'+bcard(R.third,e)+'</div></div>'+M)};
var _rc=window.regCard;
window.regCard=function(){var h=_rc(),c=+S.cfg.cap||0;if(!c||!S.cfg.reg||!S.cfg.reg.open)return h;var j=S.members.length,B='<div class="row" style="justify-content:center"><button class="btn flo" onclick="openReg()">📝 রেজিস্ট্রেশন করুন</button></div>';
 if(S.cfg.capClose&&j>=c)return h.replace(B,'<p style="color:var(--bad);font-weight:700;text-align:center">সিট পূর্ণ ('+j+'/'+c+'), রেজিস্ট্রেশন বন্ধ</p>');
 return h.replace(B,'<p class="hint" style="text-align:center">সিট: <b>'+j+'/'+c+'</b>'+(j>=c?' · পূর্ণ':'')+'</p>'+B)};
/* ---------- ফটোকার্ড ---------- */
function diamond(x,a,b,s,c){x.fillStyle=c;x.beginPath();x.moveTo(a,b-s);x.lineTo(a+s,b);x.lineTo(a,b+s);x.lineTo(a-s,b);x.closePath();x.fill()}
function bgB(x,W,H){x.fillStyle='#120a04';x.fillRect(0,0,W,H);var g=x.createRadialGradient(W/2,H*.42,10,W/2,H*.42,W*.85);g.addColorStop(0,BRZ+'55');g.addColorStop(1,'#120a0400');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle=BRZ+'22';x.lineWidth=12;for(var i=-H;i<W;i+=46){x.beginPath();x.moveTo(i,0);x.lineTo(i+H,H);x.stroke()}
 x.strokeStyle=BRZ;x.lineWidth=5;x.strokeRect(30,30,W-60,H-60);x.strokeStyle=BRZ+'77';x.lineWidth=2;x.strokeRect(46,46,W-92,H-92);[[30,30],[W-30,30],[30,H-30],[W-30,H-30]].forEach(function(p){diamond(x,p[0],p[1],14,BRZ)})}
function mcard(x,o){var W=720,H=900,K=o.K;x.textAlign='center';x.fillStyle='#fff';x.font='800 40px '+F;x.fillText('EFOOTBALL',W/2,110);
 x.fillStyle=K;fit(x,'TOURNAMENT ZONE  ·  '+S.cfg.title.toUpperCase(),620,22,'700');x.fillText('TOURNAMENT ZONE  ·  '+S.cfg.title.toUpperCase(),W/2,150);
 x.fillStyle='#fff';x.font='800 64px '+F;x.fillText(o.title,W/2,250);
 x.fillStyle=K;rrect(x,W/2-160,274,320,42,o.sq?6:21);x.fill();x.fillStyle='#0b1a05';fit(x,o.pill,290,24,'800');x.fillText(o.pill,W/2,305);
 circ(x,o.ims[0],o.a?ini(o.a):'?',170,470,100,K);circ(x,o.ims[1],o.b?ini(o.b):'?',550,470,100,K);
 x.fillStyle='#fff';x.font='800 '+(o.fin?80:60)+'px '+F;x.fillText(o.score,W/2,495);
 if(o.pen){x.fillStyle=K;x.font='700 24px '+F;x.fillText(o.pen,W/2,540)}
 x.fillStyle=K;fit(x,o.a||'TBD',250,32,'700');x.fillText(o.a||'TBD',170,640);fit(x,o.b||'TBD',250,32,'700');x.fillText(o.b||'TBD',550,640);
 if(o.w!=null){x.fillStyle='#fff';x.font='700 20px '+F;x.fillText('WINNER',o.w?550:170,672)}
 var dv=o.d,tv=o.t,iv=(o.id||'').trim()||'-',ds=dv?new Date(dv+'T00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}).toUpperCase():'TBA',ts='TBA';if(tv){var q=tv.split(':'),h=+q[0];ts=(h%12||12)+':'+q[1]+(h<12?' AM':' PM')}
 [['MATCH ID',iv],['DATE',ds],['TIME',ts]].forEach(function(z,k){var cx=150+k*210;x.strokeStyle=K;x.lineWidth=2;x.fillStyle='#ffffff10';
  if(o.D==='modern'||o.round){rrect(x,cx-95,705,190,100,22);x.fill();x.stroke()}else if(o.D==='sporty'){x.beginPath();x.moveTo(cx-80,705);x.lineTo(cx+95,705);x.lineTo(cx+80,805);x.lineTo(cx-95,805);x.closePath();x.fill();x.stroke()}else x.strokeRect(cx-95,705,190,100);
  x.fillStyle='#fff9';x.font='600 18px '+F;x.textAlign='center';x.fillText(z[0],cx,738);x.fillStyle='#fff';fit(x,z[1],170,26,'800');x.fillText(z[1],cx,780)});
 x.fillStyle='#fff9';x.font='600 20px '+F;x.fillText('ENTRY '+S.cfg.fee.toUpperCase()+' · '+tc()+' PLAYERS · '+S.cfg.groups+' GROUPS',W/2,H-55)}
function fxPill(){var cv=$('#cv');if(!cv)return;var x=cv.getContext('2d'),C=cardC,W=720,g=x.createLinearGradient(40,0,680,0);g.addColorStop(0,C);g.addColorStop(1,C);x.fillStyle=g;rrect(x,40,806,640,36,18);x.fill();x.fillStyle='#0b1a05';x.font='800 18px '+F;x.textAlign='center';x.fillText('ENTRY '+S.cfg.fee.toUpperCase()+'  ·  '+tc()+' PLAYERS  ·  '+S.cfg.groups+' GROUPS',W/2,830)}
async function fxCard(T){var tk=++ctk,cv=$('#cv');if(!cv)return;var x=cv.getContext('2d'),W=720,H=900,C=cardC,D=cardD;
 if(T==='m'){var m=S.m[+$('#cm').value];if(!m)return;var im=await Promise.all([ldI(mm(m.a).ph),ldI(mm(m.b).ph)]);if(tk!==ctk)return;bgD(x,W,H,C,D);var fin=m.sa!=null&&m.sb!=null;
  mcard(x,{K:C,D:D,sq:D==='classic'||D==='minimal',title:fin?'FULL TIME':'MATCH UPDATE',pill:'GROUP '+m.g,a:nm(m.a),b:nm(m.b),ims:im,score:fin?m.sa+' - '+m.sb:'VS',fin:fin,w:fin?(m.sa>m.sb?0:m.sb>m.sa?1:null):null,d:$('#cd').value,t:$('#ctm').value,id:$('#ci').value});return}
 var R=rounds(),th=R.third;bgB(x,W,H);x.textAlign='center';
 if(!th){x.fillStyle=BRZ;x.font='800 40px '+F;x.fillText('EFOOTBALL',W/2,110);x.fillStyle='#fff';x.font='700 26px '+F;x.fillText('৩য় স্থান ম্যাচ চালু নেই',W/2,420);x.fillStyle='#fff9';x.font='600 20px '+F;x.fillText('ড্র পেজে "৩য় স্থান নির্ধারণী ম্যাচ রাখো" টিক দিন',W/2,460);return}
 var a=th.t[0],b=th.t[1],res=th.res||{},fin=!!(a.id&&b.id&&res.sa!=null&&res.sb!=null);
 if(T==='p3'){var im2=await Promise.all([ldI(a.id?mm(a.id).ph:null),ldI(b.id?mm(b.id).ph:null)]);if(tk!==ctk)return;bgB(x,W,H);
  mcard(x,{K:BRZ,D:'modern',round:true,title:fin?'FULL TIME':'MATCH UPDATE',pill:'THIRD PLACE MATCH',a:a.id?nm(a.id):'TBD',b:b.id?nm(b.id):'TBD',ims:im2,score:fin?res.sa+' - '+res.sb:'VS',fin:fin,pen:fin&&res.sa===res.sb&&res.pa!=null?'PEN '+res.pa+' - '+res.pb:'',w:th.w,d:$('#cd').value,t:$('#ctm').value,id:$('#ci').value});return}
 var wid=th.w!=null?th.t[th.w].id:null,lid=th.w!=null?th.t[1-th.w].id:null,im3=await ldI(wid?mm(wid).ph:null);if(tk!==ctk)return;bgB(x,W,H);
 x.font='100px sans-serif';x.fillStyle='#fff';x.fillText('🥉',W/2,262);x.fillStyle=BRZ;x.font='800 72px '+F;x.fillText('THIRD PLACE',W/2,375);
 x.strokeStyle=BRZ;x.lineWidth=7;x.beginPath();x.arc(360,545,120,0,7);x.stroke();circ(x,im3,wid?ini(nm(wid)):'?',360,545,108,BRZ);
 x.fillStyle='#fff';var nv=wid?nm(wid):'TBD';fit(x,nv,560,52,'800');x.fillText(nv,W/2,728);
 x.fillStyle='#fff9';x.font='600 22px '+F;x.fillText(wid?'CONGRATULATIONS · '+S.cfg.title.toUpperCase():'৩য় স্থান ম্যাচ শেষ হলে নাম আসবে',W/2,772);
 if(wid&&fin){x.fillStyle=BRZ;x.font='700 22px '+F;x.fillText('THIRD PLACE MATCH  '+nm(a.id)+'  '+res.sa+' - '+res.sb+'  '+nm(b.id),W/2,808)}
 x.fillStyle='#fff9';x.font='600 20px '+F;x.fillText('ENTRY '+S.cfg.fee.toUpperCase()+' · '+tc()+' PLAYERS · '+S.cfg.groups+' GROUPS',W/2,H-42)}
var _dc=window.drawCard;
window.drawCard=async function(){var T=($('#ct')||{}).value;
 if(T==='m'||T==='p3'||T==='b')return fxCard(T);
 if(T==='t'||T==='q'){var g=$('#cg').value,old=S.cfg.per,n=(S.groups[g]||[]).length||((S.cfg.gs||[])[L.indexOf(g)])||0;if(n>0)S.cfg.per=n;try{await _dc()}finally{S.cfg.per=old}fxPill();return}
 return _dc()};
var _st=window.studio;
window.studio=function(){return _st().replace(/(<select id="ct"[^>]*>[\s\S]*?)(<\/select>)/,'$1<option value="p3">৩য় স্থান ম্যাচ</option><option value="b">৩য় স্থান বিজয়ী (ব্রোঞ্জ)</option>$2')};
function fxSync(){var ct=$('#ct');if(!ct)return;var T=ct.value,g=(T==='p3'||T==='b');
 if(g){[$('#cg'),$('#cm')].forEach(function(e){if(e){e.style.display='none';if(e.previousElementSibling)e.previousElementSibling.style.display='none'}});[$('#kbox'),$('#fbox')].forEach(function(e){if(e)e.style.display='none'});
  var th=rounds().third,q=(th&&th.res)||{};if(T==='p3'){$('#cd').value=q.d||'';$('#ctm').value=q.t||''}}}
/* ---------- রেজিস্ট্রেশন ও কনফার্মেশন ---------- */
var QK='rqp';
function qph(){try{return JSON.parse(localStorage.getItem(QK)||'{}')}catch(e){return {}}}
function qsave(o){try{localStorage.setItem(QK,JSON.stringify(o))}catch(e){}}
function wnum(p){p=(p||'').replace(/\D/g,'');if(!p)return '';if(p.indexOf('880')===0)return p;if(p.indexOf('0')===0)return '88'+p;return '88'+p}
window.addReq=function(){var t=($('#pm').value||'').split('\n'),g=function(k){var l=t.filter(function(x){return x.trim().indexOf(k+':')===0})[0];return l?l.slice(l.indexOf(':')+1).trim():''},n=g('নাম');if(!n)return say('মেসেজে নাম পাওয়া যায়নি');
 var id='q'+Date.now().toString(36),ph=g('মোবাইল');S.reqs.push({id:id,n:n,gid:g('গেম আইডি'),pm:g('পেমেন্ট').split('(')[0].trim()});if(ph){var o=qph();o[id]=ph;qsave(o)}mk()};
window.rqPh=function(i,v){var r=S.reqs[i];if(!r)return;if(!r.id)r.id='q'+Date.now().toString(36)+i;var o=qph();o[r.id]=v;qsave(o);mk()};
window.reqSec=function(){var o=qph();
 return '<h2>📥 রেজিস্ট্রেশন আবেদন ('+S.reqs.length+')</h2><div class="card"><label>প্লেয়ারের পাঠানো WhatsApp মেসেজ পেস্ট করুন</label><textarea id="pm" rows="5"></textarea><div class="row"><button class="btn" onclick="addReq()">+ আবেদন যোগ</button></div><p class="hint">পেমেন্ট যাচাই করে "এন্ট্রি দিন ও কনফার্ম" চাপুন, তখন প্লেয়ারের WhatsApp-এ কনফার্মেশন পাঠানোর বাটন আসবে। প্লেয়ারের নম্বর শুধু এই ফোনে থাকে, সাইটে সেভ হয় না।</p></div>'
 +S.reqs.map(function(r,i){return '<div class="card"><b>'+esc(r.n)+'</b><br><small>🎮 '+esc(r.gid||'-')+' · '+esc(r.pm||'-')+'</small><label>প্লেয়ারের WhatsApp নম্বর</label><input value="'+esc(o[r.id]||'')+'" placeholder="01XXXXXXXXX" onchange="rqPh('+i+',this.value)"><div class="row"><button class="btn" onclick="okReq2('+i+')">✅ এন্ট্রি দিন ও কনফার্ম</button><button class="btn g" onclick="noReq2('+i+')">✕ বাতিল</button></div></div>'}).join('')};
function waDialog(ph,t,lbl,n){var d=$('#dg');
 d.innerHTML='<div class="dgc"><p>'+(ph?'<b>'+esc(n)+'</b>-কে WhatsApp-এ পাঠান। বাটনে চাপলে মেসেজ তৈরি থাকবে, আপনাকে শুধু "Send" চাপতে হবে।':'প্লেয়ারের নম্বর পাওয়া যায়নি। নম্বর যোগ করে আবার চেষ্টা করুন অথবা হাতে মেসেজ করুন।')+'</p><div class="row">'+(ph?'<a class="btn" href="https://wa.me/'+ph+'?text='+encodeURIComponent(t)+'" target="_blank" rel="noopener" onclick="dgx()">💬 '+lbl+'</a>':'')+'<button class="btn g" onclick="dgx()">বন্ধ</button></div></div>';d.classList.add('o')}
window.okReq2=function(i){var r=S.reqs.splice(i,1)[0],o=qph(),ph=wnum(o[r.id]);if(r.id){delete o[r.id];qsave(o)}
 S.members.push({id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:r.n,gid:r.gid,ph:'',paid:r.pm||'ফি জমা'});mk();
 var u=location.href.split('#')[0].split('?')[0];
 waDialog(ph,'✅ রেজিস্ট্রেশন নিশ্চিত!\n\nটুর্নামেন্ট: '+((S.cfg.reg&&S.cfg.reg.name)||S.cfg.title)+'\nপ্লেয়ার: '+r.n+'\nগেম আইডি: '+(r.gid||'-')+'\n\nআপনার পেমেন্ট যাচাই হয়েছে এবং আপনাকে টুর্নামেন্টে যুক্ত করা হয়েছে। ড্র, ম্যাচের সময় ও ফলাফল সাইটে পাবেন: '+u+'\n\nশুভকামনা! 🏆','কনফার্মেশন পাঠান',r.n)};
window.noReq2=function(i){var r=S.reqs.splice(i,1)[0],o=qph(),ph=wnum(o[r.id]);if(r.id){delete o[r.id];qsave(o)}mk();
 waDialog(ph,'❌ দুঃখিত '+r.n+', আপনার রেজিস্ট্রেশন এখনো নিশ্চিত করা যায়নি (পেমেন্ট যাচাই হয়নি)। সঠিক TrxID ও স্ক্রিনশটসহ আবার যোগাযোগ করুন।','জানিয়ে দিন',r.n)};
var _or=window.openReg;
window.openReg=function(){_or();var p=$('#rp');if(p&&p.previousElementSibling)p.previousElementSibling.textContent='আপনার WhatsApp নম্বর (এখানে কনফার্মেশন যাবে)'};
var _sr=window.subReg;
window.subReg=function(){var p=$('#rp');if(p&&!(p.value||'').trim())return say('আপনার WhatsApp নম্বর দিন, অনুমোদন হলে ওই নম্বরে কনফার্মেশন যাবে');return _sr()};
window.regOK=function(w){dgx();var d=$('#rg');d.className='dgb o';
 d.innerHTML='<div class="drs okc flo" style="--gl:#22c55e"><div class="tick2">✅</div><h2>রেজিস্ট্রেশন ফর্ম জমা হয়েছে!</h2><ol class="rgs"><li class="dn">✔ আপনার ফর্ম ও পেমেন্টের তথ্য জমা হয়েছে</li><li>এডমিন আপনার পেমেন্ট যাচাই করবেন</li><li>অনুমোদন হলে আপনার <b>WhatsApp নম্বরে কনফার্মেশন মেসেজ</b> যাবে</li><li>ড্র ও ম্যাচের আপডেট এই সাইটে দেখুন</li></ol><p style="color:var(--mu);font-size:13px">পেমেন্টের স্ক্রিনশট এডমিনকে পাঠাতে ভুলবেন না।'+(typeof w==='string'&&w?' এডমিনের WhatsApp: '+esc(w):'')+'</p><div class="row" style="justify-content:center"><button class="btn" onclick="rgx()">ঠিক আছে</button></div></div>'};
var _r=window.render;
window.render=function(){_r();var ct=$('#ct');if(ct&&!ct._fx){ct._fx=1;var o=ct.onchange;ct.onchange=function(){if(o)o.call(this);fxSync();drawCard()}}fxSync()};
if(typeof render==='function')render();
})();
