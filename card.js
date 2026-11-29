(function(){
var F='"Hind Siliguri",sans-serif';
function rrect(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)}
function fit(x,t,max,size,wt){var s=size;x.font=wt+' '+s+'px '+F;while(x.measureText(t).width>max&&s>12){s-=1;x.font=wt+' '+s+'px '+F}}
function head(x,C,W){x.fillStyle=C;x.beginPath();x.arc(360,78,34,0,7);x.fill();x.fillStyle='#0b1a05';x.fillRect(326,70,68,7);x.fillRect(326,84,68,7);
 x.textAlign='center';x.fillStyle='#fff';x.font='800 40px '+F;x.fillText('EFOOTBALL',W/2,150);x.fillStyle=C;x.font='700 20px '+F;x.fillText('TOURNAMENT ZONE  ·  '+S.cfg.title.toUpperCase(),W/2,182)}
function hex(x,C,cx,cy,r,ch){x.fillStyle=C;x.beginPath();for(var i=0;i<6;i++){var a=Math.PI/3*i-Math.PI/2;x.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}x.closePath();x.fill();x.fillStyle='#0b1a05';x.font='800 '+Math.round(r*1.3)+'px '+F;x.textAlign='center';x.fillText(ch,cx,cy+r*.45)}
function pill(x,C,W){var g=x.createLinearGradient(40,0,680,0);g.addColorStop(0,C);g.addColorStop(1,C+'99');x.fillStyle=g;rrect(x,40,806,640,36,18);x.fill();x.fillStyle='#0b1a05';x.font='800 18px '+F;x.textAlign='center';x.fillText('ENTRY '+S.cfg.fee.toUpperCase()+'  ·  '+(S.cfg.groups*S.cfg.per)+' TEAMS  ·  '+S.cfg.groups+' GROUPS',W/2,830)}
function grpHead(x,C,W,g){x.fillStyle='#fff';x.font='700 24px '+F;x.textAlign='center';x.fillText('G R O U P',W/2,236);hex(x,C,W/2,292,44,g);
 x.strokeStyle=C+'66';x.lineWidth=2;x.beginPath();x.moveTo(60,292);x.lineTo(290,292);x.moveTo(430,292);x.lineTo(660,292);x.stroke()}
function table(x,C,W,g,st,ims){var per=S.cfg.per,ok=done(g);grpHead(x,C,W,g);
 var by=352,gr=x.createLinearGradient(40,0,680,0);gr.addColorStop(0,C+'cc');gr.addColorStop(1,C);x.fillStyle=gr;rrect(x,40,by,640,34,17);x.fill();
 x.fillStyle='#0b1a05';x.font='800 18px '+F;x.textAlign='center';x.fillText('#',95,by+24);x.textAlign='left';x.fillText('TEAM',204,by+24);x.textAlign='center';
 [['P',420],['W',465],['D',510],['L',555],['GD',603],['PTS',650]].forEach(function(c){x.fillText(c[0],c[1],by+24)});
 var top=by+42,rh=Math.min(80,Math.floor((770-top)/per)-8);
 for(var i=0;i<per;i++){var t=st[i],y=top+i*(rh+8),q=ok&&i<2,n=t?nm(t.id):null,cy=y+rh/2,s=t||{p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0};
  if(q){var rg=x.createLinearGradient(40,0,680,0);rg.addColorStop(0,C+'55');rg.addColorStop(1,C+'1f');x.fillStyle=rg;rrect(x,40,y,640,rh,rh/2);x.fill();x.strokeStyle=C;x.lineWidth=2;x.stroke();x.fillStyle=C;x.fillRect(44,cy-18,4,36)}
  else{x.fillStyle='rgba(0,0,0,.45)';rrect(x,40,y,640,rh,rh/2);x.fill();x.strokeStyle='#ffffff18';x.lineWidth=1.5;x.stroke()}
  x.beginPath();x.arc(95,cy,rh*.27,0,7);if(q){x.fillStyle=C;x.fill()}else{x.strokeStyle=C+'88';x.lineWidth=2;x.stroke()}
  x.fillStyle=q?'#0b1a05':C;x.font='800 22px '+F;x.textAlign='center';x.fillText(i+1,95,cy+8);
  circ(x,ims[i],ini(n||g),160,cy,rh*.38,C);
  x.textAlign='left';x.fillStyle='#fff';fit(x,n||g+(i+1),200,26,'800');x.fillText(n||g+(i+1),204,cy+9);
  x.textAlign='center';x.fillStyle='#ddd';x.font='600 24px '+F;[s.p,s.w,s.d,s.l].forEach(function(v,k){x.fillText(v,420+k*45,cy+9)});
  var gd=s.gf-s.ga;x.fillStyle=gd>0?'#7cff6b':gd<0?'#ff6b5e':'#ddd';x.fillText((gd>0?'+':'')+gd,603,cy+9);
  x.fillStyle=C;rrect(x,627,cy-24,46,48,12);x.fill();x.fillStyle='#0b1a05';x.font='800 32px '+F;x.fillText(s.pts,650,cy+11)}
 x.textAlign='center';x.fillStyle='#fff9';x.font='600 18px '+F;x.fillText('TOP 2 QUALIFY FOR THE KNOCKOUT STAGE',W/2,792)}
function qual(x,C,W,g,st,ims){var sz=S.cfg.groups*2,rn=sz>=16?'ROUND OF 16':sz===8?'QUARTER FINAL':sz===4?'SEMI FINAL':'KNOCKOUT';var ok=done(g);grpHead(x,C,W,g);
 x.textAlign='center';x.fillStyle=C;x.font='800 32px '+F;x.fillText('QUALIFIED FOR',W/2,385);x.fillStyle='#fff';x.font='800 52px '+F;x.fillText(rn,W/2,445);
 if(!ok){x.fillStyle='#fff9';x.font='600 20px '+F;x.fillText('গ্রুপের সব ম্যাচ শেষ হলে নাম আসবে',W/2,790)}
 [0,1].forEach(function(i){var t=ok?st[i]:null,n=t?nm(t.id):null,cx=i?520:200,gd=t?t.gf-t.ga:0;
  x.fillStyle='#ffffff0d';rrect(x,cx-150,478,300,288,34);x.fill();x.strokeStyle=C;x.lineWidth=2;x.stroke();
  circ(x,ok?ims[i]:null,ok?ini(n||g):'?',cx,565,72,C);
  x.fillStyle=C;rrect(x,cx-80,650,160,34,17);x.fill();x.fillStyle='#0b1a05';x.font='800 18px '+F;x.textAlign='center';x.fillText(g+(i+1)+' · '+(i?'RUNNER-UP':'WINNER'),cx,674);
  x.fillStyle='#fff';fit(x,n||g+(i+1),270,32,'800');x.fillText(n||'TBD',cx,722);
  x.fillStyle='#fff9';x.font='600 17px '+F;if(t)x.fillText('P'+t.p+' W'+t.w+' D'+t.d+' L'+t.l+' · GD '+(gd>0?'+':'')+gd+' · '+t.pts+' PTS',cx,750)})}
window.drawCard=async function(){var tk=++ctk,cv=$('#cv');if(!cv)return;var x=cv.getContext('2d'),W=720,H=900,C=cardC,D=cardD,g=$('#cg').value,T=$('#ct').value,st=stand(g),m=S.m[+$('#cm').value];
 var ids=T==='m'?[m&&m.a,m&&m.b]:Array.from({length:T==='q'?2:S.cfg.per},function(_,i){return st[i]&&st[i].id});
 var ims=await Promise.all(ids.map(function(id){return ldI(id?mm(id).ph:null)}));if(tk!==ctk)return;
 bgD(x,W,H,C,D);x.textAlign='center';x.fillStyle='#fff';
 if(T==='m'){x.font='800 40px '+F;x.fillText('EFOOTBALL',W/2,110);x.fillStyle=C;x.font='700 22px '+F;x.fillText('TOURNAMENT ZONE  ·  '+S.cfg.title.toUpperCase(),W/2,150);
  if(m){var fin=m.sa!=null;x.fillStyle='#fff';x.font='800 64px '+F;x.fillText(fin?'FULL TIME':'MATCH UPDATE',W/2,250);
   x.fillStyle=C;rrect(x,W/2-130,276,260,40,D==='classic'||D==='minimal'?4:20);x.fill();x.fillStyle='#0b1a05';x.font='700 24px '+F;x.fillText('GROUP '+m.g,W/2,306);
   circ(x,ims[0],ini(nm(m.a)),170,470,100,C);circ(x,ims[1],ini(nm(m.b)),550,470,100,C);
   x.fillStyle='#fff';x.font='800 '+(fin?80:60)+'px '+F;x.fillText(fin?m.sa+' - '+m.sb:'VS',W/2,495);x.font='700 32px '+F;x.fillStyle=C;x.fillText(nm(m.a),170,640);x.fillText(nm(m.b),550,640);
   var dv=$('#cd').value,tv=$('#ctm').value,iv=$('#ci').value.trim()||'-',ds=dv?new Date(dv+'T00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}).toUpperCase():'TBA',ts='TBA';if(tv){var q=tv.split(':'),h=+q[0];ts=(h%12||12)+':'+q[1]+(h<12?' AM':' PM')}
   [['MATCH ID',iv],['DATE',ds],['TIME',ts]].forEach(function(a,k){var cx=150+k*210;x.strokeStyle=C;x.lineWidth=2;x.fillStyle='#ffffff10';
    if(D==='modern'){rrect(x,cx-95,705,190,100,22);x.fill();x.stroke()}else if(D==='sporty'){x.beginPath();x.moveTo(cx-80,705);x.lineTo(cx+95,705);x.lineTo(cx+80,805);x.lineTo(cx-95,805);x.closePath();x.fill();x.stroke()}else x.strokeRect(cx-95,705,190,100);
    x.fillStyle='#fff9';x.font='600 18px '+F;x.textAlign='center';x.fillText(a[0],cx,738);x.fillStyle='#fff';x.font='800 26px '+F;x.fillText(a[1],cx,780)})}
  x.textAlign='center';x.fillStyle='#fff9';x.font='600 20px '+F;x.fillText('ENTRY '+S.cfg.fee.toUpperCase()+' · '+S.cfg.groups+' GROUPS',W/2,H-(D==='sporty'?40:55))}
 else{head(x,C,W);if(T==='t')table(x,C,W,g,st,ims);else qual(x,C,W,g,st,ims);pill(x,C,W)}};
var _gt=window.grpTable;
window.grpTable=function(g){var h=_gt(g);return done(g)?h:h.replace(/class="([^"]*)"/g,function(m,c){return 'class="'+c.replace(/\bup\b/g,'').trim()+'"'})};
var _s=window.studio;
window.studio=function(){return _s().replace('<option value="m">ম্যাচ / ফলাফল</option>','<option value="m">ম্যাচ / ফলাফল</option><option value="q">কোয়ালিফাই (সেমি/কোয়ার্টার)</option>')};
if(typeof render==='function')render();
})();
