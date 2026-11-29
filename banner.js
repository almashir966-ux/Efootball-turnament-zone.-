(function(){
var BG=[['green','সবুজ বৃত্ত (ডিফল্ট)'],['neon','নিয়ন গ্রিড'],['stadium','স্টেডিয়াম লাইট'],['pitch','মাঠের ডোরা'],['hex','হেক্স প্যাটার্ন'],['aurora','অরোরা'],['stripe','কোণাকুনি ব্যান্ড'],['dots','ডট প্যাটার্ন'],['ocean','নীল সাগর']];
var HEX="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100' fill='none' stroke='%23b6ff2e' stroke-opacity='.2' stroke-width='2'/%3E%3Cpath d='M28 0L28 34L0 50L0 84L28 100L56 84L56 50L28 34' fill='none' stroke='%23b6ff2e' stroke-opacity='.2' stroke-width='2'/%3E%3C/svg%3E\")";
var lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Saira:ital,wght@1,700;1,800&display=swap';document.head.appendChild(lk);
var st=document.createElement('style');st.textContent='.hero2{clip-path:none;border-radius:26px;overflow:hidden;--ac:#b6ff2e;--tx:#e9f5e4;--on:#0b1a05;color:#e9f5e4;border:1px solid #1f4a28;background:linear-gradient(145deg,#0d2f1b,#07150d)}'
+'.hero2::before{content:"";position:absolute;right:-80px;top:-80px;width:240px;height:240px;border-radius:50%;background:rgba(110,190,40,.17);pointer-events:none}'
+'.hero2::after{content:"";position:absolute;left:-70px;bottom:-90px;width:210px;height:210px;border-radius:50%;background:rgba(110,190,40,.13);pointer-events:none}'
+'.hero2 .sl{position:relative;z-index:1}.hero2 .s{min-height:230px}'
+'.s .lg{width:128px;height:128px;color:var(--ac)}'
+'.lgt{font:italic 800 40px/1 "Saira","Saira Condensed",sans-serif;text-transform:uppercase;color:var(--tx);margin-top:10px}.lgt b{color:var(--ac);font-size:46px}'
+'.lgs{font:italic 700 15px "Saira",sans-serif;letter-spacing:9px;color:var(--ac);margin-top:10px;padding-left:9px}'
+'.pwb{color:var(--ac);font:800 22px "Saira Condensed",sans-serif;letter-spacing:3px}.pwt{font:800 28px/1.15 "Hind Siliguri",sans-serif;margin:10px 0}.ball{font-size:56px;line-height:1}.pwl{margin-top:14px;color:var(--ac);font-weight:700;font-size:15px;letter-spacing:.5px}'
+'.s.bgd{--ac:#b6ff2e;--tx:#e9f5e4;--on:#0b1a05;color:#e9f5e4}'
+'.s.bg-neon{background-color:#07110a;background-image:linear-gradient(rgba(182,255,46,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(182,255,46,.16) 1px,transparent 1px);background-size:26px 26px}'
+'.s.bg-stadium{background:radial-gradient(ellipse at 15% -10%,rgba(182,255,46,.38),transparent 55%),radial-gradient(ellipse at 85% -10%,rgba(182,255,46,.3),transparent 55%),#06100a}'
+'.s.bg-pitch{background:radial-gradient(circle at 50% 50%,transparent 52px,rgba(255,255,255,.25) 53px 55px,transparent 56px),repeating-linear-gradient(90deg,#0c2a12 0 36px,#0e3216 36px 72px)}'
+'.s.bg-hex{background-color:#07110a;background-image:'+HEX+';background-size:56px 100px}'
+'.s.bg-aurora{background:radial-gradient(circle at 80% 20%,rgba(182,255,46,.32),transparent 45%),radial-gradient(circle at 15% 85%,rgba(0,200,180,.28),transparent 45%),linear-gradient(135deg,#041a10,#0b3d2a 45%,#06130a)}'
+'.s.bg-stripe{background:linear-gradient(115deg,#070d0a 0 52%,rgba(182,255,46,.24) 52% 68%,#070d0a 68%)}'
+'.s.bg-dots{background-color:#07110a;background-image:radial-gradient(rgba(182,255,46,.32) 1.5px,transparent 2px);background-size:18px 18px}'
+'.s.bg-ocean{background:radial-gradient(circle at 85% 15%,rgba(80,170,255,.35),transparent 50%),linear-gradient(135deg,#061a33,#0b3a6b 60%,#0a2144)}';
document.head.appendChild(st);
var LOGO='<svg class="lg" viewBox="0 0 120 120" aria-hidden="true"><defs><mask id="lgm"><rect width="120" height="120" fill="#000"/><circle cx="60" cy="60" r="58" fill="#fff"/><circle cx="60" cy="60" r="34" fill="#000"/><rect x="0" y="53" width="120" height="14" fill="#fff"/><rect x="0" y="44" width="120" height="9" fill="#000"/><rect x="0" y="67" width="120" height="9" fill="#000"/></mask></defs><circle cx="60" cy="60" r="58" fill="currentColor" mask="url(#lgm)"/></svg>';
function ok(k){return BG.some(function(b){return b[0]===k})?k:'green'}
function cls(k){k=ok(k);return ' bg-'+k+(k==='green'?'':' bgd')}
function sel(fn,cur){cur=ok(cur);return '<select onchange="'+fn+'">'+BG.map(function(b){return '<option value="'+b[0]+'"'+(b[0]===cur?' selected':'')+'>'+b[1]+'</option>'}).join('')+'</select>'}
var _home=window.home;
window.home=function(){var h=_home();
 var first='<div class="s'+cls(S.cfg.bgFirst)+'"><div>'+LOGO+'</div><div class="lgt"><b>E</b>FOOTBALL</div><div class="lgs">TOURNAMENT ZONE</div></div>';
 var last='<div class="s'+cls(S.cfg.bgLast)+'"><small class="pwb">POWERED BY</small><div class="pwt">Efootball Tournament Zone</div><div class="ball">⚽</div><div class="pwl">JOIN NOW · COMPETITIVE · FAIR · FUN</div></div>';
 return h.replace(/<div class="sl" id="sl">([\s\S]*?)<\/div><div class="dots" id="dt">([\s\S]*?)<\/div>/,function(m,a,b){var n=(a.match(/<div class="s[ "]/g)||[]).length+2,k=0;
  a=a.replace(/<div class="s( hi)?"/g,function(x,hi){var sl=S.cfg.slides[k++]||{};return '<div class="s'+(hi||'')+cls(sl.bg)+'"'});
  return '<div class="sl" id="sl">'+first+a+last+'</div><div class="dots" id="dt">'+new Array(n+1).join('<i></i>')+'</div>'})};
var _ad=window.adminPg;
window.adminPg=function(){var k=0,h=_ad();
 h=h.replace(/<label>ব্যাকগ্রাউন্ড ছবি<\/label>/g,function(){var i=k++;return '<label>ব্যাকগ্রাউন্ড স্টাইল</label>'+sel("setS("+i+",'bg',this.value)",(S.cfg.slides[i]||{}).bg)+'<label>ব্যাকগ্রাউন্ড ছবি</label>'});
 return h.replace('<h2>🖼️ স্লাইড ব্যানার</h2>','<h2>🖼️ স্লাইড ব্যানার</h2><div class="card"><label>প্রথম (লোগো) স্লাইডের ব্যাকগ্রাউন্ড</label>'+sel("setC('bgFirst',this.value)",S.cfg.bgFirst)+'<label>শেষ (POWERED BY) স্লাইডের ব্যাকগ্রাউন্ড</label>'+sel("setC('bgLast',this.value)",S.cfg.bgLast)+'</div>')};
if(typeof render==='function')render();
})();
