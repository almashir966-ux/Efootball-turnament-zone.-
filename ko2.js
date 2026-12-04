/* ko.js v3 */
(function(){
var F='"Hind Siliguri",sans-serif',GOLD='#ffc83d',SILV='#cfd8e3',koTh='auto';
var THEMES={auto:['অটো (রাউন্ড অনুযায়ী)','',''],gold:['গোল্ড রয়্যাল','ref',GOLD],neon:['নিয়ন গ্রিন','r16','#b6ff2e'],ice:['আইস ব্লু','sf','#38bdf8'],fire:['ফায়ার রেড','qf','#ff5a2a'],royal:['রয়্যাল পার্পল','rays','#a855f7'],silver:['সিলভার','runner',SILV],carbon:['কার্বন','carbon','#f1f5f9']};
var PREV={auto:'linear-gradient(135deg,#1a3d10,#3a2a05)',gold:'linear-gradient(135deg,#0a0a0a,#5a4300)',neon:'repeating-linear-gradient(60deg,#07110a 0 6px,#1d4a14 6px 7px)',ice:'linear-gradient(180deg,#0e4a6a,#060b12)',fire:'linear-gradient(160deg,#120805 45%,#7a2a10 46% 70%,#120805 71%)',royal:'repeating-conic-gradient(#08080f 0 8deg,#3b1a66 8deg 16deg)',silver:'repeating-linear-gradient(135deg,#0b0e13 0 6px,#2a3140 6px 8px)',carbon:'repeating-linear-gradient(45deg,#0b0b0b 0 4px,#1a1a1a 4px 8px)'};
function rrect(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)}
function fit(x,t,max,size,wt){var s=size;x.font=wt+' '+s+'px '+F;while(x.measureText(t).width>max&&s>12){s-=1;x.font=wt+' '+s+'px '+F}}
function sp(x,p){if('letterSpacing' in x)x.letterSpacing=p+'px'}
function en(i,n){var d=n-1-i;return d===0?'FINAL':d===1?'SEMI FINAL':d===2?'QUARTER FINAL':d===3?'ROUND OF 16':'KNOCKOUT'}
function tn(t){return t.id?nm(t.id):t.l}
function ord(n){return n===1?'1ST':n===2?'2ND':n===3?'3RD':n+'TH'}
function groupOf(id){for(var i=0;i<L.length;i++)if(S.groups[L[i]].indexOf(id)>=0)return L[i];return null}
window.rounds=function(){var n=L.length,Wn=[],Rn=[],i;
 for(i=0;i<n;i+=2){Wn.push([[L[i],1],[L[i+1],1]]);Rn.push([[L[i],2],[L[i+1],2]])}
 var o=Wn.length===1?[Wn[0],Rn[0]]:Wn.length===2?[Wn[0],Rn[1],Wn[1],Rn[0]]:[Wn[0],Rn[1],Wn[2],Rn[3],Wn[1],Rn[0],Wn[3],Rn[2]];
 var R=[o.map(function(p){return p.map(function(z){var g=z[0],pos=z[1],s=done(g)?stand(g)[pos-1]:null;return s?{id:s.id,l:g+pos}:{id:null,l:g+pos}})})];
 var names={16:'রাউন্ড ১৬',8:'কোয়ার্টার',4:'সেমি ফাইনাল',2:'ফাইনাল'},size=o.length*2,r=0,out=[];
 while(true){var ms=R[r].map(function(t,i){var k=r+'-'+i,res=S.ko[k]||{},w=null;
   if(t[0].id&&t[1].id&&res.sa!=null&&res.sb!=null){w=res.sa>res.sb?0:res.sb>res.sa?1:(res.pa>res.pb?0:res.pb>res.pa?1:null)}
   return{k:k,t:t,res:res,w:w}});
  out.push({name:names[size]||('রাউন্ড '+size),ms:ms});
  if(ms.length<2)break;
  var nx=[];for(var q=0;q<ms.length;q+=2)nx.push([0,1].map(function(j){var m=ms[q+j];return m.w!=null?m.t[m.w]:{id:null,l:'বিজয়ী'}}));
  R.push(nx);r++;size/=2}
 return out};
function rays(x,cx,cy,col,n){for(var i=0;i<n;i+=2){var a=i*2*Math.PI/n,b=a+Math.PI/n;x.fillStyle=col;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+1200*Math.cos(a),cy+1200*Math.sin(a));x.lineTo(cx+1200*Math.cos(b),cy+1200*Math.sin(b));x.closePath();x.fill()}}
function dia(x,a,b,s,c){x.fillStyle=c;x.beginPath();x.moveTo(a,b-s);x.lineTo(a+s,b);x.lineTo(a,b+s);x.lineTo(a-s,b);x.closePath();x.fill()}
function bg(x,W,H,C,kind){
 if(kind==='r16'){x.fillStyle='#07110a';x.fillRect(0,0,W,H);x.strokeStyle=C+'28';x.lineWidth=1.5;var s=34,h=s*Math.sqrt(3);
  for(var row=-1;row<H/h+1;row++)for(var col=-1;col<W/(1.5*s)+1;col++){var cx=col*1.5*s,cy=row*h+((col&1)?h/2:0);x.beginPath();for(var a=0;a<6;a++){var g=Math.PI/3*a;x.lineTo(cx+s*Math.cos(g),cy+s*Math.sin(g))}x.closePath();x.stroke()}
  x.strokeStyle=C;x.lineWidth=4;x.beginPath();x.moveTo(70,30);x.lineTo(W-70,30);x.lineTo(W-30,70);x.lineTo(W-30,H-70);x.lineTo(W-70,H-30);x.lineTo(70,H-30);x.lineTo(30,H-70);x.lineTo(30,70);x.closePath();x.stroke()}
 else if(kind==='qf'){x.fillStyle='#070d0a';x.fillRect(0,0,W,H);x.fillStyle=C+'30';x.beginPath();x.moveTo(0,H*.62);x.lineTo(W,H*.36);x.lineTo(W,H*.56);x.lineTo(0,H*.84);x.closePath();x.fill();
  x.strokeStyle=C+'66';x.lineWidth=3;for(var k=0;k<3;k++){x.beginPath();x.moveTo(0,H*.60-k*18);x.lineTo(W,H*.34-k*18);x.stroke()}
  x.fillStyle=C;x.beginPath();x.moveTo(0,0);x.lineTo(190,0);x.lineTo(0,190);x.fill();x.beginPath();x.moveTo(W,H);x.lineTo(W-190,H);x.lineTo(W,H-190);x.fill();
  x.strokeStyle=C+'99';x.lineWidth=2;x.strokeRect(34,34,W-68,H-68)}
 else if(kind==='sf'){x.fillStyle='#060b12';x.fillRect(0,0,W,H);[[.0,.3],[.35,.65],[.7,1]].forEach(function(p){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,C+'55');g.addColorStop(1,C+'00');x.fillStyle=g;x.beginPath();x.moveTo(W/2-30,0);x.lineTo(W/2+30,0);x.lineTo(W*p[1],H);x.lineTo(W*p[0],H);x.closePath();x.fill()});
  x.strokeStyle=C;x.lineWidth=4;rrect(x,30,30,W-60,H-60,40);x.stroke();x.strokeStyle=C+'66';x.lineWidth=2;rrect(x,46,46,W-92,H-92,28);x.stroke()}
 else if(kind==='final'||kind==='champ'){x.fillStyle='#100b02';x.fillRect(0,0,W,H);var cy2=H*.42,g2=x.createRadialGradient(W/2,cy2,10,W/2,cy2,W*.85);g2.addColorStop(0,GOLD+'66');g2.addColorStop(1,'#100b0200');x.fillStyle=g2;x.fillRect(0,0,W,H);
  rays(x,W/2,cy2,GOLD+'16',28);
  if(kind==='champ'){var sd=7,cols=[GOLD,'#fff','#b6ff2e'];for(var i=0;i<80;i++){sd=(sd*9301+49297)%233280;var px=sd/233280*W;sd=(sd*9301+49297)%233280;var py=sd/233280*H;x.save();x.translate(px,py);x.rotate(i);x.fillStyle=cols[i%3]+'cc';x.fillRect(-4,-8,8,16);x.restore()}}
  x.strokeStyle=GOLD;x.lineWidth=5;x.strokeRect(30,30,W-60,H-60);x.strokeStyle=GOLD+'77';x.lineWidth=2;x.strokeRect(46,46,W-92,H-92);[[30,30],[W-30,30],[30,H-30],[W-30,H-30]].forEach(function(p){dia(x,p[0],p[1],14,GOLD)})}
 else if(kind==='ref'){x.fillStyle='#0a0a0a';x.fillRect(0,0,W,H);var g3=x.createRadialGradient(W/2,H*.45,10,W/2,H*.45,W*.7);g3.addColorStop(0,C+'26');g3.addColorStop(1,'#0a0a0a00');x.fillStyle=g3;x.fillRect(0,0,W,H);
  x.strokeStyle=C;x.lineWidth=2;x.strokeRect(34,34,W-68,H-68);x.fillStyle=C;x.fillRect(W/2-90,30,180,8);x.fillRect(W/2-90,H-38,180,8);x.fillRect(30,H*.22,8,H*.56);x.fillRect(W-38,H*.22,8,H*.56)}
 else if(kind==='rays'){x.fillStyle='#08080f';x.fillRect(0,0,W,H);rays(x,W/2,H*.4,C+'1c',28);x.strokeStyle=C;x.lineWidth=5;x.strokeRect(30,30,W-60,H-60);x.strokeStyle=C+'77';x.lineWidth=2;x.strokeRect(46,46,W-92,H-92);[[30,30],[W-30,30],[30,H-30],[W-30,H-30]].forEach(function(p){dia(x,p[0],p[1],14,C)})}
 else if(kind==='carbon'){x.fillStyle='#0a0a0a';x.fillRect(0,0,W,H);x.fillStyle='#141414';for(var cy3=0;cy3<H;cy3+=10)for(var cx3=((cy3/10)%2)*10;cx3<W;cx3+=20)x.fillRect(cx3,cy3,10,10);x.strokeStyle=C;x.lineWidth=3;rrect(x,30,30,W-60,H-60,18);x.stroke();x.fillStyle=C;x.fillRect(W/2-70,26,140,8);x.fillRect(W/2-70,H-34,140,8)}
 else{x.fillStyle='#0b0e13';x.fillRect(0,0,W,H);x.strokeStyle=SILV+'18';x.lineWidth=12;for(var i2=-H;i2<W;i2+=46){x.beginPath();x.moveTo(i2,0);x.lineTo(i2+H,H);x.stroke()}
  x.fillStyle=SILV+'22';x.beginPath();x.moveTo(0,0);x.lineTo(W,0);x.lineTo(W,120);x.lineTo(0,60);x.closePath();x.fill();
  x.strokeStyle=C;x.lineWidth=4;x.strokeRect(30,30,W-60,H-60);x.lineWidth=8;[[30,30,1,1],[W-30,30,-1,1],[30,H-30,1,-1],[W-30,H-30,-1,-1]].forEach(function(p){x.beginPath();x.moveTo(p[0]+p[2]*60,p[1]);x.lineTo(p[0],p[1]);x.lineTo(p[0],p[1]+p[3]*60);x.stroke()})}}
