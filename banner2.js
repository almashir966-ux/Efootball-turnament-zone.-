(function(){
var st=document.createElement('style');st.textContent='.s.hi{position:relative;isolation:isolate;overflow:hidden}.s.hi .sbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.s.hi::before{background:transparent!important}.s.hi h1,.s.hi p{text-shadow:0 2px 10px #000,0 0 3px #000}'
+'.imc{margin-top:8px}.imc img{display:block;width:100%;max-height:120px;object-fit:cover;border-radius:12px;margin-bottom:8px}.imc .row{align-items:center}.imc input[type=range]{padding:0;height:30px}';
document.head.appendChild(st);
function br(v){v=+v;return isFinite(v)&&v>=10&&v<=100?v:45}
var _home=window.home;
window.home=function(){var h=_home(),k=0;
 return h.replace(/<div class="s(?: hi)?"(?: style="[^"]*")?>(?:<img class="sbg"[^>]*>)?/g,function(){var sl=S.cfg.slides[k++]||{};
  if(isImg(sl.img))return '<div class="s hi"><img class="sbg" src="'+esc(sl.img)+'" alt="" style="filter:brightness('+(br(sl.br)/100)+')">';
  return '<div class="s">'})};
window.delImg=function(t,i){if(t==='s')S.cfg.slides[i].img='';else if(t==='a')S.cfg.admins[i].ph='';else S.members[i].ph='';mk()};
var _ad=window.adminPg;
window.adminPg=function(){return _ad().replace(/<input type="file" accept="image\/\*" onchange="upl\(this,'([sam])',(\d+)\)" aria-label="ছবি">/g,function(m,t,i){
 var o=t==='s'?S.cfg.slides[i]:t==='a'?S.cfg.admins[i]:S.members[i];if(!o)return m;
 var u=t==='s'?o.img:o.ph;if(!isImg(u))return m;
 var x=m+'<div class="imc">';
 if(t==='s'){var b=br(o.br);x+='<img src="'+esc(u)+'" alt="" style="filter:brightness('+(b/100)+')"><label>ছবির উজ্জ্বলতা: <b>'+b+'%</b></label><input type="range" min="10" max="100" step="5" value="'+b+'" oninput="this.previousElementSibling.firstElementChild.textContent=this.value+\'%\'" onchange="setS('+i+',\'br\',this.value)">'}
 return x+'<div class="row"><button class="btn g" onclick="delImg(\''+t+'\','+i+')">🗑️ ছবি মুছুন</button></div></div>'})};
if(typeof render==='function')render();
})();
