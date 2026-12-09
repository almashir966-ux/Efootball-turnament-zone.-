/* stats.js : হোম পেজের এন্ট্রি ফি / প্লেয়ার / গ্রুপ বক্স - নতুন ডিজাইন + এডমিন থেকে সাজানো যায় */
(function(){
var COL={lime:'#b6ff2e',gold:'#ffc83d',cyan:'#38bdf8',red:'#ff5a5a',purple:'#a855f7',orange:'#ff8c1a'},CN={lime:'সবুজ',gold:'সোনালি',cyan:'আসমানি',red:'লাল',purple:'বেগুনি',orange:'কমলা'};
var STY=[['neon','নিয়ন কার্ড'],['hex','হেক্স কাট'],['ticket','টিকিট'],['pill','পিল (সারি)']];
var DEF=[['fee','💰','এন্ট্রি ফি'],['pl','👥','প্লেয়ার'],['gr','🏟️','গ্রুপ'],['x1','🏆','প্রাইজ পুল'],['x2','📅','শুরুর তারিখ']];
var NAME={fee:'এন্ট্রি ফি',pl:'প্লেয়ার',gr:'গ্রুপ',x1:'এক্সট্রা ১',x2:'এক্সট্রা ২'};
function SX(){var c=S.cfg;if(!c.sx||!c.sx.items)c.sx={style:'neon',color:'lime',items:DEF.map(function(d,i){return{k:d[0],on:i<3,icon:d[1],label:d[2],val:''}})};return c.sx}
function drawn(){var n=0;L.forEach(function(g){n+=(S.groups[g]||[]).length});return n}
function val(it){if(it.val)return{t:it.val};var c=S.cfg;
 if(it.k==='fee')return{t:c.fee||'—'};
 if(it.k==='pl'){var n=drawn()||S.members.length,cap=+c.cap||0;return cap?{t:n+'/'+cap,p:Math.min(100,n/cap*100)}:{t:String(n)}}
 if(it.k==='gr'){var d=drawn();return{t:d?String(c.groups):'—'}}
 return{t:'—'}}
function build(){var s=SX(),its=s.items.filter(function(i){return i.on});if(!its.length)return '';
 var sty=STY.some(function(a){return a[0]===s.style})?s.style:'neon',cols=its.length<=3?its.length:2;
 return '<div class="sxs sx-'+sty+'" style="--sa:'+(COL[s.color]||COL.lime)+';--n:'+cols+'">'+its.map(function(it){var v=val(it),m=String(v.t).match(/^(\d+)(.*)$/);
  return '<div class="sxc"><div class="sxi">'+esc(it.icon||'')+'</div><div class="sxt"><b class="sxv"'+(m?' data-n="'+m[1]+'" data-s="'+esc(m[2])+'"':'')+'>'+esc(v.t)+'</b><small>'+esc(it.label||'')+'</small>'+(v.p!=null?'<i class="sxp"><u style="width:'+v.p+'%"></u></i>':'')+'</div></div>'}).join('')+'</div>'}
var st=document.createElement('style');st.textContent='.sxs{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:10px;margin-top:12px}.sxc{min-width:0}.sxt{min-width:0}.sxt small{display:block;color:var(--mu);font-size:12px}'
+'.sxv{display:block;font:800 26px "Saira Condensed",sans-serif;color:var(--sa);line-height:1.1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sxi{display:grid;place-items:center;font-size:20px}'
+'.sxp{display:block;height:5px;border-radius:5px;background:var(--ln);margin-top:6px;overflow:hidden}.sxp u{display:block;height:100%;background:var(--sa);border-radius:5px;box-shadow:0 0 8px var(--sa);text-decoration:none}'
+'.sx-neon .sxc{position:relative;text-align:center;padding:12px 6px 14px;border-radius:18px;overflow:hidden;background:linear-gradient(160deg,var(--sf2),var(--sf));border:1px solid color-mix(in srgb,var(--sa) 40%,var(--ln))}'
+'.sx-neon .sxc::after{content:"";position:absolute;left:14%;right:14%;bottom:0;height:3px;border-radius:3px;background:var(--sa);box-shadow:0 0 14px var(--sa)}'
+'.sx-neon .sxi{width:40px;height:40px;border-radius:50%;margin:0 auto 6px;background:color-mix(in srgb,var(--sa) 18%,transparent)}'
+'.sx-hex .sxc{text-align:center;padding:12px 6px 14px;background:linear-gradient(160deg,color-mix(in srgb,var(--sa) 14%,var(--sf2)),var(--sf));clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));border-top:3px solid var(--sa)}'
+'.sx-hex .sxi{width:42px;height:46px;margin:0 auto 6px;background:color-mix(in srgb,var(--sa) 24%,transparent);clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}'
+'.sx-ticket{grid-template-columns:repeat(var(--n),1fr)}.sx-ticket .sxc{position:relative;text-align:center;padding:12px 6px;background:var(--sf);border:2px dashed color-mix(in srgb,var(--sa) 60%,transparent);border-radius:16px}'
+'.sx-ticket .sxc::before,.sx-ticket .sxc::after{content:"";position:absolute;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:var(--bg);border:2px dashed color-mix(in srgb,var(--sa) 60%,transparent)}.sx-ticket .sxc::before{left:-8px}.sx-ticket .sxc::after{right:-8px}'
+'.sx-ticket .sxi{margin-bottom:4px;font-size:22px}'
+'.sx-pill{display:flex;overflow-x:auto;gap:8px;padding-bottom:4px;scrollbar-width:none}.sx-pill::-webkit-scrollbar{display:none}.sx-pill .sxc{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:8px 16px 8px 10px;border-radius:40px;background:var(--sf2);border:1px solid color-mix(in srgb,var(--sa) 45%,var(--ln))}'
+'.sx-pill .sxi{width:38px;height:38px;border-radius:50%;background:color-mix(in srgb,var(--sa) 20%,transparent)}.sx-pill .sxv{font-size:22px}.sx-pill .sxt{text-align:left}';
document.head.appendChild(st);
var _h=window.home;
window.home=function(){return _h().replace(/<div class="stats">(?:<div>[\s\S]*?<\/div>){3}<\/div>/,build())};
var done={};
function cu(){if(document.documentElement.classList.contains('lite')||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches))return;
 [].forEach.call(document.querySelectorAll('.sxv[data-n]'),function(e,i){var key=i+'|'+e.dataset.n+e.dataset.s;if(done[key])return;done[key]=1;var to=+e.dataset.n,suf=e.dataset.s||'',t0=performance.now();
  (function f(t){var p=Math.min(1,(t-t0)/900);e.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(t0)})}
var _r=window.render;window.render=function(){_r();cu()};
window.sxS=function(k,v){SX()[k]=v;mk()};
window.sxI=function(i,k,v){SX().items[i][k]=v;mk()};
function opt(list,cur){return list.map(function(a){return '<option value="'+a[0]+'"'+(a[0]===cur?' selected':'')+'>'+a[1]+'</option>'}).join('')}
function adminSec(){var s=SX();
 return '<h2 id="sxsec">📊 পরিসংখ্যান বক্স (হোম পেজ)</h2><div class="card"><label>মোট কত জনের টুর্নামেন্ট (প্লেয়ার সীমা, ০ = সীমাহীন)</label><input type="number" min="0" value="'+esc(S.cfg.cap||'')+'" onchange="setC(\'cap\',+this.value||0)">'
 +'<label>ডিজাইন</label><select onchange="sxS(\'style\',this.value)">'+opt(STY,s.style)+'</select>'
 +'<label>রং</label><select onchange="sxS(\'color\',this.value)">'+opt(Object.keys(COL).map(function(k){return [k,CN[k]]}),s.color)+'</select>'
 +'<p class="hint">"প্লেয়ার" বক্সে সীমা দিলে "জন/সীমা" আর প্রগ্রেস বার দেখায়। মান খালি রাখলে সাইট নিজে হিসাব করে, লিখে দিলে সেটাই দেখায়।</p></div>'
 +s.items.map(function(it,i){return '<div class="card"><label><input type="checkbox" style="width:auto" '+(it.on?'checked':'')+' onchange="sxI('+i+',\'on\',this.checked)"> <b>'+NAME[it.k]+'</b> দেখাও</label><label>আইকন (ইমোজি)</label><input value="'+esc(it.icon)+'" maxlength="4" onchange="sxI('+i+',\'icon\',this.value)"><label>লেখা (লেবেল)</label><input value="'+esc(it.label)+'" onchange="sxI('+i+',\'label\',this.value)"><label>মান (খালি = নিজে হিসাব)</label><input value="'+esc(it.val)+'" placeholder="যেমন: ৳660" onchange="sxI('+i+',\'val\',this.value)"></div>'}).join('')}
var MK='<h2>🖼️ স্লাইড ব্যানার</h2>',_ad=window.adminPg;
window.adminPg=function(){var h=_ad(),s=adminSec();return h.indexOf(MK)>=0?h.replace(MK,s+MK):s+h};
if(typeof render==='function')render();
})();
