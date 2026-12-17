const mural=[0,18,2,1,6,3,19];
function cover(t,exit=0){
 const floorY=H*.64,size=min(264,H*.307),top=floorY-size;
 const loop=mod(t,18),night=smooth(1.35,3.94,loop)*(1-smooth(6.5,9.8,loop)),dawn=smooth(7,10,loop)*(1-smooth(13.4,17.9,loop));
 sky(['#5858ee','#918bfa','#c4bbff','#ffdcf0','#ffd4e5']);
 halo(304+25*cos(t),top*.52,174,'#ffd2df9c');
 halo(71+loop*13,top*.65,154,'#b9e7ff92');
 opacity(.48*(1-night),()=>{ctx.globalCompositeOperation='soft-light';art(0,-34+sin(t*.38)*11,-42,464,464)});
 opacity(night,()=>{
  sky(['#383498','#6552de','#ab86e7','#ffacb6','#fff3f5']);
  dust(t,68,'#fff3be',0,floorY);
  burst(298,top*.47,loop-2.86,127,'#ffd4bb',73,16);
  burst(55,top*.78,loop-3.76,114,'#cbdbff',58,21);
  burst(145,top*.17,loop-4.75,146,'#ffc4da',73,20)
 });
 opacity(dawn,()=>{
  sky(['#2878d7','#748dec','#b2e8fa','#ffdecb','#ffdda5']);
  mist(t,318,top*.31,86,'#e4ffe857');mist(t,49,top*.84,106,'#e5ffff67')
 });
 opacity((1-night*.85)*(1-exit),()=>{
  const cx=310+18*cos(t*.85);
  for(let i=0;i<3;i++){
   ctx.beginPath();ctx.ellipse(cx,top*.88,428+i*12,top*.815+i*8,-.23,PI,1.93*PI);
   ctx.strokeStyle=['#ffe0ad2e','#fff7da86','#ffecd632'][i];ctx.lineWidth=[6,1.25,2][i];ctx.stroke()
  }
  const a=PI+.48+1.7*fract(t*.29);
  place(cx,top*.88,-.23,1,1,()=>sparkle(440*cos(a),(top*.815+8)*sin(a),7,'#fff3d5'))
 });
 opacity(1-exit,()=>{
  group(()=>{
   ctx.shadowColor='#25104e44';ctx.shadowBlur=9;
   txt('把坚持铸成光',X,top*.54-exit*50,min(57,top*.255),white,400,'center',brush,342)
  });
  txt('每一步，都留下一点光',30,top-27,13,white,600,'left');
  txt('2026   /   PERSONAL TRAINING',360,top-26,8.5,'#ffffffe8',600,'right');
 });
 const pan=t*.492-.035*sin(t*PI)+exit*1.28;
 const pos=X-(pan%1)*(size+25);
 if(exit)rect(0,0,W,H,'rgba(59,44,102,'+exit+')');
 for(let j=-2;j<=2;j++){
  const id=mural[mod(floor(pan)+j,mural.length)],cx=pos+j*(size+25);
  if(cx<-size||cx>W+size)continue;
  const dx=(cx-X)/(size+25),away=sat(abs(dx)),sc=1-.16*away;
  place(cx,top+size*.5+away*12,exit*.1+.058*dx,sc,sc*(1-.62*exit),()=>{
   ctx.shadowColor='#3224767a';ctx.shadowBlur=23;ctx.shadowOffsetY=8;
   rect(-size/2-3,-size/2-3,size+6,size+6,'#fffef3');ctx.shadowColor='transparent';
   sleeve(id,-size/2,-size/2,size);
   const u=dx*size*1.52;
   rect(-size/2,-size/2,size,size,gradient(-size*.1,size*.23,['#fff0','#fff0','#ffffff28','#fff0','#fff0'],u-size*.69,u+size*.69))
  });
 }
 opacity(1-exit,()=>{
  sky(['#bcc1ff','#efedff','#ffffff','#ffd9e8'],floorY,H);
  halo(380,H*.99,278,'#ffb5dfcc',134);
  rect(0,floorY-3,W,6,'#8278fb');
  rect(0,floorY+3,W,1.25,'#ffe7d0');
  for(let j=0;j<16;j++){
   const x=mod(j*28-t*1.44*min(108,H*.128)+sin(t*1.27)*16,W+56)-28;
   line(x,floorY-2,x-6,floorY+2,'#ffe4deae',1.6)
  }
  for(let i=0;i<4;i++){
   ctx.beginPath();ctx.ellipse(425,H*.94,198+i*14,129+i*7,-.54,PI*.92,PI*1.85);
   ctx.strokeStyle='#ffd7be2b';ctx.lineWidth=1.3;ctx.stroke()
  }
  const oy=(H-844)*.11;
  const k=H/844;
  txt('2026',23,H*.738,89*k,'#6552ec',700,'left','Digits');
  txt('我的年度',24,H*.819,43+oy*.43,graphite,900,'left');
  txt('训练报告',24,H*.877,43+oy*.43,graphite,900,'left');
 });
 const rx=lerp(103+sin(t*1.27)*16,X,exit);
 halo(rx,floorY-45,78,'#352650b7',77);
 for(let i=0;i<32;i++){
  const u=fract(t*1.75+i/32);
  opacity(1-u,()=>line(rx-8-u*102,floorY-2-u*rnd(i)*32,rx-u*102,floorY-3-u*rnd(i)*32,'#fff1c6',.4+1.8*rnd(i)))
 }
 const sizeH=min(108,H*.128);
 const launch=smooth(.08,.68,exit);
 const feet=floorY-2+5*sin(PI*sat(exit*8))-launch*H*.087-sin(PI*exit)*H*.063;
 runner(rx,feet,sizeH,t,exit>.15?'soar':'run');
}
function corridor(t){
 satin(t,'1-1','#fff6fa','#ffd7e8de');
 const z=out(t/1.13);
 for(let i=0;i<6;i++){
  const y=H*(.885-i*.042)+sin(.91*t+i*.24)*6;
  opacity((6-i)*.07,()=>place(X,y,0,1,.268,()=>{
   ctx.rotate(.17+.14*i+.31*t);sleeve(mural[mod(i+3,mural.length)],-113,-113,226,true)
  }))
 }
 rect(0,H*.642,W,H*.358,gradient(H*.642,H,['#fff4f700','#ffedfac9','#eedaff69']));
 place(X,H*.192+(1-z)*-173+6*sin(t*1.5),.05*cos(.97*t),.77+.23*z,(.77+.23*z)*min(1,H/817),()=>{
  ornament('1-67',-2,-4,183);ornament('1-68',-17,-28,71);
  ornament('1-78',-123+19*sin(t*.82),19+10*sin(t),64,.17*sin(t*1.3));
  ornament('1-111',115+8*cos(t),-27+11*cos(2*t),70,t*.79);
  ornament('1-127',83+11*sin(t*.72),39+9*sin(1.53*t),94,.15*sin(1.65*t));
  sparkle(59,-65,15+5*cos(t*4))
 });
 halo(X,H*.517,265,'#ffffff9c',H*.23)
}
function account(t){
 corridor(t);
 const y=H*.518,white=graphite,gold=violet;
 function copy(words,y,size){rich(words.map(w=>Array.isArray(w)?w:[w,graphite]),X,y,size)}
 if(me.lessons){
  const n=me.lessons;
  for(let i=0;i<n;i++){
   const f=i/n,k=out((t-.38-f*.78)/.89),theta=f*TWO+t*.23;
   const x=lerp((i%2?W+66:-66),X+cos(theta)*118,k),dy=lerp(H*(.83+.17*rnd(i)),y+sin(theta)*25+24,k);
   opacity(.78*k,()=>dot(x,dy,1.18+.36*sin(i+t*3),sin(theta)>0?'#9471ca':'#c685bd'))
  }
 }
 const h=min(86,H*.101);
 halo(X,y+5,h*.89,'#8375de86',h*.66);
 halo(X,y+h*.51,49,'#64479576',5);
  const settle=smooth(.77,.99,t);
 opacity(1-settle,()=>litFlight(X,y-(1-settle)*12,h,t));
 opacity(settle,()=>puppet(me.lessons?'bell':'wave',X,y+h*.51,h,max(0,t-.89)/(me.lessons?1.4:1.2)));
 opacity(sin(PI*settle),()=>halo(X,y,h*.85,'#fff6e9eb'));
 if(!me.lessons){
  const old=me.firstLesson;
  rise(t,.15,()=>{
   txt(old?'Hi，'+me.name:'Hi，这位新朋友',X,H*.339,30,gold);
   txt(old?old[0]:'2026 的画卷上',X,H*.39,23,white);
  });
  rise(t,.5,()=>{
   txt(old?'你第一次走进了'+old[1].replace('私教馆','馆'):'还没有收录你的训练记录。',X,H*.601,20,white);
   txt(old?(old[2]?old[2]+'教练陪你上了第一节私教课。':'在这里上了第一节私教课。'):'把第一格，留给下一次出发。',X,H*.649,18,white,500);
   if(old)txt('老地方，等你回来。',X,H*.697,15,gold)
  });return
 }
 rise(t,.03,()=>{
  const y1=H*.314;
  txt('Hi，'+me.name,X,y1,18,white,600,'center',sans,172);
  copy(['今年的训练计划，陪你走过'],H*.369,22);
  if(me.online>0)copy([[String(round(me.online*out((t-.1)/1.34))),gold,56,700,'Digits'],' 天'],H*.426,23);
 });
 rise(t,.64,()=>{
  copy(['一起上了 ',[String(round(me.lessons*out((t-.63)/1.42))),gold,52,700,'Digits'],' 节私教课'],H*.623,23);
  if(data.perMonth)copy(['平均每月 ',[String(data.perMonth),gold,24],' 节'],H*.685,17);
  if(me.known>0)txt('今天，是我们认识的第 '+me.known+' 天。',X,H*.735,14,'#5c5072',500);
 });
 rise(t,1.68,()=>{prism(20,H*.831-22,350,44,22);txt(data.note,X,H*.831,15,plum,600,'center',sans,318)})
}
const tileCenters=count=>count===4?[[139,.397],[278,.456],[105,.565],[244,.624]]:count===3?[[132,.407],[269,.469],[163,.607]]:count===2?[[126,.46],[264,.54]]:[[X,.49]];
function tileTravel(id,t,sel,opt){
 if(!opt.film&&reduced)return {from:sel,p:1};
 const picked=!opt.film&&state.pick!=null;
 const from=picked?state.previous:id===2?max(0,sel-1):sel;
 const elapsed=picked?t-state.pickedAt:t-.9-sel*measurePeriod(opt.film);
 return {from,p:from===sel?1:smooth(0,.46,elapsed)}
}
function wall(t,sel,opt){
 const count=data.measures.length,active=data.measures[sel],{from,p}=tileTravel(2,t,sel,opt);
 rect(0,0,W,H,'#fff5fa');
 opacity(.67,()=>ctx.drawImage(img['2-1'],0,0,W,H));
 halo(79,H*.69,330,'#b6b3ff91',H*.47);
 opacity(.48,()=>ctx.drawImage(img['2-26'],0,H*.738,W,H*.305));
 const layout=tileCenters(count);
 rise(t,.04,()=>{
  txt('这一年，身体记住了每一次发力。',26,max(H*.125,opt.film?0:safeTop+62),15,'#71536b',500,'left');
  const item=p<.5?data.measures[from]:active;
  opacity(.27+.73*abs(2*p-1),()=>{
   ctx.translate(0,p<.5?-12*p:12*(1-p));
   txt(item.one?'你的体测记录':item.signed==='0'?'这项指标，保持稳定':item.badge,25,H*.184,27,graphite,800,'left');
   const label=item.one||item.signed==='0'||!item.badge.includes(item.label)?item.label+'  ':'';
   rich([[label,graphite],[item.signed,berry,39,700,'Digits'],[' '+item.unit,berry,17]],26,H*.242,19,'left')
  })
 });
 const q=min(1,H/805);
 const depth=j=>(j===sel?p:0)+(j===from?1-p:0);
 for(const j of data.measures.map((_,k)=>k).sort((a,b)=>depth(a)-depth(b))){
  const [x,v]=layout[j],m=data.measures[j],a=depth(j);
  const k=out((t-.26-.105*j)/.71),s=(105+19*a)*q;
  const y=H*v+24*(1-k)-a*(14+2*sin(2.1*t));
  opacity(k,()=>{
   halo(x-4,H*v+32,94,'#69548e35',38);
   place(x,y,.281-.049*a,1,.837+.045*a,()=>{
    ctx.transform(1,0,-.13,1,0,0);
    const l=-s/2;
    for(let i=7;i>=1;i--){
     box(l+i*.2,l+i,s,s,7,gradient(l,-l,['#ffffffb5','#b6a7e2','#f9f6ff','#9084c3a8'],l,-l));
     opacity(a,()=>box(l+i*.2,l+i,s,s,7,gradient(l,-l,['#fff1f9','#f793bd','#fff8fb','#ce5c9c'],l,-l)))
    }
    box(l-1,l-1,s+2,s+2,8,'#ffffffec');
    box(l,l,s,s,7,gradient(l,-l,['#fdfaff','#eee9ff','#d4d0f6'],l*.5,-l));
    opacity(a,()=>box(l,l,s,s,7,gradient(l,-l,['#fc9ec4','#e95592','#b52b69'],l*.55,-l)));
    const c=a>.55?white:'#514873';
    txt(m.label,0,-s*.274,15*q,c,600);
    txt(m.signed,0,1,.414*s,c,700,'center','Digits',s*.9);
    txt(m.unit,0,s*.294,13*q,c,500)
   })
  })
 }
 const point=j=>{const [x,v]=layout[j];return [x+65*q,H*v-57*q]};
 const [x,y]=point(from),[nx,ny]=point(sel);
 opacity(out((t-.49)/.56),()=>litFlight(lerp(x,nx,p),lerp(y,ny,p)-24*sin(PI*p),54*q,t));
 rise(t,1,()=>{
  txt(active.one?'本年度有效体测':'年内最佳值与首次体测对比',W-26,H*.78,17,plum,700,'right');
  txt(count>1&&!opt.film?'轻触方块，切换指标':'一组一组练出来的变化。',W-26,H*.824,14,plum,500,'right')
 })
}
function water(t){
 rect(0,0,W,H,'#fff5f6');
 opacity(.72,()=>{ctx.drawImage(img['5-1'],0,0,W,H);ctx.drawImage(img['5-4'],0,0,W,H*.861)});
 const y=H*.59,cy=H*.387+4*sin(t*1.57),s=min(351,H*.42)*(.79+.21*out(t/1.13));
 halo(X,cy,172,'#fffcfbba');
 ornament('5-6',X,cy,s,sin(t*.92)*.07);
 rise(t,.06,()=>txt('这次体测，你的身体年龄是',X,H*.139,18,plum,600));
 const p=out((t-.37)/.92),scale=min(H/820,1);
 opacity(p,()=>place(X,cy+16*(1-p),0,scale,scale,()=>{
  const value=String(me.age);
  txt(value,-6,-4,131,'#c01d63',700,'center','Digits',163);
  txt('岁',[0,36,65,81][value.length]||81,21,20,'#b82163',500,'left',serif)
 }));
 halo(X,y,168,'#ef83b048',29);
 for(let j=0;j<5;j++){
  const u=fract(j/5+max(0,t-.54)*.207),rx=16+u*259;
  opacity((1-u)*out(t-.3),()=>{
   ctx.beginPath();ctx.ellipse(X,y,rx,rx*.27,0,0,TWO);
   ctx.strokeStyle=gradient(y-rx*.27,y+rx*.27,['#fff','#c99cc07a','#fff','#bb86bb80']);ctx.lineWidth=1.45;ctx.stroke()
  })
 }
 halo(X,y,38,'#ffddafbd',8);
 litFlight(X,y-27,64,t,.03);
 rise(t,1.05,()=>{
  txt(me.band==='older'?'按自己的节奏，慢慢练就好。':'这份活力，跟得上你的脚步。',X,H*.776,20,plum,700);
  txt('来自今年最后一次有效体测',X,H*.829,13,'#79546c',400)
 })
}
