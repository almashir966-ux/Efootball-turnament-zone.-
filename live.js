(function(){
function LV(){return S.cfg.live||(S.cfg.live={on:false,url:'',title:'',m:'',next:''})}
function tn(t){return t.id?nm(t.id):t.l}
function embed(u){u=(u||'').trim();var m;
 try{var p=new URL(u);if(p.protocol!=='https:')return null;var h=p.hostname.replace(/^(www\.|m\.)/,'');
  if(h==='youtu.be')m=p.pathname.slice(1,12);
  else if(h==='youtube.com'){if(p.pathname==='/watch')m=p.searchParams.get('v');else m=(p.pathname.match(/^\/(?:live|shorts|embed)\/([\w-]{11})/)||[])[1]}
  if(m&&/^[\w-]{11}$/.test(m))return{src:'https://www.youtube.com/embed/'+m+'?rel=0&playsinline=1',open:u};
  if(h==='facebook.com'||h==='fb.watch'||h==='fb.com')return{src:'https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(u)+'&show_text=false&autoplay=false',open:u};
  if(h==='twitch.tv'){var ch=p.pathname.split('/')[1]||'';if(/^\w{3,25}$/.test(ch))return{src:'https://player.twitch.tv/?channel='+ch+'&parent='+location.hostname+'&autoplay=false',open:u}}
 }catch(e){}return null}
function side(t){var n=tn(t),u=t.id?mm(t.id).ph:'';return '<div class="lvp"><div class="lvc">'+(isImg(u)?'<img src="'+esc(u)+'" alt="">':esc(ini(n)))+'</div><b>'+esc(n)+'</b></div>'}
function board(c){var a=null,b,sa,sb;
 if(c.m&&c.m.indexOf('g:')===0){var x=S.m[+c.m.slice(2)];if(x){a={id:x.a};b={id:x.b};sa=x.sa;sb=x.sb}}
 else if(c.m&&c.m.indexOf('k:')===0){var k=c.m.slice(2);rounds().forEach(function(r){r.ms.forEach(function(q){if(q.k===k){a=q.t[0];b=q.t[1];sa=q.res.sa;sb=q.res.sb}})})}
 if(!a)return '';
 return '<div class="lvb">'+side(a)+'<div class="lvs">'+(sa==null||sb==null?'VS':sa+' - '+sb)+'</div>'+side(b)+'</div>'}
var st=document.createElement('style');st.textContent='.lv{background:linear-gradient(145deg,#1a0a0a,#0b0b10);border:2px solid #ff3b3b;border-radius:20px;padding:12px;margin:14px 0;color:#fff;box-shadow:0 0 26px rgba(255,59,59,.35);animation:glr 2.6s ease-in-out infinite}'
+'@keyframes glr{50%{box-shadow:0 0 42px rgba(255,59,59,.65)}}@keyframes blk{50%{opacity:.25}}'
+'.lvh{display:flex;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap}.lvd{width:12px;height:12px;border-radius:50%;background:#ff3b3b;animation:blk 1s infinite}'
+'.lvh b{background:#ff3b3b;color:#fff;padding:2px 10px;border-radius:20px;font:800 13px "Saira Condensed",sans-serif;letter-spacing:2px}.lvt{font-weight:700}'
+'.lvf{position:relative;padding-top:56.25%;border-radius:14px;overflow:hidden;background:#000}.lvf iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
+'.lvb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin-top:12px}.lvp{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;min-width:0}'
+'.lvc{width:54px;height:54px;border-radius:50%;border:2px solid #ff3b3b;display:grid;place-items:center;overflow:hidden;background:#1b0d0d;font:800 22px "Saira Condensed",sans-serif;color:#ff7a7a}.lvc img{width:100%;height:100%;object-fit:cover}'
+'.lvp b{font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lvs{font:800 32px "Saira Condensed",sans-serif;background:#ffffff14;padding:2px 14px;border-radius:12px}'
+'.lvo{display:block;text-align:center;margin-top:10px;color:#ff9c9c;font-size:14px}.lvn{border-style:dashed;animation:none;box-shadow:none}.lvn p{margin:6px 0 0}'
+'@media(prefers-reduced-motion:reduce){.lv,.lvd{animation:none}}';
document.head.appendChild(st);
var root=document.getElementById('root'),box=document.createElement('div');box.id='lvbox';box.className='wrap';box.style.paddingBottom='0';root.parentNode.insertBefore(box,root);
function lvUpdate(){var c=LV(),e=embed(c.url);
 if(pg!=='home'){box.innerHTML='';box.dataset.key='';return}
 if(c.on&&e){var key=e.src+'|'+c.title;
  if(box.dataset.key!==key){box.dataset.key=key;box.innerHTML='<div class="lv"><div class="lvh"><span class="lvd"></span><b>LIVE</b><span class="lvt">'+esc(c.title||'লাইভ ম্যাচ চলছে')+'</span></div><div class="lvf"><iframe src="'+esc(e.src)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="লাইভ ম্যাচ"></iframe></div><div id="lvsc"></div><a class="lvo" href="'+esc(e.open)+'" target="_blank" rel="noopener">▶ ভিডিও না চললে এখানে চাপুন</a></div>'}
  var s=document.getElementById('lvsc');if(s)s.innerHTML=board(c)}
 else if(c.on){box.dataset.key='';box.innerHTML=isAdmin?'<div class="lv lvn"><b>🔴 লাইভ লিংকটি ঠিক নেই (শুধু এডমিন দেখছে)</b></div>':''}
 else if(c.next){box.dataset.key='';box.innerHTML='<div class="lv lvn"><b>📅 পরবর্তী লাইভ</b><p>'+esc(c.next)+'</p></div>'}
 else{box.dataset.key='';box.innerHTML=''}}
window.setL=function(k,v){LV()[k]=v;mk()};
function adminSec(){var c=LV(),o='<option value="">— স্কোরবোর্ড দেখাবে না —</option>';
 S.m.forEach(function(x,i){o+='<option value="g:'+i+'"'+(c.m==='g:'+i?' selected':'')+'>গ্রুপ '+esc(x.g)+': '+esc(nm(x.a))+' vs '+esc(nm(x.b))+'</option>'});
 rounds().forEach(function(r){r.ms.forEach(function(m){o+='<option value="k:'+m.k+'"'+(c.m==='k:'+m.k?' selected':'')+'>'+esc(r.name)+': '+esc(tn(m.t[0]))+' vs '+esc(tn(m.t[1]))+'</option>'})});
 return '<h2>🔴 লাইভ ম্যাচ</h2><div class="card"><label><input type="checkbox" style="width:auto" '+(c.on?'checked':'')+' onchange="setL(\'on\',this.checked)"> লাইভ চালু</label><label>লাইভ লিংক (YouTube, Facebook বা Twitch)</label><input value="'+esc(c.url)+'" placeholder="https://www.youtube.com/live/..." onchange="setL(\'url\',this.value)"><label>লাইভের শিরোনাম</label><input value="'+esc(c.title)+'" onchange="setL(\'title\',this.value)"><label>কোন ম্যাচের স্কোর দেখাবে</label><select onchange="setL(\'m\',this.value)">'+o+'</select><label>পরবর্তী লাইভের নোট (লাইভ বন্ধ থাকলে দেখাবে)</label><input value="'+esc(c.next)+'" onchange="setL(\'next\',this.value)"><p class="hint">লিংক দিয়ে "লাইভ চালু" করে নিচের প্রকাশ করুন চাপুন। স্কোর বদলালে আবার প্রকাশ করতে হবে।</p></div>'}
var MK='<h2>🖼️ স্লাইড ব্যানার</h2>',_ad=window.adminPg;
window.adminPg=function(){var h=_ad(),s=adminSec();return h.indexOf(MK)>=0?h.replace(MK,s+MK):s+h};
var _r=window.render;window.render=function(){_r();lvUpdate()};
if(typeof render==='function')render();
})();