var GD={hexc:'r16',band:'qf',spot:'sf',ray:'rays',carbon:'carbon'};
var _bd=window.bgD;window.bgD=function(x,W,H,C,D){if(GD[D])bg(x,W,H,C,GD[D]);else _bd(x,W,H,C,D)};
function trophy(x,cx,y,s,K){x.save();x.translate(cx,y);x.scale(s,s);var g=x.createLinearGradient(-40,0,40,110);g.addColorStop(0,'#fff3b0');g.addColorStop(.5,K);g.addColorStop(1,'#b8860b');x.fillStyle=g;x.strokeStyle=g;x.lineWidth=8;
 x.beginPath();x.moveTo(-42,0);x.lineTo(42,0);x.bezierCurveTo(42,36,30,62,10,68);x.lineTo(-10,68);x.bezierCurveTo(-30,62,-42,36,-42,0);x.closePath();x.fill();
 x.beginPath();x.arc(-42,24,20,Math.PI/2,Math.PI*1.5);x.stroke();x.beginPath();x.arc(42,24,20,-Math.PI/2,Math.PI/2);x.stroke();
 x.fillRect(-9,66,18,24);x.fillRect(-24,90,48,9);x.fillRect(-34,99,68,10);x.restore()}
function photoSq(x,im,ch,cx,cy,s,K){var hs=s/2;x.save();rrect(x,cx-hs,cy-hs,s,s,34);x.fillStyle='#16130a';x.fill();
 if(im){x.clip();var sc=Math.max(s/im.width,s/im.height);x.drawImage(im,cx-im.width*sc/2,cy-im.height*sc/2,im.width*sc,im.height*sc)}else{x.fillStyle=K;x.font='800 110px '+F;x.textAlign='center';x.fillText(ch,cx,cy+38)}
 x.restore();var g=x.createLinearGradient(cx-hs,cy-hs,cx+hs,cy+hs);g.addColorStop(0,'#ffffffdd');g.addColorStop(.5,K);g.addColorStop(1,K+'88');x.strokeStyle=g;x.lineWidth=10;rrect(x,cx-hs,cy-hs,s,s,34);x.stroke();x.strokeStyle=K+'55';x.lineWidth=2;rrect(x,cx-hs-14,cy-hs-14,s+28,s+28,44);x.stroke()}
