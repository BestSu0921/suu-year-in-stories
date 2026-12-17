function challenge(t){
 const ground=H*.745,top=H*.176,r=(ground-top)*.5,mid=ground-r+(1-out(t/1.42))*r*.68;
 sky(['#ff9b9a','#ffc799','#fff2e4','#ffab85','#ff7f46']);
 halo(X,mid,r*1.21,'#fff7bcdd');
 dot(X,mid,r,gradient(mid-r,mid+r,['#ffd098','#ffe2ba','#fff8ed','#ffffff']));
 for(let i=0;i<15;i++){
  const h=ground-11-rnd(i+75)*55;
  rect(mod(35*i-t*2,452)-15,h,38,ground-h,'#df642230')
 }
 for(let j=0;j<4;j++){
  const x=-120+t*25+j*166;
  halo(x,H*.205+j*17,115,'#ffdf7647',10)
 }
 const y=ground+H*.057;
 sky(['#ffb682','#fc8548','#ff8843','#ffc9b3'],ground,H);
 for(let i=-4;i<=4;i++){
  const x=X+i*98;
  polygon([[x,ground],[x+2,ground],[x+147*i+7,H],[x+147*i,H]],'#fff6c66e')
 }
 const p=min(1,t/3.5);
 for(let j=0;j<48;j++){
  let x=mod(j*28-p*900,505)-82;const v=rnd(j+24);
  line(x,ground+v*H*.21,x+10+rnd(j)*54,ground+v*H*.21,'#ffedb046',.75)
 }
 const ax=lerp(147-3.5*44.44*min(1.13,H/750),147,p),scale=min(1.13,H/750),lineAt=147+scale*152;
 line(lineAt-24,ground,lineAt+27,y+56,'#fffdd3',5);
 line(lineAt-12,ground,lineAt+39,y+56,'#fffdd398',2);
 for(let j=0;j<44;j++){
  const x=mod(j*23-t*85,W+60)-30;
  line(x,ground-4-rnd(j)*5,x+18*rnd(j+23),ground-4-rnd(j)*5,'#fff5b397',1)
 }
 halo(ax+70,y+4,164,'#571d13a6',8);
 place(ax,y,0,1,-.48,()=>opacity(.26,()=>sled(0,0,t,scale,false)));
 sled(ax,y,t,scale,t<3.5);
 if(t>3.43)opacity(exp(-6*abs(t-3.5)),()=>{halo(lineAt,y-39,167,'#fffceb');halo(lineAt,y-39,231,'#fff',4)});
 if(t>3.45)for(let i=0;i<47;i++){
  const u=(t-3.45)*(1+rnd(i)*.55);
  opacity(1-smooth(.55,2.13,u),()=>place(281+(rnd(i*13)-.54)*u*237,y-44-rnd(i+5)*234*u+144*u*u,i+u*5,1,1,()=>rect(0,0,4,9,['#ffe093','#ed4531','#fff','#7144b8'][i%4])))
 }
 const brown='#9b330f',race=me.race?.count?me.race:null;
 rise(t,.35,()=>{
  if(race){
   rich([['这一年，',brown],['你参加了 '+race.count+' 次体能挑战',brown]],X,H*.325,19);
   txt(race.name,X,H*.39,26,brown,800);
   if(race.time){
    const a=race.time.split(':').reduce((n,v)=>n*60+Number(v),0),n=floor(a*out((t-.62)/2.86));
    txt([floor(n/3600),floor(n/60)%60,n%60].map(fmt).join(':'),X,H*.478,75,'#eb500b',700,'center','Digits');
    txt('完  赛  用  时',X,H*.546,14,brown,700)
   }
  }else{
   txt('这一年，你完成了',X,H*.342,21,brown);
   rich([[String(me.conditioning),brown,74,700,'Digits'],[' 节体能训练课',brown,25]],X,H*.441,22)
  }
 });
 rise(t,1.7,()=>{
  txt(race?'从馆里的最后一组，':'在教练的计时器里，',X,H*.582,16,brown,500);
  txt(race?'到赛场上的最后一米。':'一组又一组，都是你练过的时间。',X,H*.616,16,brown,500)
 })
}
const demoFaces={yang:0,hu:1,li:2};
const coachY=(j,n)=>H*(.747+(j-(n-1)*.5)*.067);
function coachFace(index,x,y,r){
 const [name,,id]=data.coaches[index],slot=demoFaces[id];
 const src=img['coach-'+id]||(Number.isInteger(slot)&&img.coachDemo);
 dot(x,y,r+1.5,white);
 if(!src){
  dot(x,y,r,'#f3d6e0');txt(name[0],x,y,r*.87,berry,700);return
 }
 const demo=src===img.coachDemo,w=src.width/(demo?3:1),side=min(w,src.height);
 group(()=>{
  ctx.beginPath();ctx.arc(x,y,r,0,TWO);ctx.clip();
  ctx.drawImage(src,(demo?w*slot:0)+(w-side)/2,(src.height-side)*.36,side,side,x-r,y-r,2*r,2*r)
 })
}
function partners(t,sel,opt){
 rect(0,0,W,H,'#fff7f5');
 opacity(.52,()=>ctx.drawImage(img['6-1'],0,0,W,H));
 halo(40,H*.66,300,'#bbbcff7d',H*.43);
 const y=H*.31,r=min(112,H*.13),n=data.coaches.length;
 const manual=!opt.film&&state.pick!==null;
 const previous=manual?state.previous:max(0,sel-1);
 const dt=manual?t-state.pickedAt:t-(sel===1?2.06:sel===2?3.94:0);
 const fade=sel===previous||reduced&&!opt.film?1:smooth(0,.43,dt);
 const count=data.coaches[sel][1];
 const enter=out(t/.76);
 rise(t,.01,()=>txt('你的年度训练搭子',X,H*.12,24,graphite,800));
 opacity(enter,()=>place(X,y,0,.82+.18*enter,.82+.18*enter,()=>{
  halo(0,9,r+38,'#a35f9188');
  dot(0,0,r+8,gradient(-r,r,['#fffb','#fff6','#fff','#fff6'],-r,r));
  if(fade<1)coachFace(previous,0,0,r);
  opacity(fade,()=>coachFace(sel,0,0,r));
  const amount=reduced&&!opt.film?1:out((dt-.11)/.98),marks=min(count,160);
  for(let k=0;k<marks;k++){
   const a=-PI*.5+TWO*k/marks,b=smooth(-.09,.01,amount-k/marks);
   const size=r+14+(k%5===0?7:4)*b;
   line(cos(a)*(r+12),sin(a)*(r+12),cos(a)*size,sin(a)*size,b>.5?'#ce467b':'#fff9',1.45)
  }
  if(amount>0&&amount<1){
   const a=-PI*.5+TWO*amount;
   sparkle((r+18)*cos(a),(r+18)*sin(a),9)
  }
 }));
 const focus=fade<.5?previous:sel;
 const [label,total]=data.coaches[focus];
 rise(t,.42,()=>opacity(.26+.74*abs(fade*2-1),()=>{
  txt(label+' 教练',X,H*.506,24,plum,800);
  rich([['这一年，陪你练了  ',graphite,17,500],[String(total),berry,43,700,'Digits'],[' 次',graphite,17]],X,H*.564,17)
 }));
 data.coaches.forEach(([name,times],j)=>{
  const row=coachY(j,n),chosen=j===sel,c=chosen?berry:graphite;
  rise(t,.71+j*.12,()=>{
   if(chosen)box(29,row-H*.031,332,H*.062,16,'#ffffffa1');
   txt('0'+(j+1),45,row,20,chosen?berry:'#776782',700,'left','Digits');
   coachFace(j,94,row,min(H*.02,17));
   txt(name+' 教练',124,row,16,c,chosen?700:500,'left',sans,142);
   rich([[String(times),c,23,700,'Digits'],[' 次',c,14]],341,row,15,'right')
  },.54)
 });
 rise(t,1.16,()=>txt('总有人，陪你数完最后一组。',X,H*.882,14,'#665572',500))
}
function facade(t,sel,film){
 satin(t,'7-1','#ffd7ee','#ffd4faad');
 const n=me.venues.length,step=film||state.auto?timings[6]/n:3;
 const slide=sel>0&&(film||state.pick==null)?1-smooth(0,.56,t-step*sel):0;
 const u=mod(sel-round(slide),n),v=me.venues[u];
 rise(t,.02,()=>{
  txt('每一次到馆，都算数。',X,H*.139,26,plum,800);
  if(data.travel===2)rich([[data.cities.length+' 座城市',berry,23],['  ·  ',graphite],[n+' 家训练馆',berry,23]],X,H*.196,21);
  else txt(data.travel===1?me.home+'，'+n+' 家训练馆':'你的固定训练主场',X,H*.196,21,berry)
 });
 const y=H*.381,q=min(H/824,1);
 place(X,y+sin(1.6*t)*5,-.05+.041*cos(t),q,q,()=>{
  const p=out(t/1.18);
  ornament('7-46',0,0,318*p);
  for(let i=0;i<n;i++){
   const x=[-74,1,82][i%3],h=[-46,-8,-44][i%3];
   const k=out((t-.55-i*.18)/.62);
   if(k>0){
    const active=u===i;
    halo(x,h,26,active?'#ff057ebe':'#ffffffaa');
    dot(x,h,active?5:3,white,2);
    ornament('7-47',x,h-14-(1-k)*43+(active?3*sin(t*4):0),(active?32:21)*k,0,active?1:.63)
   }
  }
 });
 for(let i=-1;i<=1;i++){
  const d=i+slide;
  if(n===1&&i!==0)continue;
  const pos=mod(sel+i,n),s=1-.20*min(1,abs(d));
  place(X+205*d,H*.667+abs(d)*10,d*.085,s,s,()=>{
   ctx.shadowColor='#41288e50';ctx.shadowBlur=18;ctx.shadowOffsetY=9;
   prism(-101,-H*.086,202,H*.172,10,'#ffffffd6');ctx.shadowColor='transparent';
   ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-96,-H*.086+5,192,H*.172-10,7);else ctx.rect(-96,-H*.086+5,192,H*.172-10);ctx.clip();
   art(me.venues[pos][2],-96,-H*.086+5,192,H*.172-10)
  })
 }
 litFlight(281,H*.634,52,t);
 txt(v[0]+'   ·   '+v[1],X,H*.805,22,plum,700);
 txt(n>1&&!film?'左右滑动，看看你去过的馆':'熟悉的地方，藏着你这一年的坚持。',X,H*.852,14,'#734865',500)
}
function planet(t,hero=1){
 const scale=W/375*(1.02+.024*sin(1.15*t)+.32*(1-out(t/1.44)));
 const cy=H*.457+sin(1.36*t)*5;
 const a=cy-299*scale;
 rect(0,0,W,H,gradient(0,H,['#ffe4cc','#ffcf96','#ff9b40','#fc791e','#f67b1f']));
 ctx.drawImage(img['8-5'],X-187.5*scale,a,375*scale,574*scale);
 rect(0,0,W,H*.304,gradient(0,H*.304,['#fff4e2','#ffe2b4e0','#fff6e600']));
 group(()=>{
  ctx.globalCompositeOperation='lighter';
  place(X,cy,-.41,scale,scale,()=>{
   for(let k=0;k<3;k++){
    const r=178+k*24;
    const ang=t*(1.36+.29*k)+k*2.5;
    for(let i=0;i<46;i++){
     const theta=ang-i*.025,op=(1-i/46)**2;
     opacity(op*.68,()=>dot(r*cos(theta),r*.235*sin(theta),.8+op*.65,'#ffe09a'))
    }
    sparkle(r*cos(ang),r*.235*sin(ang),10+k*2,'#fff3bd')
   }
  });
  halo(181+110*cos(1.94*t),cy+42-40*cos(1.94*t),31,'#ffb54c9a',3.3);
  dust(t,57,'#fffad3',cy-185,cy+189)
 });
 opacity(hero,()=>flight(X+118+7*cos(t),cy+112,75,t,-.25));
}
const reelNames=['门头','前厅','训练区'];
const filmStops=me.first?[0,2.1,6.24,6.96,7.66]:[0,4.14/.79,4.86/.79,5.56/.79];
const filmTitles=[...(me.first?['星球']:[]),...reelNames,'全卷'];
const filmCenter=(i,n)=>X+(i-(n-1)/2)*71;
const reelFrames=[];
function filmFrame(i){
 if(reelFrames[i])return reelFrames[i];
 const b=makeBuffer(544,400);
 paintOn(b,2,()=>{
  const image=i===4?img.inside:img['film'+i],x=10,y=23,w=252,h=154;
  rect(0,0,272,200,gradient(0,200,['#fff9e8','#ffd095','#f79443','#ffba68','#ffdda9']));
  for(const v of [1,198])rect(0,v,272,1.5,'#fff9e6');
  for(const row of [6,181])for(let k=0;k<12;k++){
   const u=5+22.67*k;
   box(u,row,13,13,2.4,'#ca6d284f');box(u+.5,row+1.2,12.5,12.5,2.4,'#fff9eb')
  }
  if(i===3){
   box(x,y,w,h,5,gradient(y,y+h,['#fff7d6','#ffe7c1','#ffd7a9','#fff9e8'],0,w));
   return
  }
  box(x-2,y-2,w+4,h+4,7,white);
  group(()=>{
   box(x,y,w,h,6,'#ffeacb');ctx.clip();
   if(image){
    const k=max(w/image.width,h/image.height);
    ctx.drawImage(image,x+(w-image.width*k)/2,y+(h-image.height*k)/2,image.width*k,image.height*k)
   }
  });
  if(i!==4)rect(0,0,272,200,gradient(0,185,['#fff4','#fff0','#ffb24511','#fff0','#fff5'],0,272))
 });
 return reelFrames[i]=b
}
// Match the entrance to the door, then pull the interior itself onto the reel.
function hall(x,y,w){
 const image=img.inside,h=w*image.height/image.width;
 ctx.drawImage(image,x-w/2,y-h/2,w,h)
}
function gatePass(t,progress){
 const s=min(1,H/810),end=max((H+8)/43,(W+8)/25);
 const zoom=s*pow(end/s,progress);
 const x=X+zoom,y=lerp(H*.416+34*s,H*.5,progress);
 if(progress<1){
  for(let j=-1;j<=1;j++){
   ctx.drawImage(filmFrame(j<0?3:j),x+(272*j-136)*zoom,y-134*zoom,272*zoom+.3,200*zoom)
  }
 }
 const a=43*zoom;
 const ride=smooth(3.29,5.45,t);
 group(()=>{
  if(progress<1){
   ctx.beginPath();ctx.rect(x-zoom-.30*a,y-.5*a,.60*a,a);ctx.clip();
   ctx.globalAlpha*=smooth(.01,.22,progress)
  }
  const w=max(W,H*img.inside.width/img.inside.height)*(1.02+.22*ride);
  hall(X+7*sin(PI*ride),H*.5,w)
 })
}
function pullThrough(t){
 const k=smooth(5.28,6.24,t),s=min(1,H/810);
 const z=s*pow((H+6)/(154*s),1-k),y=lerp(H*.5,H*.416,k);
 const dx=34*sin(PI*k)*k;
 const x=X-dx;
 for(let j=-1;j<=1;j++){
  ctx.drawImage(filmFrame(j===0?4:j<0?3:1),x+(j*272-136)*z,y-100*z,272*z+.3,200*z)
 }
 group(()=>{
  box(x-126*z,y-77*z,252*z,154*z,6*z,'#ffeacb');ctx.clip();
  const w=max(W,H*img.inside.width/img.inside.height)*(1.02+.22*smooth(3.29,5.45,t));
  hall(x,y,lerp(w,252*s,k))
 })
}
function ribbonLine(q,t,track,scale,bend,curl){
 const v=q*272;
 const a=q*.86,z=cos(a),perspective=1/(1.19-.215*z),k=min(1,H/823);
 const x=X+v*scale;
 const y=H*.416+scale*(bend*(36*sin(v*.009+track*1.72+t*.35)+.00025*v*v-11));
 const rad=100*scale*(1-bend*.37*min(1,(v/274)**2));
 // Helix around a slightly tilted vertical axis. Its back passes are visible through the gaps.
 return [lerp(x,X+perspective*(203*sin(a)-12*q)*k,curl),
         lerp(y,H*.425+perspective*(32*q+43*sin(a))*k,curl),
         lerp(0,-17*k*perspective,curl),lerp(rad,(52+6*z)*k*perspective,curl),
         z]
}
function reelStrip(t,track,scale,bend,curl,margin=26){
 const columns=[],N=curl>.05?92:136;
 const first=curl>0?-5:-1,last=curl>0?7:3;
 for(let j=first;j<=last;j++){
  if(curl===0&&abs(j-track)>1.8)continue;
  const tile=filmFrame(j<0||j>2?3:j===0&&t>=5.28?4:j);
  let a=ribbonLine(j-track-.5,t,track,scale,bend,curl);
  for(let i=0;i<N;i++){
   const q=j-track+(i+1)/N-.5,b=ribbonLine(q,t,track,scale,bend,curl);
   if(q<5.1&&q>-5.3&&max(a[0],b[0])>-margin&&min(a[0],b[0])<W+margin){
    columns.push([tile,i,a,b,abs(q)])
   }
   a=b
  }
 }
 if(curl>0)columns.sort((m,n)=>m[2][4]-n[2][4]);
 for(const [tile,i,a,b,dist] of columns){
  const dx=b[0]-a[0],dy=b[1]-a[1],sx=(a[2]+b[2])/2,sy=(a[3]+b[3])/2;
  const jac=abs(dx*sy-sx*dy)/max(1,sy),extra=1+min(.76,.48/max(.2,jac));
  if(jac<.04)continue;
  group(()=>{
   ctx.translate((a[0]+b[0])/2,(a[1]+b[1])/2);
   ctx.transform(dx*extra,dy*extra,sx,sy,0,0);
   if(dist>4.15)ctx.globalAlpha*=1-smooth(4.15,5.08,dist);
   ctx.drawImage(tile,i*tile.width/N,0,tile.width/N,tile.height,-.5,-1,1,2);
   const wash=curl*(.64*smooth(.74,1.84,dist)+.21*pow(1-abs(a[4]),2));
   if(wash>.01)rect(-.52,-1,1.04,2,'rgba(255,234,211,'+wash+')')
  })
 }
}
function stripPosition(t){
 const turn=smooth(7.66,8.88,t);
 const track=smooth(6.24,6.79,t)+smooth(6.96,7.55,t)-turn;
 const bend=1-smooth(2.36,2.92,t)+.74*smooth(6.24,6.92,t);
 const travel=sin(PI*fract(track))**2*(1-turn);
 const scale=min(1,H/810)*(1-.085*travel);
 return {turn,track,bend,scale}
}
function tourFlight(t){
 // Keep the athlete on the vanishing point until the film is visible again.
 const approach=smooth(1.96,3.38,t),leave=smooth(5.28,6.42,t);
 const ride=smooth(3.42,5.29,t),bank=sin(PI*ride);
 const pass=smooth(6.35,7.57,t),turn=smooth(7.66,8.88,t);
 const x=X+lerp(118+7*cos(t),0,approach)+9*bank-62*leave+129*pass+46*turn;
 const cy=H*.457+sin(1.36*t)*5+112;
 const y=lerp(lerp(cy,H*.555,approach)-29*sin(PI*approach)+12*bank-17*ride,
              H*.477+18*sin(pass*TWO+.6),leave);
 const fy=lerp(y,H*.542,turn);
 const h=75+57*approach-26*ride-30*leave-15*turn;
 const angle=lerp(-.24,.02,approach)-.07*bank+.17*leave*cos(pass*TWO+.6)-.21*turn;
 halo(x,fy+8,h*.63,'#8e450835',h*.35);
 halo(x,fy,h*.52,'#fff7cf68');
 opacity(approach*(1-leave),()=>halo(x,H*.763-18*ride,62,'#71371245',6));
 const phase=sat((t-2.48)/3.86);
 place(x,fy,angle,1,1,()=>{
  if(phase>0&&phase<1)puppet('dive',0,.36*h,h,phase,true);
  else puppet('glide',0,.36*h,h,(t-(phase?6.34:2.48))*.64)
 })
}
// Reuse the held transparent reel when the season changes. Copy never travels with it.
let reelStill;
function heldReel(){
 if(!reelStill||reelStill.width!==round(W*pixel)||reelStill.height!==round(H*pixel)){
  reelStill=makeBuffer(W*pixel,H*pixel);
  paintOn(reelStill,pixel,()=>{
   reelStrip(8.9,1,min(1,H/810),.74,1);
   tourFlight(8.9)
  })
 }
 return reelStill
}
function reelSky(){
 sky(['#fff6ea','#ffe5c6','#ffc080','#ff953d','#ff7114']);
 halo(X,H*.416,277,'#fffff0d5')
}
function tourClock(t,id,opt){
 const start=me.first?0:2.1;
 if(opt.print||(!opt.film&&reduced))return [1.5,4.58,6.88,7.61,9.1][id+(me.first?0:1)];
 if(!opt.film&&state.pick!=null){
  const k=id+(me.first?0:1),dt=max(0,t-state.pickedAt);
  return min([1.97,5.28,6.88,7.61,9.12][k],[.7,2.1,6.24,6.96,7.66][k]+dt)
 }
 return min(8.9,start+t*(1-start/10))
}
// A soft diagonal edge clears the warm background ahead of the moving strip.
let sunset;
function clearSky(q){
 if(q>=.86)return;
 if(q<.17){reelSky();return}
 if(!sunset||sunset.width!==round(W*pixel)||sunset.height!==round(H*pixel))sunset=makeBuffer(W*pixel,H*pixel);
 paintOn(sunset,pixel,()=>{
  reelSky();
  const edge=lerp(H*1.36,-H*.42,smooth(.17,.86,q));
  ctx.globalCompositeOperation='destination-out';
  rect(0,0,W,H,gradient(edge-H*.22,edge+H*.22,['#fff0','#fff'],X+34,X-34))
 });
 ctx.drawImage(sunset,0,0,W,H)
}
function tour(t,opt){
 const open=me.first?smooth(2.01,2.71,t):1;
 const inside=smooth(2.65,3.11,t)*(1-smooth(5.84,6.36,t));
 const {turn,track,bend,scale}=stripPosition(t);
 if(open<1)planet(t,0);
 if(open>0){
  opacity(open,reelSky);
  if(t>=8.9){
   ctx.drawImage(heldReel(),0,0,W,H);
   return 0
  }
  if(t<2.92||t>=6.24)opacity(open,()=>reelStrip(t,track,scale,bend,turn));
  else if(t<=5.28)gatePass(t,smooth(2.92,3.91,t));
  else pullThrough(t);
  const spot=min(2,round(track));
  const label=t<3?smooth(2.23,2.6,t)*(1-smooth(2.69,2.95,t)):
     smooth(6.47,6.74,t)*(1-smooth(7.57,7.83,t))*smooth(.05,.4,abs(track-1.5));
  opacity(label,()=>txt(fmt(spot+1)+'   /   03     '+reelNames[spot],X,H*.622,14,'#77300d',700))
 }
 tourFlight(t);
 return inside
}
function beyond(t,id,opt){
 const visit=me.first,n=me.group;
 const time=tourClock(t,id,opt);
 const inside=tour(time,opt);
 opt.inside=inside;
 if(inside>0){
  opacity(inside,()=>{
   rect(0,0,W,H*.105,gradient(0,H*.105,['#32140097','#32140000']));
   rect(0,H*.8,W,H*.2,gradient(H*.8,H,['#32140000','#32140091']))
  })
 }
 opacity(1-inside,()=>{
  rect(0,H*.621,W,H*.38,gradient(H*.621,H,['#ff811b00','#fb7117','#be3e0b','#812400']));
  const brown='#693218';
  rise(t,.18,()=>{
   txt(visit?'这一年，你还去了':'下一站，等你来解锁',X,H*.124,18,brown,600);
   txt(visit?'全新的训练主场':'新的训练主场',X,H*.185,32,'#502312',800);
  });
  rise(t,.52,()=>{
   if(visit){
    txt(visit,X,H*.737,31,white,800);txt('你第一次走进 MOVE 综训馆',X,H*.791,18,white,600);
    if(n)rich(['在这里，你上了 ',[String(n),'#fff1b3',33],' 场综合训练团课'],X,H*.851,17);
    else txt('从一对一私教，到更多元的综合训练。',X,H*.845,16,white,500)
   }else{
    txt('MOVE 综训馆',X,H*.735,27);
    txt('和教练一起，换一种节奏。',X,H*.795,17,white,600);
    txt('来体验力量与心肺的综合训练。',X,H*.848,16,white,500)
   }
  })
 });
 if(!opt.film&&!opt.print){
  for(let j=0;j<filmTitles.length;j++){
   const x=filmCenter(j,filmTitles.length),y=H*(.665+.17*inside);
   if(j===id||inside>.25)box(x-32,y-15,64,30,16,j===id?'#fff8ea':'#371c1085');
   txt(filmTitles[j],x,y,14,j===id?'#8b360c':inside>.25?white:'#662708',j===id?800:500)
  }
 }
}
