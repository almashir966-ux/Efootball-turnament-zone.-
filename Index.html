<!DOCTYPE html>
<html lang="bn"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Efootball Tournament Zone</title>
<style>
:root{--bg:#f1f6ee;--card:#fff;--tx:#10200f;--mu:#5b7358;--pr:#278a0c;--bd:#cfe0c9;--ac:#e2efdc;--on:#fff;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#07140a;--card:#10241a;--tx:#e8f5e4;--mu:#8fae8b;--pr:#9cff2e;--bd:#24452e;--ac:#1c3a28;--on:#07140a}}
:root[data-theme="dark"]{--bg:#07140a;--card:#10241a;--tx:#e8f5e4;--mu:#8fae8b;--pr:#9cff2e;--bd:#24452e;--ac:#1c3a28;--on:#07140a}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font-family:system-ui,"Noto Sans Bengali",sans-serif}
header{position:sticky;top:0;z-index:5;background:var(--card);display:flex;align-items:center;gap:14px;padding:12px 16px;box-shadow:0 2px 10px #0003}
.logo{font-weight:800;font-size:19px}.logo b{color:var(--pr);font-size:28px;font-style:italic}.logo small{color:var(--pr);letter-spacing:3px;font-size:12px}
button{font:inherit;cursor:pointer}#burger{background:none;border:0;color:var(--tx);font-size:28px}
#menu{display:none;position:fixed;top:64px;left:14px;z-index:9;background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:8px;min-width:240px;box-shadow:0 8px 30px #0005}
#menu button{display:block;width:100%;text-align:left;background:none;border:0;color:var(--tx);padding:13px;font-size:16px}
main{padding:16px;max-width:640px;margin:auto}
.card{background:var(--card);border:1px solid var(--bd);border-radius:20px;padding:16px;margin-bottom:14px}
h2{color:var(--pr);font-size:19px;margin:16px 0 8px}h3{margin:0 0 10px}
.stats{display:flex;gap:8px}.stats div{flex:1;border:2px solid var(--pr);border-radius:14px;text-align:center;padding:10px 4px;font-size:11px;font-weight:700}.stats b{display:block;font-size:20px;margin-top:4px}
.tabs{display:flex;gap:10px;overflow-x:auto;padding:4px 0 12px}.tabs button{flex:none;min-width:48px;height:48px;border-radius:24px;border:2px solid var(--bd);background:var(--card);color:var(--tx);font-weight:700;padding:0 14px}.tabs .on{background:var(--pr);color:var(--on);border-color:var(--pr)}
table{width:100%;border-collapse:collapse}th{color:var(--mu);font-size:13px}td,th{padding:8px 3px;text-align:center}td:nth-child(2),th:nth-child(2){text-align:left}tr.q td:first-child{color:var(--pr);font-weight:800}
.mu{color:var(--mu);font-size:14px}.bt{display:block;width:100%;background:var(--pr);color:var(--on);border:0;border-radius:16px;padding:13px;font-weight:800;font-size:16px;margin:8px 0;text-align:center;text-decoration:none}
.bt.s{width:auto;display:inline-block;padding:7px 11px;font-size:14px;margin:2px;border-radius:10px}.bt.r{background:#d33;color:#fff}
input,select{width:100%;padding:12px;margin:5px 0;border-radius:12px;border:1px solid var(--bd);background:var(--bg);color:var(--tx);font:inherit}
.rd{text-align:center;color:var(--pr);font-weight:800;margin:14px 0 8px}.g2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.mt{border:1px solid var(--bd);border-radius:22px;background:var(--card);overflow:hidden}.mt div{padding:9px 12px;display:flex;align-items:center;gap:8px;font-size:15px}.mt div+div{border-top:1px solid var(--bd)}.mt i{width:28px;height:28px;border-radius:50%;background:var(--ac);color:var(--pr);display:grid;place-items:center;font-style:normal;font-size:13px;flex:none}.mt .w{background:var(--ac);font-weight:800}
.row{display:flex;gap:6px;align-items:center;justify-content:space-between;margin:6px 0;font-size:14px}.row input{width:48px;text-align:center;padding:8px}
.pill{border-radius:99px;background:var(--ac);color:var(--pr);padding:2px 10px;font-size:12px;font-weight:700}
#toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--pr);color:var(--on);padding:10px 18px;border-radius:99px;display:none;z-index:20;font-weight:700}
canvas{width:100%;border-radius:16px;margin-top:8px}
</style></head><body>
<header><button id="burger" onclick="tm()">☰</button><div class="logo"><b>E</b> TOURNAMENT <small>ZONE</small></div></header>
<div id="menu"></div><main id="v"></main><div id="toast"></div>
<script>
const $=s=>document.getElementById(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L="ABCDEFGH";let S={tn:[],pl:[]},pg="home",cur=null,gt="A",db=null,isAdm=false,me=null,photo=null,tpl=0;
try{me=JSON.parse(localStorage.getItem("etzme")||"null")}catch(e){}
try{const l=JSON.parse(localStorage.getItem("etz2")||"null");if(l)S=l}catch(e){}
let tmr;function sv(){try{localStorage.setItem("etz2",JSON.stringify(S))}catch(e){}if(db)db.doc("app/state").set({json:JSON.stringify(S)}).catch(()=>toast("সেভ হয়নি"))}
(async()=>{try{const u=await claude.use("user");isAdm=u?await u.isOwner():true;db=await claude.use("db");
if(db)db.doc("app/state").onSnapshot(s=>{if(s.exists){try{S=JSON.parse(s.data().json)}catch(e){}}draw()},()=>{});else isAdm=true}catch(e){isAdm=true}menu();draw()})();
function toast(x){const t=$("toast");t.textContent=x;t.style.display="block";setTimeout(()=>t.style.display="none",2200)}
function menu(){$("menu").innerHTML=[["🏠 হোম","home"],["🎮 প্লেয়ার প্যানেল","reg"],["👥 প্লেয়ার তালিকা","mem"],["📷 ফটোকার্ড বানান","card"],...(isAdm?[["🛡️ এডমিন","adm"]]:[])].map(a=>`<button onclick="go('${a[1]}')">${a[0]}</button>`).join("")+`<button onclick="th()">🌓 ডার্ক / লাইট মোড</button>`}
function tm(){const m=$("menu");m.style.display=m.style.display=="block"?"none":"block"}
function go(p,c){pg=p;if(c!=null)cur=c;$("menu").style.display="none";draw();scrollTo(0,0)}
function th(){const r=document.documentElement,d=getComputedStyle(r).getPropertyValue("--bg").trim()=="#07140a";r.dataset.theme=d?"light":"dark";$("menu").style.display="none"}
const T=id=>S.tn.find(x=>x.id==id),P=id=>S.pl.find(x=>x.id==id),pn=id=>id?(P(id)||{name:"?"}).name:"?";
const G=t=>t.size/4,grp=(t,g)=>t.teams.filter(x=>x.g==g);
function st(t,g){const o=grp(t,g).map(x=>({id:x.pid,p:0,w:0,d:0,l:0,gd:0,pt:0}));
t.m.filter(m=>m.g==g&&m.as!=null&&m.bs!=null).forEach(m=>{const A=o.find(x=>x.id==m.a),B=o.find(x=>x.id==m.b);if(!A||!B)return;A.p++;B.p++;A.gd+=m.as-m.bs;B.gd+=m.bs-m.as;
if(m.as>m.bs){A.w++;A.pt+=3;B.l++}else if(m.as<m.bs){B.w++;B.pt+=3;A.l++}else{A.d++;B.d++;A.pt++;B.pt++}});return o.sort((x,y)=>y.pt-x.pt||y.gd-x.gd)}
function pairs(n){const f=[],s=[];for(let k=0;k<n;k+=2){f.push([L[k]+1,L[k+1]+2]);s.push([L[k+1]+1,L[k]+2])}return f.concat(s)}
function pos(t,c){const g=c[0],ms=t.m.filter(m=>m.g==g);if(!ms.length||ms.some(m=>m.as==null||m.bs==null))return null;const r=st(t,g)[+c[1]-1];return r?r.id:null}
function nr(t){return t.type=="k"?t.size/2:G(t)}
function slot(t,r,i,k){if(r==0)return t.type=="k"?(t.slots||[])[i*2+k]:pos(t,pairs(G(t))[i][k]);return win(t,r-1,i*2+k)}
function win(t,r,i){const w=t.ko["r"+r+"_"+i];return w==null?null:slot(t,r,i,w)}
function rounds(t){const a=[];for(let c=nr(t);c>=1;c/=2)a.push(c);return a}
function mc(t,r,i){const a=slot(t,r,i,0),b=slot(t,r,i,1),w=t.ko["r"+r+"_"+i],c=r==0&&t.type=="g"?pairs(G(t))[i]:["বিজয়ী","বিজয়ী"];
return `<div class="mt">${[a,b].map((x,k)=>`<div class="${w==k?'w':''}"><i>${x?esc(pn(x)[0]):'?'}</i>${x?esc(pn(x)):c[k]}</div>`).join("")}</div>`}
function bracket(t){const R=rounds(t),nm=c=>c==1?"ফাইনাল":c==2?"সেমিফাইনাল":c==4?"কোয়ার্টার":"রাউন্ড "+c*2;let h="";
R.forEach((c,r)=>{h+=`<div class="rd">${nm(c)} ▼</div><div class="${c>1?'g2':''}">`+Array.from({length:c},(_,i)=>mc(t,r,i)).join("")+`</div>`});
const ch=win(t,R.length-1,0);return h+`<div class="card" style="text-align:center;margin-top:14px"><div style="font-size:30px">🏆</div><h3>চ্যাম্পিয়ন</h3><b style="font-size:20px;color:var(--pr)">${ch?esc(pn(ch)):"অপেক্ষায়"}</b></div>`}
function home(){if(!S.tn.length)return `<div class="card"><h3>এখনো কোনো টুর্নামেন্ট নেই</h3><p class="mu">এডমিন টুর্নামেন্ট তৈরি করলে এখানে দেখা যাবে।</p></div>`;
return `<h2>⚽ টুর্নামেন্ট</h2>`+S.tn.map(t=>`<div class="card"><h3>${esc(t.name)}</h3><div class="stats"><div>FEE<b>${esc(t.fee)}৳</b></div><div>PLAYERS<b>${t.teams.length}/${t.size}</b></div><div>TYPE<b>${t.type=="g"?"গ্রুপ":"নকআউট"}</b></div></div>
<span class="pill">${t.drawn?"ড্র সম্পন্ন":"ড্র বাকি"}</span><button class="bt" onclick="go('t',${t.id})">দেখুন</button><button class="bt" style="background:var(--ac);color:var(--pr)" onclick="join(${t.id})">অংশগ্রহণ করুন</button></div>`).join("")}
function tview(){const t=T(cur);if(!t)return home();let h=`<button class="bt s" onclick="go('home')">← ফিরুন</button><h2>${esc(t.name)}</h2>`;
if(!t.drawn)return h+`<div class="card"><p class="mu">ড্র এখনো হয়নি। এডমিন ড্র করলে গ্রুপ/ব্র্যাকেট দেখা যাবে।</p><b>নিবন্ধিত (${t.teams.length}/${t.size})</b>${t.teams.map(x=>`<div class="mu">• ${esc(pn(x.pid))}</div>`).join("")}</div>`;
if(t.type=="g"){if(gt>=L[G(t)])gt="A";h+=`<div class="tabs">${[...L].slice(0,G(t)).map(g=>`<button class="${g==gt?'on':''}" onclick="gt='${g}';draw()">${g}</button>`).join("")}</div><div class="card"><h3>গ্রুপ ${gt}</h3><table><tr><th>#</th><th>দল</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr>`+
st(t,gt).map((x,i)=>`<tr class="${i<2?'q':''}"><td>${i+1}</td><td>${esc(pn(x.id))}</td><td>${x.p}</td><td>${x.w}</td><td>${x.d}</td><td>${x.l}</td><td>${x.gd}</td><td><b>${x.pt}</b></td></tr>`).join("")+`</table></div>`+
`<div class="card"><h3>ম্যাচ</h3>`+t.m.filter(m=>m.g==gt).map(m=>`<div class="row"><span>${esc(pn(m.a))}</span><b>${m.as==null?"vs":m.as+" - "+m.bs}</b><span>${esc(pn(m.b))}</span></div>`).join("")+`</div><p class="mu">গ্রুপ শেষ হলে সেরা ২ দল অটো নকআউটে যাবে।</p>`}
return h+`<h2>🏆 চার্ট</h2>`+bracket(t)}
function join(id){const t=T(id);if(!me)return go("reg"),toast("আগে লগইন/সাইনআপ করুন");if(t.drawn)return toast("ড্র হয়ে গেছে");if(t.teams.some(x=>x.pid==me.id))return toast("আপনি আগেই আছেন");if(t.teams.length>=t.size)return toast("স্লট পূর্ণ");t.teams.push({pid:me.id});sv();toast("অংশগ্রহণ নিশ্চিত ✅");draw()}
function reg(){if(me){const mine=S.tn.filter(t=>t.teams.some(x=>x.pid==me.id));return `<div class="card"><h3>🎮 ${esc(me.name)}</h3><p class="mu">গেম আইডি: ${esc(me.ign)}</p><button class="bt r" onclick="me=null;localStorage.removeItem('etzme');draw()">লগআউট</button></div><h2>আমার টুর্নামেন্ট</h2>`+(mine.map(t=>{const g=(t.teams.find(x=>x.pid==me.id)||{}).g;return `<div class="card"><b>${esc(t.name)}</b> ${g?`<span class="pill">গ্রুপ ${g}</span>`:""}<button class="bt s" onclick="go('t',${t.id})">দেখুন</button>${t.m.filter(m=>m.a==me.id||m.b==me.id).map(m=>`<div class="row"><span>${esc(pn(m.a))}</span><b>${m.as==null?"vs":m.as+"-"+m.bs}</b><span>${esc(pn(m.b))}</span></div>`).join("")}</div>`}).join("")||`<p class="mu">কোনো টুর্নামেন্টে যোগ দেননি। হোম থেকে "অংশগ্রহণ করুন" চাপুন।</p>`)}
return `<div class="card"><h3>লগইন</h3><input id="lp" type="tel" placeholder="ফোন নম্বর"><input id="ln" type="password" placeholder="পিন"><button class="bt" onclick="login()">লগইন</button></div>
<div class="card"><h3>নতুন প্লেয়ার সাইনআপ</h3><input id="rn" placeholder="নাম"><input id="ri" placeholder="eFootball গেম আইডি"><input id="rp" type="tel" placeholder="ফোন নম্বর"><input id="rk" type="password" placeholder="৪ সংখ্যার পিন"><button class="bt" onclick="signup()">সাইনআপ</button></div>`}
function setme(p){me={id:p.id,name:p.name,ign:p.ign};localStorage.setItem("etzme",JSON.stringify(me))}
function signup(){const n=$("rn").value.trim(),i=$("ri").value.trim(),p=$("rp").value.trim(),k=$("rk").value.trim();if(!n||!i||!p||k.length<4)return toast("সব ঘর পূরণ করুন (পিন ৪+)");if(S.pl.some(x=>x.phone==p))return toast("এই নম্বর আগেই আছে");const o={id:Date.now(),name:n,ign:i,phone:p,pin:k};S.pl.push(o);setme(o);sv();toast("স্বাগতম ✅");draw()}
function login(){const o=S.pl.find(x=>x.phone==$("lp").value.trim()&&x.pin==$("ln").value.trim());if(!o)return toast("ভুল নম্বর/পিন");setme(o);draw()}
function mem(){return `<h2>👥 প্লেয়ার (${S.pl.length})</h2>`+(S.pl.map((p,i)=>`<div class="card" style="padding:12px"><b>${i+1}. ${esc(p.name)}</b><div class="mu">ID: ${esc(p.ign)}${isAdm?" · 📞 "+esc(p.phone):""}</div></div>`).join("")||`<p class="mu">কেউ নেই</p>`)}
const TP=[["ক্লাসিক গ্রিন","#07140a","#1d5a14","#9cff2e","#fff"],["নিয়ন ব্লু","#050b2e","#1a3bd1","#00e5ff","#fff"],["গোল্ড","#1a1200","#6b4e00","#ffd23f","#fff"],["রেড ফায়ার","#1a0000","#a30d0d","#ff6a3d","#fff"]];
function card(){return `<div class="card"><h3>📷 ফটোকার্ড বানান</h3><div class="tabs">${TP.map((x,i)=>`<button class="${i==tpl?'on':''}" onclick="tpl=${i};draw()">${x[0]}</button>`).join("")}</div>
<input id="cn" placeholder="নাম" value="${esc(me?me.name:"")}"><input id="ci" placeholder="গেম আইডি" value="${esc(me?me.ign:"")}"><input id="ct" placeholder="টুর্নামেন্ট / টাইটেল" value="E FOOTBALL TOURNAMENT"><input id="cr" placeholder="রোল (যেমন PLAYER / CHAMPION)" value="PLAYER">
<input type="file" accept="image/*" onchange="pick(this)"><button class="bt" onclick="mk()">কার্ড তৈরি</button><canvas id="cv" width="600" height="600"></canvas><a id="dl" class="bt" download="photocard.png" style="display:none">⬇ ডাউনলোড</a></div>`}
function pick(el){const f=el.files[0];if(!f)return;const im=new Image();im.onload=()=>{photo=im;mk()};im.src=URL.createObjectURL(f)}
function mk(){const c=$("cv"),x=c.getContext("2d"),p=TP[tpl],g=x.createLinearGradient(0,0,600,600);g.addColorStop(0,p[1]);g.addColorStop(1,p[2]);x.fillStyle=g;x.fillRect(0,0,600,600);
x.strokeStyle=p[3];x.lineWidth=8;x.strokeRect(14,14,572,572);x.fillStyle=p[3];x.font="bold 28px sans-serif";x.textAlign="center";x.fillText("EFOOTBALL TOURNAMENT ZONE",300,64);
x.save();x.beginPath();x.arc(300,235,120,0,7);x.clip();x.fillStyle=p[1];x.fill();if(photo){const s=Math.max(240/photo.width,240/photo.height),w=photo.width*s,h=photo.height*s;x.drawImage(photo,300-w/2,235-h/2,w,h)}else{x.fillStyle=p[3];x.font="bold 120px sans-serif";x.fillText("?",300,275)}x.restore();
x.strokeStyle=p[3];x.lineWidth=6;x.beginPath();x.arc(300,235,120,0,7);x.stroke();
x.fillStyle=p[4];x.font="bold 46px sans-serif";x.fillText(($("cn").value||"Player").slice(0,18),300,420);x.fillStyle=p[3];x.font="bold 26px sans-serif";x.fillText(($("cr").value||"").toUpperCase(),300,462);
x.fillStyle=p[4];x.font="22px sans-serif";x.fillText("ID: "+($("ci").value||"-"),300,510);x.fillText($("ct").value||"",300,550);
const d=$("dl");d.href=c.toDataURL("image/png");d.style.display="block"}
function adm(){if(!isAdm)return `<div class="card"><p class="mu">শুধু এডমিন (মালিক) এটি দেখতে পারেন।</p></div>`;
let h=`<div class="card"><h3>➕ নতুন টুর্নামেন্ট তৈরি</h3><input id="tnn" placeholder="টুর্নামেন্টের নাম"><select id="tt"><option value="g">গ্রুপ + নকআউট</option><option value="k">সরাসরি নকআউট</option></select><select id="ts"><option>8</option><option>16</option><option selected>32</option></select><input id="tf" type="number" placeholder="এন্ট্রি ফি (টাকা)" value="20"><button class="bt" onclick="mkT()">তৈরি করুন</button></div>`;
S.tn.forEach(t=>{const R=rounds(t);h+=`<div class="card"><h3>${esc(t.name)} <span class="pill">${t.type=="g"?"গ্রুপ":"নকআউট"} · ${t.size}</span></h3><div class="mu">প্লেয়ার ${t.teams.length}/${t.size}</div>
<select id="ap${t.id}"><option value="">+ প্লেয়ার যোগ করুন</option>${S.pl.filter(p=>!t.teams.some(x=>x.pid==p.id)).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select><button class="bt s" onclick="addP(${t.id})">যোগ</button>
<button class="bt" onclick="draw_(${t.id})">🎲 ${t.drawn?"আবার ড্র":"ড্র করুন"}</button><button class="bt r" onclick="if(confirm('মুছবেন?')){S.tn=S.tn.filter(x=>x.id!=${t.id});sv();draw()}">টুর্নামেন্ট মুছুন</button>`;
t.teams.forEach(x=>h+=`<div class="row"><span>${esc(pn(x.pid))} ${x.g?`<span class="pill">${x.g}</span>`:""}</span><button class="bt s r" onclick="rmP(${t.id},${x.pid})">✕</button></div>`);
if(t.drawn&&t.type=="g")h+=`<h3>রেজাল্ট</h3>`+t.m.map((m,i)=>`<div class="row"><span>${m.g}: ${esc(pn(m.a))}</span><input type="number" min=0 value="${m.as??''}" onchange="sc(${t.id},${i},'as',this.value)"><input type="number" min=0 value="${m.bs??''}" onchange="sc(${t.id},${i},'bs',this.value)"><span>${esc(pn(m.b))}</span></div>`).join("");
if(t.drawn){h+=`<h3>নকআউট বিজয়ী</h3>`;R.forEach((c,r)=>{for(let i=0;i<c;i++){const a=slot(t,r,i,0),b=slot(t,r,i,1);if(a&&b)h+=`<div class="row"><span>R${r+1}-${i+1}</span><span><button class="bt s" onclick="wn(${t.id},${r},${i},0)">${esc(pn(a))}</button><button class="bt s" onclick="wn(${t.id},${r},${i},1)">${esc(pn(b))}</button></span></div>`}})}h+=`</div>`});return h}
function mkT(){const n=$("tnn").value.trim();if(!n)return toast("নাম দিন");S.tn.push({id:Date.now(),name:n,type:$("tt").value,size:+$("ts").value,fee:$("tf").value,teams:[],m:[],ko:{},drawn:false});sv();draw();toast("টুর্নামেন্ট তৈরি ✅")}
function addP(id){const v=$("ap"+id).value;if(!v)return;const t=T(id);if(t.teams.length>=t.size)return toast("স্লট পূর্ণ");t.teams.push({pid:+v});sv();draw()}
function rmP(id,p){const t=T(id);t.teams=t.teams.filter(x=>x.pid!=p);t.drawn=false;t.m=[];t.ko={};sv();draw()}
function draw_(id){const t=T(id);if(t.teams.length<t.size)return toast("আগে সব স্লট পূর্ণ করুন ("+t.teams.length+"/"+t.size+")");
const a=t.teams.map(x=>x.pid);for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}
t.m=[];t.ko={};if(t.type=="k"){t.slots=a;t.teams=a.map(p=>({pid:p}))}else{t.teams=a.map((p,i)=>({pid:p,g:L[i>>2]}));for(let g=0;g<G(t);g++){const q=grp(t,L[g]);for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++)t.m.push({g:L[g],a:q[i].pid,b:q[j].pid,as:null,bs:null})}}
t.drawn=true;sv();draw();toast("ড্র সম্পন্ন 🎲")}
function sc(id,i,k,v){T(id).m[i][k]=v===""?null:+v;sv()}
function wn(id,r,i,k){const t=T(id);t.ko["r"+r+"_"+i]=k;const n=rounds(t).length;for(let q=r+1;q<n;q++)delete t.ko["r"+q+"_"+(i>>(q-r))];sv();draw()}
function draw(){$("v").innerHTML=({home,t:tview,reg,mem,card,adm})[pg]();if(pg=="card")mk()}
draw();menu();
</script></body></html>