function koFill(){var R=rounds(),kr=$('#kr'),cur=kr.value;kr.innerHTML=R.map(function(r,i){return '<option value="'+i+'">'+esc(r.name)+'</option>'}).join('');if(cur&&R[cur])kr.value=cur;koMatches();
 var f=R[R.length-1].ms[0],kf=$('#kf'),c2=kf.value;kf.innerHTML=[0,1].map(function(i){return '<option value="'+i+'">'+esc(tn(f.t[i]))+'</option>'}).join('');if(c2)kf.value=c2}
function koMatches(){var R=rounds(),r=R[+$('#kr').value]||R[0];$('#kk').innerHTML=r.ms.map(function(m,i){return '<option value="'+i+'">'+esc(tn(m.t[0])+' vs '+tn(m.t[1]))+'</option>'}).join('');koDef()}
function koDef(){var R=rounds(),r=R[+$('#kr').value]||R[0],m=r&&r.ms[+$('#kk').value],q=(m&&m.res)||{};$('#cd').value=q.d||'';$('#ctm').value=q.t||''}
function koSync(){var T=$('#ct').value,g=(T==='k'||T==='w'||T==='u'||T==='f');[$('#cg'),$('#cm')].forEach(function(e){e.style.display=g?'none':'';e.previousElementSibling.style.display=g?'none':''});$('#kbox').style.display=T==='k'?'':'none';$('#fbox').style.display=T==='f'?'':'none'}
window.pickT=function(k){koTh=k;document.querySelectorAll('.dsb[data-th]').forEach(function(b){b.classList.toggle('on',b.dataset.th===k)});drawCard()};
var _st=window.studio;
window.studio=function(){
 var th='<h2 style="justify-content:center">থিম টেমপ্লেট (নকআউট/ফাইনাল কার্ড)</h2><div class="dsg">'+Object.keys(THEMES).map(function(k){return '<button class="dsb'+(koTh===k?' on':'')+'" data-th="'+k+'" onclick="pickT(\''+k+'\')"><i style="background:'+PREV[k]+'"></i><span>'+THEMES[k][0]+'</span></button>'}).join('')+'</div>';
 var nd=[['hexc','হেক্স','repeating-linear-gradient(60deg,#07110a 0 6px,#1d4a14 6px 7px)'],['band','ব্যান্ড','linear-gradient(160deg,#070d0a 45%,#2c5a10 46% 70%,#070d0a 71%)'],['spot','স্পটলাইট','linear-gradient(180deg,#1d4d1a,#060b12)'],['ray','রশ্মি','repeating-conic-gradient(#08080f 0 8deg,#1c3a14 8deg 16deg)'],['carbon','কার্বন','repeating-linear-gradient(45deg,#0b0b0b 0 4px,#171717 4px 8px)']].map(function(d){return '<button class="dsb" data-k="'+d[0]+'" onclick="pickD(\''+d[0]+'\')"><i style="background:'+d[2]+'"></i><span>'+d[1]+'</span></button>'}).join('');
 return _st().replace(/<option value="q">[^<]*<\/option>/,'<option value="q">গ্রুপের কোয়ালিফাইড (বিজয়ী ও রানার-আপ)</option>').replace('<option value="m">ম্যাচ / ফলাফল</option>','<option value="m">গ্রুপ ম্যাচ / ফলাফল</option><option value="k">নকআউট ম্যাচ (রাউন্ড ১৬/কোয়ার্টার/সেমি/ফাইনাল)</option><option value="f">ফাইনালিস্ট কার্ড</option><option value="w">ফাইনাল বিজয়ী (চ্যাম্পিয়ন)</option><option value="u">ফাইনাল রানার-আপ</option>').replace('<select id="cm" onchange="mDef();drawCard()"></select>','<select id="cm" onchange="mDef();drawCard()"></select><div id="kbox" style="display:none"><label>নকআউট রাউন্ড</label><select id="kr"></select><label>নকআউট ম্যাচ</label><select id="kk"></select></div><div id="fbox" style="display:none"><label>কোন ফাইনালিস্ট</label><select id="kf"></select></div>').replace('<h2 style="justify-content:center">ডিজাইন বাছুন</h2>',th+'<h2 style="justify-content:center">গ্রুপ কার্ডের ডিজাইন</h2>').replace(/(<button class="dsb minimal[^"]*"[^>]*>.*?<\/button>)/,'$1'+nd)};
var _r=window.render;
window.render=function(){_r();if(pg==='cards'&&$('#kr')){koFill();$('#ct').onchange=function(){koSync();drawCard()};$('#kr').onchange=function(){koMatches();drawCard()};$('#kk').onchange=function(){koDef();drawCard()};$('#kf').onchange=function(){drawCard()};koSync()}};
var _dc=window.drawCard;
window.drawCard=async function(){var T=($('#ct')||{}).value;if(T!=='k'&&T!=='w'&&T!=='u'&&T!=='f')return _dc();
 var tk=++ctk,cv=$('#cv');if(!cv)return;var x=cv.getContext('2d'),W=720,H=900,C=cardC,R=rounds();
 var ri=T==='k'?(+$('#kr').value||0):R.length-1,r=R[ri]||R[0],m=r.ms[T==='k'?(+$('#kk').value||0):0];if(!m)return;
 var a=m.t[0],b=m.t[1],res=m.res||{},fin=!!(a.id&&b.id&&res.sa!=null&&res.sb!=null),isF=ri===R.length-1;
 var f=R[R.length-1].ms[0],wid=null,lid=null;if(f.w!=null){wid=f.t[f.w].id;lid=f.t[1-f.w].id}
 var fi=T==='f'?(+$('#kf').value||0):0,ids=T==='k'?[a.id,b.id]:T==='f'?[f.t[fi].id]:[T==='w'?wid:lid];
 var ims=await Promise.all(ids.map(function(id){return ldI(id?mm(id).ph:null)}));if(tk!==ctk)return;
 var auto=T==='w'?'champ':T==='u'?'runner':T==='f'?'ref':isF?'final':ri===R.length-2?'sf':ri===R.length-3?'qf':'r16';
 var kind=koTh==='auto'?auto:THEMES[koTh][1],K=koTh==='auto'?(auto==='final'||auto==='champ'||auto==='ref'?GOLD:auto==='runner'?SILV:C):THEMES[koTh][2];
 bg(x,W,H,K,kind);x.textAlign='center';x.fillStyle='#fff';
 if(T==='f'){var me=f.t[fi],ot=f.t[1-fi],id=me.id,g=id?groupOf(id):null,st=g?stand(g):[],ix=st.map(function(z){return z.id}).indexOf(id),row=ix>=0?st[ix]:null;
  sp(x,5);x.fillStyle=K;x.font='700 19px '+F;x.fillText('EFOOTBALL  ·  TOURNAMENT ZONE',W/2,64);sp(x,0);
  trophy(x,360,84,1,K);
  sp(x,3);x.fillStyle=K;x.font='800 56px '+F;x.fillText('THE GRAND FINAL',W/2,262);sp(x,0);
  x.font='22px '+F;x.fillText('★  ★  ★  ★  ★',W/2,300);
  photoSq(x,ims[0],id?ini(nm(id)):'?',360,440,220,K);
  sp(x,12);x.fillStyle=K;x.font='700 36px '+F;x.fillText('FINALIST',W/2+6,612);sp(x,0);
  x.strokeStyle=K;x.lineWidth=2;[-12,0,12].forEach(function(d){var w=d===0?110:60;x.beginPath();x.moveTo(60,602+d);x.lineTo(60+w,602+d);x.moveTo(W-60,602+d);x.lineTo(W-60-w,602+d);x.stroke()});
  x.fillStyle=K;if(id)fit(x,nm(id),560,56,'800');else x.font='800 56px '+F;x.fillText(id?nm(id):'TBD',W/2,668);
  x.fillStyle=K+'cc';x.font='700 20px '+F;sp(x,2);x.fillText(row?'GROUP '+g+'  ·  '+ord(ix+1)+' PLACE':'FINAL STAGE',W/2,698);sp(x,0);
  x.strokeStyle=K;x.lineWidth=2;x.strokeRect(55,712,610,54);
  var cols=[['P',row?row.p:0],['W',row?row.w:0],['D',row?row.d:0],['L',row?row.l:0],['GD',row?((row.gf-row.ga>0?'+':'')+(row.gf-row.ga)):0],['PTS',row?row.pts:0]];
  cols.forEach(function(c,k){var cx=105+k*102;x.fillStyle='#fff9';x.font='600 14px '+F;x.fillText(c[0],cx,731);x.fillStyle=c[0]==='PTS'?K:'#fff';x.font='800 28px '+F;x.fillText(c[1],cx,758)});
  function line(mt,lbl,y){var t='';if(mt&&id){var j=mt.t[0].id===id?0:mt.t[1].id===id?1:-1;if(j>=0){var o=mt.t[1-j],rs=mt.res||{};
    if(rs.sa!=null&&rs.sb!=null&&o.id){var my=j?rs.sb:rs.sa,op=j?rs.sa:rs.sb,wn=mt.w===j?'WON':mt.w===(1-j)?'LOST':'DRAW';t=lbl+'  ·  '+wn+' '+my+'-'+op+(rs.pa!=null&&rs.sa===rs.sb?' (PEN '+(j?rs.pb:rs.pa)+'-'+(j?rs.pa:rs.pb)+')':'')+'  ·  vs '+tn(o)}
    else t=lbl+'  ·  UPCOMING  ·  vs '+tn(o)}}
   if(t){x.fillStyle='#ffffffcc';x.font='600 17px '+F;x.fillText(t,W/2,y)}}
  var pv=R.length>1?R[R.length-2]:null,sm=pv&&pv.ms.filter(function(z){return z.t[0].id===id||z.t[1].id===id})[0];
  line(sm,en(R.length-2,R.length),792);line(f,'FINAL',814);
  var gr=x.createLinearGradient(40,0,680,0);gr.addColorStop(0,K+'cc');gr.addColorStop(.5,K);gr.addColorStop(1,K+'cc');x.fillStyle=gr;x.beginPath();x.moveTo(52,828);x.lineTo(668,828);x.lineTo(652,862);x.lineTo(68,862);x.closePath();x.fill();
  x.fillStyle='#0b0b0b';x.font='800 16px '+F;sp(x,2);x.fillText('GRAND FINAL  ·  '+S.cfg.title.toUpperCase(),W/2,851);sp(x,0);return}
 x.font='800 40px '+F;x.fillStyle='#fff';x.fillText('EFOOTBALL',W/2,110);x.fillStyle=K;x.font='700 22px '+F;x.fillText('TOURNAMENT ZONE  ·  '+S.cfg.title.toUpperCase(),W/2,150);
 if(T==='k'){var rn=en(ri,R.length);
  x.fillStyle='#fff';x.font='800 64px '+F;x.fillText(fin?'FULL TIME':isF?'GRAND FINAL':'MATCH UPDATE',W/2,250);
  x.fillStyle=K;rrect(x,W/2-160,274,320,42,kind==='r16'||kind==='qf'?6:21);x.fill();x.fillStyle='#0b1a05';x.font='800 24px '+F;x.fillText(rn,W/2,305);
  circ(x,ims[0],a.id?ini(nm(a.id)):'?',170,470,100,K);circ(x,ims[1],b.id?ini(nm(b.id)):'?',550,470,100,K);
  x.fillStyle='#fff';x.font='800 '+(fin?80:60)+'px '+F;x.fillText(fin?res.sa+' - '+res.sb:'VS',W/2,495);
  if(fin&&res.sa===res.sb&&res.pa!=null){x.fillStyle=K;x.font='700 24px '+F;x.fillText('PEN '+res.pa+' - '+res.pb,W/2,540)}
  x.fillStyle=K;fit(x,tn(a),240,32,'700');x.fillText(tn(a),170,640);fit(x,tn(b),240,32,'700');x.fillText(tn(b),550,640);
  if(m.w!=null){x.fillStyle='#fff';x.font='700 20px '+F;x.fillText('WINNER',m.w?550:170,672)}
  var dv=$('#cd').value,tv=$('#ctm').value,iv=$('#ci').value.trim()||'-',ds=dv?new Date(dv+'T00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}).toUpperCase():'TBA',ts='TBA';if(tv){var q2=tv.split(':'),h2=+q2[0];ts=(h2%12||12)+':'+q2[1]+(h2<12?' AM':' PM')}
  [['MATCH ID',iv],['DATE',ds],['TIME',ts]].forEach(function(z,k){var cx=150+k*210;x.strokeStyle=K;x.lineWidth=2;x.fillStyle='#ffffff10';
   if(kind==='sf'||kind==='final'||kind==='rays'){rrect(x,cx-95,705,190,100,22);x.fill();x.stroke()}else if(kind==='qf'||kind==='ref'){x.beginPath();x.moveTo(cx-80,705);x.lineTo(cx+95,705);x.lineTo(cx+80,805);x.lineTo(cx-95,805);x.closePath();x.fill();x.stroke()}else x.strokeRect(cx-95,705,190,100);
   x.fillStyle='#fff9';x.font='600 18px '+F;x.textAlign='center';x.fillText(z[0],cx,738);x.fillStyle='#fff';x.font='800 26px '+F;x.fillText(z[1],cx,780)})}
 else{var win=T==='w',id2=win?wid:lid,nmv=id2?nm(id2):null;
  if(win)trophy(x,360,150,1.15,K);else{x.font='100px sans-serif';x.fillStyle='#fff';x.fillText('🥈',W/2,262)}
  x.fillStyle=K;x.font='800 '+(win?80:72)+'px '+F;x.fillText(win?'CHAMPION':'RUNNER-UP',W/2,375);
  x.strokeStyle=K;x.lineWidth=win?9:6;x.beginPath();x.arc(360,545,(win?120:108)+12,0,7);x.stroke();
  circ(x,ims[0],nmv?ini(nmv):'?',360,545,win?120:108,K);
  x.fillStyle='#fff';if(nmv)fit(x,nmv,560,52,'800');else x.font='800 52px '+F;x.fillText(nmv||'TBD',W/2,728);
  x.fillStyle='#fff9';x.font='600 22px '+F;x.fillText(nmv?(win?'WINNER OF '+S.cfg.title.toUpperCase():'WELL PLAYED · GREAT FIGHT'):'ফাইনাল শেষ হলে নাম আসবে',W/2,772);
  if(nmv&&f.res&&f.res.sa!=null){x.fillStyle=K;x.font='700 22px '+F;x.fillText('FINAL  '+nm(f.t[0].id)+'  '+f.res.sa+' - '+f.res.sb+'  '+nm(f.t[1].id),W/2,808)}}
 x.textAlign='center';x.fillStyle='#fff9';x.font='600 20px '+F;x.fillText('ENTRY '+S.cfg.fee.toUpperCase()+' · '+S.cfg.groups+' GROUPS',W/2,H-(T==='k'?55:42))};
if(typeof render==='function')render();
})();
