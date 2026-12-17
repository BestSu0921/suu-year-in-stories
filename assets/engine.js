function yearEngine(root,cfg,loaded,key){
'use strict';
key=key||root?.getAttribute?.('data-face');
if(!['serif','sans','brush'].includes(key))key=null;
const theme=cfg.theme, last=cfg.pages.length+1, TAU=Math.PI*2, PI=Math.PI, {sin,cos,abs,pow,min,max}=Math,
 palette={
 vault:['#ece9ff','#211d53','#4734c2'],memory:['#100f11','#fff6e8','#ffae62'],
 cinema:['#0b1a28','#fff7e7','#ffe5ab'],diorama:['#edf7fb','#1c3b4d','#1b6469'],
 reel:['#13100e','#fff5e5','#ffb077'],trail:['#f3f6ed','#123f40','#bb4c2d'],breeze:['#fbf9ef','#183e50','#b43c25'],bloom:['#f9f0df','#432d20','#a74728'],
 rush:['#d2fa30','#121511','#ff5725'],form:['#2144ef','#ffffff','#bcf0fc']
 }[theme], [bg,ink,accent]=identity(palette),
 serif='"Songti SC","STSong","Source Han Serif SC","Noto Serif CJK SC","SimSun",serif', sans='Arial,"PingFang SC","Source Han Sans SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif', mono='"Courier New",monospace',
 face=['cinema','breeze','bloom','reel'].includes(theme)?serif:sans,
 clamp=x=>min(1,max(0,x)),ease=x=>1-pow(1-clamp(x),4),pad=n=>String(n).padStart(2,'0'),
 rnd=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),
 fmt=(n,x=1)=>{let d=(String(n).split('.')[1]||'').length;return (x>=1?n:n*x).toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g,',')},
 create=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
function identity(base){
 const v=cfg.brandColor;
 if(!/^#[0-9a-f]{6}$/i.test(v||''))return base;
 const rgb=h=>[1,3,5].map(j=>parseInt(h.slice(j,j+2),16));
 function blend(a,b,k){let end=rgb(b);return '#'+rgb(a).map((n,j)=>Math.round(n+(end[j]-n)*k).toString(16).padStart(2,'0')).join('')}
 function lum(a){return rgb(a).reduce((s,n,j)=>s+[.2126,.7152,.0722][j]*((n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4),0)}
 function tone(col,surface){let l=lum(surface),p=col;for(let j=0;j<20&&(Math.max(l,lum(p))+.05)/(Math.min(l,lum(p))+.05)<4.5;j++)p=blend(p,l>.18?'#000000':'#ffffff',.13);return p}
 if(theme==='form'){let b=tone(v,'#ffffff');return [b,'#ffffff',tone(blend(v,'#ffffff',.82),b)]}
 if(theme==='trail')return [blend(v,'#ffffff',.947),tone(blend(v,'#000000',.33),'#f0f0f0'),tone(v,'#eeeeee')];
 return [base[0],base[1],tone(v,base[0])]
}
function changeCard(p,f){
 const peak=max(1,p.baseline,p.value);
 [p.baseline,p.value].forEach((v,j)=>{
   const y=198+j*90,u=arc(j*.23,.72+j*.23,f),w=308*v/peak;
   opacity(u,()=>{
    text(j?'现在':'原来',40,y,16,ink,'left',600,sans);
    figure({...p,value:v},348,y,25,211,'right');
    opacity(.16,()=>rect(40,y+24,308,11,ink));
    opacity(j?1:.56,()=>rect(40,y+24,w*u,11,j?accent:ink))
   })
 });
 const diff=+(p.value-p.baseline).toFixed(3);
 opacity(arc(.63,1,f),()=>text(diff===0?'与原来持平':(diff>0?'增加 ':'减少 ')+fmt(abs(diff))+p.unit,40,370,17,accent,'left',600,sans,307))
}
// The page stays anchored. Let the incoming subject supply the motion.
const paperType=theme==='bloom';
const landscapeType=theme==='cinema';
const editorial=paperType||landscapeType||theme==='breeze';
const figureFont=editorial?'"Lora",Georgia,"Times New Roman",serif':'"Barlow Condensed","Arial Narrow",'+sans;
const figureWeight=editorial?500:700;
function fit(str,size,width,font,weight){
 c.font=weight+' '+size+'px '+font;
 return min(size,size*width/max(1,c.measureText(str).width))
}
function rule(x,y,w,alpha=.23,col=ink){opacity(alpha,()=>line(x,y,x+w,y,col,.85))}
function chapterMark(x,y,i){
 if(theme==='rush'){
  for(let j=0;j<4;j++)polygon([[x-27+j*7,y-6],[x-22+j*7,y-6],[x-27+j*7,y+6],[x-32+j*7,y+6]],ink)
 }else if(theme==='reel'){
  for(let k=0;k<5;k++)rect(x-34+k*7,y-3,4,6,accent)
 }else if(theme==='bloom')blossom(i%3,x-12,y,-.23,.21,1);
 else if(theme==='trail')seal(x-12,y,i,14,accent);
 else if(theme==='breeze')glider(x-17,y,-.18,.3);
 else if(theme==='form'||theme==='diorama')form(x-15,y,.092,1,i);
 else text(cfg.year,x,y,14,ink,'right',500,mono,76)
}
function chapter(p,y=110){
 let col=theme==='rush'?ink:accent;
 text(p.label,36,y,15,col,'left',600,face,210);
 chapterMark(354,y,index-1);
 rule(36,y+22,318,.23)
}
function heading(str,x,y,align='left',size=22){
 text(str,x,y,fit(str,size,318,face,600),ink,align,600,face,318)
}
function caption(p,y,x=36,align='left'){
 const str=focused&&p.notes?.[selected]||p.text;
 note(str,y,x,align,318,16)
}
function hint(str){
 if(!str)return;
 opacity(.78,()=>text(str,195,658,12.5,ink,'center',500,sans,318))
}

let mark=null;
let c, index=0, choice=0, selected=0, focused=false, t=0, phase=0, hold=false, suspended=false, auto=false, clock=0, prevTime=0, isHidden=document.hidden, from=0, dirty=true, transition=null, currentPoster=null, needPoster=true;
const cache=new Map(), imgs=loaded||new Map(),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function save(fn){c.save();fn();c.restore()}
function move(x,y,r,s,fn){save(()=>{c.translate(x,y);c.rotate(r);c.scale(s,s);fn()})}
function opacity(a,fn){if(a>0)save(()=>{c.globalAlpha*=clamp(a);fn()})}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function line(x,y,xx,yy,color=ink,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.lineWidth=w;c.strokeStyle=color;c.stroke()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function polygon(coords,color,stroke,w=1){c.beginPath();coords.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(color){c.fillStyle=color;c.fill()}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}}
function border(x,y,w,h,col=ink,l=1){c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)}
function gradient(x,y,x2,y2,...colors){let g=c.createLinearGradient(x,y,x2,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function text(str,x,y,size,col=ink,align='left',weight=600,font=face,width=336,skew=0){
 if(key&&size>=23&&font!==figureFont&&font!==mono&&/[一-鿿]/.test(str)){
  font=titleFace;weight=displayWeight
 }
 save(()=>{c.font=weight+' '+size+'px '+font;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.translate(x,y);const tw=c.measureText(str).width;if(tw>width)c.scale(width/tw,size>=20?width/tw:1);c.transform(1,0,skew,1,0,0);c.fillText(str,0,0)})}
function star(x,y,r,col,n=8,ratio=.33,a=0){polygon(Array.from({length:n*2},(_,i)=>[x+cos(PI*i/n+a)*r*(i%2?ratio:1),y+sin(PI*i/n+a)*r*(i%2?ratio:1)]),col)}
function layer(id,w,h,f,s=2){if(!cache.has(id)){const a=create(w*s,h*s),b=c;c=a.getContext('2d');c.scale(s,s);f();cache.set(id,a);c=b}return cache.get(id)}
function paper(strength){opacity(strength,()=>{let p=layer('grain',180,180,()=>{let a=c.createImageData(180,180),r=rnd(132);for(let i=0;i<a.data.length;i+=4){a.data[i]=a.data[i+1]=a.data[i+2]=r()>.5?255:0;a.data[i+3]=r()*255}c.putImageData(a,0,0)},1);c.fillStyle=c.createPattern(p,'repeat');c.fillRect(-300,-400,990,1600)})}
const imgFor=p=>p&&imgs.get(p.photo);
function crop(img,x,y,w,h){let k=max(w/img.width,h/img.height);save(()=>{c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(img,x+(w-img.width*k)/2,y+(h-img.height*k)/2,img.width*k,img.height*k)})}
function landscape(variant=0){
 let rand=rnd(8891+variant*128);
 let sky=[['#084e78','#4195b1','#f2bf92','#ffad6d'],['#134965','#53a4c9','#c7eadf','#f7e3ad'],['#292553','#685b9f','#f79382','#ffcd98'],['#234646','#598c83','#f5bd8e','#ffdab5']][variant%4];
 rect(0,0,460,526,gradient(0,0,0,527,...sky));
 let sunX=variant%2?135:315,sunY=392;
 for(let i=0;i<36;i++){let x=rand()*490,y=rand()*385+78,l=rand()*97+16;
 opacity(.12+.21*rand(),()=>{for(let j=0;j<32;j++){let dx=(rand()-.5)*l;rect(x+dx,y+sin(dx/l*6)*1.8+rand()*5-rand()*12*(1-abs(dx)/l*2),rand()*l*.6,.6+rand()*2,'#fff4d8')}})}
 let halo=c.createRadialGradient(sunX,sunY,26,sunX,sunY,119);halo.addColorStop(0,'#ffe59c75');halo.addColorStop(1,'#ffe59c00');dot(sunX,sunY,119,halo);dot(sunX,sunY,30,'#fff5c8');
 for(let i=0;i<4;i++){
 let q=[[0,520]],m=0;for(let x=0;x<462;x+=1){m=m*.93+(rand()-.5)*3;let z=424+i*21+31*sin(x/79+i*.65+variant)+11*sin(x/32+1+i)+4*cos(x/10)+m;q.push([x,z])}q.push([461,520]);polygon(q,['#ab8980','#896f73','#4f6973','#265765'][i])}
 rect(0,503,460,318,gradient(0,503,0,806,'#efb47c','#357386','#0e4960','#082839'));
 for(let j=0;j<2000;j++){let x=rand()*460,y=rand()**1.4*313;let bright=abs(x-sunX)<(14+y*.32)*rand();rect(x,y+503,rand()*(5+y/24)+1,rand()*1.7+.25,bright?'#ffefbbdd':rand()<.45?'#fff6dd36':'#152e502d')}
 for(let v=0;v<2;v++)move(v?455:0,502,0,1,()=>{if(v)c.scale(-1,1);let wid=v?100:170;
 polygon([[0,19],[wid+22,4],[0,-24]],'#153e4c');for(let j=0;j<85;j++){let x=rand()*wid,b=(wid-x)/wid,h=rand()*b*50+5;rect(x,3-h,rand()*12+3,h,'#214451');if(rand()>.52)rect(x+1,5-h,2,3,'#fcc785')}});
 for(let i=0;i<8;i++){move(187+rand()*120,275+rand()*64,rand()*.6-.4,.3+rand()*.75,()=>{c.strokeStyle='#182f39';c.lineWidth=1.4;c.beginPath();c.moveTo(-8,-4);c.quadraticCurveTo(-2,-4,0,0);c.quadraticCurveTo(2,-5,8,-6);c.stroke()})}
}
function train(x){
 rect(-180,578,780,9,'#101f2c');rect(-180,590,780,2,'#102434');for(let i=-1;i<5;i++){let X=122*i+47;rect(X,585,13,79,'#142834');line(X,629,X-39,585,'#142834',5);line(X,629,X+50,582,'#142834',5)}
 for(let i=-2;i<4;i++){let u=i*151+20;rect(u,470,4,108,'#192938');line(u-8,481,u+32,481,'#18283b',3);line(u,498,u+24,482,'#192b38',2);c.strokeStyle='#23323c';c.lineWidth=1;c.beginPath();c.moveTo(u,481);c.quadraticCurveTo(u+78,510,u+151,481);c.stroke();line(u,505,u+151,505,'#24303d',1)}
 move(x,539,0,1,()=>{for(let i=0;i<4;i++){let X=-385+i*141;
 rect(X+6,28,123,10,'#0e202a');rect(X,1,138,32,'#e9dab6');rect(X,-2,138,4,'#364658');rect(X+22,-5,37,4,'#4f6266');rect(X,21,138,9,'#e25335');rect(X,32,138,2,'#312f38');for(let j=0;j<9;j++){let x1=X+5+14.6*j;rect(x1,6,11,12,'#163441');rect(x1+.8,7,9,8,'#ffce72');rect(x1+6,6,1,12,'#193641');if(j%3==0)rect(x1,19,11,13,'#ab6247')}}});
}
function rush(x,y,s,p,k=0){
 move(x,y,0,s,()=>{c.scale(1,.65);c.rotate(-.18+.08*sin(t*.62));
 let n=145,stop=Math.ceil(n*p),a=t*.52+k*1.13;
 for(let i=0;i<stop;i++){
 let q=i/n,u=q*TAU*1.11+a*.28,xx=(q-.5)*392+57*sin(u+2),yy=84*sin(q*TAU*1.22+.38+.22*cos(a))+13*cos(2*u+a);
 let r=62+24*sin(q*PI)+10*sin(2*u+a), rot=1.3*sin(u+.44)+q*3+a*.18;
 save(()=>{c.translate(xx,yy);c.rotate(rot);c.beginPath();c.ellipse(0,0,r,r*(.44+.35*sin(u-.3+a*.27)),0,0,TAU);
 c.strokeStyle=ink;c.lineWidth=1.7;c.stroke()})
 }
 });
}
function form(x,y,s,p,k=0){
 move(x,y,0,s,()=>{
 for(let j=0;j<8;j++){
 let scale=(.36+.64*ease(1-j/12))*ease(p*1.6-j*.084);
 move(sin(t*.73+j*.65)*9,92-j*(22+sin(t)*1.7)-(1-scale)*130,0,scale,()=>{
 let pts=[],ang=t*.19+j*.124+.35*k;
 for(let i=0;i<12;i++){let a=TAU*i/12+ang,r=i%2?91:159;pts.push([cos(a)*r,sin(a)*r*.47])}
 for(let i=0;i<12;i++){let [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%12];if(x2<x1)polygon([[x1,y1],[x2,y2],[x2,y2+11],[x1,y1+11]],i%2?(theme==='form'&&cfg.brandColor?accent:'#87b6ff'):(theme==='form'&&cfg.brandColor?bg:'#4366f9'),bg,.75)}
 polygon(pts,gradient(-100,-70,75,70,'#ffffff',j===7?'#f7fffe':(theme==='form'&&cfg.brandColor?accent:'#bddeff')),bg,1.1)
 })
 }
 })
}
// A single normalized shot clock drives the camera, the object and the type.
let printing=false;
const secondMap={vault:3.4,rush:2.2,form:3.2,reel:4.2,trail:3.8,breeze:4.2,bloom:4,cinema:7,diorama:3.6,memory:5.2};
const lengthSec=cfg.introSeconds||secondMap[theme]||3.2;
// Keep a short reading beat after the reveal, even when the author overrides the clock.
const settle=min(.52,lengthSec*.14);
const cutSeconds={vault:.65,memory:.54,form:.48,trail:.54,diorama:.56,reel:.56,bloom:.68,breeze:.66,cinema:.62,rush:.35}[theme]||.4;
let coverHits=[];
const fresh=['reel','trail','breeze','bloom'].includes(theme);
function arc(a,b,u){let q=clamp((u-a)/(b-a));return q*q*(3-2*q)}
function oval(x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=f;c.fill()}
function curve(a,b,v,d,col,width=1){c.beginPath();c.moveTo(...a);c.bezierCurveTo(...b,...v,...d);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
function cropBox(x,y,w,h,fn){if(w<=0||h<=0)return;save(()=>{c.beginPath();c.rect(x,y,w,h);c.clip();fn()})}
function maskLetters(str,x,y,sz,maxW,tick,mode=0,col=ink,font=face,weight=600){
 const ch=Array.from(str),d=min(sz*1.02,maxW/ch.length);
 ch.forEach((k,i)=>{let u=arc(i*.48/ch.length,.52+i*.48/ch.length,tick);if(u<=0)return;
 let xx=x+d*(i-(ch.length-1)/2);cropBox(xx-d*.52,y-sz*.6,d*1.04,sz*1.25,()=>opacity(u*1.6,()=>text(k,xx,y+sz*(1-u)*(mode&&i%2?-1:1),min(sz,d),col,'center',weight,font,d)))})
}
function gleam(x,y,n,a=1,col='#ffffff'){
 opacity(a,()=>{let g=c.createRadialGradient(x,y,0,x,y,n);g.addColorStop(0,col);g.addColorStop(1,col+'00');dot(x,y,n,g);star(x,y,n*1.3,col,4,.12)})
}
// Small architectural light studies are used only when no photographs are supplied.
function study(j){
 const r=rnd(1001+j),paperwhite='#f6f3ec',black='#121719';
 rect(0,0,360,450,gradient(0,0,20,387,...[['#8a9eaa','#e0e3dc'],['#4c626d','#dcdcd1'],['#dbcdb7','#f3ecda'],['#bcb5a7','#f7f2e3']][j%4]));
 if(j%4===0){
  dot(216,181,49,'#fff9e8');
  rect(0,273,360,177,gradient(0,265,0,450,'#94a4a3','#192e34'));
  for(let i=0;i<2800;i++){let x=360*r(),y=274+r()*176;rect(x,y,1+r()*12,.36+r()*.9,abs(x-217)<r()*(y-257)*.55?'#fff6d8bd':r()>.55?'#17252655':'#fbfbe746')}
  polygon([[0,0],[360,0],[360,11],[116,155],[98,450],[0,450]],gradient(0,0,120,120,'#373e41','#171917'));
  polygon([[0,0],[360,0],[61,104],[42,450],[0,450]],gradient(0,90,74,101,'#e2dbca','#afa797'));
  polygon([[0,450],[0,421],[360,322],[360,450]],'#ddd9ca');
  for(let j=0;j<9;j++){let y=389+j*15;polygon([[0,y],[360,y-75],[360,y-69],[0,y+10]],gradient(0,0,360,0,'#090e10','#404342'))}
  polygon([[65,354],[114,333],[305,345],[110,384]],'#3441447d')
 }else if(j%4===1){
  dot(190,140,88,'#fef7df');
  for(let i=0;i<6;i++){
   let pts=[[0,450]],z=0;for(let x=0;x<=360;x++){z=z*.956+(r()-.5)*2;pts.push([x,194+i*37+42*sin(x/105+i*1.7)+10*cos(x*.026+i)+z])}
   pts.push([360,450]);polygon(pts,['#afb2a8','#808c89','#586265','#3b4f53','#243036','#111a1e'][i])
  }
  for(let j=0;j<13;j++)move(40+r()*270,70+r()*126,r()-.3,r()*.72+.33,()=>{curve([-6,0],[-3,-1],[-1,0],[0,3],black,1.1);curve([0,3],[0,0],[4,-2],[7,-2],black,1.1)})
 }else if(j%4===2){
  rect(0,0,360,450,gradient(0,90,235,450,'#f7efe2','#afa898'));
  for(let i=0;i<4;i++){
   let x=i*54-30,y=i*58;save(()=>{c.beginPath();c.moveTo(x,470);c.lineTo(x,167+y*.64);c.bezierCurveTo(x,-8+y,291,0+y,290,149+y*.65);c.lineTo(290,470);c.closePath();c.clip();
   rect(0,0,360,450,gradient(0,0,360,60,'#161a1b','#847867','#eadfca'));rect(x+28,0,16,450,'#ede6d8');
   polygon([[0,450],[350,211],[360,450]],'#f3eadb')})
  }
  for(let i=0;i<9;i++)polygon([[i*34,450],[340,239+i*43],[360,239+i*43],[i*34+15,450]],'#37302b')
 }else{
  rect(0,0,360,450,'#e5e1d5');for(let i=0;i<4;i++)move(27+i*103,88+i*33,-.7,1,()=>{rect(0,-320,43,890,'#89847895');rect(46,-320,2,890,'#89847895')});
  move(52,409,-.42,1,()=>{for(let j=0;j<8;j++){
    let u=-1.2+j*.29;move(0,0,u,1,()=>{let h=185+r()*195;curve([0,0],[10,-50],[-15,-100],[0,-h],black,2);
     for(let l=0;l<15;l++){let y=-h*(.34+.043*l),w=34*sin(l/15*PI)+8;for(let d of [-1,1])oval(w*d*.55,y-20,6,36,'#2b3029',d*.67)}})
  }})
 }
 let pixels=c.getImageData(0,0,720,900),d=pixels.data;
 for(let i=0;i<d.length;i+=4){let n=(r()+r()+r()-1.5)*20;d[i]+=n;d[i+1]+=n;d[i+2]+=n}save(()=>{c.resetTransform();c.putImageData(pixels,0,0)})
}
function cloudField(seed){
 let r=rnd(892+seed);
 for(let i=0;i<5;i++){
  let x=r()*600-14,y=50+r()*130,l=50+r()*50;
  for(let j=0;j<9;j++){let dx=r()*l*3;oval(x+dx,y+sin(dx*.02)*5+r()*4,25+r()*52,.2+r()*1.4,'#ffffff96')}
 }
 for(let k=0;k<3;k++){
 let x=[52,369,534][k],y=[268,311,276][k],size=[1,.6,1][k];
 move(x,y,0,size,()=>{
  let dots=[];
  for(let i=0;i<36;i++){
   let xx=r()*367-180,yy=13*Math.cos(xx/33)+r()*49-120*Math.exp(-((xx+22)*(xx+22)/6400));
   let R=12+r()*32;dots.push([xx,yy,R])
  }
  for(let pass=0;pass<3;pass++){
   for(let [xx,yy,R] of dots){
    let col=['#a2cedd','#d5e9ee','#ffffff'][pass];
    oval(xx,yy+25-pass*16,R*1.45,R,col);
    if(pass===2)for(let j=0;j<6;j++)dot(xx+(r()-.48)*R*2,yy-R*(.6+r()*.47),R*r()*.3,'#fff')
   }
   oval(5,33-pass*10,217,28,colWhite(pass))
  }
  for(let i=0;i<22;i++)oval(r()*353-184,r()*65-10,r()*86+7,r()*2+.7,'#fff9f2bd')
 })
 }
 function colWhite(i){return ['#a2cedd','#d5e9ee','#ffffff'][i]}
}
function bluff(){
 let r=rnd(7833);
 polygon([[0,190],[75,172],[174,116],[249,119],[348,79],[473,98],[590,45],[610,253],[0,253]],'#879e69');
 polygon([[0,190],[160,140],[350,110],[480,70],[610,33],[610,254],[0,254]],gradient(0,92,0,260,'#9bb45d','#d5d977','#f9e9b3'));
 for(let j=0;j<47;j++){let x=20+r()*571,y=175-x*.18+r()*34;oval(x,y,14+r()*30,r()*6,r()>.3?'#8d9e5959':'#ecf1b178',-.19)}
 move(397,78,-.013,1,()=>{
  rect(-29,-10,62,26,'#e5dcd1');polygon([[-35,-9],[-25,-21],[21,-21],[38,-8]],'#535e63');
  polygon([[-15,22],[15,22],[10,-69],[-9,-69]],'#fff9eb');
  polygon([[4,22],[15,22],[10,-69],[4,-69]],'#a6b8b9');
  rect(-11,-71,23,6,'#ae4937');rect(-8,-84,16,14,'#485863');rect(-6,-83,8,10,'#ffedbd');rect(1,-83,3,9,'#718594');
  polygon([[-13,-83],[0,-95],[13,-83]],'#b84e38');line(0,-100,0,-92,'#47535a',1.5);
  for(let j=0;j<3;j++)rect(-3,-51+21*j,4,8,'#526a76');
  rect(-15,-66,30,3,'#3d5660');line(-15,-73,15,-73,'#4b5051',1);
  for(let j=0;j<6;j++)line(-15+6*j,-73,-15+6*j,-66,'#4b5051',.7)
 });
 for(let i=0;i<47;i++){let x=100+465*r(),y=167-x*.169+8*sin(x/25);dot(x,y,6+r()*14,r()>.36?'#577f68':'#426d61');dot(x-3,y-7,6+r()*8,'#85a265')}
 for(let j=0;j<3;j++)move(202+j*40,141-j*7,0,.7+j*.05,()=>{rect(-16,-18,31,23,'#f6f1df');rect(2,-9,6,11,'#657280');polygon([[-21,-17],[-6,-32],[21,-30],[28,-16]],j===1?'#816757':'#b26141');line(-23,-17,29,-16,'#6f6561',2)});
 for(let i=0;i<1100;i++){let x=r()*610,y=191-.154*x+r()*130;line(x,y,x+3+r()*7,y-r()*8,r()>.48?'#f6e9aa9e':'#45653c6b',r()+.3)}
 for(let j=0;j<150;j++){let x=r()*610,y=203-.073*x+r()*83;dot(x,y,r()*1.7+.6,j%3?'#fffce9':'#fbbb55')}
}
function seaLayer(){
 let r=rnd(293);rect(0,111,630,157,gradient(0,111,0,257,'#4c919f','#a4d8d1','#e8edda'));
 for(let k=0;k<2;k++){
  let pts=[[0,117]],p=0;for(let x=0;x<=630;x++){p=p*.95+(r()-.5)*2;let y=78+k*13+31*sin(x/79+k*.84)+11*sin(x/20)+p;pts.push([x,min(116,y)])}
  pts.push([630,117]);polygon(pts,k?'#75a8af':'#a8c6c8')
 }
 for(let i=0;i<620;i++){let y=120+122*r();rect(r()*624,y,r()*18+1,r()+.27,r()>.5?'#fffde9ac':'#458ea440')}
 for(let i=0;i<4;i++)move(114+r()*151,145+35*r(),0,.2+r()*.43,()=>{polygon([[-10,0],[7,0],[4,4],[-9,3]],'#446774');polygon([[-9,-2],[0,-2],[0,-26]],'#ffffed')})
}
function glider(x,y,u,s){
 move(x,y,u,s,()=>{
  polygon([[-41,-17],[50,0],[-23,4]],'#ef8e5c');
  polygon([[-23,4],[50,0],[-21,19]],'#a33c33');
  polygon([[-33,11],[50,0],[-9,22]],'#e34b34');
  line(-21,4,50,0,'#ffcca0',1.2)
 })
}
function airplaneAt(q){
 const v=arc(.015,.82,q),d=arc(.21,.72,q)*TAU,l=sin(PI*arc(.21,.72,q));
 return [37+244*v+124*l*sin(d),392-124*v-57*sin(PI*2*v)+112*l*cos(d)]
}
function breeze(x,y,s,p,k=0){
 move(x,y,0,s,()=>cropBox(-155,-113,310,223*p,()=>{
  rect(-155,-113,310,226,gradient(0,-125,0,118,'#95cde2','#d6ecef','#fff7dc'));
  c.drawImage(layer('cumulus',610,400,()=>cloudField(1)),-174,-151,330,218);
  c.drawImage(layer('sea',630,272,seaLayer),-166,-25,343,147);
  c.drawImage(layer('bluff',610,266,bluff),-170,-6,354,152);glider(-35+sin(t*.67)*54,-36+13*cos(t),.12*sin(t)-.1,.54)
 }))
}
function skyShot(q){
 const crane=arc(-.17,.73,q),sun=arc(-.18,.48,q),seed=arc(.32,.83,q);
 rect(-400,-480,1200,1770,gradient(0,-70,0,694,'#75bfde','#b3e0ec','#fdf5d9','#fffaf0'));
 let yy=773-326*sun;
 dot(97,yy,53,'#ffefb9');
 c.drawImage(layer('cumulus',610,400,()=>cloudField(1)),-170+77*crane+7*cos(t*.2),-70+192*crane,610,400);
 c.drawImage(layer('sea',630,272,seaLayer),-105-22*crane,617-297*crane,630,272);
 c.drawImage(layer('bluff',610,266,bluff),-221+109*crane,699-299*crane,610,266);
 rect(-400,557,1200,520,gradient(0,557,0,671,'#faf9f000','#faf9f0','#faf9f0'));
 for(let i=0;i<9;i++){let x=32+(i*73+t*8)%325;gleam(x,458+17*sin(3*i),2.4,seed*(.3+.35*sin(t*1.8+i)))}
 for(let i=0;i<5;i++){let x=25+25*i+84*(1-crane)+16*sin(t*.3),y=305+26*sin(30*i)+78*(1-crane);move(x,y,-.12,.65+i*.04,()=>{let b=5*sin(t*3+i);curve([-8,b-2],[-6,-2],[-2,-2],[0,1],'#3e6e78',1.2);curve([0,1],[2,-2],[6,-2],[8,b-2],'#3e6e78',1.2)})}
 let point=airplaneAt(q),nx=airplaneAt(min(.815,q)+.004),r=arc(.71,.815,q);
 let bearing=Math.atan2(nx[1]-point[1],nx[0]-point[0]);
 opacity(.88-.47*seed,()=>{save(()=>{c.setLineDash([3,5]);c.lineWidth=1.3;c.strokeStyle='#b3442f';c.beginPath();
  for(let i=0;i<=180;i++){let v=i/180*min(q,.82),pt=airplaneAt(v);if(i===0)c.moveTo(...pt);else c.lineTo(...pt)}c.stroke()})});
 glider(point[0]+7*r*sin(t),point[1]+7*r*cos(t),bearing*(1-r)-.2*r+.08*sin(t),.75+.58*sin(PI*q));
 opacity(arc(.45,.73,q),()=>text(cfg.year.split('').join('   '),195,122,16,ink,'center',500,serif,172));
 maskLetters(cfg.title.join(''),195,192,58,331,arc(.49,.85,q),0,ink,serif,700);
 opacity(arc(.72,.96,q),()=>text(cfg.intro,195,604+12*(1-seed),16,ink,'center',600,serif,330));
 paper(.033)
}
function leaf(x,y,r,s,v=0){
 if(s<.01)return;
 move(x,y,r,s,()=>{
 let fg=['#57816a','#597158','#94a16e','#47776b'][v%4];
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-3,-14,-22,-34,5,-71);c.bezierCurveTo(5,-56,34,-38,0,0);c.fillStyle=gradient(0,0,0,-70,fg,'#aabb82');c.fill();
 curve([0,0],[4,-16],[-3,-39],[5,-70],'#f2e3b8',.76);
 for(let j=0;j<4;j++){let yy=-9-j*10;line(1,yy,10,yy-12,'#f5e6c386',.63);line(1,yy,-7,yy-13,'#f5e6c386',.55)}
 })
}
function blossom(kind,x,y,r,s,p){
 if(p<=.002)return;
 move(x,y,r,s,()=>{
 let n=[8,12,6,10][kind],cols=[['#b74329','#eb7453','#ffd2a5'],['#e6b360','#fff0c6','#fffef6'],['#d78131','#ebb23f','#ffdf82'],['#c54a45','#ed8e81','#ffccab']][kind];
 for(let j=0;j<n;j++){
 let l=arc(j*.32/n,.64+j*.3/n,p),u=j*TAU/n+(1-l)*.8;
 if(l<.005)continue;move(0,0,u,l*(.92+.08*sin(j*5)),()=>{
 let a=kind===1?12:kind===3?13:kind===0?20:24;
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-a*.57,-9,-a*1.3,-30,-a,-42);c.bezierCurveTo(-a*.81,-57,-a*.6,-54,-2,-51);
 c.bezierCurveTo(a*.19,-61,a*.75,-54,a*.77,-48);c.bezierCurveTo(a*1.24,-39,a,-21,0,0);
 c.fillStyle=gradient(-4,-4,10,-66,...cols);c.fill();c.strokeStyle=cols[0]+'9a';c.lineWidth=.65;c.stroke();
 for(let l=-2;l<=2;l++)curve([1,-3],[1,-15],[l*4,-22],[l*.36*a,-43+4*cos(j+l)],cols[0]+'74',.64)
 })
 }
 dot(0,0,12*arc(0,.59,p),kind===1?'#dfa636':kind===2?'#8e4c2c':'#633f25');
 for(let k=0;k<30;k++){let u=k*2.4,d=Math.sqrt(k)*2.16;dot(cos(u)*d*p,sin(u)*d*p,1.17*p,k%3?'#ffcd6c':'#ffebc0')}
 })
}
// Each bud follows the end of its own curved stem. Leaves emerge where the stroke reaches them.
function spray(x,y,s,p,variant=0){
 const buds=[[-110,-68,1,.62,-.54],[-54,-134,2,.78,-.3],[64,-97,1,.98,.28],[121,-31,2,.49,.57],[-21,-43,0,1.06,.12],[-76,13,1,.51,-.22],[64,26,3,.7,.13]];
 move(x,y,0,s,()=>{
 for(let j=0;j<buds.length;j++){
 let [bx,by,kind,z,rot]=buds[j],q=arc(j*.052,.39+j*.047,p),fl=arc(.18+j*.068,.57+j*.068,p);
 let wind=4.3*sin(t*.95+.51*j+variant);
 let at=u=>[bx*(.56*u+.44*u*u)+wind*u*u+sin(PI*u)*(j%2?12:-11),137+(by-137)*u];
 save(()=>{c.beginPath();for(let i=0;i<=28;i++){let [lx,ly]=at(q*i/28);i?c.lineTo(lx,ly):c.moveTo(lx,ly)}c.lineWidth=1.8;c.strokeStyle='#648369';c.stroke()});
 for(let l=0;l<3;l++){let u=.14+l*.2;leaf(...at(u),(l%2?1:-1)*.92+j*.1-.33,(.57+.15*sin(j+l))*arc(u,u+.23,q),j%4)}
 let [cx,cy]=at(q);if(q>0)dot(cx,cy,3.8*q,'#779258');blossom(kind,cx,cy,rot+.018*wind,z,fl)
 }
 let ribbon=arc(.7,.9,p);
 if(ribbon>0)move(0,94,.11,ribbon,()=>{for(let i of [-1,1]){curve([0,0],[i*39,-18],[i*55,5],[0,0],'#da835b',2.2);curve([0,0],[i*24,5],[i*6,27],[i*39,31],'#da835b',2.2)}dot(0,0,4,'#b86940')})
 })
}
function butterfly(x,y,rotation,s){
 move(x,y,rotation,s,()=>{
 for(let j of [-1,1])save(()=>{c.scale(j*(.27+.73*abs(sin(t*5.3))),1);oval(11,-8,8.5,16,'#c97b2d',.64);oval(10,-8,7,13.8,'#f6ad3f',.64);oval(9,5,7,10,'#eb8d3a',-.63);dot(14,-12,2.2,'#fff6c8');dot(10,6,1.7,'#ffdf89');line(1,-5,5,-13,'#6c532c',.85)});
 oval(0,0,1.5,9,'#614532')
 })
}
function bloomShot(q){
 let up=arc(0,.49,q),lift=arc(.36,.8,q),r=rnd(21);
 for(let i=0;i<23;i++){
 let xx=r()*530-80,yy=(r()*900+36*t)%900-72;
 opacity(.49-.25*lift,()=>move(xx+29*sin(t*.5+i),yy,i+t*.6,.4+r()*.69,()=>{oval(0,0,2,5,['#f6ab72','#f8cc81','#bcbd90'][i%3])}))
 }
 let v=arc(-.05,.24,q);
 move(195,389,0,1,()=>{opacity((1-up)*.9,()=>{dot(0,0,7,'#a46e32');for(let i=0;i<14;i++)move(0,i*0,i*TAU/14,1,()=>{oval(0,-23-v*89,6+v*7,18+20*v,'#edb046',v*.7)})})});
 spray(195,266+68*lift,1.32-.35*lift,arc(.025,.81,q));
 let route=arc(.02,.8,q),xx=195-133*sin(route*1.6*PI),yy=369-194*route+39*sin(4*PI*route);
 butterfly(xx+9*sin(t),yy+11*cos(1.3*t),.42*cos(t*.85),.72+.37*sin(route*PI));
 opacity(arc(.5,.8,q),()=>{text(cfg.year,195,121,19,accent,'center',600,serif);line(105,121,143,121,accent,.7);line(246,121,285,121,accent,.7)});
 maskLetters(cfg.title.join(''),195,522,48,314,arc(.54,.84,q),0,ink,serif,700);
 opacity(arc(.8,1,q),()=>text(cfg.intro,195,589,16,ink,'center',500,serif,322));
 paper(.045)
}
// Each legacy template gets its own first act and a seamless hand-off to its cover.
function overture(q){
 const u=arc(0,.56,q),stretch=arc(.045,.64,q),out=arc(.36,.79,q);
 backdrop(true);
 if(theme==='rush'){
  for(let j=0;j<33;j++){let x=((j*367+q*(390+j*27))%850)-360,y=94+(j*31)%529;opacity(.15+sin(j)**2*.57,()=>line(x,y,x+32+86*sin(j)**2,y-17,ink,1.3))}
  move(195,312,-.19,1+.65*stretch,()=>{for(let i=-1;i<=1;i++)text(cfg.year,0,114*i+78*(1-u)+17*i*u,132,ink,'center',900,sans,342,-.12)});
  rush(-100+610*stretch,514-175*u,1.5,.05+.95*u)
 }else{
  for(let i=0;i<9;i++){
   const f=arc(-.18+.015*i,.255+i*.021,q),x=(i%3-1)*117*(1-stretch),y=(Math.floor(i/3)-1)*118*(1-stretch);
   move(x+195,y+356-(1-f)*136,t*.6+i*.35+stretch*4,f*(1-.79*stretch),()=>{polygon([[0,-53],[56,-24],[0,4],[-56,-24]],'#f4ffff',bg);polygon([[-56,-24],[0,4],[0,60],[-56,29]],(theme==='form'&&cfg.brandColor?accent:'#adcfff'),bg);polygon([[56,-24],[0,4],[0,60],[56,29]],(theme==='form'&&cfg.brandColor?bg:'#568df9'),bg)})
  }
  opacity(1-u,()=>text(cfg.year,195,600,54,ink,'center',700,mono));if(stretch>.001)form(195,353,1.5-.37*u,stretch)
 }
 if(out>0)save(()=>{
 c.beginPath();let f=arc(.36,.76,q);
 if(theme==='rush'){let dx=-480+1130*f;polygon([[-300,-360],[dx+240,-360],[dx-175,1180],[-300,1180]])}
 else if(theme==='form'){c.rect(-380,1080-1440*f,1220,1640)}
 else{c.arc(195,380,822*f,0,TAU)}
 c.clip();classicCover(.14+arc(.33,.89,q)*1.5)
 })
}
function difference(p){
 const d=+(p.value-p.baseline).toFixed(3);
 return '原值 '+fmt(p.baseline)+p.unit+'    /    '+(d===0?'持平':(d>0?'增加 ':'减少 ')+fmt(abs(d))+p.unit)
}
function coverDetail(){
 const list=cfg.pages.filter(publicEntry),lead=list.find(v=>v.hero)||list.find(v=>v.type!=='moment');
 return lead?lead.label+'   '+fmt(lead.value)+lead.unit:cfg.period
}
function coverPage(seconds){
 const q=clamp(seconds/(lengthSec-settle));
 if(express)return express.opening(q);
 if(material)return material.cover(q);
 if(illustrated&&plateAt(0))return bookplate(q);
 if(extra)return extra.cover(q);
 rect(-400,-520,1200,1900,bg);
 if(theme==='reel')reelShot(q);
 else if(theme==='trail')trackShot(q);
 else if(theme==='breeze')skyShot(q);
 else if(theme==='bloom')bloomShot(q);
 else if(q<.78)overture(q);else classicCover(.14+arc(.33,.89,q)*1.5)
}
// Use real date markers when supplied. Otherwise the route lists chapters in narrative order.
function itinerary(posterOnly=false){
 let ids=cfg.pages.map((p,i)=>i).filter(j=>!posterOnly||publicEntry(cfg.pages[j]));
 let time=ids.find(i=>cfg.pages[i].type==='timeline');
 if(!posterOnly&&time!=null)return cfg.pages[time].items.map(([date,label],j)=>[date,label.split(/[·｜|]/)[0].trim(),time+1,j]);
 const route=ids.find(i=>cfg.pages[i].type==='map');
 if(!posterOnly&&route!=null)return cfg.pages[route].items.map(([name,detail],j)=>[name,detail,route+1,j]);
 return ids.slice(0,6).map(i=>[cfg.pages[i].label,summary(cfg.pages[i]),i+1,-1]);
}
function seal(x,y,i,r,col){
 move(x,y,0,r/20,()=>{
 c.lineWidth=1.8;c.lineJoin='round';c.lineCap='round';c.strokeStyle=col;
 c.beginPath();
 switch(i%6){
  case 0:c.arc(0,0,6,0,TAU);for(let j=0;j<8;j++){let a=j*PI/4;c.moveTo(cos(a)*10,sin(a)*10);c.lineTo(cos(a)*13,sin(a)*13)}break;
  case 1:c.moveTo(0,11);c.bezierCurveTo(-19,-1,-11,-17,0,-6);c.bezierCurveTo(11,-17,19,-1,0,11);break;
  case 2:c.moveTo(-13,8);c.lineTo(-3,-10);c.lineTo(9,8);c.closePath();c.moveTo(2,-1);c.lineTo(6,-7);c.lineTo(14,8);c.lineTo(7,8);break;
  case 3:c.moveTo(2,-11);c.bezierCurveTo(-19,-9,-13,18,6,10);c.lineTo(11,4);c.bezierCurveTo(2,7,-5,-3,2,-11);star(8,-6,4,col,4,.34);return curve([1,-10],[-20,-6],[-8,21],[10,4],col,2),curve([10,4],[1,6],[-3,-5],[1,-10],col,2);
  case 4:c.moveTo(-12,10);c.lineTo(-12,4);c.lineTo(-5,4);c.lineTo(-5,-2);c.lineTo(2,-2);c.lineTo(2,-9);c.lineTo(12,-9);c.lineTo(12,10);c.closePath();break;
  default:c.moveTo(-6,12);c.lineTo(-6,-11);c.lineTo(11,-7);c.lineTo(-6,1);c.moveTo(-11,12);c.lineTo(0,12)
 }
 c.stroke()
 })
}
function rail(q,compact=false,publicOnly=false){
 let entries=publicOnly?Array.from({length:6},()=>[]):itinerary(),n=entries.length,points=[],space=compact?64:119,y0=compact?(-Math.ceil(n/2)*.5+.5)*space:241+(.5*(3-Math.ceil(n/2)))*space;
 for(let j=0;j<n;j++){let y=y0+Math.floor(j/2)*space,x=(j%4===0||j%4===3)?-83:83;if(n===1)x=0;points.push([x,y])}
 let route=[];
 for(let j=0;j<n-1;j++){let [x,y]=points[j],[e,h]=points[j+1];for(let b=0;b<64;b++){let f=b/64;
  route.push(x===e?[x+Math.sign(x)*55*sin(PI*f),y+(h-y)*(.5-.5*cos(PI*f))]:[x+(e-x)*f,y])}}
 route.push(points[n-1]);let end=clamp(q)*(route.length-1),iEnd=Math.floor(end);
 function trace(i,col,w){c.beginPath();c.moveTo(...route[0]);for(let i0=1;i0<=i;i0++)c.lineTo(...route[i0]);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 trace(route.length-1,'#c7d6d3',compact?3:4.5);trace(iEnd,(cfg.brandColor&&theme==='trail'?ink:'#12635e'),compact?3:5);
 points.forEach(([x,y],j)=>{
 let on=arc(-.088,.058,q*1.065-(n>1?j/(n-1):0)),rad=compact?19:23+3.6*sin(PI*on);
 dot(x,y,rad+1.8,on>.25?(cfg.brandColor&&theme==='trail'?ink:'#166561'):'#a6bcb6');dot(x,y,rad,bg);
 if(!compact&&on>0&&on<1)opacity(sin(PI*on)*.65,()=>{c.beginPath();c.arc(x,y,rad+13*on,0,TAU);c.strokeStyle=accent;c.lineWidth=1.5;c.stroke()});
 seal(x,y,j,rad*(.6+.32*on),(cfg.brandColor&&theme==='trail'?ink:'#164c4c'));
 if(compact)return;
 let [a,b,pg,row]=entries[j];
 opacity(.15+.85*on,()=>{text(a,x,y+rad+13,compact?12:14,'#a8472c','center',700,mono,121);text(b,x,y+rad+(compact?29:35),compact?12:16,ink,'center',600,face,compact?120:136)});
 if(!compact&&root&&index===0)coverHits.push([195+x,y,pg,row])
 });
 let [xx,yy]=route[iEnd];
 if(q<1||!compact){const dock=arc(.94,1,q);let u=xx+22*dock,v=yy-18*dock;
  opacity(.29,()=>dot(u,v,12+3*cos(t*4),accent));dot(u,v,7.2,bg);dot(u,v,5.2,accent)}
}
function trackArt(x,y,s,p,k=0){
 if(!k){move(x,y+1,0,s*1.85,()=>rail(p,true,true));return}
 move(x,y,0,s,()=>{
  let d=arc(0,1,p);
  for(let j=0;j<7;j++){let yy=69-j*21,xx=sin(j*1.8+t*.25)*42;
   if(j)line(sin((j-1)*1.8+t*.25)*42,yy+21,xx,yy,'#2b7777',3);
   dot(xx,yy,4,'#155957')
  }
  dot(0,0,63*d,bg);dot(0,0,56*d,'#106863');seal(0,0,k-1,43*d,bg)
 })
}
function trackShot(q){
 const phaseIn=arc(-.045,.84,q),z=arc(.59,.93,q);
 let sheet=layer('dotgrid',25,25,()=>dot(3,3,.75,'#27645d23'),1);
 c.fillStyle=c.createPattern(sheet,'repeat');c.fillRect(-270,-215,960,1280);
 let r=rnd(13);for(let j=0;j<15;j++){let x=r()*390,y=184+r()*390;opacity(.4,()=>{line(x-3,y,x+3,y,'#5f9085',.6);line(x,y-3,x,y+3,'#5f9085',.6)})}
 text(cfg.year,195,106,16,accent,'center',600,mono,150);
 line(61,106,131,106,accent,.8);line(259,106,329,106,accent,.8);
 maskLetters(cfg.title.join(''),195,163,44,321,arc(0,.25,q),0,ink,sans,800);
 coverHits=[];move(195,0,0,1,()=>rail(phaseIn));
 opacity(z,()=>{text(cfg.intro,195,589,15,ink,'center',500,face,327);text('轻触站点 · 回到那一刻',195,620,12,accent,'center',500,sans)})
}
function trackMargin(progress){
 let qty=cfg.pages.length,x=17,gap=449/max(1,qty-1),y=146;
 line(x,74,x,675,'#adc9bd',1.4);let current=max(0,index-1)+(1-progress)*(from-index);
 line(x,74,x,max(74,min(675,y+gap*current)),(cfg.brandColor&&theme==='trail'?ink:'#185555'),2.6);
 for(let j=0;j<qty;j++){dot(x,y+j*gap,4.2,ink);dot(x,y+j*gap,2.3,bg)}
 dot(x,max(74,min(675,y+gap*current)),6,accent)
}
function lightPool(x,y,r,col,strength=1){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');opacity(strength,()=>dot(x,y,r,g))
}
function sleeve(){
 const metal=gradient(-100,-120,90,128,'#737373','#191b1d','#424243','#101114','#555556');
 let outline=[[-85,-124],[-81,-129],[60,-129],[89,-98],[89,124],[84,129],[-84,129],[-89,124],[-89,-40],[-83,-40],[-83,-85],[-89,-85],[-89,-123]];
 polygon(outline,metal,'#969390',1.1);
 move(0,0,0,.983,()=>polygon(outline,'#212225','#696969',.8));
 rect(-87,-82,5,20,'#f0bc62');
 polygon([[-75,-118],[54,-118],[78,-94],[78,114],[-75,114]],gradient(-75,-104,61,140,'#353637','#161718','#212125','#181a1c'),'#09090b',2);
 polygon([[41,-117],[54,-117],[77,-93],[77,113],[41,113]],gradient(38,-119,80,117,'#ffe294','#eda961','#e79149'));
 move(60,-6,PI/2,1,()=>text('Y E A R   /   R O L L',0,0,17,'#221f1f','center',800,mono,179));
 text(cfg.year,-64,-82,39,'#fff8e8','left',900,sans,97);
 text('MEMORY  CARD',-63,-46,11,'#fbb566','left',600,mono,94);line(-63,-31,29,-31,'#8b837b',.8);
 for(let j=0;j<12;j++)line(-62+j*7,-18,-62+j*7,j%3===0?-7:-11,'#e5e5d9',1);
 text('Y / R',-63,38,31,'#f2eee4','left',800,sans,90);text('STORIES',-62,65,13,'#eee5d9','left',600,mono);text(pad(cfg.pages.length)+'  SCENES',-62,95,11,'#baa98b','left',500,mono);
 for(let j=0;j<7;j++)line(-61+j*17,119,-47+j*17,119,'#5a5a5a',.8);
 let r=rnd(57);for(let i=0;i<4600;i++)rect(-74+r()*145,-105+r()*213,.45,.55,'#ffffff25')
}
function reelCell(j,x,w,h,p,coverOnly){
 const batch=coverOnly?[cfg]:[cfg,...cfg.pages].filter(imgFor);const im=imgFor(batch[j%max(1,batch.length)]);
 if(im)crop(im,x,-h/2,w,h);
 else if(j%3===0){
  let a=layer('still0',360,450,()=>study(0));c.drawImage(a,0,181,720,566,x,-h/2,w,h)
 }else{
  let a=layer('scene'+(j%4),460,815,()=>landscape(j%4));c.drawImage(a,0,437,920,709,x,-h/2,w,h)
 }
 if(p<1)rect(x,-h/2,w,h,'rgba(101,35,15,'+(.91*(1-p))+')');
}
function strip(x,y,s,theta,scroll,develop,j=0,only=false){
 move(x,y,theta,s,()=>{
 let f=gradient(-364,0,358,0,'#825036','#ffba7f','#d97942','#ffc48b','#8d4727');
 rect(-780,-114,1560,228,f);
 for(let i=-46;i<=46;i++){
  let u=i*17+scroll%17;
  for(let a of [-109,94]){c.beginPath();if(c.roundRect)c.roundRect(u,a,11,15,1.9);else c.rect(u,a,11,15);c.fillStyle='#141316';c.fill()}
 }
 for(let i=-3;i<=3;i++){
  let u=i*238-113+scroll%238,n=(i+j+12-Math.trunc(scroll/238))%6;
  if(u>480||u+226< -480)continue;
  rect(u-1,-84,228,168,'#3c2016');reelCell(n,u,226,166,develop,only);
  text(cfg.year+'    •    '+pad(n+1)+'    ▸',u,-89,6.5,'#3c2217','left',700,mono,104);
 }
 let r=rnd(18);for(let i=0;i<51;i++){let a=r()*776-388;line(a,103*r()-90,a+r()*2-1,105*r()+8,'#ffffff12',r()*.9)}
 opacity(.13+.07*cos(t),()=>rect(-735,-114,1470,228,gradient(-339,0,339,108,'#00000008','#fb6342','#fff4d2','#ff9266','#341621')));
 })
}
function reel(x,y,s,p,k){
 move(x,y,0,s,()=>cropBox(-183,-134,366,268,()=>strip(0,0,.82,-.2,154*(1-p)+sin(t*.41)*7,p,k||0,!k)))
}
function camera(q){
 let edge=arc(.155,.539,q),press=arc(.104,.147,q),rise=arc(.145,.222,q),rebound=sin(max(0,q-.143)*160)*Math.exp(-max(0,q-.143)*47)*press;
 let X=194+14*sin(8*q),Y=316-51*arc(0,.14,q)+25*press-69*rise+8*rebound;
 let ang=-.27+.32*arc(.01,.16,q)-.15*rise+rebound*.115+.09*sin(t*3)*edge;
 let sx=(.87+.11*arc(0,.16,q)+rebound*.06),sy=1-.105*press+.105*rise;
 const bottom=129-263*edge;
 const r=rnd(131),tip=[195,541-76*arc(.44,.62,q)];
 if(q<.544){
 move(X,Y,ang,1,()=>{
 c.transform(sx,.072*cos(12*q),.044*sin(18*q),sy,0,0);
 let card=layer('memory-card',184,264,()=>move(92,132,0,1,sleeve),3);
 cropBox(-116,-151,232,151+bottom,()=>{
  const yaw=theme==='memory'?.65*(1-arc(.01,.18,q))-.28*rise:0;
  if(yaw){
   // Perspective slices retain the printed surface while the near edge turns into view.
   const project=x=>{let z=610/(610+x*sin(yaw));return [x*cos(yaw)*z,z]};
   const [side,z]=project(yaw>0?88:-88),depth=13*sin(yaw);
   polygon([[side,-95*z],[side+depth,-95*z+4],[side+depth,126*z+4],[side,126*z]],gradient(side,0,side+depth,0,'#252628','#757676','#181819'));
   for(let i=0;i<46;i++){
    let [x,s]=project(i*4-92),[xx]=project(i*4-88);
    c.drawImage(card,i*12,0,12,792,x,-132*s,xx-x+.45,264*s)
   }
  }else{
   for(let k=9;k>0;k-=2)c.drawImage(card,-92+k*.84,-132+k*.82,184,264);
   c.drawImage(card,-92,-132,184,264)
  }
  let g=gradient(-160+q*1050,-64,-60+q*1050,-18,'#ffffff00','#fffde932','#ffffff00');rect(-78,-114,151,225,g)
 });
 if(edge>.001){
  let power=arc(.15,.21,q)*(1-arc(.5,.55,q));
  opacity(power,()=>{for(let i=0;i<108;i++){let h=2+r()**3*31,x=r()*172-86;
    c.drawImage(card,3*(92+x),max(0,3*(132+bottom-2)),5,min(11,3*(131-bottom)),x,bottom-1.8,1.55,h);
    line(x,bottom-h*.45,x+.5,bottom+h*.69,i%4?'#ffe1aeaa':'#deffff',r()*1.4)
   }
   rect(-84,bottom-24,169,40,gradient(0,bottom-24,0,bottom+16,'#fff7e400','#ffdfa944','#fffefaac','#fff7e400'))})
 }
 });
 }
 if(q>.153&&q<.683){
 let brightness=arc(.153,.223,q)*(1-arc(.53,.675,q));
 let k=rnd(101);
 save(()=>{c.globalCompositeOperation='lighter';
 for(let i=0;i<233;i++){
  let seed=k(),xx=(seed-.5)*163,h=k(),duration=.119+h*.053,
  u=(q-.141+k()*.15)/duration,progress=u-Math.floor(u),lag=q-progress*duration;
  let front=129-263*arc(.155,.539,lag),fx=xx*sx,fy=front*sy;
  let ox=X+fx*cos(ang)-fy*sin(ang),oy=Y+fy*cos(ang)+fx*sin(ang);
  const gen=a=>{a=clamp(a);let z=a*a*(2-a),wave=sin(a*PI);
   return [ox*(1-z)+tip[0]*z+wave*(sin(a*6-4*t+seed*.7)*47+(h-.5)*55),
    oy*(1-z)+tip[1]*z+wave*(8+29*seed)]};
  if(lag<.155||lag>.54)continue;
  let start=gen(progress),color=['#ffe4aa','#e2f3ff','#d49f61','#e9efff','#8ebcff'][i%5];
  opacity(brightness*(.29+.35*h),()=>{c.beginPath();c.moveTo(...start);
    for(let a=1;a<6;a++)c.lineTo(...gen(progress-a*(.016+.028*seed)));c.strokeStyle=color;c.lineWidth=.27+h*.57;c.stroke()});
  if(i%4===0)opacity(brightness*.22,()=>{let p=gen(progress-.08);line(start[0]+2,start[1],p[0]+1,p[1],'#fa7861',1.1)});
  opacity(brightness,()=>{if(progress<.22)rect(...start,2.5-h,4+seed*4,color);else if(i%6===0)text(i%12?'1':'0',...start,7,color,'center',500,mono);else dot(...start,h+.21,color)})
 }
 lightPool(...tip,89,'#fb9855',brightness*.39);gleam(...tip,16+10*sin(t*7),brightness)
 })
 }
}
function reelShot(q){
 // Leave more time for the exposed film than for the emptying card.
 q+=.074*sin(PI*q);
 let a=arc(.53,.77,q),b=arc(.69,.958,q);
 lightPool(198,317,318,'#5c5452',.18);
 if(q<.69)camera(q);
 opacity(1-arc(.117,.21,q),()=>{text(cfg.brand,195,530,24,ink,'center',600,sans,308);text('M E M O R Y    C A R D',195,575,12,'#dcb483','center',500,mono)});
 if(q>.52){
  save(()=>{c.translate(195,543-220*a);c.scale(.18+1.18*a-.28*b,.18+1.18*a-.28*b);
   opacity(arc(.52,.63,q),()=>{strip(0,0,1,1.38-1.6*a+.023*sin(t*.51),-684*(1-b),arc(.67,.935,q),0);
   let k=rnd(42);for(let j=0;j<17;j++)lightPool(k()*491-240,220*sin(k()*55+t*.14),7+36*k(),'#f9b667',k()*.14);
   lightPool(-214+361*b,-21,222,'#ff6e27',.38*sin(PI*b))})});
  lightPool(195,527-234*a,440,'#ffd3a1',.83*sin(arc(.54,.69,q)*PI))
 }
 opacity(arc(.73,.93,q),()=>{text(cfg.year+'    /    YEAR IN FILM',195,125,14,'#efb27f','center',500,mono,318)});
 maskLetters(cfg.title.join(''),195,522,49,317,arc(.69,.92,q),0,ink,serif,700);
 opacity(arc(.82,.995,q),()=>text(cfg.intro,195,585,16,ink,'center',500,serif,310));
 if(q>.16&&q<.72)opacity(arc(.16,.24,q)*(1-arc(.545,.72,q)),()=>text(cfg.year+'   /   '+(q<.54?'记录流转':'底片显影'),195,588,15,'#ffe5c2','center',500,sans));
}

function motif(x,y,s,p,k=0){if(extra)return extra.art(x,y,s);if(p<=0)return;({rush,form,breeze,bloom:spray,trail:trackArt,reel}[theme])(x,y,s,p,k)}
function skyTop(v){return ['#084e78','#134965','#292553','#234646'][v%4]}
function backdrop(cover=false){
 rect(-310,-480,1100,1760,bg);
 if(theme==='reel'){lightPool(195,370,338,'#683e2c',.19)}
 if(theme==='bloom'){paper(.04);opacity(.53,()=>{leaf(398,42,-1,1.25);leaf(-5,642,1,.95,2)})}
 if(theme==='breeze'){rect(-410,-110,1210,409,gradient(0,-55,0,299,'#c8e9f5','#faf9f0'))}
 if(theme==='form'){opacity(.15,()=>{for(let i=-7;i<=16;i++)line(i*32+3,-300,i*32+3,1200,ink,.7);for(let i=-14;i<36;i++)line(-340,i*32+2,780,i*32+2,ink,.7)});if(cover)for(let x of [35,355])for(let y of [98,610]){line(x-5,y,x+5,y);line(x,y-5,x,y+5)}}
}
function classicCover(el){
 let a=ease(el/.93),u=ease((el-.16)/.99),h=ease((el-.35)/.68),[one,two]=cfg.title;
 const year=cfg.year, pair=one+two;
 backdrop(true);
 if(theme==='rush'){
  opacity(a,()=>{text(year,359,113,24,ink,'right',900,mono,96,-.16);fitLine(coverDetail(),93,106,13,157,ink,"left",sans,600);for(let j=0;j<6;j++)polygon([[34+j*8,98],[39+j*8,98],[32+j*8,112],[27+j*8,112]],ink)});
  [one,two].forEach((str,i)=>{let f=ease((el-i*.115)/.72);opacity(f,()=>text(str,28-(1-f)*310,163+i*86,82,ink,'left',900,sans,326,-.16))});
  motif(193,443+(1-u)*140,.955,u);
  opacity(h,()=>text(cfg.intro,195,606,17,ink,'center',700,sans))
 }else{
  opacity(a,()=>{text(year,51,123,19,ink,'left',600,mono);text(pair,195,191-(1-a)*85,60,ink,'center',900,sans,313);text(cfg.intro,195,255,16,ink,'center',500,sans,313)});
  motif(195,446,1.02,u);opacity(h,()=>{line(86,593,304,593,'#94cbff');dot(86,593,3,ink);dot(304,593,3,ink)})
 }
}
function note(str,y,x=195,align='center',w=320,sz=16){
 // Balance automatic breaks. Hand-written line breaks stay exactly as authored.
 const lines=String(str).split('\n');
 let size=sz;
 if(lines.length===1){
  c.font='500 '+sz+'px '+face;
  const parts=Array.from(lines[0]);
  if(c.measureText(lines[0]).width>w){
   let best=Infinity,split=0;
   for(let j=1;j<parts.length;j++){
    const a=parts.slice(0,j).join(''),b=parts.slice(j).join('');
    const u=c.measureText(a).width,v=c.measureText(b).width;
    const cost=abs(u-v)+5*max(0,u-w,v-w)+(/^[，。！？、；：）”]/.test(b)?500:0)+(/[A-Za-z0-9]$/.test(a)&&/^[A-Za-z0-9]/.test(b)?90:0)-(/[，。！？、；：]$/.test(a)?42:0);
    if(cost<best){best=cost;split=j}
   }
   if(split)lines.splice(0,1,parts.slice(0,split).join('').trim(),parts.slice(split).join('').trim())
  }
 }
 for(const row of lines)size=min(size,fit(row,sz,w,face,500));
 lines.forEach((s,i)=>text(s,x,y+i*sz*1.62,size,ink,align,500,face,w))
}
function summary(p){return p.type==='moment'?p.heading:fmt(p.value)+' '+p.unit}
function figure(p,x,y,sz,width,align='left',progress=1,col=ink){
 if(p.type==='moment'){
  const h=min(sz,44),size=fit(p.heading,h,width,face,700);
  text(p.heading,x,y,size,col,align,700,face,width);
  return
 }
 const final=fmt(p.value),big=sz>=44,fw=figureFont,weight=figureWeight;
 const unitSize=min(big?19:14,max(11,sz*.39)),gap=p.unit?(big?9:5):0;
 c.font='500 '+unitSize+'px '+face;
  const unitW=min(width*.4,c.measureText(p.unit).width);
  const size=fit(final,!editorial?sz*1.09:sz,width-unitW-gap,fw,weight);
 c.font=weight+' '+size+'px '+fw;
 const amount=c.measureText(final).width,whole=amount+unitW+gap;
 const left=x-(align==='center'?whole/2:align==='right'?whole:0);
 const str=big&&progress<1?fmt(p.value,arc(0,1,progress)).replace(/^-0(?=($|\.0+$))/,'0'):final;
 text(str,left+amount,y,size,col,'right',weight,fw,amount+.4,theme==='rush'?-.09:0);
 if(p.unit)text(p.unit,left+amount+gap,y+max(0,(size-unitSize)*.32),unitSize,col,'left',500,face,unitW)
}
function number(p,x,y,sz,maxW,f,align='left'){
 const u=arc(0,.36,f);
 opacity(u,()=>figure(p,x,y+6*(1-u),sz,maxW,align,clamp(f/.62),ink))
}
function postcard(x,y,w,h,r,p,el,v){
 let a=ease(el);
 move(x,y+10*(1-a),r+.005*sin(t*.46+v),.985+.015*a,()=>{
 save(()=>{c.shadowColor='#110c0733';c.shadowBlur=20;c.shadowOffsetY=10;rect(-w/2-9,-h/2-9,w+18,h+39,'#fff9ed')});
 let img=imgFor(p)||imgFor(cfg);
 if(img)crop(img,-w/2,-h/2,w,h);
 else{let l=layer('scene'+v,460,815,()=>landscape(v));c.drawImage(l,0,530,920,550,-w/2,-h/2,w,h);if(v===0)save(()=>{c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();c.translate(-w/2,-h/2);c.scale(w/460,h/275);c.translate(0,-265);train(126)})}
 text([cfg.year,p.label].join('   /   '),-w/2,h/2+14,12,'#33312c','left',600,mono,w-4)
 })
}
let hits=[];
function barView(p,u){
 const step=min(60,214/p.items.length),peak=max(...p.items.map(a=>a[1]))||1;
 p.items.forEach(([label,value],i)=>{
  const y=452+(i-(p.items.length-1)/2)*step,progress=ease((u-i*.035)/.52);
  const active=focused&&i===selected,color=active&&theme!=='rush'?accent:ink;
  const w=318*value/peak*progress;
  opacity(progress*(focused&&!active?.56:1),()=>{
   text(label,36,y-7,15,color,'left',active?700:500,face,157);
   const v=fmt(value);
   text(v,354,y-7,fit(v,20,151,figureFont,figureWeight),ink,'right',figureWeight,figureFont,151);
   const thickness=paperType?2.4:4;
   rule(36,y+11,318,.19);
   if(w>0){
    rect(36,y+11-thickness/2,w,thickness,color);
    if(theme==='reel')for(let k=8;k<w;k+=10)rect(36+k,y+7,1.5,9,bg);
    else if(theme==='bloom')blossom(i%3,36+w,y+11,.1,.105,progress);
    else if(active)dot(36+w,y+11,4,accent)
   }
  });
  hits.push([30,y-step/2,330,step,i])
 })
}
function collectionView(p,u){
 const track=theme==='reel'||p.items.length<=3;
 const cols=track?1:2,rows=Math.ceil(p.items.length/cols),step=min(track?60:77,212/rows);
 p.items.forEach((name,i)=>{
  const row=Math.floor(i/cols),x=36+i%cols*166,y=450+(row-(rows-1)/2)*step,w=track?318:152;
  const active=focused&&selected===i,col=active&&theme!=='rush'?accent:ink;
  opacity(ease((u-.035*i)/.4)*(focused&&!active?.6:1),()=>{
   rule(x,y-step/2,w,active?.8:.2,col);
   if(track){
    opacity(.72,()=>text(pad(i+1),x,y,13,col,'left',500,mono,23));
    text(name,x+40,y,fit(name,18,222,face,600),col,'left',600,face,222);
    if(theme==='reel')rect(x+w-9,y-5,8,10,col);
    else if(active)dot(x+w-6,y,4,col);
    else line(x+w-12,y,x+w,y,col,1)
   }else{
    if(theme==='trail')seal(x+10,y-13,i,10,col);
    else if(theme==='bloom')blossom(i%3,x+10,y-13,0,.16,1);
    else text(pad(i+1),x,y-12,12,col,'left',500,mono);
    text(name,x,y+11,fit(name,18,w-6,face,600),col,'left',600,face,w-6);
    if(active)dot(x+w-7,y-11,3.5,col)
   }
  });
  hits.push([x-4,y-step/2,w+8,step,i])
 })
}
function timelineView(p,u){
 const m=p.items.length,step=min(63,218/m),top=451-(m-1)*step/2;
 opacity(.24,()=>line(110,top,110,top+(m-1)*step*ease(u/.56),ink,1));
 p.items.forEach(([date,label],i)=>{
  const f=ease((u-i*.042)/.43),y=top+i*step,hi=focused&&i===selected,col=hi&&theme!=='rush'?accent:ink;
  opacity(f*(focused&&!hi?.64:1),()=>{
   text(date,94,y,fit(date,14,60,mono,600),col,'right',600,mono,60);
   if(theme==='reel')rect(106,y-4,8,8,col);
   else if(theme==='bloom')blossom(i%3,110,y,0,.14,1);
   else{dot(110,y,hi?6:4,col);dot(110,y,hi?2:1.8,bg)}
   text(label,127,y,fit(label,16,227,face,hi?700:500),col,'left',hi?700:500,face,227)
  });hits.push([29,y-step/2,332,step,i])
 })
}
function details(p,u){
 if(p.type==='bars')barView(p,u);
 if(p.type==='collection')collectionView(p,u);
 if(p.type==='timeline')timelineView(p,u)
}
function monthName(p,i){
 const v=p.months[i];return (i+1)+' 月 · '+(v===null?'暂无数据':fmt(v)+' '+p.unit)
}
function monthView(p,el,art=false){
 if(!art){ rect(-310,-480,1100,1760,bg);
 paper(.035);
 chapter(p)}else{
  if(negative||air){wash(62,118,bg+'00',bg);rect(-120,118,630,800,bg)}
  if(material)material.head(p);else sectionName(p,32,101)
 }
 if(material)fitLine(p.heading,36,157,17,theme==='memory'?318:219,ink,'left',face,600);
 else heading(p.heading,36,art?157:169);
 if(focused&&material)fitLine(monthName(p,selected),36,217,25,211);
 else if(focused)heading(monthName(p,selected),36,217,'left',art?25:31);
 else figure(p,36,216,48,material||art&&flower?202:318);
 const peak=max(1,...p.months);
 rule(36,253,318);
 p.months.forEach((v,i)=>{
  const x=72+82*(i%4),y=302+94*Math.floor(i/4),u=ease((el-i*.048)/.72),active=focused&&selected===i;
  hits.push([x-39,y-40,78,89,i]);
  opacity(focused&&!active?.74:1,()=>{
   if(active)dot(x,y,33,ink);
   const col=active?bg:ink;
   if(v===null)line(x-7,y,x+7,y,col,1.5);
   else if(!v){c.beginPath();c.arc(x,y,11,0,TAU);c.strokeStyle=col;c.lineWidth=1;c.stroke()}
   else save(()=>{
    c.translate(x,y);
    const r=(12+19*Math.sqrt(v/peak))*u, petals=5+i%4;
    if(theme==='form'||theme==='rush'||theme==='diorama'){
     const k=r*.7;for(let j=0;j<5;j++){const w=2*k*(1-j*.12);rect(-w/2,k-(j+1)*k*.4,w,k*.32,j===4&&!active?accent:col)}
    }else if(theme==='reel'){
     for(let j=0;j<4;j++){c.beginPath();c.arc(0,0,r*(1-.17*j),0,TAU);c.strokeStyle=j%2||active?col:accent;c.lineWidth=1;c.stroke()}
    }else if(landscapeType||theme==='trail'){
     seal(0,0,i,r*.9,col);return
    }else for(let k=0;k<petals*3;k++){
     c.rotate(TAU/(petals*3));c.beginPath();
     c.ellipse(0,-r*.47,r*(.19+.11*cos(k*TAU/3)),r*.53,.28,0,TAU);
     c.strokeStyle=active?bg:k%3?accent:ink;c.lineWidth=k%3?.82:1.35;c.stroke()
    }
    dot(0,0,3.4*u,col)
   });
   text((i+1)+'月',x,y+44,13,ink,'center',600,sans,70)
  })
 });
 rule(36,559,318);
 caption(p,589);
 hint('点月份看数值  ·  空圈为零，横线表示缺数据')
}
function inside(p,el){
 if(express)return express.chapter(p,el);
 if(special(p))return specialPage(p,el);
 if(material)return material.inner(p,el);
 if(illustrated&&plateAt(0))return chapterSpread(p,el);
 if(p.type==='months')return monthView(p,el);
 if(extra)return extra.inside(p,el);
 const list=!!p.items,portrait=imgFor(p)||p.type==='photo'&&imgFor(cfg);
 const intro=clamp(el/.55),u=ease(intro);
 const titleFirst=['rush','trail','bloom'].includes(theme);
 const center=theme==='bloom'&&!list;
 const x=center?195:36,align=center?'center':'left';
 const compare=theme==='form'&&!portrait&&Number.isFinite(p.baseline);
 backdrop();
 if(theme==='trail')trackMargin(arc(0,.52,el));
 chapter(p,106);
 if(list){
  opacity(u,()=>heading(p.heading,36,181));
  number(p,36,256,theme==='rush'?86:76,318,el-.06);
  details(p,el-.15);
 }else{
  const artY=titleFirst?432:267;
  if(compare)changeCard(p,clamp(el/.76));
  else if(portrait||p.type==='photo'&&!fresh){
   if(theme==='reel'){
    cropBox(0,157,390,214,()=>{crop(portrait||imgFor(cfg),0,169,390,191);for(let j=0;j<23;j++)for(const y of [157,365])rect(j*18,y,11,6,accent)})
   }
   else postcard(195,artY-13,265,169,0,p,el,index%4)
  }else if(theme==='rush'){
   const amount=arc(0,.58,el);
   cropBox(-200,313,790,Number.isFinite(p.baseline)?192:226,()=>rush(191,Number.isFinite(p.baseline)?409:430,1.19,.72+.28*amount,index))
  }else if(theme==='reel'){
   cropBox(-180,147,750,245,()=>strip(195,268,.85,-.085,28*(1-u),1,index,false))
  }else if(theme==='breeze'){
   cropBox(35,155,320,216,()=>breeze(195,264,1.055,1,index))
  }else if(theme==='trail'){
   move(195,429,0,.87,()=>rail(1,true,true))
  }else{
   const size=.71;
   const posY=theme==='form'?263:artY;
   motif(195,posY,size,.87+.13*u,index)
  }
  const hy=titleFirst?179:428,ny=titleFirst?253:498;
  opacity(u,()=>{if(p.type!=='moment')heading(p.heading,x,hy,align)});
  number(p,x,p.type==='moment'?(hy+ny)/2:ny,theme==='rush'?92:80,318,el-.055,align)
 }
 if(theme==='rush'&&Number.isFinite(p.baseline))opacity(u,()=>fitLine(difference(p),36,530,15,316,ink,'left',sans,600));
 const y=590;
 rule(36,558,318);
 opacity(arc(.13,.5,el),()=>caption(p,y,x,align));
 if(list)hint(p.notes?(focused?'再点一次，回到总览':'轻触一项，读背后的故事'):p.type==='timeline'?'轻触日期，标记瞬间':'轻触一项，查看重点')
}
function printTitle(x,y,w,sz,align='left'){
 const title=cfg.title.join(''),weight=paperType?650:800;
 text(title,x,y,fit(title,sz,w,face,weight),ink,align,weight,face,w,theme==='rush'?-.11:0)
}
function printArt(x,y,width,height){
 // Fit the painted bounds, not the nominal canvas. Only use public cover art here.
 if(landscapeType)return;
 const box={
  bloom:[319,342,10],form:[384,350,-11],rush:[466,218,0],
  trail:[550,325,0],breeze:[310,226,0],reel:[366,268,0],diorama:[326,238,8]
 }[theme]||[390,276,0];
 const s=min(width/box[0],height/box[1]);
 motif(x,y+box[2]*s,s,1)
}
function printGround(){
 rect(0,0,390,585,bg);
 if(theme==='cinema'){
  extra.scenery();
 }else if(paperType||theme==='trail')paper(.046);
 if(landscapeType){
  rect(0,0,390,585,gradient(0,0,0,585,'#031b2de0','#06162436','#02111f24','#061524e8','#051422'));
  return
 }
 if(theme==='form'){
  opacity(.11,()=>{for(let i=0;i<15;i++)line(13+i*26,0,13+i*26,585,ink,.7);for(let j=0;j<23;j++)line(0,j*26,390,j*26,ink,.7)})
 }else if(theme==='bloom'){
  leaf(401,5,-.85,1.02);leaf(-18,530,1.35,.77,2)
 }else if(theme==='reel'){
  lightPool(66,239,248,'#b8481b',.21)
 }
}
function colophon(){
 let x=30;
 if(mark){
  const s=min(37/mark.width,20/mark.height);
  rect(x,24,43,24,'#ffffff');c.drawImage(mark,x+21.5-mark.width*s/2,36-mark.height*s/2,mark.width*s,mark.height*s);
  x+=52
 }
 text(cfg.brand,x,36,fit(cfg.brand,14,273-x,sans,600),ink,'left',600,sans,273-x);
 text(cfg.year,360,36,16,ink,'right',500,mono,78);
 rule(30,57,330,.35);
 rule(30,497,330,.32);
 text(cfg.ending,195,522,fit(cfg.ending,16,329,face,600),ink,'center',600,face,329);
 const period=(cfg.example?'示例数据   /   ':'')+cfg.period;
 opacity(.78,()=>text(period,195,550,fit(period,12,326,sans,500),ink,'center',500,sans,326))
}
function printGrid(pages,top){
 const n=pages.length,wide=pages.some(wideCell);
 if(n>=3){
  const [lead,...rest]=pages,h=492-top;
  const leadH=h*(rest.length>3?.42:.53);
  const col=theme==='vault'?material.color():theme==='rush'||air?ink:accent;
  fitLine(lead.label,31,top+leadH*.48,15,109,ink,'left',face,600);
  figure(lead,359,top+leadH*.48,min(55,leadH*.74),211,'right',1,col);
  rule(30,top+leadH,330,.32);
  const count=rest.length>3?Math.ceil(rest.length/2):rest.length,dy=(h-leadH)/(rest.length>3?2:1);
  rest.forEach((p,i)=>{
   const row=Math.floor(i/count),j=i%count,w=330/min(count,rest.length-row*count),x=30+j*w,y=top+leadH+dy*row;
   if(j)opacity(.21,()=>line(x,y+8,x,y+dy-6,ink,.8));
   fitLine(p.label,x+w/2,y+dy*.28,12,w-9,ink,'center',face,500);
   figure(p,x+w/2,y+dy*.7,min(31,dy*.45),w-10,'center')
  });
  return
 }
 const cols=n<=2?n:n===4||wide?2:3,rows=Math.ceil(n/cols),step=(488-top)/rows;
 for(let row=0;row<rows;row++){
  const count=min(cols,n-row*cols),w=330/count;
  if(row)rule(30,top+row*step,330,.17);
  for(let j=0;j<count;j++){
   const p=pages[row*cols+j],x=30+(j+.5)*w,y=top+row*step;
   if(j)opacity(.23,()=>line(x-w/2,y+10,x-w/2,y+step-10,ink,.8));
   const tight=p.type!=='moment'&&fmtLength(p)>12&&w<180;
   if(tight){
    const label=p.label+(p.unit?' · '+p.unit:'');
    text(label,x,y+step*.26,fit(label,12,w-6,face,500),ink,'center',500,face,w-6);
    figure({...p,unit:''},x,y+step*.68,min(27,step*.46),w-8,'center')
   }else{
    text(p.label,x,y+step*.26,fit(p.label,13,w-9,face,500),ink,'center',500,face,w-9);
    figure(p,x,y+step*.68,min(count===1?45:34,step*.45),w-12,'center')
   }
  }
 }
}
function fmtLength(p){return p.type==='moment'?2*p.heading.length:fmt(p.value).length+2*p.unit.length}
function wideCell(p){return fmtLength(p)>10||p.label.length>7}
function picturePrint(pages){
 const n=pages.length,top=!n?484:n>3||n===3&&pages.some(wideCell)?351:392,cy=(top+58)/2;
 if(landscapeType){
  printTitle(30,112,330,51);
  if(n)rect(0,top-14,390,508-top,gradient(0,top-14,0,top+25,'#02132500','#02132598'))
 }else if(['rush','reel','breeze'].includes(theme)){
  printTitle(30,105,330,54);
  const y=148,h=top-166;
  cropBox(0,y,390,h,()=>{
   if(theme==='rush')rush(194,y+h*.5,1.05,1);
   else if(theme==='reel')strip(195,y+h*.5,.91,-.11,0,1,0,true);
   else if(theme==='breeze')breeze(195,y+h*.5,1.27,1);
   else extra.art(195,y+h*.5,1)
  });
 }else{
  const center=theme==='bloom';
  const artBottom=top-77;
  printArt(195,(artBottom+67)/2,331,artBottom-68);
  printTitle(center?195:30,top-43,330,43,center?'center':'left');
  if(!center&&cfg.title.join('').length<=5)chapterMark(352,top-43,1)
 }
 if(n){rule(30,top-1,330,.29);printGrid(pages,top+3)}
}
function ledgerPrint(pages){
 const lead=pages[0],rest=pages.slice(1);
 if(landscapeType)rect(0,61,390,433,gradient(0,64,0,362,'#04132248','#041322e0'));
 if(!lead){
  printTitle(195,119,331,45,'center');
  printArt(195,320,344,292);
  return
 }
 const inset=!landscapeType&&rest.length>0;
 const w=inset?205:330,base=rest.length>=4?191:220;
 printTitle(30,99,w,34);
 if(inset)printArt(303,128,106,100);
 text(lead.label,31,base-40,15,theme==='rush'?ink:accent,'left',600,face,w);
 figure(lead,30,base+12,rest.length?57:69,326);
 if(!rest.length){
  printArt(195,388,301,189);return
 }
 const top=base+64,step=(491-top)/rest.length;
 rest.forEach((p,j)=>{
  const y=top+step*(j+.5);
  rule(30,y-step/2,330,.22);
  if(theme==='trail')seal(40,y,j+1,10,ink);
  else if(theme==='bloom')blossom(j%3,40,y,0,.19,1);
  else if(theme==='reel')for(let k=0;k<3;k++)rect(32,y-10+k*8,9,5,accent);
  else text(pad(j+2),30,y,12,ink,'left',500,mono,18);
  text(p.label,57,y,fit(p.label,15,112,face,500),ink,'left',500,face,112);
  figure(p,360,y,min(34,step*.57),180,'right')
 })
}
function poster(style){
 const out=create(1080,1620),old=c,ot=t,orig=index;
 printing=true;t=.5;index=0;c=out.getContext('2d');c.scale(1080/390,1080/390);
 try{
  const pages=cfg.pages.filter(publicEntry);
  const hero=pages.some(p=>p.hero)?pages.findIndex(p=>p.hero):pages.findIndex(p=>p.type!=='moment');
  if(hero>0)pages.unshift(...pages.splice(hero,1));
  if(express){express.print(pages,style);return out}
  if(material){material.souvenir(pages,style);return out}
  if(illustrated&&plateAt(0)){editionPrint(pages,style);return out}
  printGround();
  if(style)ledgerPrint(pages);else picturePrint(pages);
  colophon();return out
 }finally{c=old;t=ot;index=orig;printing=false}
}
function thumb(canvas){
 c=canvas.getContext('2d');c.setTransform(canvas.width/390,0,0,canvas.height/575,0,-canvas.height*76/575);t=lengthSec;coverPage(lengthSec)
}
function shot(canvas,second){
 c=canvas.getContext('2d');const zoom=min(canvas.width/390,canvas.height/760);
 c.setTransform(zoom,0,0,zoom,(canvas.width-390*zoom)*.5,(canvas.height-760*zoom)*.5);t=second;coverPage(second)
}
// Each new theme owns its scene and input. The common reader retains navigation, data and share controls.
function createExperience(){
const low=still,clip=cropBox,dust=paper, mix=(a,b,f)=>a+(b-a)*f,mod=(n,z)=>(n%z+z)%z,smooth=q=>arc(0,1,q),{sqrt}=Math;
const label=(...args)=>text(...args);
function round(x,y,w,h,r,fill,stroke){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=1;c.strokeStyle=stroke;c.stroke()}}
function glow(x,y,r,col){if(r<=0)return;let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,g)}
function diamond(x,y,r,col){star(x,y,r,col,4,.32)}
let dial=0,dragging=false,scrub=null,spots=[];
const n=cfg.pages.length,relative=()=>max(0,index-1),seq=()=>relative()%4;
const prompts={cinema:'轻触画面进入下一镜 · 也可自动播放',diorama:'左右拖着转一转 · 点建筑看这一章'};
function picture(j,x,y,w,h,which=0){
 let im=imgFor(printing?cfg:cfg.pages[j])||imgFor(cfg)||(night&&plateAt(1+j%3));
 if(im){crop(im,x,y,w,h);return}
 clip(x,y,w,h,()=>{c.translate(x+w*.5,y+h*.5);let z=max(w/390,h/684);c.scale(z,z);c.translate(-195,-325);
   vista(which%4,t,0)})
}
function stage(i,q,role){
 const k=i%4,intro=role==='cover',real=role==='page',art=role==='poster',z=intro?arc(.015,.82,q):q;
 if(theme==='cinema'){
   picture(i,-195,-140,390,280,k);return
 }
 if(theme==='diorama'){
  let angle=.71+(art?0:intro?(1-z)*2.35+sin(t*.42)*.1:dial+.082*sin(t*.74)),ca=cos(angle),sa=sin(angle);
  const pt=(x,y,h)=>[ca*x-sa*y,(sa*x+ca*y)*.46-h+45];
  const cube=(x,y,h,w,d,pal,b=0)=>{
   let verts=[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[x+a,y+b]);
   let top=verts.map(([a,v])=>pt(a,v,b+h)),bt=verts.map(([a,v])=>pt(a,v,b));
   for(let j=0;j<4;j++){let l=(j+1)%4;if(top[j][0]>top[l][0]){
    polygon([top[j],top[l],bt[l],bt[j]],pal[1+j%2]);
    if(h>=31)for(let m=0;m<3;m++)for(let a=10;a<h-4;a+=11){let edge=u=>[mix(top[j][0],top[l][0],u),mix(top[j][1],top[l][1],u)+a];let s=.14+m*.29,[a1,b1]=edge(s),[a2,b2]=edge(s+.15);polygon([[a1,b1],[a2,b2],[a2,b2+4],[a1,b1+4]],m===1?'#ffe1a7':'#25527077')}
   }}
   polygon(top,pal[0])
  };
  let baseH=12;oval(0,71,137,36,'#355b7a15');cube(0,0,baseH,113,113,['#95cfd6','#488f9f','#76b2bf'],-12);cube(0,0,5,97,97,['#e4e6d1','#91b49e','#b8ccab']);
  for(let l of [-1,1]){line(...pt(-97,9*l,5),...pt(97,9*l,5),'#fff',1);line(...pt(9*l,-97,5),...pt(9*l,97,5),'#fff',1)}
  let blocks=[[-53,-52,111],[48,-52,70],[-51,50,53],[53,50,85],[-15,-71,38],[73,3,34]];
  spots=[];
  blocks.map(([x,y,h],j)=>({x,y,h,j,z:pt(x,y,0)[1]})).sort((a,b)=>a.z-b.z).forEach(({x,y,h,j})=>{
   let page=Math.floor(i/6)*6+j,activepage=page===i&&!art;
   const s=arc(.028*j-(intro?.17:0),.47+.063*j,q);
   const hh=h*s+((activepage&&real)?12:0);
   let pal=activepage?['#ffc681','#dd653f','#f5935e']:j%2?['#f4fbef','#4389a1','#94c6bf']:['#e0f2ff','#4e72a6','#789ac8'];
   cube(x,y,hh,j>3?10:20,j>3?10:20,pal,5);cube(x,y,5*s,9,8,['#ffffff','#a1b6c0','#c5cece'],5+hh);
   if(real&&page<n&&s>.5){let [u,v]=pt(x,y,hh+19);spots.push([u,v,page+1,hh]);dot(u,v,11,activepage?'#d44725':'#17405b');text(pad(page+1),u,v,12,'#fff','center',600,mono)}
  });
  for(let j=0;j<10;j++){
   const [x,y]=pt(90*cos(j*1.2),90*sin(j*1.2),7);
   oval(x+3,y+1,9,3,'#174d4b55');line(x,y,x,y-11,'#755532',2);
   dot(x,y-9,6,'#217768');dot(x-2,y-12,4.8,j%3?'#99c866':'#ffb648')
  }
  const run=mod(t*.27,1),bus=pt(-95+190*run,0,8);
  move(...bus,Math.atan2(sa*.46,ca),1,()=>{rect(-9,-4,18,5,'#e77333');rect(-8,-6,15,3,'#fff9e7')});
  return
 }
}

const skies=[['#234969','#8fb5b9','#ffb77a','#ffde9c'],['#577d91','#abcccd','#e1e7d7','#fff6cc'],['#45527a','#e88e76','#ffac68','#ffe7a6'],['#121d3a','#3d4577','#ab6867','#f2a15e']];
const suns=[[270,210],[107,214],[100,278],[275,163]];
function skyline(j){
 const R=rnd(50+j*9),[sun,yy]=suns[j],a=skies[j];
 rect(-40,0,470,366,gradient(0,-20,0,360,...a));
 if(j===3)for(let k=0;k<145;k++){let x=R()*470-40,y=R()**1.75*280;dot(x,y,R()*.95,'#ffedc997')}
 glow(sun,yy,j===3?66:162,j===3?'#ffdeb45c':'#ffde92ad');dot(sun,yy,[38,28,39,24][j],'#fff4cc');
 for(let k=0;k<68;k++){
  let x=R()*490-60,y=74+R()*204,w=40+R()*142;
  opacity(.025+R()*.125,()=>{for(let l=0;l<26;l++){let dx=(R()-.5)*w;oval(x+dx,y+(R()-.5)*17*(1-1.9*abs(dx)/w),R()*w*.51,R()*2.5+.2,j===3?'#bd849b':'#fff5d6',-.045)}})
 }
 if(j===0){
 let m=[[-45,287],[20,234],[55,242],[93,191],[120,206],[170,136],[196,169],[214,162],[254,244],[311,232],[402,300],[440,260]];
 let points=[];
 for(let k=0;k<m.length-1;k++){let [x,y]=m[k],[x2,y2]=m[k+1];for(let h=0;h<25;h++)points.push([mix(x,x2,h/25),mix(y,y2,h/25)+R()*7])}
 polygon([...points,[450,360],[-50,360]],gradient(0,138,0,345,'#744f54','#728292','#fec398'));
 for(let i=0;i<points.length;i++){let [x,y]=points[i],h=(259-y)*.84*R();if(y>251)continue;
 polygon([[x,y+2],[x+4,y+R()*7],[x+6+h*.23,y+h],[x-4,y+13]],(i%50>=24?'#ffe7b8b5':'#99a4ae69'))}
 polygon([[168,142],[161,185],[128,234],[151,177]],'#50597999');polygon([[170,142],[180,187],[192,201],[183,169]],'#ffd599e3')
 }
 let sets=[['#7f7d83','#565c72','#334c62'],['#95b5ad','#648887','#356167'],['#b87260','#89525b','#454761'],['#434367','#2d3453','#20283b']][j];
 for(let n=0;n<3;n++){let m=0,poly=[[-49,380]];for(let x=-49;x<=442;x++){
 m=.925*m+R()*3-1.44;let y=274+23*n+26*sin(x*.015+j+.97*n)+18*sin(x*.034+j*2+n)+m;
 if(j===0)y+=14;if(j===2)y+=34;
 poly.push([x,y]);if(j===1&&R()>.76)dot(x,y,2+R()*3,sets[n])}
 polygon([...poly,[444,380]],sets[n])}
 rect(-45,351,486,356,gradient(0,348,0,619,...[['#f4be88','#407a8c','#173a53'],['#a0c3b2','#416b6d','#143941'],['#fa905e','#965361','#242e50'],['#af7558','#393250','#131d31']][j]));
 for(let k=0;k<2900;k++){let y=R()**1.6*295,x=R()*477-46;rect(x,351+y,R()*(5+y*.094)+1,R()*1.66+.18,abs(x-sun)<(20+y*.33)*R()?'#ffe9ac99':R()>.55?'#fff8e32c':'#15193225')}
 if(j===1){ // A lakeside pagoda
  move(282,317,0,.83,()=>{for(let k=0;k<6;k++){let d=23-k*2,y=-14*k;rect(-d*.59,y-11,d*1.18,16,'#314c4c');polygon([[-d,y-12],[-d+3,y-7],[0,y-19],[d-4,y-7],[d,y-12],[d-1,y-5],[-d,y-5]],'#243e46');for(let n=0;n<3;n++)rect(-d*.45+n*d*.36,y-3,2,3,'#fac882')}line(0,-84,0,-103,'#26414a',2)});
  for(let k=0;k<96;k++){let x=R()*200+200,y=299+27*sin(x*.04)+R()*24;dot(x,y,4+R()*8,'#375c5b')}
 }
 if(j===2){
 for(let k=0;k<195;k++){let x=260+R()*175,y=329-(x-270)*.23+R()*43,h=R()*14+6;rect(x,y-h,13,h,'#774c4a');rect(x,y-h,9,h,'#fec487');polygon([[x-2,y-h],[x+5,y-h-6],[x+15,y-h]],'#b74e39')}
 }
 if(j===3)for(let i=0;i<119;i++){let x=R()*479-35,y=270+R()*66;rect(x,y,10+R()*7,96,'#292946');for(let k=0;k<6;k++){if(R()<.33)rect(x+3,y+k*12,3,4,'#fdb762')}}
}
function boat(x,y,s,col='#173d45'){
 move(x,y,0,s,()=>{polygon([[-42,-7],[-20,0],[27,-1],[42,-10],[33,4],[-27,6]],col);line(0,-52,0,4,col,2);polygon([[-2,-49],[-25,-10],[-2,-11]],'#f8e5b7');polygon([[2,-42],[20,-12],[3,-10]],'#cd7249');
 for(let i=0;i<6;i++)line(-25+i*3,11+i*3,18-i*2,11+i*3,'#ffdfa96b',1)})
}
function lantern(x,y,s){
 move(x,y,.04*sin(t*2+x),s,()=>{line(0,-45,0,43,'#392332',2);glow(0,0,46,'#ff752daa');oval(0,0,19,23,gradient(-20,0,21,0,'#b43226','#ff923c','#fb6927','#a6232b'));
 for(let j=0;j<3;j++){c.beginPath();c.ellipse(0,0,5+6*j,22,0,0,TAU);c.lineWidth=.8;c.strokeStyle='#a9282475';c.stroke()}rect(-8,-24,16,5,'#5b3030');rect(-8,20,16,4,'#5b3030');line(0,25,0,34,'#fcb64e',2);rect(-2,32,5,14,'#f1603a')})
}
function detail(j){
 let R=rnd(880+j);
 if(j===0){
  polygon([[-31,367],[40,355],[96,340],[139,354],[175,375],[-32,399]],'#253e49');
  for(let k=0;k<56;k++){
   let x=R()*156-27,y=349+R()*20,h=12+R()*65*(1-x/152);
   for(let u=0;u<3;u++){let z=h*(.72+u*.17),w=h*(.09+u*.033);polygon([[x-w,y-h+z],[x,y-h+u*7],[x+w,y-h+z]],'#19323c')}
  }
  for(let k=0;k<8;k++){
   let x=k*12+40,y=343+R()*12;rect(x,y,16,13,'#ecbc84');polygon([[x-2,y],[x+8,y-7],[x+18,y]],'#633c40');rect(x+3,y+4,4,9,'#563d3b')
  }
  boat(229,408,.8);boat(324,361,.36)
 }
 if(j===1){
  let col='#173c3e';c.beginPath();c.moveTo(-45,348);c.quadraticCurveTo(142,265,441,355);c.lineTo(441,403);c.lineTo(301,385);c.bezierCurveTo(292,291,116,279,107,389);c.lineTo(-45,401);c.closePath();c.fillStyle=col;c.fill();
  for(let k=0;k<2;k++)curve([-45,335+k*5],[87,279+k*5],[264,282+k*5],[438,341+k*5],col,2)
  for(let x=-38;x<439;x+=14){let y=291+.00075*(x-184)**2;line(x,y-2,x,y+26,col,2);dot(x,y-3,1.8,col)}
  for(let i=0;i<76;i++){let x=R()*390;if(abs(x-195)<85)continue;oval(x,393+R()*32,5+R()*17,R()*3,col)}
  move(174,305,0,.77,()=>{line(0,0,0,-22,'#072a30',3);dot(0,-15,3,'#152f3a');polygon([[-6,-2],[0,-16],[6,-2]],'#ee9466');line(2,-13,2,-25,'#402a28',1);c.beginPath();c.arc(1,-18,13,PI,TAU);c.fillStyle='#b8422b';c.fill()});
  boat(143,437,.53)
 }
 if(j===2){
  polygon([[150,428],[224,383],[286,344],[444,329],[444,700],[158,705]],'#334455');
  polygon([[200,402],[266,342],[311,340],[345,321],[440,322],[448,454]],'#425547');
  move(291,349,0,1,()=>{polygon([[-22,0],[-11,-105],[10,-105],[23,0]],'#fff1c4');polygon([[5,-105],[12,-105],[23,0],[6,0]],'#a96959');rect(-15,-111,31,11,'#932d2b');rect(-11,-131,23,21,'#462d40');rect(-8,-128,15,15,'#ffe297');polygon([[-17,-131],[0,-145],[17,-131]],'#6a3030');line(0,-143,0,-154,'#332639',2);for(let i=0;i<3;i++)rect(-4,-84+i*25,6,11,'#3e3951');glow(-3,-121,36,'#ffd8819e')});
  for(let i=0;i<115;i++){let x=210+230*R(),y=421-(x-210)*.35+R()*116;dot(x,y,R()*17,R()>.5?'#3c4b44':'#263d3e')}
  for(let k=0;k<9;k++)boat(201*R(),370+R()*54,.16+.12*R())
 }
 if(j===3){
  polygon([[-50,410],[394,410],[460,742],[-45,744]],gradient(0,395,0,712,'#ce865f','#422d42','#131c32'));
  for(let i=0;i<740;i++){let x=-40+R()*480,y=414+R()*310;rect(x,y,3+R()*18,1+R()*3,abs(x-234)<R()*91?'#ffbd634c':'#22152b68')}
  for(let s of [-1,1])move(195,404,0,1,()=>{c.scale(s,1);
   for(let i=0;i<6;i++)move(21+i*i*7,14+i*i*5,0,.36+i*i*.067,()=>{
    let h=120+R()*62;rect(0,-h,70,h,'#411f2a');rect(4,-h,54,h,'#9b4b38');
    for(let n=0;n<2;n++)for(let u=0;u<2;u++){
     let x=9+n*25,y=-51-u*68;rect(x,y,18,42,'#301e31');rect(x+3,y+3,12,29,'#ffad50');
     line(x+9,y+2,x+9,y+30,'#803c2b',1.7);line(x,y+15,x+18,y+15,'#75362c',1)
    }
    for(let z of [-h,-69]){polygon([[-14,z-4],[4,z-1],[57,z-23],[78,z-39],[75,z+6],[-9,z+9]],'#211b32');line(-10,z+8,75,z+4,'#e98649',2)}
    lantern(-3,-41,.55)
   })
  });
  for(let k=0;k<3;k++){let y=82+k*58;curve([-42,y],[88,y+113],[324,y+103],[439,y-13],'#211a2c',1.7);
   for(let x=0;x<405;x+=53+k*11){let z=y+80-(x-190)**2*.0016;lantern(x+13*k,z+15,.72-.15*k)}
  }
 }
}
function foreground(j){
 let R=rnd(87+j);
 if(j<3)for(let i=0;i<130;i++){let x=R()*480-45,y=488+R()*167+(j%2?-1:1)*(x-110)*.18;
   line(x,y+87,x-14,y-9,'#192e3a',R()*4);oval(x-8,y-8,R()*3+1,R()*13+3,j===0?'#18333c':'#26343a',-.48);
   if(R()>.68)dot(x-15,y-8,1+3*R(),j===0?'#f4c785':'#edae7f')
 }
 if(j===1||j===0)for(let i=0;i<54;i++){
  let x=10+R()*122,y=90+R()*218,sgn=j===0?-1:1;
  let p=u=>[j===0?412-x*u-26*sin(3*u):x*u+15*sin(u*4)-13,y*u-50];
  curve(p(0),p(.3),p(.6),p(1),j===0?'#243339':'#234649',1.15);
  for(let k=0;k<17;k++){let [a,b]=p(R());oval(a,b,2+R()*1.7,R()*6+2,j===0?'#283a3c':'#204743',sgn*R());if(j===0&&R()>.8)dot(a,b,2.6,'#ffd5b8')}
 }
 if(j===3){line(78,-1,78,179,'#1f1527',2);lantern(78,191,1.77);line(349,0,349,100,'#251626',3);lantern(349,118,1.38)}
}
function vista(i,now=t,drift=0){
 let s=low?0:sin(now*.39);
 c.drawImage(layer('sky'+i,470,700,()=>{c.translate(40,0);skyline(i)}),-40+drift*9,0,470,700);
 if(i!==3)for(let z=0;z<6;z++){let x=mod(60+z*23+now*7,470)-35+10*cos(z*2),y=193+z*9+13*cos(z*4+now*.5),a=3*sin(now*4+z);move(x,y,.12*sin(z),.55+.56*(z%2),()=>{curve([-9,-2+a],[-6,-4],[-3,-4],[0,1],'#293646',1.4);curve([0,1],[2,-4],[5,-4],[9,a-2],'#293646',1.4)})}
 for(let k=0;k<28;k++){let x=suns[i][0]+sin(k*2)*k*3,y=372+(k*127)%115;opacity(.8*max(0,cos(t*2+k*7))**3,()=>oval(x,y,1+k*.17,1,'#fff4c3'))}
 c.drawImage(layer('mid'+i,470,700,()=>{c.translate(40,0);detail(i)}),-40+drift*18+s*1.5,0,470,700);
 c.drawImage(layer('front'+i,470,700,()=>{c.translate(40,0);foreground(i)}),-40+drift*33+s*4,0,470,700);
 dust(.069)
}

function cover(q){
 const i=0;
 rect(-390,-400,1250,1600,bg);
 let show=arc(.21,.55,q);
 opacity(.95*show,()=>{line(65,112,121,112,ink,.7);line(269,112,325,112,ink,.7)});
 opacity(theme==='cinema'?show:.95,()=>text(cfg.year,195,112+8*(1-show),25-8*show,ink,'center',600,mono,155));

 opacity(arc(.66,.93,q),()=>text(cfg.intro,195,590,16,ink,'center',500,face,326));

}
function art(x,y,s){
 move(x,y,0,s,()=>stage(0,1,'poster'))
}
function layout(p){
 if(theme==='diorama')return p.items?{x:195,y:191,s:.706}:{x:195,y:277,s:.97};
 return p.items?{x:195,y:160,s:.55}:{x:195,y:247,s:.926}
}
function insidePage(p,el){
 const info=layout(p),i=relative(),thumb=imgFor(p),withArt=theme==='cinema',list=!!p.items;
 let hitText=prompts[theme],sec=el;
 if(withArt){
  picture(i,-12,0,414,704,seq());
  rect(-110,-150,635,338,gradient(0,12,0,188,bg,bg+'00'));
  rect(-110,list?76:216,635,680,gradient(0,list?106:216,0,list?359:615,bg+'00',bg+'ef',bg));
 }else{
  if(paperType)paper(.033);
  const f=ease(el/.5);
  move(info.x,info.y+5*(1-f),0,info.s,()=>{
    if(thumb&&['photo','moment'].includes(p.type)){
     clip(-150,-110,300,220,()=>crop(thumb,-150,-110,300,220))
    }else stage(i,.9+.1*f,'page')
  })
 }
 const x=36,align='left';
 const hy=list?263:430,ny=list?313:500;
 if(!list&&!withArt&&p.type!=='moment'){
  text(p.label,36,96,14,accent,'left',600,face,238);
  chapterMark(354,96,index-1)
 }
 if(withArt){
  opacity(.94,()=>{text(p.label,36,100,14,ink,'left',600,face,225);text(cfg.year,354,100,14,ink,'right',400,mono,80);rule(36,122,318,.6)})
 }
 opacity(arc(0,.29,sec),()=>{
  if(p.type!=='moment'||!withArt)heading(p.type==='moment'?p.label:p.heading,x,hy,align,list?19:22)
 });
 number(p,x,ny,list?55:79,318,sec-.045,align);
 if(list)details(p,sec-.14);
 if(!withArt)rule(36,558,318);
 opacity(arc(.12,.44,sec),()=>caption(p,588,x,align));
 if(list&&p.notes)hitText=focused?'再点一次，回到总览':'轻触一项，读背后的故事';
 hint(hitText)
}
function clearMode(){dragging=false;scrub=null;spots=[]}
function nextPage(){return index+1}
function prevPage(){return index-1}
function point(e){
 let b=root.getBoundingClientRect();return {x:(e.clientX-b.left-anchorX)/scale,y:(e.clientY-b.top-anchorY)/scale}
}
function begin(e){
 if(index<1||index>n)return false;
 const p=cfg.pages[index-1],a=point(e),frame=layout(p);
 if(theme!=='diorama'||special(p)||abs(a.y-frame.y)>frame.s*156)return false;
 if(auto){auto=false;controls()}
 dragging=true;clock=0;dirty=true;
 scrub={id:e.pointerId,x:a.x,y:a.y,last:a};
 return true
}
function drift(e){
 if(!scrub||e.pointerId!==scrub.id)return;
 const a=point(e);
 dial+=(a.x-scrub.last.x)*.016;
 scrub.last=a;dirty=true
}
function resetTouch(){scrub=null;dragging=false;dirty=true}
function end(e){
 if(!scrub||e.pointerId!==scrub.id)return;
 drift(e);
 let frame=layout(cfg.pages[index-1]),pt=point(e),u=(pt.x-frame.x)/frame.s,vv=(pt.y-frame.y)/frame.s;
 let dx=pt.x-scrub.x,dy=pt.y-scrub.y,small=max(abs(dx),abs(dy))<12;
 scrub=null;dragging=false;dirty=true;
  if(small){let near=spots.map(([x,y,id,h])=>[Math.hypot(u-x,vv-min(max(vv,y),y+h)),id]).sort((a,b)=>a[0]-b[0])[0];if(near&&near[0]<42)go(near[1])}
}
return {model(q){stage(relative(),q,'page')},cover,scenery(){picture(0,0,0,390,585,0)},inside:insidePage,art,reset:clearMode,begin,drift,end,cancel:resetTouch,prevPage,nextPage,
 get busy(){return dragging},get hold(){return !!scrub},get hint(){return prompts[theme]}}
}

// The four illustrated editions share type metrics and hit testing, but compose the scene independently.
const flower=theme==='bloom',air=theme==='breeze',negative=theme==='reel',night=theme==='cinema';
const illustrated=flower||air||negative||night;
const plateAt=i=>imgs.get('@'+i)||imgs.get('@0');
const titleFace=key?'"Year-'+key+'",'+(negative?sans:face):face;
const displayWeight=key==='brush'?400:key==='sans'?700:600;
const copper=cfg.brandColor?accent:flower?'#a43720':air?'#146475':night?'#ffcf84':'#ff9c5c';
const ivory='#fff9eb';
function fitLine(str,x,y,sz,width,color=ink,align='left',font=titleFace,weight=displayWeight){
 text(str,x,y,fit(str,sz,width,font,weight),color,align,weight,font,width)
}
function tracking(str,x,y,sz,width,color,align='left',space=.09,f=1){
 const chars=Array.from(str),step=min(sz*(1+space),width/chars.length);
 const left=x-(align==='center'?step*chars.length/2:0);
 chars.forEach((a,i)=>{
  const u=arc(i*.36/chars.length,.64+i*.36/chars.length,f);
  opacity(u,()=>text(a,left+(i+.5)*step,y+(1-u)*10,min(sz,step/(1+space)),color,'center',displayWeight,titleFace,step))
 })
}
function imprint(x,y,label,col=copper,align='left'){
 text(label,x,y,11.5,col,align,500,mono,260)
}
function wash(y1,y2,...colors){
 rect(-250,y1,900,y2-y1,gradient(0,y1,0,y2,...colors))
}
function sideWash(x1,x2,y,h,...colors){
 rect(x1,y,x2-x1,h,gradient(x1,0,x2,0,...colors))
}
function ragged(y,col){
 const random=rnd(198);
 c.beginPath();c.moveTo(-180,1000);
 for(let x=-180;x<=570;x+=2)c.lineTo(x,y+5*sin(x*.017)+2*cos(x*.09)+random()*3);
 c.lineTo(572,1000);c.fillStyle=col;c.fill()
}
function perforate(y,start=18,n=21){
 for(let i=0;i<n;i++)rect(start+17*i,y,10,5,'#dfae734f')
}
function registration(x,y,w,h,col){
 for(let dx of [0,1])for(let dy of [0,1]){
  const a=x+w*dx,b=y+h*dy;
  line(a,b,a+(dx?-9:9),b,col,1.2);line(a,b,a,b+(dy?-9:9),col,1.2)
 }
}
function petals(x,y,r,col){
 for(let i=0;i<5;i++)move(x,y,i*TAU/5,1,()=>oval(0,-r*.53,r*.34,r*.54,col));
 dot(x,y,r*.24,bg)
}
function specimen(pic,x,y,w,h,fade=true){
 // Let the botanical paper dissolve at its edges, leaving a quiet column for type.
 crop(pic,x,y,w,h);
 if(fade)sideWash(x,x+w*.48,y,h,bg,bg+'00');
 wash(y,y+h*.19,bg,bg+'00');
 wash(y+h*.78,y+h,bg+'00',bg);
}
function flight(q,offset=0,s=.66){
 const u=arc(.01,.87,q),a=TAU*u;
 const path=v=>[-40+320*v+34*sin(v*TAU),352+offset-132*v+48*sin(v*TAU+.4)];
 const [x,y]=path(u);
 opacity(.8,()=>save(()=>{
  c.setLineDash([2,6]);c.beginPath();
  for(let i=0;i<=85;i++)c.lineTo(...path(u*i/85));
  c.strokeStyle='#fffbea';c.lineWidth=1.55;c.stroke()
 }));
 glider(x,y+3*sin(t*1.3),-.1+.26*cos(a)+.06*sin(t),s+.25*sin(PI*u))
}
function revealTitle(y,w,h,u,color=ink,align='left'){
 tracking(cfg.title.join(''),align==='left'?32:195,y,h,w,color,align,air?.02:.08,u)
}
function bookplate(q){
 const open=arc(0,.76,q),title=arc(.19,.84,q),finish=arc(.58,.95,q);
 const image=imgFor(cfg)||(negative&&cfg.pages.map(imgFor).find(Boolean))||plateAt(0);
 rect(-260,-510,910,1880,bg);
 if(flower){
  const x=91-37*open;
  opacity(.4+.6*open,()=>save(()=>{
   c.beginPath();c.moveTo(-10,830);
   const edge=346-367*open;
   c.bezierCurveTo(50,edge+127,209,edge-46,430,edge);c.lineTo(430,840);c.clip();
   specimen(image,x,57,390,584);
   sideWash(x,200,57,584,bg,bg+'00')
  }));
  paper(.036);
  const letters=Array.from(cfg.title.join('')),step=min(68,335/letters.length);
  imprint(35,111,cfg.year+'   /   '+coverDetail(),copper);
  letters.forEach((v,i)=>{
   const f=arc(.1+i*.44/letters.length,.5+i*.44/letters.length,q);
   opacity(f,()=>text(v,70,165+i*step+12*(1-f),step*.91,ink,'center',displayWeight,titleFace,75))
  });
  const bottom=167+step*(letters.length-.35);
  opacity(finish,()=>{rect(56,bottom,28,28,copper);petals(70,bottom+14,9,ivory)});
  butterfly(94+216*open+13*sin(t),441-339*open+22*sin(PI*open*2)+6*cos(t),-.3+.29*sin(t*.8),.54);
  opacity(finish,()=>fitLine(cfg.intro,34,594,16.5,323,ink,'left',face,500))
 }else if(negative){
  const feed=arc(0,.54,q),top=95;
  perforate(top);perforate(543);
  cropBox(23,109,344,422,()=>{
   const shift=(1-feed)*433;
   crop(image,23,109+shift,344,422);
   if(shift>0)crop(plateAt(1),23,shift-324,344,422);
   wash(324,532,'#140b0500','#130705da');
   opacity(.4*(1-open),()=>rect(22,109,345,423,'#280e03'))
  });
  registration(34,120,322,399,'#fff8edaf');
  imprint(46,143,'35 MM    /    '+cfg.year,ivory);
  opacity(.65*sin(q*PI),()=>{const x=50+305*open;line(x,136,x,498,'#ffdebcaa',.7);lightPool(x,305,125,'#b55224',.26)});
  opacity(title,()=>fitLine(cfg.title.join(''),42,472+13*(1-title),58,305,ivory));
  opacity(finish,()=>{fitLine(cfg.intro,29,584,16,332,ink,'left',sans,500);imprint(30,618,coverDetail())})
 }else if(air){
  fullPlate(image,-92,723);
  wash(-142,321,'#006e9a','#075e8575','#0742689c','#106a8d00');
  rect(-245,-700,875,581,'#006e9a');
  ragged(534+54*(1-open),bg);
  flight(q,42,.82);
  opacity(.9*open,()=>imprint(33,121,cfg.year+'   /   '+coverDetail(),ivory));
  save(()=>{c.shadowColor='#083b60bb';c.shadowBlur=9;revealTitle(189,326,76,title,ivory)});
  opacity(finish,()=>{fitLine(cfg.intro,195,591,17,322,ink,'center',face,600);line(173,623,217,623,copper,1)})
 }
}
function fullPlate(pic,y,height){
 const width=root?max(390,w/scale+2):390;
 crop(pic,(390-width)/2,y,width,height)
}
function chapterImage(p){
 return imgFor(p)||imgFor(cfg)||plateAt(1+(index-1)%3)
}
function sectionName(p,x,y,light=false){
 const color=light?ivory:ink;
 if(negative){
  imprint(x,y,'FRAME  '+pad(index),copper);
  line(x+75,y-5,x+75,y+5,copper);
  text(p.label,x+87,y,14,color,'left',500,sans,186)
 }else if(flower){
  petals(x+7,y,7,copper);
  fitLine(p.label,x+24,y,16,190,copper)
 }else if(air){
  text(p.label,x,y,15,color,'left',600,sans,185);
 }else{
  imprint(x,y,'SCENE  '+pad(index));
  text(p.label,x+84,y,15,color,'left',500,face,199)
 }
}
function filmBand(y,h,active){
 const sep=6,cell=164;
 rect(-200,y,790,h,'#0c0b0a');
 for(let row of [y+5,y+h-10])perforate(row,-14,26);
 for(let i=-1;i<=1;i++){
  const n=(active+i+3)%3;
  const pic=i===0?chapterImage(cfg.pages[index-1]):imgFor(cfg.pages[index-1+i])||plateAt(n+1);
  const x=(390-cell)/2+i*(sep+cell);
  crop(pic,x,y+17,cell,h-34);
  if(i)rect(x,y+17,cell,h-34,'#140a064f');
  else registration(x+6,y+23,cell-12,h-46,'#fff7e099')
 }
}
function detailGround(p,pic,u){
 const list=!!p.items||p.type==='months';
 rect(-270,-470,940,1700,bg);
 if(flower){
  if(list){
   specimen(pic,186+14*(1-u),60,241,270);
   sideWash(184,289,58,278,bg,bg+'ef',bg+'00');
   wash(240,342,bg+'00',bg)
  }else{
   specimen(pic,42,64,405,422);
   sideWash(41,192,60,444,bg,bg+'00');
   wash(339,487,bg+'00',bg)
  }
  paper(.041)
 }else if(air){
  const edge=list?264:406;
  fullPlate(pic,-91,edge+130);
  wash(-110,201,'#075973','#074e72a6','#06354d61','#0b333f0c');
  lightPool(60,75,155,'#0f3850',.33);
  rect(-220,-490,850,410,'#075973');
  ragged(edge,bg);
  if(!list)glider(264+22*u+6*sin(t*.57),155-15*u+3*cos(t),-.24+.04*sin(t),.65);
  paper(.022)
 }else if(negative){
  if(list){
   filmBand(133,133,focused?selected%3:(index-1)%3)
  }else{
   crop(pic,29,137,332,273);
   registration(39,147,312,253,'#fff3d49a');
   perforate(417,30,20)
  }
  paper(.034)
 }else{
  fullPlate(pic,-60,list?558:730);
  wash(-85,177,bg,bg+'94',bg+'00');
  wash(list?72:225,list?440:631,bg+'00',bg+'80',bg);
  if(list)rect(-100,440,590,460,bg);
  else rect(-100,631,590,260,bg);
  for(let j=0;j<9;j++)opacity(.42+.23*cos(t+j),()=>dot(50+37*j,167+43*sin(j*2.8+t*.24),.95,'#ffe1a8'))
 }
}
function branch(x,a,b,progress){
 const length=(b-a)*progress;
 save(()=>{
  c.beginPath();c.moveTo(x,a);
  c.bezierCurveTo(x-10,a+length*.37,x+11,a+length*.74,x,b-(b-a)*(1-progress));
  c.strokeStyle='#7c7c4f';c.lineWidth=1.25;c.stroke()
 })
}
function storyRows(p,el,top,bottom){
 const rows=p.items,n=rows.length,bar=p.type==='bars',dates=p.type==='timeline';
 const peak=bar?max(1,...rows.map(v=>v[1])):1;
 const double=!dates&&!bar&&n>3;
 const count=double?Math.ceil(n/2):n;
 const step=min(double?72:bar?60:54,(bottom-top)/count);
 const first=.5*(top+bottom-(count-1)*step);
 const x0=flower?101:99;
 if(dates&&n>1){
  if(flower)branch(x0,first-13,first+(n-1)*step+14,arc(.17,.78,el));
  else opacity(.43,()=>line(x0,first,x0,first+step*(n-1),copper,negative?1.2:.7))
 }
 rows.forEach((row,j)=>{
  const peakRow=night&&bar&&row[1]>0&&row[1]===peak;
  const hot=focused&&j===selected,col=hot||peakRow?copper:ink;
  const f=arc(.14+j*.042,.54+j*.042,el);
  const x=double?32+j%2*168:32,y=first+(double?Math.floor(j/2):j)*step;
  hits.push([x-4,y-step/2,double?161:335,step,j]);
  opacity(f*(focused&&!hot?.65:1),()=>move(0,6*(1-f),0,1,()=>{
   if(bar){
    const w=row[1]*319/peak*arc(.15,.77,el);
    text(row[0],x,y-6,16,col,'left',hot?700:500,face,172);
     const ratio=night&&p.partsOfTotal&&p.value>0;
     if(ratio){
      const fraction=row[1]/p.value;
      c.beginPath();c.arc(314,y-7,8,-PI/2,TAU*clamp(fraction)*arc(.23,.77,el)-PI/2);c.lineWidth=2.2;c.strokeStyle=col;c.stroke();
      fitLine(+(fraction*100).toFixed(1)+'%',359,y-7,12,34,col,'right',sans,500)
     }
     fitLine(fmt(row[1]),ratio?296:357,y-7,21,ratio?89:142,col,'right',figureFont,figureWeight);
    rule(x,y+11,324,.17);
    if(w){
     if(flower){
      line(x,y+11,x+w,y+11,'#78734c',1.35);
      petals(x+w,y+11,hot?7:5,copper)
     }else if(negative){
      rect(x,y+8,w,5,hot?ink:copper);
      for(let k=10;k<w;k+=11)rect(x+k,y+8,1,5,bg)
     }else{
      line(x,y+11,x+w,y+11,night&&!peakRow?'#a9bfcc':copper,peakRow?3:2);
      if(air)glider(x+w-4,y+11,-.09,.14);
      else if(peakRow){lightPool(x+w,y+11,18,copper,.55);star(x+w,y+11,7,copper,4,.38)}
      else dot(x+w,y+11,hot?4:2.8,night?'#a9bfcc':copper)
     }
    }
   }else if(dates){
    fitLine(row[0],80,y,15,54,col,'right',mono,500);
    if(flower){
     oval(x0-7,y+9,5.8,2.2,'#7a8055',.57);
     petals(x0,y,hot?9:6.5,j%2?'#ba7135':copper)
    }else if(negative){
     rect(x0-4,y-6,8,12,col)
    }else if(air)glider(x0,y,-.18,.228);
    else{
     if(hot||!focused)lightPool(x0,y,15,copper,.39);
     dot(x0,y,4,copper)
    }
    fitLine(row[1],123,y,17,235,col,'left',face,hot?700:500)
   }else{
    const w=double?151:323;
    if(flower){
     const px=x+12;
     line(px-3,y+10,px+1,y-5,'#747d4c');
     oval(px+4,y+4,6,2.3,'#65724d',-.7);
     blossom(j%3,px,y-5,.29*j,.21,1)
    }else if(negative)imprint(x,y,'F'+pad(j+1));
    else if(night){lightPool(x+10,y,15,copper,.24);star(x+10,y,6,copper,4,.31)}
    else{dot(x+10,y-2,5,copper);polygon([[x+6,y],[x+10,y+7],[x+14,y]],copper);dot(x+10,y-2,1.8,bg)}
    fitLine(row,x+33,y,18,w-34,col,'left',face,hot?700:500);
    if(hot)rule(x+33,y+18,w-40,.8,copper)
   }
  }))
 })
}
function chapterSpread(p,el){
 const pic=chapterImage(p),list=!!p.items,months=p.type==='months';
 const u=arc(.09,.65,el),rise=7*(1-u);
 detailGround(p,pic,u);
 atmosphere(p);
 if(!months)sectionName(p,32,106,air);
 if(months)return monthView(p,el,true);
 const along=(negative||air)&&list;
 const hx=night&&!list?195:32,alignment=hx===195?'center':'left';
 const headY=list?(along?299:160):night?403:453;
 const numY=list?(along?355:231):night?480:522;
 const maxW=flower&&list?203:324;
 opacity(u,()=>{
  if(p.type!=='moment'){
   const font=air||negative?sans:titleFace,weight=air||negative?600:displayWeight;
   if(flower&&list&&Array.from(p.heading).length>12){
    const parts=Array.from(p.heading),mid=Math.ceil(parts.length/2);
    fitLine(parts.slice(0,mid).join(''),hx,144+rise,17,maxW,ink,alignment,font,weight);
    fitLine(parts.slice(mid).join(''),hx,167+rise,17,maxW,ink,alignment,font,weight)
   }else fitLine(p.heading,hx,headY+rise,list?20:22,maxW,ink,alignment,font,weight)
  }
  const y=p.type==='moment'?numY-28:numY;
  figure(p,hx,y+rise,list?(along?56:78):86,maxW,alignment,arc(.18,.77,el),negative?ivory:ink)
 });
 if(list)storyRows(p,el,along?393:305,along?582:558);
 const compared=Number.isFinite(p.baseline);
 if(compared)opacity(u,()=>fitLine(difference(p),32,577,14,325,ink,'left',face,600));
 const base=along||compared?616:604;
 opacity(arc(.35,.82,el),()=>{
  if(!along&&list)rule(32,573,326,.25);
  if(!list&&night)rule(168,561,54,.6,copper);
  note(focused&&p.notes?.[selected]||p.text,base,hx,alignment,325,16);
  if(list&&p.notes&&(focused||!/(轻触|点一下|点开|点一[个下]|点击)/.test(p.text))){
   opacity(.85,()=>text(focused?'再次轻触，回到总览':'轻触一项，读当时的故事',32,base+56,12,copper,'left',500,sans,282))
  }
 })
}
function editionPrint(pages,style){
 const pic=imgFor(cfg)||plateAt(0),n=pages.length;
 const head=cfg.title.join(''),period=(cfg.example?'示例数据   /   ':'')+cfg.period;
 rect(0,0,390,585,bg);
 if(style&&!n){
  crop(pic,28,64,334,306);
  if(negative){perforate(52,30);perforate(377,30)}
  if(flower)paper(.05);
  if(air)ragged(360,bg);
  fitLine(head,195,437,43,332,ink,'center');
  rule(172,479,46,.65,copper)
 }else if(style){
  const [lead,...others]=pages;
  const h=n>4?178:213;
  if(flower){
   specimen(pic,178,-12,235,h+108);
   sideWash(177,280,0,h+112,bg,bg+'00');
   paper(.04)
  }else if(negative){
   for(let i=0;i<3;i++)crop((!i&&imgFor(cfg))||plateAt(i),23+i*116,54,112,h-73);
   perforate(h-14,26)
  }else{
   crop(pic,0,-79,390,h+110);
   wash(-30,125,air?'#0b496edd':'#091925ee','#09263400');
   if(air)ragged(h-16,bg);
   else wash(h-56,h+31,bg+'00',bg)
  }
  const x=28;
  if(flower){
   fitLine(head,x,95,36,176);
   petals(35,139,6,copper);rule(54,139,78,.56,copper)
  }else{
   fitLine(head,x,h+14,32,332)
  }
  const lineY=h+(flower?-18:50);
  const heroY=lineY+(flower?57:46);
  text(lead.label,x,lineY,15,copper,'left',500,face,201);
  figure(lead,x,heroY,others.length?66:85,330);
  const top=heroY+44,dy=(493-top)/max(1,others.length);
  others.forEach((p,j)=>{
   const y=top+dy*(j+.5);
   rule(28,y-dy/2,334,.19);
   if(flower)petals(36,y,4.6,copper);
   else imprint(29,y,pad(j+2));
   fitLine(p.label,55,y,14,121,ink,'left',face,500);
   figure(p,362,y,min(29,dy*.59),177,'right')
  });
  if(!others.length)rule(29,heroY+82,330,.33)
 }else{
  const start=n>=5?313:n===4||n===3&&pages.some(wideCell)?349:n?401:487;
  if(flower){
   specimen(pic,85,16,321,start+5);
   sideWash(85,183,0,start+8,bg,bg+'00');
   wash(start-64,start,bg+'00',bg);
   rect(0,start,390,585-start,bg);
   const chars=Array.from(head),s=min(60,(start-108)/chars.length);
   chars.forEach((a,j)=>text(a,62,76+(j+.5)*s,s*.9,ink,'center',600,titleFace,66));
   rect(51,start-30,22,22,copper);petals(62,start-19,6,ivory);
   paper(.05)
  }else if(air){
   crop(pic,0,-40,390,start+68);
   wash(-18,214,'#074a73d9','#04497187','#0f618100');
   save(()=>{c.shadowColor='#07496c99';c.shadowBlur=9;revealTitle(110,329,65,1,ivory)});
   glider(286,177,-.21,.65);
   ragged(start-16,bg)
  }else if(negative){
   crop(pic,21,56,348,start-77);
   registration(32,66,326,start-99,ivory);
   wash(start-161,start-20,'#13080600','#130806da');
   fitLine(head,42,start-72,49,307,ivory);
   perforate(start-12,29);
   imprint(42,85,'35 MM     /     '+cfg.year,ivory)
  }else{
   crop(pic,0,-18,390,start+130);
   wash(-10,195,'#071927ef','#07192769','#07192710');
   wash(start-85,start+58,bg+'00',bg);
   rect(0,start+58,390,585-start-58,bg);
   revealTitle(119,328,48,1,ivory,'center');
   line(166,163,224,163,copper,.85)
  }
  if(n){
   if(night)rule(30,start,330,.42,copper);
   if(flower)rule(30,start,330,.26,copper);
   printGrid(pages,start+5)
  }
 }
 if(flower){
  wash(0,68,bg,bg+'df',bg+'00');
  opacity(.49,()=>border(11,11,368,563,'#a46e40',.63))
 }
 const color=air&&(!style||n)?ivory:ink,brandX=mark?77:28;
 if(mark){const k=min(34/mark.width,20/mark.height);rect(27,18,41,24,'#fff');c.drawImage(mark,47-mark.width*k/2,30-mark.height*k/2,mark.width*k,mark.height*k)}
 fitLine(cfg.brand,brandX,31,14,272-brandX,color,'left',sans,600);
 text(cfg.year,361,31,17,color,'right',500,mono,78);
 rule(28,505,334,.32);
 fitLine(cfg.ending,195,531,16.5,336,ink,'center',face,600);
 imprint(195,559,period,ink,'center')
}
function editionCut(old,q){
 const u=arc(0,1,q),d=index>from?1:-1;
 save(()=>{
  c.scale(cv.width/390,cv.height/760);
  if(negative){
   const edge=d>0?778-798*u:-18+798*u;
   cropBox(0,d>0?0:edge,390,d>0?edge:760-edge,()=>c.drawImage(old,0,-d*16*u,390,760));
   rect(0,edge-7,390,14,bg);perforate(edge-2,-2,24);
   return
  }
  if(d<0){c.translate(390,0);c.scale(-1,1)}
  // Old ink stays still as the sheet curls. The new content is already underneath.
  const edge=507-644*u,z=sin(q*PI);
  const cutPath=()=>{
   c.beginPath();c.moveTo(edge-42*z,-10);
   if(air)c.bezierCurveTo(edge+97*z,297,edge-116*z,347,edge+31*z,775);
   else c.bezierCurveTo(edge-114*z,236,edge+75*z,495,edge-31*z,775)
  };
  save(()=>{
   cutPath();c.lineTo(-200,790);c.lineTo(-200,-10);c.closePath();c.clip();
   if(d<0){c.translate(390,0);c.scale(-1,1)}
   c.drawImage(old,0,0,390,760)
  });
  opacity(z,()=>{
   cutPath();c.shadowBlur=16;c.shadowColor=air?'#d4f6ff':'#51250666';
   c.strokeStyle=air?'#f9fdffdd':'#fff4d9';c.lineWidth=air?5:2.5;c.stroke();
   if(air)glider(edge-16,318-100*u,PI+.21,.47);
   else{c.shadowBlur=0;butterfly(edge-23,264+153*u,.28,.6)}
  })
 })
}
// Objects are independent of customer data. Every label, value and share image is drawn live.
function materialEdition(){
 const glass=theme==='vault',memory=theme==='memory',atlas=theme==='trail',blue=theme==='form',city=theme==='diorama';
 const title=cfg.title.join(''),light=!blue&&!memory;
 const moods=[
  ['#bfb3ff','#8f82fe','#ffd6eb','#4925ad'],
  ['#c4cbff','#92a2ff','#efe6ff','#3f35cc'],
  ['#ffb3d2','#ff85b5','#ebe4ff','#b81855'],
  ['#ff99dd','#ff5cc4','#ffd9cd','#bb105d'],
  ['#ffe5e3','#ffa565','#ffb49b','#a73712'],
  ['#fde0f0','#feabdc','#d7d5ff','#ac1659'],
  ['#edbdff','#da83ef','#feceda','#8d186a'],
  ['#ffdfdf','#ffa278','#ffbe84','#a03011']
 ];
 const hue=()=>moods[printing?index%moods.length:index===last?0:index%moods.length];
 const color=()=>cfg.brandColor?accent:glass?hue()[3]:accent;
 const lift=()=>printing||still?0:sin(t*1.24);
 function markText(str,x,y,align='left',size=12,col=ink,w=324){
  text(str,x,y,size,col,align,500,mono,w)
 }
 function ring(x,y,w,h,rot,col,width=.85,start=0,end=TAU){
  c.beginPath();c.ellipse(x,y,w,h,rot,start,end);c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 function polish(x,y,r){
  const g=gradient(x-r,y-r,x+r,y+r,'#ffffff','#ccdcfe','#f5fbff','#9d95c6','#ffffff');
  dot(x,y,r,g);dot(x-r*.33,y-r*.42,r*.21,'#fff')
 }
 function background(h=760){
  const [base,spot,second]=hue();
  rect(-300,-500,990,1720,glass?gradient(0,22,334,h,base,'#faf8ff',second):bg);
  if(glass){
   lightPool(396,33,331,spot,.96);
   lightPool(10,h*.51,245,second,.8);
   lightPool(310,h,330,spot,.57);
    for(let i=0;i<4;i++)ring(385,205,254+i*6,492+i*5,.69,'#ffffff58');
    const r=rnd(74);
    for(let i=0;i<9;i++)star(r()*408,r()*h,2+4*r(),'#ffffffd6',4,.13)
  }else if(memory){
   lightPool(53,292,273,'#813611',.31);lightPool(370,472,310,'#1e3b58',.31);
   for(let j=0;j<4;j++)line(0,h-78+j*3,390,h-78+j*3,'#ffffff09',.6)
  }else if(blue){
   lightPool(308,h*.4,356,'#071749',.6);
   for(let i=-5;i<=15;i++)line(32*i+3,-200,32*i+3,1090,'#ffffff14',.7);
   for(let j=-3;j<=29;j++)line(-200,j*32+2,630,j*32+2,'#ffffff14',.7);
   for(let x of [18,372])for(let y of [98,h-109]){line(x-4,y,x+4,y,'#ffffff8f');line(x,y-4,x,y+4,'#ffffff8f')}
  }else if(atlas){
   lightPool(348,202,278,'#9edcca',.55);
   for(let k=0;k<16;k++)ring(433,132,81+11*k,59+7*k,.63,'#32786325');
   const mesh=layer('chart-grid',19,19,()=>dot(2,2,.72,'#1438242b'),2);
   c.fillStyle=c.createPattern(mesh,'repeat');c.fillRect(-150,-200,690,1280)
  }else{
   rect(-190,-360,790,1660,gradient(0,-74,0,h*.91,'#89d4fb','#e4f6f9','#fff9e8','#f6f7ec'));
   lightPool(335,220,243,'#ffe4a1',.7);
   for(let i=0;i<4;i++){
    const x=60+89*i+11*lift(),y=88+43*(i%3);
    for(let j=0;j<3;j++)oval(x+j*14,y-j%2*5,19,6+j%2*6,'#ffffff5c')
   }
  }
  paper(memory?.054:.028)
 }
 function panel(x,y,w,h,hot=false,r=18){
  save(()=>{
   c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);
   c.fillStyle=hot?ink:light?gradient(x,y,x+w,y+h,'#ffffffdb','#ffffff72','#ffffffaf'):gradient(x,y,x+w,y+h,'#ffffff1d','#ffffff06','#ffffff17');
   c.shadowColor=light?'#3a329b12':'#0306291c';c.shadowBlur=10;c.shadowOffsetY=5;c.fill();c.shadowColor='transparent';
   c.strokeStyle=light?'#ffffffef':'#ffffff50';c.lineWidth=1.1;c.stroke()
  })
 }
 function specimenAt(i,x,y,size,shadow=true){
  let im=plateAt(i);
  if(shadow){
   const r=size*.38;
   save(()=>{c.translate(x,y+size*.41);c.scale(1,.15);lightPool(0,0,r,light?'#363074':'#060920',.24)})
  }
  if(im){
   let k=size/max(im.width,im.height);
   c.drawImage(im,x-.5*im.width*k,y-.5*im.height*k,im.width*k,im.height*k)
  }else if(blue)form(x,y,size/392,1);
  else if(atlas)seal(x,y,2,size*.25,ink);
  else if(city)extra.art(x,y,size/355);
  else{ring(x,y,size*.39,size*.39,0,'#fff',6);star(x,y,size*.28,color(),5,.55)}
 }
 function orbit(x,y,size,q,front,rot=-.46){
  move(x,y,rot,1,()=>{
   const a=front?0:PI;
   ring(0,0,size,size*.28,0,light?'#ffffffda':'#fff6',1.25,a,a+PI);
   for(let j=0;j<3;j++){
    const v=(q*.84+j/3)*TAU+t*.25;
    if((sin(v)>0)===front)polish(size*cos(v),size*.28*sin(v),size*(.022+.014*j))
   }
  })
 }
 function flare(x,y,i=0){
  const a=.67+.25*sin(t*1.9+i);
  opacity(a,()=>{lightPool(x,y,28,'#ffffff',.65);star(x,y,13,'#ffffff',4,.12,.24)})
 }
 function stillPhoto(j,x,y,w,h,p){
  const im=imgFor(p)||imgFor(cfg)||plateAt(j%4);
  if(im)crop(im,x,y,w,h);else rect(x,y,w,h,gradient(x,y,x+w,y+h,'#4c2f26','#ee9c5e','#202b3c'))
 }
 function film(x,y,width,height,progress,j,p,rotation=0){
  move(x,y,rotation,1,()=>{
   const dy=height/2,dx=width/2,off=(1-progress)*width*.72;
   rect(-600,-dy-20,1200,height+40,'#151311');
   for(let k=-38;k<39;k++)for(let a of [-dy-15,dy+5])rect(k*18+off%18,a,11,10,'#e29e5c');
   for(let k=-2;k<=2;k++){
    let left=-dx+k*(width+6)+off;
    stillPhoto((j+k+8)%4,left,-dy,width,height,k?null:p);
    if(k)rect(left,-dy,width,height,'#0e101978')
   }
   const xx=width*(progress-.5);
   opacity(.27*sin(PI*progress),()=>sideWash(xx-56,xx+68,-dy,height,'#ff8a2000','#ffc883','#ffad4100'))
  })
 }
 function titleLine(x,y,width,size,f,align='left'){
  opacity(f,()=>fitLine(title,x,y+(1-f)*14,size,width,ink,align))
 }
 function lead(y,q,align='center'){
  opacity(arc(.52,.91,q),()=>fitLine(cfg.intro,align==='center'?195:31,y,16,326,ink,align,face,500))
 }
 function cover(q){
  background();
  const f=arc(.01,.58,q),a=arc(.14,.69,q),h=arc(.33,.92,q);
  if(memory){
   const v=arc(.51,.88,q),reveal=arc(.63,.98,q);
   opacity(1-arc(.1,.22,q)+arc(.6,.83,q),()=>{
    markText(cfg.year+'   /   MEMORY CARD',34,105,'left',13,color());
    markText(coverDetail(),356,105,'right',12,accent,153)
   });
   if(q<.71)opacity(1-arc(.54,.71,q),()=>camera(q));
   if(v>0)opacity(v,()=>film(195,446-137*v,266,196,v,0,cfg,-.17+.09*v));
   opacity(1-arc(.58,.715,q),()=>{
    let n=Math.floor(arc(.14,.68,q)*100);
    markText('READING    '+String(n).padStart(3,'0')+'%',195,594,'center',13,accent);
    rule(120,616,150,.36);rect(120,615,150*n/100,1.8,accent)
   });
   titleLine(195,517,332,53,reveal,'center');
   opacity(arc(.74,.98,q),()=>fitLine(cfg.intro,195,584,16,322,ink,'center',sans,500));
   return
  }
  if(glass){
   const y=293+15*(1-f)+4*lift();
   lightPool(198,y,186,'#fffaff',.91);
   for(let j=0;j<3;j++){
    const a=j*TAU/3+.37+1.26*f;
    move(195+171*cos(a),y+133*sin(a),a,1,()=>specimenAt(j===1?2:0,0,0,j===1?107:61,false))
   }
   move(195,y,-.14*(1-a),.8+.2*f,()=>{
    c.scale(.22+.78*f,1);
    medallion(0,0,144,cfg.year);
    const seam=-165+340*arc(.28,.85,q);
    save(()=>{c.beginPath();c.arc(0,0,141,0,TAU);c.clip();
     rect(seam-65,-151,130,302,gradient(seam-75,-20,seam+62,24,'#fff0','#fff9','#fff0'))})
   });
   flare(279,185,1);flare(101,386,2);
   opacity(h,()=>{
    rule(72,488,47,.4,color());rule(271,488,47,.4,color());
    fitLine(coverDetail(),195,488,14,143,color(),'center',sans,600);
    fitLine(title,195,543+15*(1-h),49,329,color(),'center');
    fitLine(cfg.intro,195,607,16,328,ink,'center',face,500)
   });return
  }
  if(atlas){
   markText('ROUTE   /   '+cfg.year,32,102,'left',13);
   markText(coverDetail(),357,102,'right',13,color(),190);
   titleLine(30,159,329,50,f);
   const route=arc(.02,.74,q);
   const point=v=>[34+322*v,372-55*sin(v*TAU)-32*v];
   opacity(.24+.76*route,()=>specimenAt(0,195,326,293));
   save(()=>{
    c.beginPath();for(let j=0;j<=90;j++)c.lineTo(...point(j*route/90));
    c.setLineDash([4,6]);if(!still)c.lineDashOffset=-t*7;c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();
    const [x,y]=point(route);dot(x,y,6,'#fff');dot(x,y,4,'#dd510c')
   });
   const list=itinerary(),n=list.length;coverHits=[];
   if(n>1)rule(51,484,288*f,.7,ink);
   list.forEach(([date,label,page,row],j)=>{
    const x=n===1?195:51+j*288/(n-1),y=484;
    const u=arc(.19+.34*j/n,.46+.34*j/n,q);
    opacity(u,()=>{dot(x,y,11,bg);dot(x,y,6,color());fitLine(date,x,y+31,12,min(67,316/n-2),ink,'center',mono,600)});
    coverHits.push([x,y,page,row])
   });
   lead(574,q);opacity(h,()=>markText('轻触站点，回到那一刻',195,617,'center',12,color()));return
  }
  if(blue){
   markText('BUILD    /    '+cfg.year,33,103,'left',13);
   markText(coverDetail(),356,103,'right',13,accent,186);
   titleLine(32,163,329,54,f);
   for(let j=0;j<3;j++){
    const u=arc(j*.115,.57+.11*j,q),y=520-j*108;
    save(()=>{c.translate(0,-29*(1-u));cropBox(14,y-108,362,108.4,()=>opacity(.22+.78*u,()=>specimenAt(0,195,358,320,false)))})
   }
   const yy=550;
   for(let j=0;j<41;j++)line(35+j*8,yy,35+j*8,yy+(j%5?4:11),j<40*h?ink:'#ffffff67');
   lead(605,q,'left');return
  }
  if(city){
   markText(cfg.year+'    /    '+coverDetail(),195,110,'center',13);
   titleLine(195,173,338,52,f,'center');
   opacity(.15+.85*f,()=>specimenAt(0,195,376,338));
   opacity(1-arc(.12,.65,q),()=>move(195,375,0,1,()=>extra.art(0,0,1)));
   const x=-30+451*arc(0,.91,q);
   glider(x,272+36*cos(q*5),-.12,.41);
   lead(595,q);return
  }
 }
 function captionAt(p,y,center=false){
  note(focused&&p.notes?.[selected]||p.text,y,center?195:32,center?'center':'left',326,16)
 }
 function focusColor(j){return focused&&selected===j?color():ink}
 function rowFade(j,el,fn){
  const u=arc(.16+j*.041,.56+j*.041,el);
  opacity(u*(focused&&selected!==j?.66:1),()=>move(0,6*(1-u),0,1,fn))
 }
 function bars(p,el,top){
  const list=p.items,peak=max(1,...list.map(v=>v[1]));
  const vertical=(glass||blue||city)&&list.every(v=>v[0].length<=5&&fmt(v[1]).length<=8)&&list.length>=2;
  const n=list.length,span=565-top;
  if(vertical){
   const w=326/n;
   if(glass)panel(21,top-9,348,span+13,false,24);
   for(let j=0;j<=3;j++)rule(32,top+32+j*(span-72)/3,326,.13);
   list.forEach(([name,v],j)=>{
    const x=32+(j+.5)*w,base=524,barW=min(w*.53,54),s=min(9,barW*.22);
    const h=(span-87)*v/peak*arc(.13+j*.055,.78+j*.03,el),y=base-h;
    const on=focused?j===selected:v===peak;
    hits.push([x-w/2,top,w,span,j]);
    rowFade(j,el,()=>{
     if(h>0){
      const side=blue?'#83b3ff':city?'#388da4':color();
      const front=on?(blue?'#ff9452':city?'#f68137':color()):(blue?'#86b2ff':city?'#4ca4b9':'#9e9bea');
      rect(x-barW/2,y,barW,h,gradient(x-barW/2,y,x+barW/2,base,front,front+'a6'));
      polygon([[x-barW/2,y],[x-barW/2+s,y-s],[x+barW/2+s,y-s],[x+barW/2,y]],blue?'#eff6ff':'#ffffffdd',side,.6);
      polygon([[x+barW/2,y],[x+barW/2+s,y-s],[x+barW/2+s,base-s],[x+barW/2,base]],side);
      line(x-barW/2+1,y,x-barW/2+1,base,'#fff9',1.2);
      if(city)for(let k=y+7;k<base-5;k+=9)for(let b=0;b<3;b++)rect(x-barW*.34+b*barW*.265,k,barW*.15,4,'#ffffffa1')
     }
     fitLine(fmt(v),x,y-23,21,w-5,focusColor(j),'center',figureFont,figureWeight);
     fitLine(name,x,547,14,w-4,ink,'center',face,500)
    })
   });return
  }
  const step=min(57,span/n);
  list.forEach(([name,v],j)=>{
   const y=(565+top)/2+(j-(n-1)/2)*step,w=v/peak*321*arc(.2,.73,el);
   hits.push([30,y-step/2,330,step,j]);
   rowFade(j,el,()=>{
    fitLine(name,32,y-7,16,163,focusColor(j),'left',face,500);
    fitLine(fmt(v),357,y-8,21,152,focusColor(j),'right',figureFont,figureWeight);
    rule(32,y+10,323,.19);
    if(!w)return;
    if(memory){
     rect(32,y+8,w,6,color());
     for(let k=4;k<w;k+=8)rect(32+k,y+8,1.5,6,bg)
    }else{
     rect(32,y+9,w,2,gradient(32,y,32+w,y,color()+'48',color()));
     dot(32+w,y+10,3.5,color())
    }
   })
  })
 }
 function dates(p,el,top){
  const n=p.items.length,step=min(56,(571-top)/n),start=(top+571-step*(n-1))/2;
  const path=j=>[106+(atlas?13*sin(j*1.7):0),start+j*step];
  if(memory){
   for(let y=top;y<566;y+=12)rect(100,y,11,7,'#edac6859');
  }else if(blue){
   for(let j=0;j<25;j++)line(97,start+j*(n-1)*step/24,j%4?101:106,start+j*(n-1)*step/24,'#ffffff88')
  }else if(glass){
   panel(21,top-10,348,586-top,false,22);
  }else if(atlas){
   for(let i=0;i<7;i++)ring(397,445,68+i*10,93+i*12,.67,'#346d5d19')
  }
  for(let j=1;j<n;j++)opacity(.57*arc(.08,.25+j*.07,el),()=>save(()=>{
   if(atlas||memory)c.setLineDash([2,3]);
   line(...path(j-1),...path(j),color(),1.25)
  }));
  p.items.forEach(([date,label],j)=>{
   const [x,y]=path(j),on=focused&&selected===j;
   hits.push([28,y-step/2,335,step,j]);
   rowFade(j,el,()=>{
    if(on)panel(21,y-step*.44,348,step*.88,false,11);
    fitLine(date,80,y,15,52,focusColor(j),'right',mono,600);
    if(memory)rect(x-6,y-5,12,10,on?ink:color());
    else if(blue)rect(x-4,y-4,8,8,on?color():ink);
    else if(glass){star(x,y,on?12:8,color(),4,.34);dot(x,y,2,'#fff')}
    else{dot(x,y-3,6,color());polygon([[x-5,y],[x,y+7],[x+5,y]],color());dot(x,y-3,2,ivory)}
    fitLine(label,130,y,16,229,focusColor(j),'left',face,on?700:500)
   })
  })
 }
 function collection(p,el,top){
  const list=p.items,n=list.length,split=n>3,rows=split?Math.ceil(n/2):n,step=min(74,(568-top)/rows);
  list.forEach((s,j)=>{
   const lastOdd=split&&j===n-1&&n%2;
   const x=split&&!lastOdd?32+168*(j%2):32,w=split&&!lastOdd?155:324;
   const y=(top+568)/2+((split?Math.floor(j/2):j)-(rows-1)/2)*step;
   const on=focused&&selected===j;
   hits.push([x-4,y-step/2,w+8,step,j]);
   rowFade(j,el,()=>{
    if(blue||memory){
     rule(x,y-step*.49,w,on?.9:.26);
     markText((memory?'F':'#')+pad(j+1),x,y,'left',12,color())
    }else if(atlas){
     panel(x,y-step*.38,w,step*.76,on,3);seal(x+20,y,j,10,on?bg:color())
    }else if(glass){
     specimenAt([0,2,3][j%3],x+14,y,32,false)
    }else if(city){
     polygon([[x+4,y],[x+14,y-7],[x+25,y],[x+14,y+7]],j%2?'#e98243':'#3f98ab')
    }else polish(x+12,y,8+j%3*1.8);
    fitLine(s,x+37,y,split?17:21,w-41,on&&atlas?bg:focusColor(j),'left',face,on?700:500);
    if(!split&&!on&&!atlas)markText('＋',x+w-10,y,'right',14)
   })
  })
 }
 function head(p){
  const left=blue?'FIG. ':memory?'FRAME ':atlas?'STOP ':city?'BLOCK ':'';
   if(glass)star(39,108,9,color(),4,.32);
   fitLine(p.label,glass?57:32,108,16,193,glass?color():ink,'left',face,600);
   markText(left+pad(index)+'  /  '+pad(cfg.pages.length),357,108,'right',12,color());
   if(blue||memory)rule(32,128,325,.36)
 }
 function albumCell(p,el,list){
  const f=arc(0,.73,el);
  if(memory){
   if(list)film(195,202,146,77,f,index-1,p);
   else{
    const y=159;
    stillPhoto((index-1)%4,31,y,328,229,p);
    registration(41,y+10,308,209,'#fff8dfb3');
    cropBox(31,y,328,229,()=>{opacity(1-f,()=>rect(31,y,328,229,bg));opacity(.18*sin(PI*f),()=>lightPool(31+320*f,264,157,'#ffaa47'))});
    for(let j=0;j<37;j++)rect(32+j*9,399,1,j%4?4:9,accent)
   }
  }else{
   const y=list?145:151,h=list?120:228;
   save(()=>{
    c.beginPath();if(c.roundRect)c.roundRect(31,y,328,h,glass?22:6);else c.rect(31,y,328,h);
    c.clip();crop(imgFor(p)||imgFor(cfg),31,y,328,h)
   });
   if(blue)registration(38,y+7,314,h-14,ivory)
  }
 }
 function cityModel(el,list){
  const y=list?191:277,s=list?.706:.97;
  move(195,y,0,s,()=>extra.model(arc(-.33,.54,el)))
 }
 function inner(p,el){
  background();
  const monthly=p.type==='months',list=!!p.items,portrait=!!imgFor(p)||p.type==='photo'&&imgFor(cfg);
  if(!memory)atmosphere(p);
  const center=glass&&!list&&!portrait&&!Number.isFinite(p.baseline)||city&&!list,align=center?'center':'left',x=center?195:32;
  const hero=arc(.08,.61,el),progress=arc(.16,.78,el),motion=1-hero;
  if(monthly){
   if(!memory)specimenAt(glass?2:1,315,179,98,false);
   monthView(p,el,true);return
  }
  head(p);
  let hy=168,ny=245,width=324,top=309,size=82;
  if(city){
   cityModel(el,list);
   hy=list?299:445;ny=list?344:516;top=387;size=list?51:83
  }else if(memory||portrait){
   albumCell(p,el,list);
   if(memory)atmosphere(p);
   hy=list?293:449;ny=list?341:517;top=384;size=list?54:82
  }else if(list){
   const id=glass?(p.type==='bars'?3:p.type==='timeline'?2:0):atlas?(p.type==='timeline'?0:1):1;
   specimenAt(id,306+motion*15,201+lift()*3,143);
   if(glass)flare(338,155,3);
   width=203;hy=164;ny=232;size=68;top=303
  }else if(glass){
   const id=Number.isFinite(p.baseline)?3:0;
   const yy=(id===3?456:317)+16*motion;
   specimenAt(id,id===3?222:195,yy,id===3?231:332);
   if(!id){hy=264;ny=333;width=225;size=80}
   flare(311,382);
  }else if(atlas){
   specimenAt(index%2?1:0,198,289,300);
   hy=461;ny=526;size=77
  }else{
   specimenAt(index%2?1:0,204,453+18*motion,Number.isFinite(p.baseline)?228:266);size=84
  }
  opacity(hero,()=>{
   if(p.type!=='moment'){
    if(p.heading.length>12&&width<250)note(p.heading,hy-13,x,align,width,16);
    else fitLine(p.heading,x,hy+7*motion,list?20:21,width,ink,align,face,600)
   }
   const y=p.type==='moment'?(ny+hy)*.5:ny;
   figure(p,x,y+9*motion,size,width,align,progress,glass?color():ink)
  });
  if(list){
   if(p.type==='bars')bars(p,el,top);
   else if(p.type==='timeline')dates(p,el,top);
   else collection(p,el,top)
  }
  if(!list&&Number.isFinite(p.baseline)&&p.type!=='moment'){
   const info=difference(p);
   const y=(blue||glass)&&!portrait?310:573;
   if((blue||glass)&&!portrait)panel(27,y-18,233,36,false,9);
   fitLine(info,(blue||glass)&&!portrait?38:x,y,14,blue||glass?211:316,ink,align,sans,600)
  }
  opacity(arc(.28,.81,el),()=>{
   if(blue||memory)rule(32,591,326,.27);
   captionAt(p,616,center);
   const prompt=list&&p.notes&&(focused||!/(点击|轻触|点一|点开)/.test(p.text))?(focused?'再次轻触，回到总览':'轻触一项，读当时的故事'):city&&!list?'拖动小城 · 点建筑跳转章节':'';
   if(prompt)opacity(.83,()=>text(prompt,195,675,12,ink,'center',500,sans))
  })
 }
 function imprintTop(){
  let x=28;
  if(mark){
   const s=min(36/mark.width,21/mark.height);
   rect(27,19,42,24,'#ffffff');
   c.drawImage(mark,48-mark.width*s/2,31-mark.height*s/2,mark.width*s,mark.height*s);x=78
  }
  fitLine(cfg.brand,x,32,14,270-x,ink,'left',sans,600);
  markText(cfg.year,362,31,'right',16);
  rule(28,52,334,.25);
  rule(28,506,334,.25);
  fitLine(cfg.ending,195,532,16,331,ink,'center',face,600);
  markText((cfg.example?'示例数据   /   ':'')+cfg.period,195,558,'center',11.5,ink)
 }
 function memoryCard(pages){
  const shell=[[31,70],[306,70],[362,126],[362,475],[350,487],[31,487],[24,478],[24,206],[30,198],[30,160],[24,153],[24,78]];
  polygon(shell,gradient(26,78,356,474,'#484949','#151617','#302e2f','#131417'),'#95897a',1.5);
  polygon([[308,80],[353,128],[353,476],[308,476]],gradient(302,100,373,476,'#fdd093','#e47722','#ffb75a'));
  move(331,288,PI/2,1,()=>markText('MEMORY   /   '+cfg.year+'    •    YEAR IN STORIES',0,0,'center',16,'#281705',326));
  for(let i=0;i<10;i++)line(43+i*8,93,43+i*8,i%3===0?111:104,accent,2.6);
  markText(pad(pages.length)+'  SCENES',286,101,'right',12,accent);
  fitLine(title,42,146,36,244,ivory);
  const start=pages.length>4?257:pages.length?292:456;
  stillPhoto(0,43,178,245,start-192,cfg);
  if(!pages.length)return;
  const dy=(465-start)/pages.length;
  pages.forEach((p,i)=>{
   const y=start+(i+.5)*dy;
   if(i)rule(43,start+dy*i,245,.23);
   fitLine(p.label,43,y,13,91,ivory,'left',sans,500);
   figure(p,286,y,i?min(24,dy*.55):min(38,dy*.85),142,'right',1,i?ivory:accent)
  })
 }
 function souvenir(pages,style){
  background(585);imprintTop();
  const n=pages.length;
  if(memory&&!style){memoryCard(pages);return}
  if(style&&n){
   const [lead,...others]=pages;
   const top=n>=5?267:291;
   const anchor=top-65;
   if(memory)film(195,105,155,43,1,1,cfg);
   else specimenAt(glass?2:1,293,133,137);
   if(!memory)fitLine(title,29,100,32,185);
   else fitLine(title,30,166,22,308);
   const y=memory?anchor+29:anchor;
   fitLine(lead.label,31,y-(memory?29:39),14,167,color(),'left',face,600);
   figure(lead,30,y,memory?41:68,326,'left',1,glass?color():ink);
   if(!others.length){
    if(memory)stillPhoto(2,29,298,332,178,cfg);
    else specimenAt(0,195,380,201);
    return
   }
   const dy=(494-top)/others.length;
   others.forEach((p,j)=>{
    const y=top+dy*(j+.5);
    rule(30,y-dy/2,330,.22);
    if(atlas)seal(41,y,j,10,ink);
    else if(glass)star(38,y,7,color(),4,.27);
    else markText(pad(j+2),30,y,'left',11,color());
    fitLine(p.label,57,y,15,119,ink,'left',face,500);
    figure(p,360,y,min(34,dy*.59),175,'right')
   });return
  }
  const start=n>=5?309:n>3||n===3&&pages.some(wideCell)?352:n?391:489;
  if(blue){
   markText('FIG.  01      /     STRUCTURE',31,81,'left',11,accent);
   fitLine(title,30,127,40,322);
   specimenAt(style?1:0,195,(start+145)/2,start-156)
  }else if(memory){
   film(195,218,292,219,1,3,cfg,-.09);
   fitLine(title,195,414,45,324,ink,'center')
  }else if(glass){
   const h=start-64;
   const chars=Array.from(title),sz=min(42,(h-26)/chars.length);
   chars.forEach((s,j)=>text(s,51,62+h/2+(j-(chars.length-1)/2)*sz,sz*.95,ink,'center',700,titleFace,55));
   const cy=57+h/2;
   orbit(233,cy,133,.4,false);
   medallion(231,cy,min(h*.46,106),cfg.year);orbit(233,cy,133,.4,true);flare(314,cy-75);
   if(n)panel(19,start-1,352,495-start,false,20)
  }else if(atlas){
   fitLine(title,29,100,42,328);
   specimenAt(style?1:0,195,(start+119)/2,min(278,start-118));
   if(n){
    rule(34,start,322,.51);
    for(let i=0;i<n;i++){let x=34+i*322/max(1,n-1);dot(x,start,7,bg);dot(x,start,4,i===n-1?color():ink)}
   }
  }else{
   const cy=(start+1)/2;
   specimenAt(0,195,cy,min(294,start-126));
   fitLine(title,195,start-33,39,333,ink,'center')
  }
  if(n)printGrid(pages,start+7)
 }
 function cut(old,q){
  const a=arc(0,1,q),d=index>from?1:-1,z=sin(PI*q);
  save(()=>{
   c.scale(cv.width/390,cv.height/760);
   if(memory){
    // Advance a single frame. The dark gate hides the seam without a white flash.
    const edge=790-820*a;
    if(d<0){c.translate(0,760);c.scale(1,-1)}
    cropBox(0,0,390,edge,()=>{
     if(d<0){c.translate(0,760);c.scale(1,-1)}
     c.drawImage(old,0,-d*34*a,390,760)
    });
    rect(0,edge-12,390,24,bg);perforate(edge-3,-4,25);return
   }
   if(atlas||blue){
    if(d<0){c.translate(390,0);c.scale(-1,1)}
    const x=431-491*a;
    save(()=>{
     c.beginPath();c.moveTo(-10,0);c.lineTo(x+24,0);c.lineTo(x-24,760);c.lineTo(-10,760);c.closePath();c.clip();
     if(d<0){c.translate(390,0);c.scale(-1,1)}
     c.drawImage(old,0,0,390,760)
    });
    line(x+24,0,x-24,760,blue?'#cbe5ff':'#ffffff',2);
    if(atlas){let y=612-485*a;dot(x+24-48*y/760,y,7,color())}
    else for(let j=0;j<30;j++)line(x+24-j*1.6,j*26,x+24-j*1.6+(j%5?6:12),j*26,ink,.8);
    return
   }
   if(city){
    opacity(1-a,()=>c.drawImage(old,-d*41*a,-14*z,390,760));return
   }
   // A refracting contour travels through the image, leaving the text anchored.
   const x=glass?312:195,y=glass?259:342,r=754*a;
   save(()=>{c.beginPath();c.rect(-1,-1,392,762);c.moveTo(x+r,y);c.arc(x,y,r,0,TAU);c.clip('evenodd');c.drawImage(old,0,0,390,760)});
   opacity(z*.6,()=>{ring(x,y,r,r,0,'#ffffff',2);ring(x,y,r+5,r+5,0,'#dabcee',1)})
  })
 }
 return {cover,inner,souvenir,cut,background,head,color,specimenAt}
}
const special=p=>['achievement','people','map','metrics'].includes(p?.type);
const canSharePage=p=>p.share===true||p.share!==false&&p.type!=='moment';
const publicEntry=p=>canSharePage(p)&&p.summary!==false;
const printable=n=>cfg.pagePosters!==false&&(n===0||Number.isInteger(n)&&n>0&&n<last&&canSharePage(cfg.pages[n-1]));
function medallion(x,y,r,year){
 move(x,y,0,r/145,()=>{
  const foil=gradient(-124,-128,137,109,'#f8feff','#7e63ff','#fafcff','#ffade7','#7752ef','#c7fcff','#fff');
  dot(0,5,145,foil);dot(0,0,144,'#fafaff');
  dot(0,0,142,foil);dot(0,0,131,gradient(-92,-101,101,111,'#fef6ff','#b3aaff','#9074f9','#c9edff'));
  lightPool(-53,-78,122,'#ffffff',.77);
  for(let j=0;j<96;j++)move(0,0,j*TAU/96,1,()=>line(0,116,0,j%4?119:124,'#fff9',1.45));
  for(const [words,rad,sign] of [['Y E A R',85,1],['E D I T I O N',90,-1]])
   Array.from(words).forEach((v,j)=>move(0,0,sign*(j-(words.length-1)/2)*.117,1,()=>text(v,0,-sign*rad,13,'#423584','center',600,mono)));
  star(0,-52,10,'#fff',4,.22);
  for(const [dy,col] of [[6,'#5237c9'],[3,'#8580ff'],[0,'#ffffff']])fitLine(year,0,3+dy,88,198,col,'center',figureFont,700);
  for(let x of [-57,57])star(x,55,7,'#fff',4,.2)
 })
}
function chapterArt(p,x,y,w,h,u=1){
 const pic=imgFor(p),kind=p?.type;
 if(pic){crop(pic,x,y,w,h);return}
 if(illustrated&&plateAt(0)){
  const src=plateAt(index?1+(index-1)%3:0);
  if(flower)specimen(src,x,y,w,h);else crop(src,x,y,w,h);
 }else if(theme==='memory'&&plateAt(0)){
  crop(plateAt(index?(index-1)%4:0),x,y,w,h)
 }else if(theme==='rush'){
  rush(x+w*.5,y+h*.51,w/449,.43+.57*u,index)
 }else if(theme==='vault'&&!index){
  medallion(x+w*.5,y+h*.5,min(h,w)*.45,cfg.year)
 }else if(material){
  const id=theme==='vault'?({achievement:3,metrics:1,map:2,people:2,metric:Number.isFinite(p.baseline)?3:0}[kind]??1):theme==='diorama'&&kind==='achievement'?1:index%2;
  material.specimenAt(id,x+w/2,y+h/2,min(w,h)*1.04,false)
 }
}
function routeMap(p,top,u,interactive){
 const n=p.items.length,pts=p.items.map((_,i)=>[n===1?195:58+i*274/(n-1),top+[72,34,74,31,67][i]]);
 const dark=negative||theme==='memory'||theme==='form',hot=theme==='rush';
 const paperMap=flower||air||theme==='trail',beam=theme==='vault';
 const col=dark?accent:hot?ink:beam?'#91235f':paperMap?copper:'#125167';
 cropBox(29,top-2,332,106,()=>{
  if(negative||theme==='memory'){
   rect(29,top,332,103,'#281f1c');perforate(top+4,32,18);perforate(top+92,32,18);
   for(let j=0;j<4;j++)rect(33+j*82,top+15,79,74,'#161413')
  }else if(hot){
   for(let j=0;j<7;j++)line(25,top+39+10*j,365,top+6+10*j,'#171c1959',1.1)
  }else if(paperMap){
   const tone=flower?'#98442540':air?'#20749b42':'#25734a42';
   for(let j=0;j<12;j++){
    const y=top+8*j;
    curve([14,y-4],[120,y+41*cos(j*.22)],[225,y-28],[375,y+12],tone,.68)
   }
  }else if(beam){
   for(let j=0;j<4;j++){
    const x=29+j*83,a=top+18-j%2*18,b=top+j%2*18;
    polygon([[x,a],[x+83,b],[x+83,b+83],[x,a+83]],gradient(x,a,x+64,b+76,j%2?'#dfdeff':'#fff9fa',j%2?'#ffdfec':'#b2bbf1'),'#ffffff',1)
   }
  }else{
   for(let x=-4;x<24;x++)for(let dir of [-1,1])line(x*27,top,x*27+dir*158,top+103,dark?'#ffffff36':'#3a727a32',.75)
  }
 });
 cropBox(22,top-20,350*u,145,()=>{
  for(let j=1;j<n;j++){
   let [x,y]=pts[j-1],[a,b]=pts[j];
   save(()=>{if(!hot)c.setLineDash([4,3]);if(interactive&&!still&&!focused)c.lineDashOffset=-t*8;curve([x,y],[x+25,y+15],[a-26,b-16],[a,b],col,2)})
  }
 });
 pts.forEach(([x,y],j)=>{
  const on=interactive&&focused&&selected===j;
  opacity(arc(.47*j/n,.47*j/n+.39,u),()=>{
   oval(x,y+5,11,3,'#362a6738');
   const a=on?15:10;
   if(flower){petals(x,y-5,a,col);dot(x,y-5,3,bg);return}
   if(hot||dark){move(x,y,PI/4,1,()=>{rect(-a*.64,-a*.64,a*1.28,a*1.28,col);rect(-2,-2,4,4,bg)});return}
   polygon([[x-a*.92,y-13],[x+a*.92,y-13],[x,y+3]],col);
   dot(x,y-16,a,col);dot(x,y-16,a*.43,'#fff')
  });
  if(interactive)hits.push([x-24,y-38,48,52,j])
 })
}
function specialPage(p,el){
 const initial=name=>Array.from(name)[/^[小阿大]./.test(name)?1:0];
 const u=arc(.04,.68,el),badge=p.type==='achievement',route=p.type==='map',people=p.type==='people';
 const shade=material?.color()||accent,hot=theme==='rush'?ink:shade;
 if(material)material.background();else rect(-300,-500,990,1720,bg);
 const tall=badge||theme==='vault'&&p.type==='metrics',deep=negative||night||theme==='memory';
 const edge=tall?345:224,cut=12*(1-u);
 if(badge&&imgFor(p)){
  if(air||deep)rect(-300,-500,990,845,'#14212c');
  crop(imgFor(p),31,127+cut,328,205);registration(31,127+cut,328,205,air||deep?ivory:ink);
 }else if(air||deep){
  const img=imgFor(p)||plateAt(theme==='memory'?(index-1)%4:1+(index-1)%3);
  if(img)crop(img,-35,-70+cut,460,edge+85);
  wash(-91,edge+16,'#050d1ea8','#13243615',deep?bg:bg+'00');
  if(air)ragged(edge,bg);
  if(negative||theme==='memory'){perforate(edge-6,8,23);registration(16,85,358,edge-105,ivory)}
 }else if(flower){
  chapterArt(p,136+cut,63,278,edge-10);
  sideWash(125,264,63,edge,bg,bg+'00');wash(edge-57,edge+53,bg+'00',bg);paper(.048)
 }else if(!route||theme==='rush'){
  if(tall)chapterArt(p,56,99+cut,278,245,u);
  else chapterArt(p,192+cut,82,196,155,u)
 }else if(material)chapterArt(p,228,83+cut,142,134,u);
 if(theme==='rush'&&!tall)cropBox(191,75,193,156,()=>atmosphere(p));
 else atmosphere(p);
 const light=air||deep;
 const tag=light?ivory:hot;
 text(p.label,32,105,15,tag,'left',600,face,155);
 if(!light)rule(32,127,91,.65,hot);
 if(badge){
  const medal=theme==='rush'?ink:shade;
  move(195,350,-.24*(1-u),.77+.23*u,()=>{
   if(flower){dot(0,0,34,bg);petals(0,0,26,copper);dot(0,0,6,bg);return}
   if(theme==='trail'){dot(0,0,32,bg);border(-22,-22,44,44,accent);seal(0,0,5,27,accent);return}
   if(air){dot(0,0,34,bg);glider(0,0,-.36,.57);return}
   if(negative||theme==='memory'||theme==='form'){
    rect(-35,-24,70,48,bg);registration(-32,-21,64,42,medal);
    fitLine(cfg.year,0,0,20,48,medal,'center',mono,600);return
   }
   if(theme==='rush'){for(let j=-1;j<=1;j++)polygon([[j*18-4,-18],[j*18+9,-18],[j*18-4,18],[j*18-17,18]],ink);return}
   for(let j=0;j<36;j++)move(0,0,j*TAU/36,1,()=>line(0,34,0,j%3?37:42,medal,1.2));
   dot(0,0,31,medal);dot(0,0,28,bg);star(0,0,20,medal,5,.5,-PI/2)
  });
  fitLine(p.heading,195,427+cut,29,331,ink,'center');
  figure(p,195,510,86,334,'center',u,hot);
 }else{
  const start=tall?363:252;
  opacity(.24+.76*u,()=>{
   fitLine(p.heading,32,start+cut,24,326,ink,'left');
   figure(p,32,start+66+cut,64,327,'left',u,hot)
  });
  if(route){
   fitLine('路线示意',358,346,11,80,ink,'right',sans,500);
   routeMap(p,363,arc(.21,.96,el),true)
  }
  const n=p.items.length,trio=!route&&n===3,split=tall||route||n>2;
  const step=route||trio?330/n:split?166:330;
  p.items.forEach(([a,b,d],i)=>{
   const on=focused&&i===selected,k=arc(.19+i*.055,.69+i*.055,el);
   const x=31+(route||trio?i:split?i%2:0)*step;
   const y=trio?(tall?490:402):(route?497:tall?476:393)+(route?0:(split?Math.floor(i/2):i)*(tall?58:86));
   const width=step-(route?2:14);
   hits.push([x-3,y-15,step-3,trio&&people?151:tall?57:75,i]);
   opacity(.2+.8*k,()=>move(x,y+10*(1-k),0,1,()=>{
    if(route){
     const z=step/2;
     fitLine(a,z,4,17,width,on?hot:ink,'center');
     fitLine(b,z,31,13,width,ink,'center',sans,500);
     if(on)rule(7,49,width-12,1,hot)
    }else if(people&&trio){
     const z=step/2,r=on?32:29;
     dot(z,26,r,on?hot:ink);
     text(initial(a),z,26,25,bg,'center',600,face);
     fitLine(a,z,84,18,step-6,on?hot:ink,'center');
     fitLine(b,z,111,13,step-5,ink,'center',sans,500)
    }else if(people){
     const r=20;
     dot(r,r,21,on?hot:ink);text(initial(a),r,r,18,bg,'center',600,face);
     fitLine(a,52,7,19,width-47,on?hot:ink);
     fitLine(b,52,34,14,width-47,ink,'left',sans,500);
     rule(0,60,width,on?1:.23,hot)
    }else{
     rule(0,-7,width,on?1:.32,hot);
     fitLine(a,0,9,13,width,ink,'left',sans,500);
     figure({value:b,unit:d},0,trio?48:tall?34:43,tall&&!trio?24:31,width,'left',1,on?hot:ink)
    }
   }))
  })
 }
 opacity(arc(.33,.86,el),()=>{
  const row=p.items?.[selected];
  const desc=focused&&row?(p.notes?.[selected]||row.join('  ')):p.text;
  note(desc,605,badge?195:32,badge?'center':'left',326,16);
  if(!badge)hint(focused?'再次轻触，回到总览':route?'轻触一站，看沿途记录':people?'轻触名字，读同行故事':'轻触指标，查看明细')
 })
}
// Render only this chapter. Keep the current reader, selection and final print untouched.
function pagePoster(n=index){
 if(!printable(n))return null;
 const out=create(1080,1800),old=c,ot=t,orig=index;
 const p=n?cfg.pages[n-1]:cfg,label=n?p.label:cfg.brand;
 const title=n?p.heading:cfg.title.join(''),body=n?p.text:cfg.intro;
 const accentInk=theme==='rush'?ink:accent;
 printing=true;t=.5;index=n;c=out.getContext('2d');c.scale(1080/390,1080/390);
 try{
  if(express){express.single(p,n);return out}
  if(material)material.background(650);else rect(0,0,390,650,bg);
  const id=pad(n),kind=p.type,tag=n?label:cfg.year;
  const art=(x,y,w,h)=>chapterArt(p,x,y,w,h);
  const stamp=(x,y,r,col)=>{
   move(x,y,-.23,1,()=>{
    for(let i=0;i<32;i++)move(0,0,i*TAU/32,1,()=>line(0,r-3,0,r,col,1));
    fitLine(cfg.year,0,0,18,r*1.6,col,'center',figureFont,600)
   })
  };
  const heading=(x,y,col,align='left',w=330,size=33)=>{
   fitLine(tag,x,y,15,w,col,align,face,600);
   fitLine(title,x,y+41,size,w,col,align)
  };
  const inOrb=theme==='vault'&&kind==='metric'&&!Number.isFinite(p.baseline)&&!imgFor(p);
  let center=false,numberY=426,captionY=543;
  if(negative){
   rect(13,16,364,366,'#2b211d');art(24,41,342,315);perforate(25,21,21);perforate(365,21,21);
   registration(34,51,322,295,ivory);
   wash(199,356,'#0f040000','#0e0706dc');heading(42,277,ivory,'left',303);
   imprint(41,68,'◀  '+id+' A',ivory);
  }else if(air){
   art(0,0,390,403);wash(0,221,'#073452bf','#07345200');ragged(357,bg);
   heading(30,51,ivory);glider(287,292,-.25,.57);
   stamp(329,364,38,ink);numberY=416;
  }else if(flower){
   border(15,15,360,620,ink,.7);paper(.045);
   const vertical=Array.from(tag),sz=min(23,187/vertical.length);
   vertical.forEach((v,i)=>text(v,49,60+sz*i,sz,copper,'center',600,titleFace));
   rule(34,35,30,.8,copper);
   art(78,31,282,289);
   imprint(31,298,'FIG. '+id,ink);
   fitLine(title,195,352,31,326,ink,'center');center=true;
  }else if(theme==='memory'){
   polygon([[20,17],[307,17],[369,79],[369,597],[20,597]],gradient(30,40,361,611,'#393938','#181819','#0e0f10'),'#756555');
   for(let i=0;i<10;i++)rect(35+i*8,35,3,i%3?12:18,accent);
   imprint(292,44,'FRAME   '+id,accent,'right');
   art(33,75,324,200);rect(33,275,324,5,accent);
   heading(33,306,ivory,'left',320);numberY=422;
  }else if(theme==='form'){
   registration(22,24,346,560,accent);heading(31,59,ink);
   art(65,130,260,234);
   for(let i=0;i<42;i++)line(30+i*8,370,30+i*8,370+(i%5?5:11),accent);
   imprint(353,40,'AX / '+id,accent,'right')
  }else if(theme==='trail'){
   border(15,15,360,620,ink,.9);heading(31,58,ink,'left',326);
   stamp(329,56,29,accent);
   art(53,132,284,220);
   curve([27,361],[127,310],[256,424],[363,344],accent,1.5);
   for(const [x,y] of [[27,361],[363,344]]){dot(x,y,6,accent);dot(x,y,2,bg)}
  }else if(theme==='diorama'){
   heading(195,52,ink,'center',334,36);center=true;
   art(35,125,320,249);
   glider(331,162,-.39,.39);numberY=419;
  }else if(theme==='rush'){
   polygon([[0,0],[390,0],[390,26],[0,72]],ink);
   text(cfg.year+'   /   '+id,30,29,16,bg,'left',700,mono);
   move(29,98,-.06,1,()=>heading(0,0,ink,'left',333,40));
   art(20,161,350,193);
   for(let i=0;i<6;i++)polygon([[0,350+i*5],[390,326+i*5],[390,327+i*5],[0,352+i*5]],ink);
  }else{
   heading(195,51,material.color(),'center',335,39);
   lightPool(195,251,172,'#fffaff',.82);
   if(inOrb)art(15,128,360,359);else art(54,123,282,251);
   for(const [x,y] of [[77,167],[322,282],[54,339]])star(x,y,12,'#fff',4,.15);
   center=true;numberY=417
  }
  const x=center?195:31,align=center?'center':'left';
  if(n&&kind!=='moment'){
   figure(p,x,inOrb?316:numberY,kind==='map'?53:66,inOrb?206:theme==='breeze'?274:325,align,1,material?.color()||accentInk);
   if(kind==='map'){
    move(38,451,0,.8,()=>routeMap(p,0,1,false));
    fitLine('路线示意   /   '+p.items.map(a=>a[0]).join('  ·  '),195,544,14,325,ink,'center',face,500);
    captionY=568
   }else if(p.items||kind==='months'){
    const data=p.items||p.months.map((v,i)=>[i+1+'月',v??'—']);
    const cols=kind==='months'?6:data.length===4?2:min(3,data.length),step=326/cols;
    data.forEach((v,i)=>{
     const a=31+step*(i%cols),b=478+Math.floor(i/cols)*37;
     rule(a,b-9,step-7,.25);
     const pair=Array.isArray(v);
     fitLine(pair?v[0]:v,a,b+2,12,step-7,ink,'left',face,500);
     if(pair)fitLine((typeof v[1]==='number'?fmt(v[1]):v[1])+(v[2]||''),a,b+18,15,step-7,ink,'left',sans,600)
    });captionY=558
   }else if(Number.isFinite(p.baseline)){
    fitLine(difference(p),x,484,15,325,ink,align,sans,500)
   }else if(kind==='achievement'){
    rule(105,491,70,.55);rule(215,491,70,.55);
    if(flower)petals(195,491,11,copper);
    else if(air)glider(195,491,-.31,.41);
    else if(theme==='trail')seal(195,491,5,18,accent);
    else if(negative||theme==='memory'||theme==='form')fitLine(cfg.year,195,491,14,36,accentInk,'center',mono,600);
    else if(theme==='rush')chapterMark(213,491,0);
    else star(195,491,12,accentInk,5,.52,-PI/2)
   }
  }else{
   rule(32,407,326,.35);captionY=463
  }
  note(body,captionY,x,align,323,kind==='map'?13:n&&kind!=='moment'?15:18);
  rule(31,610,328,.3);
  fitLine((cfg.example?'示例 · ':'')+cfg.brand,31,624,12,218,ink,'left',sans,600);
  fitLine(cfg.year+'   /   '+id,359,624,13,104,ink,'right',mono,500);
  return out
 }finally{c=old;t=ot;index=orig;printing=false}
}
// Shared camera coordinates for the railway, the reading view and the prints.
function nightExpress(){
 const amber='#ffda98',deep='#071727',pale='#fff5dd',gold='#e9b978',title=cfg.title.join('');
 const reel=cfg.pages.filter(publicEntry);
 const clock=()=>printing||still?0:t;
 const tint=(x,y,w,h,...colors)=>rect(x,y,w,h,gradient(x,y,x,y+h,...colors));
 function scenic(im,x,y,w,h){
  if(im)crop(im,x,y,w,h);
  else tint(x,y,w,h,'#113654','#22455d',deep)
 }
 function letterbox(x,y,w,h,r){
  c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
 }
 function glow(x,y,r,a=1){
  lightPool(x,y,r,'#f3a850',a*.68);lightPool(x,y,r*.27,'#fff6d5',a);
  opacity(a,()=>oval(x,y,r*.075,r*.064,'#fff9e5'))
 }
 // Each plate is composed in portrait. Anchor camera movement and light to the same coordinates.
 function portrait(image,zoom=1,focusX=.5,focusY=.5){
  const frameH=root&&!printing?max(760,h/scale+2):760;
  const frameW=root&&!printing?max(390,w/scale+2):390;
  const ratio=image?image.width/image.height:.5625;
  const height=max(frameH,frameW/ratio)*zoom,width=height*ratio;
  const x=195-width/2+(focusX-.5)*width*(1/zoom-1);
  const y=380-height/2+(focusY-.5)*height*(1/zoom-1);
  if(image)c.drawImage(image,x,y,width,height);
  else tint(-160,-320,710,1400,'#072438','#113c54',deep);
  return {x,y,width,height}
 }
 function rain(view,glass,now){
  const r=rnd(845);
  save(()=>{
   c.translate(view.x,view.y);c.scale(view.width/390,view.height/694);
   if(glass){
    c.beginPath();c.moveTo(63,76);c.lineTo(390,62);c.lineTo(390,411);c.lineTo(158,411);
    c.lineTo(100,284);c.lineTo(63,250);c.closePath();c.clip();
   }
   for(let i=0;i<(glass?90:120);i++){
    const d=r(),x=390*r(),speed=glass?7+29*d:112+183*d;
    const y=(r()*700+now*speed)%700;
    const len=glass?2+9*d:4+12*d;
    line(x,y,x+(glass?-.5:-3*d),y+len,d>.71?'#fee7b236':'#b6d6fd22',.24+d*.64);
    if(glass&&i%4===0){dot(x-.4,y+len,1.28,'#11203073');dot(x,y+len,.77,'#fff8d984')}
   }
  })
 }
 function platform(u,now){
  // Small ripples break the lamp reflections on the platform.
  const moving=!still&&imgs.get('@10');
  const v=portrait(moving||plateAt(7),1+.115*(1-arc(0,1,u)),.48,.56);
  if(moving)traveller(v,now,true);
  const r=rnd(36);
  for(const [x,y,size] of [[.128,.405,26],[.301,.486,52],[.216,.598,31],[.407,.598,31]]){
   lightPool(v.x+v.width*x,v.y+v.height*y,size,'#ffac51',.39+.16*sin(now*2.7))
  }
  rain(v,false,now);
  for(let i=0;i<25;i++){
   const x=v.x+r()*v.width,y=v.y+(.73+.2*r())*v.height,k=(r()+now*.72)%1;
   opacity(.36*(1-k),()=>{c.beginPath();c.ellipse(x,y,13*k,2.55*k,0,0,TAU);c.strokeStyle='#ffd098';c.lineWidth=.62;c.stroke()})
  }
  tint(-140,528,700,350,'#04101e00','#030d17d9');
  tint(-140,-210,700,325,deep,'#030d1700')
 }
 function tea(view,now){
  rain(view,true,now);
  const x=view.x+.854*view.width,y=view.y+.627*view.height;
  for(let i=0;i<4;i++){
   const sway=sin(now*1.65+i*.64);
   curve([x+i,y],[x+15*sway,y-25],[x-20*sway,y-33],[x+i*3,y-75],'#fff1c81a',.7+i*.43)
  }
  lightPool(view.x+.087*view.width,view.y+.316*view.height,62,'#f4a355',.26+.07*sin(now*1.6))
 }
 function sealTicket(x,y,scale){
  move(x,y,-.26,scale,()=>{
   const red='#b43323';
   for(let r of [26,23]){
    c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle=red;c.lineWidth=r===26?1.65:.7;c.stroke()
   }
   fitLine(cfg.year,0,-6,13,40,red,'center',mono,600);
   line(-19,1,19,1,red,.75);text('纪 念',0,10,10,red,'center',600,face,33)
  })
 }
 function boardingPass(){
  const p=reel.find(p=>p.hero)||reel.find(p=>p.type!=='moment')||reel[0];
  const dark='#132b33',rust='#a43a22';
  const faceCard=layer('express-ticket',326,139,()=>{
   save(()=>{
    letterbox(1,1,324,137,4);
    for(let y of [1,138]){c.moveTo(258,y);c.arc(251,y,7,0,TAU)}
    c.clip('evenodd');
    rect(0,0,326,139,gradient(0,15,326,125,'#f1d7a1','#fff3cf','#ead2a0','#fff1ce'));
    rect(0,0,251,26,dark);
    text('夜 行 特 快',14,14,11,'#ffebbc','left',600,face);
    fitLine(cfg.year+'    /    '+(cfg.example?'示例':'纪念'),239,14,11,119,'#fbe4ac','right',mono,500);
    c.setLineDash([3,3]);line(251,10,251,129,'#462a1880');c.setLineDash([]);
    fitLine(p?p.label:cfg.brand,16,44,13,218,rust,'left',face,600);
    if(p)figure(p,15,76,42,175,'left',1,dark);
    else fitLine(title,16,76,29,219,dark);
    rule(16,106,219,.4,dark);
    fitLine(cfg.period,16,121,11,221,dark,'left',mono,500);
    move(289,69,-PI/2,1,()=>fitLine(title,0,-7,17,110,dark,'center'));
    const r=rnd(448);
    for(let x=17;x<126;x+=1.6+r()*2.6)rect(292,x,.6+11*r(),.9,dark);
    paper(.071)
   })
  },2);
  return faceCard
 }
 function ticket(u){
  const enter=arc(.012,.32,u),leave=arc(.66,.94,u);
  if(enter===0||leave===1)return;
  const photo=imgFor(reel.find(p=>imgFor(p)))||imgFor(cfg);
  const im=boardingPass(),angle=-.52*(1-enter)+.32*leave;
  const x=195+95*(1-enter)-48*leave,y=510+360*(1-enter)+365*leave;
  move(x,y,.15*(1-enter)-.069-.26*leave,.96+.05*enter,()=>{
   if(photo)move(-58,-115,.16-.21*enter,.91,()=>{
    rect(-94,-65,188,143,'#fff4db');crop(photo,-88,-59,176,114)
   });
   // Perspective-project the curved paper in strips, with a moving specular edge.
   const project=k=>{
    const xx=(k-.5)*326,depth=xx*sin(angle)+cos(k*PI)*18*(1-enter+leave);
    const s=550/(550+depth);
    return [xx*cos(angle)*s,s,(1-enter+leave)*24*sin(k*PI)+3*cos(k*PI*1.5)]
   };
   c.shadowColor='#020712bb';c.shadowBlur=23;c.shadowOffsetY=12;
   opacity(.33,()=>rect(-149,-58,298,117,'#111b21'));c.shadowColor='transparent';
   for(let j=0;j<52;j++){
    const [a,s,b]=project(j/52),right=project((j+1)/52)[0];
    c.drawImage(im,j*im.width/52,0,im.width/52,im.height,a,b-69.5*s,right-a+.45,139*s)
   }
   const punch=arc(.34,.43,u);
   opacity(punch*(1-leave),()=>sealTicket(58,20,.84+.57*(1-punch)));
   const light=-210+480*arc(.17,.83,u);
   opacity(.2*sin(PI*u),()=>rect(-159,-65,317,130,gradient(light-36,-19,light+30,7,'#fff0','#fff','#fff0')))
  })
 }
 function windowView(u,now){
  const push=arc(.62,1,u);
  const v=portrait(plateAt(6),1.07-.07*arc(0,.52,u)+.74*push,.786,.188);
  tea(v,now);
  const distance=arc(0,1,u);
  for(let i=0;i<2;i++){
   const x=657+561*i-1010*distance;
   if(x>-155&&x<510)opacity(.39,()=>lightPool(x,351,95,'#ffb25b',1))
  }
  tint(-190,566,770,280,'#07132000','#07131ed3');
  ticket(u)
 }
 function consist(head,base,slope,water){
  const cars=5,span=58;
  const strip=layer('express-cars',332,44,()=>{
   c.translate(30,28);
   for(let i=0;i<cars;i++){
    const x=i*span;
    rect(x,-4,59,2,'#0b1118');
    for(let dx of [9,15,41,47])dot(x+dx,-1.8,2,'#080d14');
    letterbox(x,-16,56,14,2.2);
    c.fillStyle=gradient(x,-16,x,-2,'#718291','#243242','#101d28','#040f18');c.fill();
    rect(x+1,-5,54,.8,'#b47f45');
    for(let j=i?0:1;j<8;j++){
     const px=x+4+j*6.15;
     rect(px,-12,4.3,5,j%3?'#ffc678':'#cf9057');rect(px,-11,4.3,1.1,'#fff4c6');
     if(j%2)rect(px+2,-10,.5,3,'#86522a')
    }
    if(!i){rect(1,-12,6,5,'#ffddaa');glow(1,-7,28);glow(2,-9,13)}
    if(i===cars-1){dot(x+54,-7,1.4,'#ff6547');lightPool(x+54,-7,9,'#f33d25',.6)}
   }
  });
  save(()=>{
   c.translate(head,base+head*slope);c.rotate(Math.atan(slope));c.scale(-1,1);
   c.drawImage(strip,-30,-28,332,44)
  });
  // In the reflected image a lamp is as far below the waterline as it is above it.
  // Keep its reflected x tied to the car. Ripples are a function of the lake, not the train.
  const sec=clock(),yLamp=2*water-(base+head*slope)+9;
  const image=layer('lit-windows',320,106,()=>{
   const r=rnd(92);
   for(let car=0;car<cars;car++){
    for(let j=car?0:1;j<8;j++){
     const x=16+car*span+j*6.15;
     const drift=(r()-.5)*12;
     const len=17+28*r();
     const g=gradient(0,53+drift-len,0,53+drift+len,'#ed993500','#f0ac4a31',j%3?'#ffca85ce':'#f690496b','#febb5325','#eca54700');
     rect(x-1,53+drift-len,4.2,len*2,g);
     lightPool(x+1.5,53+drift,6+r()*7,'#ffbe6d',.29)
    }
   }
   for(let j=0;j<2;j++){
    const x=j?297:12,sz=j?24:51;
    save(()=>{c.translate(x,53);c.scale(.16,1);lightPool(0,0,sz,j?'#f5481b':'#ffc471',.87)})
   }
  });
  save(()=>{
   c.translate(head,yLamp);c.rotate(-Math.atan(slope));c.scale(-1,1);
   for(let j=0;j<84;j++){
    const y=j*1.22-51,phase=y+yLamp;
    const wave=sin(.49*phase+1.9*sec)+.58*sin(1.8*phase-1.56*sec);
    const dx=wave*(1.2+abs(y)*.074);
    const dy=clamp((y+53+6*wave)/106)*103;
    const ripple=sin(phase*.81+sec*1.57)+.58*cos(phase*2.65-sec*2.19);
    c.globalAlpha=.23+.26*max(0,ripple)+.14*max(0,1-abs(y)/8);
    c.drawImage(image,0,2*dy,image.width,2.5,-12+dx,y,320,1.23)
   }
  })
 }
 function lake(art,left,top,width,height,water){
  // Reflect the stonework as well. The base of each pier stays fixed.
  const sec=clock();
  const bank=height*.124,limit=art.height*.701;
  save(()=>{
   for(let j=0;j<64;j++){
    const y=bank*j/64,depth=j/64;
    const phase=sin(y*.56+sec*1.4)+.6*sin(y*1.9-sec*2.1)+.27*sin(y*2.17+sec*2.9);
    c.globalAlpha=.34*(1-depth*.93);
    c.drawImage(art,0,limit-(y+depth*phase*2)*art.height/height-2,art.width,2.7,left+phase*depth*2.65,water+y,width,bank/64+.25)
   }
   c.globalAlpha=1;
   const r=rnd(427);
   for(let i=0;i<145;i++){
    const d=r(),phase=r()*TAU,amp=sin(phase+sec*(.91+r()));
    const x=left+width*.676+(r()-.5)*(23+d*64)+amp*2;
    const y=water+4+d*height*.2+amp;
    c.globalAlpha=(.07+.31*max(0,amp)**2)*(1-d*.6);
    rect(x,y,1+r()*(3+7*d),.45+r()*.58,'#fff3c9')
   }
  })
 }
 function lettering(x,y,size,w,align='left',tone=pale,progress=1){
  // Use the two title phrases as lines, never split a name or number in half.
  const lineW=max(...cfg.title.map(v=>Array.from(v).length)),em=min(size,w/(lineW*1.04));
  cfg.title.forEach((s,j)=>{
   const k=arc(.16*j,.81+.18*j,progress);
   opacity(k,()=>tracking(s,x,y+j*em*1.12+(1-k)*12,em,w,tone,align,.026))
  });
  return em*1.12
 }
 function bridge(u,full){
  const art=imgs.get('@4'),b=arc(0,.78,u);
  const width=root?max(390,w/scale+2):390;
  const height=root?max(890,h/scale+6,width*1.5):890;
  const top=380-height/2,wide=height*2/3,left=(390-wide)/2;
  const rail=top+height*.58+left*.022,water=top+height*.701;
  const z=1+.47*(1-b),mx=left+wide*.676,my=top+height*.228;
  const head=full?-50+394*arc(-.12,.98,u):344;
  move(mx,my,0,z,()=>{
   c.translate(-mx,-my);scenic(art||plateAt(0),left,top,wide,height);
   if(art){
    lake(art,left,top,wide,height,water);
    consist(head,rail,.022,water)
   }
  });
  tint(-190,-240,790,375,'#031120','#03112000');
  tint(-190,554,790,382,'#06122000','#031120c9',deep);
  const f=arc(.32,.83,u);
  opacity(f,()=>{
   tint(-200,144,790,283,'#06112000','#061a307d','#06122000');
   fitLine(cfg.year.split('').join(' '),195,208,16,146,amber,'center',figureFont,500);
   rule(90,208,46,.7,amber);rule(254,208,46,.7,amber);
   tracking(title,195,282+20*(1-f),53,324,pale,'center',.055,arc(.06,.89,f));
   opacity(arc(.37,1,f),()=>fitLine(cfg.intro,195,356,16,321,pale,'center',face,500))
  });
 }
 function pillar(x){
  rect(x-34,-360,79,1510,gradient(x-34,0,x+45,0,'#09132100','#03111b','#041423','#030e19','#0a152100'));
  line(x+19,-280,x+19,1010,'#eec58c55',1.1)
 }
 function opening(q){
  const start=lengthSec>=5.5?.278:0,exit=lengthSec>=5.5?.608:lengthSec>=4?.4:0;
  const now=clock();
  rect(-300,-500,990,1720,deep);
  if(start&&q<start){
   const k=q/start;
   platform(k,now);
   opacity(arc(0,.37,k)*(1-arc(.65,.98,k)),()=>{
    fitLine((cfg.example?'示例 · ':'')+cfg.year+'   /   '+cfg.brand,35,124,14,303,amber,'left',face,600);
    lettering(33,190,51,299,'left',ivory,arc(.02,.47,k))
   })
  }
  if(exit&&q>=max(0,start-.098)&&q<exit){
   const f=start?arc(start-.098,start,q):1,x=540-690*f;
   const k=clamp((q-max(0,start-.075))/(exit-max(0,start-.075)));
   if(f<1){
    cropBox(x,-240,720-x,1260,()=>windowView(k,now));
    pillar(x)
   }else windowView(k,now)
  }
  if(q>=exit-.094){
   const k=clamp((q-exit+.094)/(1-exit+.094));
   // A match cut at the moon keeps the point of focus when the camera leaves the cabin.
   opacity(exit?arc(exit-.094,exit,q):1,()=>bridge(k,q<1||!!root&&allowMotion))
  }
 }
 function splice(old,q){
  const u=arc(0,1,q),d=index<from?-1:1;
  save(()=>{
   c.scale(cv.width/390,cv.height/760);
   if(index===last||from===last||!index||min(index,from)%3===1){
    opacity(1-arc(.02,.92,q),()=>c.drawImage(old,-d*10*u,-14*u,390,760+22*u));
    return
   }
   if(d<0){c.translate(390,0);c.scale(-1,1)}
   const edge=444-502*u;
   cropBox(0,0,edge,760,()=>{
    if(d<0){c.translate(390,0);c.scale(-1,1)}
    c.drawImage(old,-d*32*u,0,390,760)
   });
   if(min(index,from)%3===0)pillar(edge);
   else{
    rect(edge-66,-40,142,840,gradient(edge-66,0,edge+76,0,'#04122100','#041221ee','#1e3148','#041221e8','#04122100'));
    glow(edge+11,170+80*u,39,.55)
   }
  })
 }
 function pictureFor(p){
  const type=p.type;
  const id={metric:7,achievement:8,map:0,metrics:1,people:2,months:3,timeline:5,collection:3,bars:1,photo:3,moment:6}[type];
  return imgFor(p)||(!printing&&imgFor(cfg))||plateAt(id??(1+(index+1)%3))
 }
 function compare(p){
  return difference(p)
 }
 function flicker(pic,u,view){
  const now=clock(),r=rnd(1243);
  if(!pic||still)return;
  if(pic===imgs.get('@1')){
   rain(view,false,now);
   const x=view.x+view.width*.807,y=view.y+view.height*.694;
   lightPool(x,y,56,'#ffbe6c',(.41+.15*sin(now*1.6))*u);
   lightPool(view.x+view.width*.281,view.y+view.height*.56,37,'#ffc46a',.3+.11*cos(now*2.3))
  }else if(pic===imgs.get('@2')){
   rain(view,true,now);
   for(let i=0;i<30;i++){
    const y=.55+.21*r(),x=.39+.57*r();
    opacity(.27+.23*sin(i+now*1.33),()=>glow(view.x+view.width*x,view.y+view.height*y,4+r()*7,.65))
   }
  }else if(pic===imgs.get('@3')){
   for(let i=0;i<13;i++){
    const a=(r()+now*(.018+r()*.031))%1;
    const x=view.x+view.width*(r()+.032*sin(now*.64+i)),y=view.y+(.86-.93*a)*view.height;
    const radius=2+r()*3.1;
    opacity(.69*arc(.01,.16,a)*(1-arc(.8,1,a))*u,()=>move(x,y,.15*sin(now+i),1,()=>{
     glow(0,0,radius*4.6,.91);
     polygon([[-radius,-radius],[radius,-radius],[.58*radius,radius],[-.58*radius,radius]],'#ffa349cd');
     oval(0,radius*.9,radius*.65,radius*.3,'#fff5b5')
    }))
   }
  }else if(pic===imgs.get('@5')){
   const x=view.x+view.width*.674,y=view.y+view.height*.336;
   lightPool(x,y,130,'#ffb876',.26+.12*sin(now*.91));
   onPlate(view,()=>clouds(now,true));
  }else{
   // Supplied photographs stay intact. Only the lens illumination varies.
   lightPool(view.x+view.width*(.6+.32*sin(now*.37)),view.y+view.height*.38,123,'#ffe4ba',.075+.035*sin(now*.58))
  }
 }
 function credits(p,el){
  const n=p.items.length,dy=min(65,213/n);
  p.items.forEach(([label,value,unit],j)=>{
   const on=focused&&j===selected,v=arc(.24+j*.059,.69+j*.059,el),y=(p.type==='people'?475:462)+(j-(n-1)/2)*dy;
   hits.push([26,y-dy/2,338,dy,j]);
   opacity(v,()=>move(0,9*(1-v),0,1,()=>{
    if(p.type==='people'){
     const start=95,end=269;
     fitLine(label,start+36,y,22,108,on?amber:pale,'right');
     line(151,y,179,y,gold,.8);star(184,y,3.5,amber,4,.3);
     fitLine(value,end-63,y,16,149,on?amber:pale,'left',face,500)
    }else{
     fitLine(label,32,y,16,129,on?amber:ink);
     figure({value,unit},357,y,31,184,'right',1,on?pale:amber);
     if(j<n-1)rule(32,y+dy/2,325,.25,amber)
    }
   }))
  })
 }
 function months(p,el){
  const peak=max(0,...p.months),ties=p.months.filter(v=>v===peak).length;
  p.months.forEach((v,i)=>{
   const x=72+82*(i%4),y=370+68*Math.floor(i/4),on=focused&&selected===i,high=peak>0&&v===peak;
   hits.push([x-39,y-28,78,67,i]);
   opacity(arc(.23+.02*i,.57+.02*i,el),()=>{
    const radius=12+11*Math.sqrt((v||0)/max(1,peak));
    if(high)lightPool(x,y,33+3*sin(clock()*1.9),'#ffc368',.49+.12*sin(clock()*1.9));
    dot(x,y,radius,on?pale:high?amber:'#ffffff11');
    fitLine(v==null?'—':fmt(v),x,y,16,radius*1.7,on||high?deep:ink,'center',figureFont,500);
    text((i+1)+'月',x,y+33,12,high?amber:pale,'center',500,face)
   })
  });
  const labels=p.months.flatMap((v,i)=>peak&&v===peak?[i+1]:[]);
  const stat=ties>4?ties+' 个月并列最高':labels.join('、')+' 月'+(ties>1?'并列':'')+'最高';
  fitLine(focused?monthName(p,selected):peak?stat+'   ·   '+fmt(peak)+p.unit:'已记录月份合计为零',195,574,15,326,amber,'center',face,600)
 }
 // Coordinates below follow the two 941 × 1672 background plates.
 function onPlate(view,draw){
  save(()=>{c.translate(view.x,view.y);c.scale(view.width/941,view.height/1672);draw()})
 }
 const breezeAt=(s,x=0)=>.54+.26*sin(1.32*s-x*.003)+.14*sin(2.09*s+.75-x*.005)+.06*sin(s*3.4);
 function cloth(s,x,y,length,half,second){
  // Propagate a bend from the collar along fixed-length segments. The two
  // ends turn at different phases. Foreshortening and colour follow the fold.
  const sections=46,step=length/sections,lag=second?.58:0;
  const mesh=[],r=rnd(second?338:108);
  for(let j=0;j<=sections;j++){
   const u=j/sections,wind=breezeAt(s-.72*u,x);
   const phase=8.9*u-4.6*s+lag+.33*sin(3*s-u*2);
   const a=.49-.51*wind+.16*cos(PI*u)+(second?.13:.015)
       +(.14+.33*u)*sin(phase)+.15*u*sin(phase*1.78+u);
   const turn=.78*sin(phase*.8+.7)+.34*cos(phase*1.44);
   if(j){x+=step*cos(a)*cos(.23*turn);y+=step*sin(a)}
   const width=half*(.45+.55*arc(0,.29,u))*(.86+.11*sin(phase+.2))*cos(turn);
   mesh.push({x,y,u,phase,turn,dx:-sin(a)*width,dy:cos(a)*width})
  }
  function point(j,v){
   const m=mesh[j],bend=m.u*(sin(m.phase+v*3)*2.6+cos(m.turn*2+v)*2.3);
   return [m.x+v*m.dx+bend*(1-v*v)+m.u**14*(v*9+2*sin(v*12)),m.y+v*m.dy+bend]
  }
  function edge(v,reverse){
   for(let i=0;i<=sections;i++)c.lineTo(...point(reverse?sections-i:i,v))
  }
  function fold(a,b,col){
   c.beginPath();edge(a,false);edge(b,true);c.closePath();c.fillStyle=col;c.fill()
  }
  const shade=c.createLinearGradient(mesh[0].x,0,x,0);
  for(const m of mesh){
   const k=.55+.32*sin(m.phase+.45)+.12*cos(m.turn*3)-(second?.19:0);
   shade.addColorStop(m.u,'rgb('+Math.round(137+109*k)+','+Math.round(14+37*k)+','+Math.round(16+8*k)+')')
  }
  fold(-1,1,shade);
  fold(.43,1,'#65072078');fold(-.96,-.75,'#ff704452');
  fold(-.58,-.46,'#ff905634');fold(.04,.21,'#6a071734');
  for(let j=0;j<29;j++){
   const v=r()*2-1,a=Math.floor(r()*36),n=min(sections,a+5+Math.floor(r()*16));
   c.beginPath();
   for(let i=a;i<=n;i++)c.lineTo(...point(i,v+.07*sin(i*.26+j)));
   c.strokeStyle=j%2?'#64091348':'#ff985838';c.lineWidth=.5+r()*1.55;c.stroke()
  }
  for(let j=0;j<19;j++){
   const v=j/9-1,[a,b]=point(sections,v),len=7+15*r();
   const dy=sin(4.4*s+j*.31+lag)*7+v*3;
   curve([a-2,b],[a+7,b+dy*.3],[a+len*.6,b+dy],[a+len,b+dy*.82],j%3?'#b31518b0':'#e83819a6',.75+r())
  }
 }
 function traveller(view,s,station){
  onPlate(view,()=>{
   const x=station?601:237,y=station?929:853;
   const wind=breezeAt(s,x),r=rnd(834);
   // Flyaway hairs start inside the stationary silhouette, not on its outline.
   const span=station?27:20;
   for(let j=0;j<20;j++){
    const side=j%5===0?-1:1,off=j%5===0?3:0;
    const xx=x+side*(span*.62+5*r()),yy=y-(station?38:29)+r()*17;
    const d=(j%3?1:.6)*(10+11*r()+wind*12)*(side<0?.5:1),k=sin(s*4.15+j*.39)*4;
    curve([xx,yy],[xx+side*11,yy-5],[xx+side*d*.7,yy+13+k],[xx+side*d+off,yy+8+k-10*wind],
     j%4?'#291719c5':'#b96538a1',.68+1.25*r())
   }
   const reach=station?381:293;
   cloth(s,x-3,y+2,reach*.87,station?25:20,true);
   cloth(s,x-3,y,reach,station?32:25,false)
  })
 }
 function grass(s){
  const r=rnd(461);
  for(const [left,base,span,n,size] of [[-38,1094,192,48,1],[19,1232,231,38,1.14],[365,1260,93,25,.74],[716,1367,228,36,.8]]){
   for(let i=0;i<n;i++){
    const x=left+span*r(),y=base+31*r(),h=(36+107*r())*size;
    const wind=breezeAt(s,x),twist=.055*sin(s*4.1+x)+.055*sin(3*s+y),sway=(.23+.69*r()+.33*wind+twist);
    const tx=x+h*sin(sway),ty=y-h*cos(sway),lit=i%4;
    const stroke=lit?'#e89b46c2':'#ffdf8dcc';
    curve([x,y],[x+4,y-h*.37],[tx-h*.32,ty-6],[tx,ty],stroke,.75+r()*1.2);
    if(i%3===0)oval(tx,ty,h*.064,1.7,lit?'#ffbd65cf':'#ffed9e',sway-.98)
   }
  }
 }
 function clouds(s,day){
  // Low-contrast wisps travel at two speeds above the painted distant bank.
  const veil=layer(day?'sun-vapour':'moon-vapour',490,118,()=>{
   const r=rnd(417);
   for(let j=0;j<350;j++){
    let x=r()*438+26,d=sin(x/490*PI);
    const y=64+sin(x*.026)*8+(r()-.5)*44*d;
    oval(x,y,(8+r()*56)*d,1+r()*9,day?(j%4?'#ffedbb0e':'#ffb56919'):'#91cfdd0a',-.08)
   }
  },1);
  for(let j=0;j<3;j++){
   const k=(s*(.012+j*.0031)+j*.39+.05)%1;
   opacity(.68*arc(0,.12,k)*(1-arc(.82,1,k)),()=>move(k*1580-317,day?668-j*117:435+j*80,-.19+j*.046,1+j*.21,()=>c.drawImage(veil,-245,-59,490,118)))
  }
 }
 function seaSurface(s){
  const r=rnd(1108);
  const sun=.78+.15*sin(s*.86)+.07*cos(2.2*s);
  lightPool(560,785,166,'#ffc765',.33*sun);
  lightPool(560,785,56,'#fff7be',.49*sun);
  // Anchor the light path beneath the sun. The bright facets are short
  // near the horizon and get wider and more widely separated in front.
  for(let i=0;i<280;i++){
   const d=r(),w=46+d*117,phi=r()*TAU,rate=1.7+r()*2;
   const x=560+(r()+r()-1)*w+4*sin(s+phi);
   const y=849+239*d+cos(s*1.6+phi)*(1+d*5);
   const glint=max(0,sin(phi+rate*s))**3,radius=1.5+r()*14*d;
   opacity(glint*sun,()=>oval(x,y,radius,.55+d*1.35,'#fff6b7',.08*sin(phi+s)))
  }
  // Crest lines move towards the rocks, then break up into foam and spray.
  // The left foreground, traveller and horizon remain outside the water mask.
  save(()=>{
   const coast=[[0,848],[198,848],[192,1056],[0,985]];
   c.beginPath();for(const [x,y] of coast)c.lineTo(x,y);c.closePath();
   c.moveTo(282,848);for(const [x,y] of [[941,848],[941,1238],[607,1248],[539,1210],[459,1160],[375,1139],[341,1098],[327,1052],[304,979]])c.lineTo(x,y);
   c.closePath();c.clip();
   for(let i=0;i<45;i++){
    const d=r(),x=r()*1024-45,phi=i*.72+1.7*s;
    const y=853+164*d+3*d*sin(phi),w=16+d*80*r(),k=cos(phi);
    curve([x,y],[x+w*.42,y+6*d*k],[x+w*.62,y-3*d],[x+w,y+2*d*k],i%3?'#14567045':'#fff1b666',.6+1.46*d)
   }
   for(let j=0;j<5;j++){
    const u=(s*(.15+j*.004)+j*.2)%1;
    const strength=sin(u*PI)**2,phase=s*1.61+j*4;
    const crest=x=>967+u*268-.162*(x-547)+12*sin(x*.016+phase)+6*sin(x*.042+phase*1.1)+3*cos(x*.074+phase);
    opacity(strength,()=>{
     const g=c.createLinearGradient(450,crest(450),465,crest(450)+46);
     g.addColorStop(0,'#0f798585');g.addColorStop(.5,'#178a8e4a');g.addColorStop(1,'#0d859200');
     c.beginPath();
     for(let x=294;x<=960;x+=6)c.lineTo(x,crest(x));
     for(let x=960;x>=294;x-=6)c.lineTo(x,crest(x)+45);
     c.closePath();c.fillStyle=g;c.fill();
     const seed=rnd(1649+j);
     for(let i=0;i<126;i++){
      const x=310+seed()*652-52*u,y=crest(x);
      const k=.5+.5*sin(x*.033+phase*.8),drift=seed()*5,radius=1+seed()*12;
      const spray=(s*.77+seed())%1,size=1.1+1.65*seed();
      if(k<.06)continue;
      opacity(arc(.06,.49,k),()=>oval(x,y+drift,radius,1+k*2.8,i%4?'#fff4c586':'#ffdc8f9a',-.18+.19*sin(x*.04+phase)));
      if(i%2===0&&k>.5)opacity(arc(.5,.82,k)*sin(PI*spray),()=>dot(x-21*spray,y-93*spray*(1-spray),size,'#fff9da9f'))
     }
    })
   }
  })
 }
 function surf(v,now){
  onPlate(v,()=>{clouds(now,true);seaSurface(now);grass(now)});
  if(now)for(let j=0;j<3;j++){
   const a=(now*.025+j*.077)%1;
   const x=v.x+v.width*(.91-a*.71),y=v.y+v.height*(.32+j*.018)+8*sin(6*a+j);
   const f=2.2*cos(now*3+j);
   opacity(arc(0,.09,a)*(1-arc(.91,1,a))*.79,()=>{
    curve([x-6,y-f],[x-3,y-2],[x-1,y-1],[x,y+1],ivory,1);
    curve([x,y+1],[x+1,y-1],[x+3,y-2],[x+6,y-f],ivory,1)
   })
  }
 }
 function reelLabel(p,y=104,col=amber){
  fitLine(p.label,31,y,15,223,col,'left',face,600);
  fitLine('—  '+pad(index),358,y,13,78,col,'right',mono,500)
 }
 function feature(p,u,v,im,artOnly){
  const {type}=p,sea=im===imgs.get('@8')&&!!im;
  const station=im&&im===imgs.get('@7');
  const animated=!still&&(sea?imgs.get('@9'):station?imgs.get('@10'):null);
  const view=portrait(animated||im,1+.072*(1-u),.5,.53);
  if(im&&im===imgs.get('@6'))tea(view,clock());
  if(sea)surf(view,clock());
  if(animated)traveller(view,clock(),station);
  if(station)rain(view,false,clock());
  if(im&&!station&&!sea&&im!==imgs.get('@6')&&(artOnly||type!=='photo'))flicker(im,u,view);
  if(artOnly)return;
  tint(-220,437,810,465,'#05122100','#041020ab','#041322f5',deep);
  tint(-240,-280,880,360,'#05111afa','#08142400');
  if(!sea)tint(-180,-150,820,420,'#001021ed','#06162862','#00102100');
  if(type==='metric'&&im===imgs.get('@7')&&im){
   opacity(u,()=>{
    reelLabel(p);
    fitLine(p.heading,32,158,22,325,pale);
    figure(p,28,231,76,331,'left',v,amber);
    if(Number.isFinite(p.baseline))fitLine(compare(p),31,293,15,323,pale,'left',face,500)
   });
   tint(-210,507,820,266,'#03132200','#031322a6','#051426e0');
   opacity(v,()=>note(p.text,605,31,'left',326,16));return
  }
  if(type==='photo'){
   tint(-230,-240,850,1230,'#071421c9','#092135ce','#051522');
   opacity(u,()=>{
    reelLabel(p);
    move(195,285+22*(1-u),-.042-.07*(1-u),1,()=>{
     c.shadowBlur=23;c.shadowColor='#0008';c.shadowOffsetY=9;
     rect(-145,-127,290,262,'#f9eeda');c.shadowColor='transparent';
     cropBox(-137,-119,274,218,()=>{
      scenic(im,-137,-119,274,218);
      const ratio=im?max(274/im.width,218/im.height):1;
      if(im)flicker(im,u,{x:-im.width*ratio/2,y:-10-im.height*ratio/2,width:im.width*ratio,height:im.height*ratio})
     });
     fitLine(p.label,-130,117,13,160,deep,'left',face,600);
     fitLine(cfg.year,130,117,12,75,deep,'right',mono,500)
    });
    fitLine(p.heading,195,468,22,322,pale,'center');
    figure(p,195,533,64,318,'center',v,amber)
   });
   opacity(v,()=>note(p.text,607));return
  }
  if(type==='metric'){
   opacity(u,()=>{
    reelLabel(p);
    tint(-210,358,820,299,'#02121f00','#041322b5','#041322a6');
    fitLine(p.heading,31,429,22,331,pale);
    figure(p,29,498,84,332,'left',v,amber);
    if(Number.isFinite(p.baseline))fitLine(compare(p),31,563,14,326,pale,'left',face,500)
   });
   opacity(v,()=>note(p.text,609,31,'left',326,16));return
  }
  if(type==='moment'){
   opacity(u,()=>{
    reelLabel(p);
    fitLine(p.heading,195,525+12*(1-v),39,329,pale,'center');
    rule(169,568,52,.85,gold);
    note(p.text,600,195,'center',324,16)
   });return
  }
  const fg=sea?'#172e38':ivory;
  opacity(u,()=>{
   if(!sea)tint(-170,0,720,392,'#04101cd9','#06142765','#05142500');
   reelLabel(p,103,fg);
   fitLine(p.heading,30,171,26,327,fg);
   figure(p,28,248,81,327,'left',v,fg);
   if(sea)sealTicket(317,310,.96);
   note(p.text,603,195,'center',328,17)
  })
 }
 function passage(p,el,im){
  const u=arc(.06,.83,el),v=arc(.21,1.16,el);
  const view=portrait(im,1+.07*(1-u));
  if(im&&im===imgs.get('@0')){
   const now=clock(),r=rnd(837);
   for(let j=0;j<78;j++){
    const x=view.x+view.width*(.26+.63*r()),depth=r(),y=view.y+view.height*(.71+.16*depth);
    opacity(.21+.19*sin(j+now*2.2),()=>rect(x+sin(now+j)*2,y,1+7*r(),.81,amber))
   }
  }
  tint(-240,-150,860,453,deep,'#05182885','#06162b00');
  tint(-240,313,860,490,'#05152600','#06162cbb','#061625ed',deep);
  opacity(u,()=>{
   reelLabel(p);
   fitLine(p.heading,32,163,22,326,ivory);
   figure(p,30,229,61,329,'left',v,amber)
  });
  const n=p.items.length,step=315/max(1,n-1),pts=p.items.map((_,i)=>[n===1?195:38+i*step,505-36*sin(i*PI/max(1,n-1))]);
  cropBox(0,391,390*arc(.23,1.23,el),180,()=>{
   for(let j=1;j<n;j++){
    const [x,y]=pts[j-1],[xx,yy]=pts[j];
    curve([x,y],[x+step*.35,y],[xx-step*.35,yy],[xx,yy],amber,1.35)
   }
  });
  if(n>1&&!still&&!focused){
   const travel=(clock()*.103)%1,seg=travel*(n-1),i=Math.floor(seg),f=seg-i;
   const [a,b]=pts[i],[x,y]=pts[i+1];
   glow(a+(x-a)*f,b+(y-b)*arc(0,1,f),16,.79*sin(PI*travel))
  }
  pts.forEach(([x,y],j)=>{
   const a=p.items[j],on=focused&&j===selected;
   const align=j===0&&n>1?'left':j===n-1&&n>1?'right':'center';
   const tx=x+(align==='left'?-8:align==='right'?8:0);
   hits.push([x-min(43,step*.48),y-53,min(86,step*.96),105,j]);
   opacity(arc(.22+j*.095,.67+j*.095,el),()=>{
    glow(x,y,on?36:20);dot(x,y,on?6:4,amber);if(!on)dot(x,y,2,deep);
    fitLine(a[0],tx,y-34,19,min(120,step*.7),on?amber:ivory,align);
    fitLine(a[1],tx,y+27,13,min(120,step*.72),on?amber:ivory,align,face,500)
   })
  });
  opacity(v,()=>{
   note(focused?p.notes?.[selected]||p.items[selected].join('  '):p.text,599);
   hint(focused?'再点一次，回到总览':'路线示意   ·   轻触一站，重温这段路')
  })
 }
 function chapter(p,el,artOnly=false){
  const u=arc(.045,.73,el),v=arc(.21,1.13,el),im=pictureFor(p);
  const {type}=p,monthly=type==='months',list=!!p.items||monthly;
  if(artOnly||!list){
   feature(p,u,v,im,artOnly);
   if(index===1&&!artOnly&&el<4&&!still)opacity(arc(.73,1.34,el)*(1-arc(3.1,4,el)),()=>hint('长按看风景'));
   return
  }
  if(type==='map')return passage(p,el,im);
  const centered=type==='people',x=centered?195:32,align=centered?'center':'left';
  const base=type==='people'?442:type==='metrics'?380:348;
  rect(-300,-500,990,1720,deep);
  const z=1+.056*(1-u);
  move(195,base*.51,0,z,()=>{
   const wide=root?max(400,w/scale+4):400;
   scenic(im,-wide/2,-base*.51-36,wide,base+95);
   if(im){
    const k=max(wide/im.width,(base+95)/im.height);
    save(()=>{
     c.translate(-195,-base*.51);
     flicker(im,u,{x:195-im.width*k/2,y:base*.5+11.5-im.height*k/2,width:im.width*k,height:im.height*k})
    })
   }
  });
  tint(-210,-270,850,481,deep,deep,'#021121ac','#04111a00');
  tint(-210,base-196,850,258,'#02132300','#041224c2',deep,deep);
  tint(-210,base+56,850,550,deep,'#0d2236','#041120');
  const rise=12*(1-u),hy=type==='people'?259:type==='metrics'?219:205;
  opacity(u,()=>{
   c.shadowColor='#031323';c.shadowBlur=7;
   reelLabel(p);
   fitLine(p.heading,x,hy+rise,22,326,ivory,align);
   c.shadowBlur=0;
   figure(p,x,hy+66+rise,62,326,align,v,amber)
  });
  if(monthly)months(p,el);
  else if(type==='people'||type==='metrics')credits(p,el);
  else storyRows(p,el,335,575);
  const entry=p.items?.[selected],detail=Array.isArray(entry)?entry.join('  '):entry;
  opacity(arc(.37,.93,el),()=>{
   note(focused&&detail?p.notes?.[selected]||detail:p.text,monthly?609:603,x,align,326,16);
   hint(focused?'再次轻触，回到总览':monthly?'点月份看数值，横线表示缺数据':type==='people'?'轻触姓名，回看故事':'轻触一项，查看详情')
  })
 }
 function header(h,code){
  const shift=mark?42:0;
  if(mark){
   const z=min(34/mark.width,18/mark.height);
   rect(23,19,38,22,'#fff');c.drawImage(mark,42-mark.width*z/2,30-mark.height*z/2,mark.width*z,mark.height*z)
  }
  fitLine((cfg.example?'示例 · ':'')+cfg.brand,26+shift,30,13,202-shift,pale,'left',face,600);
  fitLine(code,364,30,12,126,amber,'right',mono,500);
  rule(26,49,338,.38,pale);
  rule(26,h-42,338,.4,pale);
  fitLine(cfg.period,26,h-23,11,238,pale,'left',mono,500);
  fitLine(cfg.year,364,h-23,16,86,amber,'right',figureFont,500)
 }
 function photoField(pic,h,end){
  rect(0,0,390,h,deep);
  scenic(pic,0,0,390,end);
  tint(0,0,390,196,'#01101ef5','#04142396','#04132500');
  tint(0,end*.51,390,end*.49+1,'#04122300','#06142779',deep);
  paper(.022)
 }
 function heroTitle(y){
  fitLine(title,195,y,45,332,pale,'center');
  line(145,y+41,182,y+41,gold,.8);star(195,y+41,5,gold,4,.3);line(208,y+41,245,y+41,gold,.8)
 }
 function single(p,n){
  const cover=n===0,story=p.type==='moment',list=p.items||p.months;
  const still=cover?imgFor(cfg)||plateAt(7):pictureFor(p);
  if(!list&&still){
   const sea=still===imgs.get('@8');
   scenic(still,0,0,390,650);
   tint(0,0,390,100,'#021126a8','#03172900');
   tint(0,410,390,240,'#06162700','#021121c7','#041323');
   header(650,cover?'PROLOGUE':'SCENE   '+pad(n));
   if(cover){
    lettering(25,106,48,280);
    note(cfg.intro,548,195,'center',320,17)
   }else if(story){
    fitLine(p.label,28,432,14,314,amber);
    fitLine(p.heading,26,476,35,333,pale);
    note(p.text,541,28,'left',325,16)
   }else{
    const tone=sea?'#142936':pale;
    if(!sea)tint(0,51,390,222,'#02132080','#07131c00');
    fitLine(p.heading,26,103,23,330,tone);
    figure(p,22,164,68,337,'left',1,sea?tone:amber);
    fitLine(p.label,28,207,14,298,tone,'left',face,500);
    if(Number.isFinite(p.baseline))fitLine(compare(p),28,514,14,332,pale,'left',face,500);
    note(p.text,550,28,'left',330,16)
   }
   return
  }
  photoField(still,650,cover||story?606:list?477:573);
  header(650,cover?'PROLOGUE':'SCENE   '+pad(n));
  if(cover){
   heroTitle(194);note(cfg.intro,512,195,'center',326,17);return
  }
  if(story){
   fitLine(p.label,195,359,15,315,amber,'center',face,500);
   fitLine(p.heading,195,413,41,334,ivory,'center');
   rule(174,464,42,.73,gold);
   note(p.text,510,195,'center',322,17);return
  }
  const center=p.type!=='metrics'&&p.type!=='bars',x=center?195:27,a=center?'center':'left';
  fitLine(p.label,x,85,15,326,amber,a,face,600);
  fitLine(p.heading,x,128,33,334,pale,a);
  const y=list?353:403;
  figure(p,x,y,list?70:85,332,a,1,amber);
  if(p.type==='map'){
   const step=332/p.items.length;
   rule(29+step/2,432,332-step,.8,amber);
   p.items.forEach(([name,detail],j)=>{
    const xx=29+(j+.5)*step;
    glow(xx,432,19);dot(xx,432,3,amber);
    fitLine(name,xx,458,16,step-6,ivory,'center');
    fitLine(detail,xx,484,12,step-5,amber,'center',face,500)
   });
   fitLine('路线示意',195,512,11,300,gold,'center',face,500)
  }else if(list){
   const data=p.items||p.months.map((v,j)=>[(j+1)+'月',v??'—']);
   const cols=p.months?6:data.length===4?2:min(data.length,3),step=334/cols;
   const peak=p.months?max(0,...p.months):p.type==='bars'?max(...data.map(r=>r[1])):0;
   data.forEach((row,j)=>{
    const pair=Array.isArray(row),hot=peak>0&&row[1]===peak;
    const x=28+step*(j%cols),y=427+Math.floor(j/cols)*49;
    rule(x,y-12,step-8,hot?.9:.3,amber);
    fitLine(pair?row[0]:row,x,y+2,pair?13:17,step-7,hot?amber:ink,'left',face,500);
    if(pair)fitLine((typeof row[1]==='number'?fmt(row[1]):row[1])+(row[2]||''),x,y+22,17,step-7,hot?amber:pale,'left',face,600)
   })
  }else if(Number.isFinite(p.baseline)){
   fitLine(compare(p),195,489,16,332,pale,'center',face,500)
  }else{
   star(195,489,6,gold,4,.25);rule(128,489,55,.73,gold);rule(207,489,55,.73,gold)
  }
  note(p.text,548,x,a,330,16)
 }
 function print(pages,style){
  const morning=!!style,main=pages.find(p=>p.hero)||pages.find(p=>p.type!=='moment')||pages[0];
  const rest=pages.filter(p=>p!==main),dark='#172b38';
  const custom=imgFor(cfg),source=custom||plateAt(morning?8:7),day=morning&&!custom;
  rect(0,0,390,585,deep);
  if(custom)scenic(custom,0,0,390,490);
  else if(source)c.drawImage(source,0,morning?-77:-99,390,694);
  if(!day)tint(0,0,390,229,'#020f20d9','#04112153','#01142200');
  tint(0,morning?300:317,390,morning?288:270,'#07182800','#04142374','#061625f7','#06141f');
  paper(.025);
  const fg=day?dark:pale;
  const a=mark?39:0;
  if(mark){
   const s=min(35/mark.width,19/mark.height);
   rect(20,17,38,23,'#fff');
   c.drawImage(mark,39-mark.width*s*.5,28-mark.height*s*.5,mark.width*s,mark.height*s)
  }
  fitLine((cfg.example?'示例 · ':'')+cfg.brand,25+a,29,12,193-a,fg,'left',face,600);
  fitLine(cfg.year+'   /   '+(morning?'到 达':'出 发'),365,29,13,139,fg,'right',face,600);
  rule(26,48,338,.42,fg);
  const cols=rest.length===4?2:min(3,rest.length),rows=rest.length>3?2:1;
  if(morning){
   if(main){
    fitLine(main.label,26,85,16,236,fg);
    figure(main,22,148,72,341,'left',1,fg)
   }else lettering(25,110,43,327,'left',fg);
   // The punched stub clears the horizon and leaves the traveller in the open.
   const y=rest.length?388:425;
   rect(21,y,348,522-y,gradient(21,y,343,506,'#fff7db','#fbe6bf','#fff1d6'));
   rect(21,y,348,4,'#ad381f');
   fitLine(title,37,y+27,23,238,dark);
   sealTicket(325,y+29,.71);
   for(let j=0;j<45;j++)rect(34+6*j,y+48,3,.8,'#774f35a0');
   for(const x of [21,369])dot(x,y+48,5,deep);
   if(!rest.length)fitLine(cfg.period,37,y+71,13,235,dark,'left',mono,500)
  }else{
   const dy=lettering(25,92,47,267);
   rule(27,121+dy,35,.9,amber);
   fitLine(cfg.period,71,121+dy,11,222,amber,'left',mono,500);
   if(main){
    const y=rest.length>3?399:423;
    fitLine(main.label,26,y-43,15,293,ivory);
    figure(main,23,y,63,339,'left',1,amber)
   }
  }
  const width=(morning?311:340)/max(1,cols);
  rest.forEach((p,j)=>{
   const row=Math.floor(j/cols),count=min(cols,rest.length-row*cols);
   const x=195+(j%cols-(count-1)*.5)*width;
   const y=(morning?450:451)+row*38+(rows===1?(morning?16:22):0);
   fitLine(p.label,x,y,11.5,width-8,morning?'#634c3b':pale,'center',face,500);
   figure(p,x,y+18,19,width-9,'center',1,morning?dark:amber)
  });
  fitLine(cfg.ending,195,545,16,339,pale,'center',face,600);
  rule(26,566,82,.56,amber);rule(282,566,82,.56,amber);
  fitLine(morning?cfg.period:'N I G H T    E X P R E S S',195,566,10,162,amber,'center',mono,500)
 }
 return {opening,chapter,single,print,splice}
}
const express=night?nightExpress():null;
const extra=theme==='diorama'?createExperience():null;
const material=['vault','memory','form','trail','diorama'].includes(theme)?materialEdition():null;
if(!root)return {thumb,poster,pagePoster,shot,lengthSec};
if(document.fonts){
 const fonts=[document.fonts.load('40px '+titleFace,'年')];
 fonts.push(document.fonts.load(figureWeight+' 80px '+figureFont,'0123456789.,-'));
 Promise.allSettled(fonts).then(()=>{dirty=true;needPoster=true})
}
const urls=(illustrated||material)&&root.getAttribute?.('data-plates')||'';
let pendingCover=urls.startsWith('data:');
if(pendingCover){
 urls.split(' ').forEach((url,i)=>{
  const im=new Image();
  im.onload=()=>{imgs.set('@'+i,im);if(i===(night?7:0))pendingCover=false;dirty=true;needPoster=true};
  im.onerror=()=>{if(i===(night?7:0))pendingCover=false;dirty=true};
  im.src=url
 })
}
const $=sel=>root.querySelector(sel),cv=$('canvas'),ctx=cv.getContext('2d',{alpha:false}),track=$('.ys-track'),btn=$('.ys-play'),modal=$('.ys-dialog'),picks=Array.from(root.querySelectorAll('.ys-choices button'));
let introStop=false,allowMotion=!still;
let alive=true, frame, initial=true, w=0,h=0,scale=1,anchorX=0,anchorY=0;
if(material)root.setAttribute('data-material','');
root.setAttribute('data-theme',theme);
root.style.setProperty('--bg',bg);root.style.setProperty('--ink',ink);
if(cfg.logo){
 const im=new Image();im.onload=()=>{
 mark=im;dirty=true;needPoster=true;
 const slot=$('.ys-brand svg');im.alt='';im.style.cssText='height:26px;width:44px;object-fit:contain;flex:none;padding:3px;border-radius:5px;background:#fff';slot.replaceWith(im)
 };im.src=cfg.logo
}
document.title=cfg.year+' · '+cfg.brand;
for(const p of [cfg,...cfg.pages])if(p.photo){const im=new Image();im.onload=()=>{imgs.set(p.photo,im);dirty=true;needPoster=true};im.src=p.photo}
const total=cfg.poster===false?last:last+1;
for(let i=0;i<total;i++){let sp=document.createElement('span');sp.append(document.createElement('i'));track.append(sp)}
function resize(){
 w=root.clientWidth;h=root.clientHeight;if(!w||!h)return;
 let d=min(2.5,devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(h*d);
 scale=min(w/390,max(190,h-(h<520?8:min(68,max(0,(770-h)*.68))))/758);anchorX=(w-scale*390)/2;anchorY=(h-scale*760)/2;
 dirty=true;transition=null
}
function finished(){return cfg.poster===false&&index>0&&(extra?extra.nextPage():index+1)===last}
function controls(){
 let end=index===last;
 if(night){
  const current=cfg.pages[index-1];
  root.setAttribute('data-screen',end?'print':index?'chapter':'intro');
  root.setAttribute('data-sky',current?.type==='achievement'&&!current.photo&&!cfg.photo?'light':'dark')
 }
 btn.hidden=end;btn.textContent=auto?'Ⅱ  暂停':'▷  自动';btn.setAttribute('aria-label',auto?'暂停自动播放':'自动播放');btn.setAttribute('aria-pressed',auto);
 $('.ys-brand b').textContent=(cfg.example?'示例 · ':'')+cfg.brand;
 $('.ys-cover').hidden=index!==0;$('.ys-foot').hidden=index===0;$('.ys-final').hidden=!end;
 $('.ys-foot').style.bottom=end?'auto':'';$('.ys-foot').style.top=end?'calc(var(--top) + 8px)':'';$('.ys-foot').style.left=end?'auto':'';
 if(finished()){auto=false;btn.hidden=true}
 $('.ys-next').hidden=end;$('.ys-foot span').hidden=end;$('.ys-foot span').textContent=pad(index)+' / '+pad(last-1);$('.ys-next').textContent=finished()?'重看':(extra?extra.nextPage()===last:index===last-1)?'看海报':'下一页';
 picks.forEach((b,i)=>b.setAttribute('aria-pressed',i===choice));
  $('.ys-page').hidden=!printable(index);
  const shared=cfg.pages.filter(publicEntry);
 picks[0].textContent=night?'夜行版':'主视觉';
 picks[1].textContent=night?'晨光版':!shared.length?'题签版':shared.every(p=>p.type==='moment')?'摘录版':'数据版';
 let p=cfg.pages[index-1],a=index===0?cfg.title.join('')+'，'+cfg.intro:end?cfg.ending+' '+shared.map(p=>p.label+' '+summary(p)).join('。'):(p.type==='moment'?p.label:p.heading)+' '+summary(p)+'。'+p.text+' '+(p.items||[]).map(i=>Array.isArray(i)?i.join(' '):i).join('，');
 const period=cfg.period.trim().startsWith(cfg.year)?cfg.period:cfg.year+' '+cfg.period;
 const spoken=a.trim(),hint=extra&&p&&!special(p)&&p.type!=='months'?extra.hint:'';
 $('.ys-sr').textContent=period+'。'+spoken+(hint?(/[。！？.!?]$/.test(spoken)?'':'。')+hint:'');
 let details=$('.ys-details');details.replaceChildren();
 if(!index&&theme==='trail')for(const [date,event,pg,row] of itinerary()){
   const button=document.createElement('button');button.textContent=date+' '+event;
   button.onclick=()=>{go(pg);if(row>=0)select(row)};details.append(button)
 }
 if(p&&p.type==='months')p.months.forEach((v,j)=>{let b=document.createElement('button');b.textContent=monthName(p,j);b.onclick=()=>select(j);details.append(b)});
 if(p&&p.items)p.items.forEach((k,j)=>{let b=document.createElement('button');b.textContent=Array.isArray(k)?k.join(' '):k;b.onclick=()=>select(j);details.append(b)});
}
function duration(){let p=cfg.pages[index-1];return !p?6:max(5.8,3.6+p.text.length*.066+(p.items||[]).length*.56)}
function go(i,force=false){
 if(i<0||i>=total||(!force&&i===index))return;
 if(night&&clearView){clearView=0;root.style.setProperty('--chrome',1)}
 if(extra)extra.reset(i);
 transition=null;if(!still&&!initial&&cv.width>0&&(i!==0||illustrated||material)){transition=create(cv.width,cv.height);transition.getContext('2d').drawImage(cv,0,0)}
 prevTime=performance.now();
 if(i===0){introStop=false;t=0;allowMotion=!still}from=index;index=i;focused=false;selected=0;choice=0;phase=0;clock=0;needPoster=true;dirty=true;hits=[];if(index===last||index===0)auto=false;controls();initial=false;draw()
}
function changeChoice(i){choice=i;needPoster=true;dirty=true;phase=0;controls();draw()}
function select(j){
 focused=j!==selected||!focused;selected=j;clock=0;dirty=true;phase=max(.94,phase);
 const p=cfg.pages[index-1],row=p.items?.[j];
 $('.ys-sr').textContent=p.type==='months'?(focused?monthName(p,j):'合计 '+summary(p)):'已选中 '+(Array.isArray(row)?row.join(' '):row)+'。'+(p.notes?.[j]||'')
}
// Keep effects in the image area. Use the same clock for light, wind and paper.
function atmosphere(p){
 if(still||printing||night)return;
 const cover=!index,s=index,sec=t;
 const items=!!p?.items||p?.type==='months',badge=p?.type==='achievement';
 const H=cover?514:badge?330:special(p)?216:theme==='rush'?430:items?246:400;
 const fade=cover?arc(.1,.55,phase/lengthSec):arc(.17,.76,phase),wave=sec*.69+s;
 const r=rnd(224+s);
 if(!fade)return;
 opacity(fade,()=>cropBox(-46,60,482,H-60,()=>{
  if(imgFor(p)||imgFor(cfg))return;
  if(theme==='vault'){
   // Rainbow caustics skim the curved rim.
   for(let j=0;j<3;j++){
    const a=wave*.62+j*2.09,x=201+155*cos(a),y=H*.62+H*.32*sin(a);
    lightPool(x,y,44,j===1?'#ffe0a4':'#ffffff',.32);
    star(x,y,3+4*(.5+.5*cos(a*3)),'#ffffff',4,.19,a*.4);
    star(x+11,y+15,2.4,'#ffffff',4,.27)
   }
  }else if(theme==='form'){
   const x=cover?195+177*sin(wave*.56):284+73*sin(wave*.56),y=H*.67+H*.28*cos(wave*.84);
   const path=gradient(x-105,y,x+105,y,'#84dcff00','#aeebff9e','#84dcff00');
   line(x-105,y,x+105,y,path,.9);line(x,y-47,x,y+47,'#ccf8ff59',.85);
   border(x-3,y-3,6,6,'#e6ffff',1);
   for(let j=-3;j<=3;j++)line(x+j*13,y,x+j*13,y+4,'#cbffff8c',.8)
  }else if(theme==='trail'){
   const a=wave*.53;
   for(let j=0;j<3;j++){
    const u=(a/3+j/3)%1;
    opacity(.44*sin(PI*u),()=>{c.beginPath();c.arc(358,185,u*61,0,TAU);c.strokeStyle=accent;c.lineWidth=1.1;c.stroke()})
   }
   dot(358,185,3,accent)
  }else if(theme==='diorama'||air){
   for(let i=0;i<3;i++){
    const u=(sec*.041+i*.069+.12)%1,x=u*476-44,y=H*.62-16*i+11*sin(8*u+i);
    const dy=3*sin(3.6*sec+i),col=air?'#fffef2':'#20586e';
    opacity(.75*sin(PI*u),()=>{
     curve([x-8,y+dy],[x-4,y-2],[x-2,y],[x,y+2],col,1.15);
     curve([x,y+2],[x+2,y],[x+5,y-2],[x+8,y+dy],col,1.15)
    })
   }
   if(air){
    for(let i=0;i<14;i++){
     const u=(r()+sec*(.05+r()*.042))%1,y=91+r()*(H-113)+11*sin(i+sec);
     opacity(.69*sin(PI*u),()=>oval(411*u-7,y,1.5+1.4*sin(i+wave),1,'#ffffdb',i+sec))
    }
   }
  }else if(flower){
   for(let i=0;i<10;i++){
    const u=(r()+sec*(.038+.041*r()))%1,a=sec*(.72+r()*.58)+i;
    const x=157+r()*221+24*sin(a),y=66+(H-45)*u;
    opacity(sin(PI*u)*.71,()=>move(x,y,a,1,()=>{
     c.scale(.41+.54*abs(sin(a*.62)),1);
     c.beginPath();c.moveTo(0,5);c.bezierCurveTo(-8,-2,-1,-9,3,-5);c.quadraticCurveTo(8,0,0,5);
     c.fillStyle=i%3?'#bc401d':'#eaa84d';c.fill()
    }))
   }
  }else if(negative||theme==='memory'){
   const top=cover?negative?111:222:special(p)?69:negative?143:161;
   const bottom=cover?negative?527:394:special(p)?H-12:items?244:385;
   const half=cover?negative?171:130:special(p)?200:items?negative?80:70:161;
   cropBox(195-half,top,2*half,bottom-top,()=>{
    const rain=negative&&!cover&&s%3===0;
    const stars=!negative&&!cover&&(s-1)%4===2;
    lightPool(218+65*cos(wave*.53),top+(bottom-top)*.56,102,stars?'#9ac1f9':'#ffb46c',.1+.062*sin(wave*1.6));
    for(let i=0;i<(rain?56:23);i++){
     const d=r(),x=195+half*(r()*2-1),u=(r()+sec*(rain?.38+.29*d:.03+.025*d))%1;
     const y=top+(bottom-top)*(rain?u:1-u);
     if(rain)line(x,y,x-1,y+4+d*7,'#ffead343',.55+d*.47);
     else if(stars)star(x,top+(bottom-top)*d,1.5+1.4*cos(i+sec*1.56),'#fff5e3dc',4,.19);
     else opacity(.59*sin(u*PI),()=>dot(x+6*sin(i+sec*.57),y,.45+d*.92,'#ffe4b0'))
    }
   })
  }else if(theme==='rush'){
   for(let i=0;i<7;i++){
    const u=(r()+sec*(.31+.18*r()))%1,x=504*u-72,y=(cover?495:items&&!special(p)?326:H*.79)+i*5-x*.092;
    opacity(sin(PI*u)*.45,()=>line(x,y,x+36,y-3.3,ink,i%3?.8:1.6))
   }
  }
 }))
}
function draw(){
 if(!w||!h)return;
 let el=!index?(allowMotion?phase:lengthSec):still?5:phase,k=still?1:arc(0,.36,phase),fx=scale*cv.width/w,fy=scale*cv.height/h;
 c=ctx;c.setTransform(1,0,0,1,0,0);rect(0,0,cv.width,cv.height,bg);
 c.save();c.setTransform(fx,0,0,fy,anchorX*cv.width/w,anchorY*cv.height/h);hits=[];
 if(index===last){
  if(needPoster){currentPoster=poster(choice);needPoster=false}
  if(material)material.background();
  if(night){
   rect(-240,-400,870,1560,gradient(0,-50,0,800,choice?'#41342e':'#112d45','#061422'));
   const drift=still?0:sin(t*.64);
   lightPool(195+78*drift,351,370,choice?'#efb967':'#6393b3',.32+.05*drift)
  }else if(illustrated&&plateAt(0)){
   opacity(flower||air?.12:.23,()=>crop(plateAt(0),-110,-180,610,1150));
   paper(.036)
  }
  if(!night&&!still)lightPool(195+115*sin(t*.64),346,328,theme==='rush'?'#ffffff':theme==='memory'||negative?'#ee9a52':air||flower?'#ffb566':'#91ccfe',.22+.07*cos(t*1.2));
  let pw=min(night?350:330,(h<530?h-155:h<720?h-215:h*.63)/scale/1.5),ph=pw*1.5,py=(h*(h<720?.44:.456)-anchorY)/scale;
 move(195,py+7*(1-k),0,1,()=>{c.shadowBlur=24;c.shadowColor='#0003';c.shadowOffsetY=7;c.drawImage(currentPoster,-pw/2,-ph/2,pw,ph);c.shadowColor='transparent';if(!night)border(-pw/2,-ph/2,pw,ph,ink,.55)})
 }else{
  if(index===0){
    if(!pendingCover)coverPage(el);
    paintClock(el);
    if(!pendingCover&&!night)atmosphere();
   }else{
    const p=cfg.pages[index-1];
    inside(p,el);
    if(night&&clearView>0)opacity(clearView,()=>express.chapter(p,el,true))
    if(theme==='rush'&&!special(p))cropBox(0,294,390,211,()=>atmosphere(p));
   }
  if(!material&&!illustrated&&index===0&&h>680&&anchorY+650*scale<h-106)opacity(.93*arc(.87,1,el/lengthSec),()=>text(cfg.period,195,647,12,ink,'center',500,mono,316))
 }
 c.restore();
 if(transition){
  const q=phase/cutSeconds;
  if(q>=1)transition=null;
   else if(material)material.cut(transition,q);
  else if(express)express.splice(transition,q);
   else if(flower||air||negative)editionCut(transition,q);
  else opacity(1-arc(0,1,q),()=>{
   const offset=theme==='rush'?14:0;
   c.drawImage(transition,offset*(index>from?-1:1)*q*cv.width/390,0)
  })
 }
 const step=index;
 Array.from(track.children).forEach((bar,j)=>bar.firstChild.style.transform='scaleX('+(j<step||j===step&&!auto?1:j===step?clamp(clock/duration()):0)+')');
 dirty=false
}
const freeze=$('.ys-freeze'),skip=$('.ys-skip'),meter=$('.ys-cinema i'),remain=$('.ys-cinema em');
function paintClock(at){
 let done=at>=lengthSec;
 let info=done?'':Math.ceil(lengthSec-at)+'s',action=done?'重播片头':'跳过片头',state=introStop?'继续':'暂停';
 freeze.hidden=done;meter.parentElement&&(meter.parentElement.hidden=done);remain.hidden=done;
 if(skip.textContent!==action)skip.textContent=action;
 if(freeze.textContent!==state)freeze.textContent=state;
 if(remain.textContent!==info)remain.textContent=info;
 meter.style.transform='scaleX('+clamp(at/lengthSec)+')';
}
function introReplay(){t=phase=0;allowMotion=true;introStop=false;prevTime=performance.now();transition=null;dirty=true;draw()}
skip.onclick=()=>{if(!allowMotion||phase>=lengthSec){introReplay();return}phase=t=lengthSec;prevTime=performance.now();introStop=false;transition=null;dirty=true;draw()};
freeze.onclick=()=>{introStop=!introStop;prevTime=performance.now();dirty=true;draw()};
function tick(now){
 if(!alive)return;frame=requestAnimationFrame(tick);
 const looking=night&&hold&&index>0&&index<last;
 if(night&&pendingCover&&!index){prevTime=now;return}
 if(isHidden||suspended||!modal.hidden||hold&&!looking){prevTime=now;return}
 let dt=(now-prevTime)/1000;
 if(night&&clearView!==Number(looking)){
  clearView=still?Number(looking):clamp(clearView+(looking?1:-1)*max(0,dt)*5);
  root.style.setProperty('--chrome',1-clearView);
  dirty=true
 }
 if(!index&&introStop){prevTime=now;if(dirty)draw();return}
 const active=(!index&&phase<lengthSec)||phase<1.5||transition||extra?.busy||down;
 if(dt<(active?1/68:index===last?1/15:1/34)&&!dirty)return;
 dt=max(0,dt);prevTime=now;
 if(index)dt=min(.15,dt);
 if(!still||dirty||auto||extra?.busy||(!index&&allowMotion&&phase<=lengthSec)){
  t+=still&&index&&!extra?.busy?0:dt;phase+=dt;if(auto&&!looking)clock+=dt;
  if(auto&&clock>=duration()){go(extra?extra.nextPage():index+1);return}
  draw()
 }
}
function toggle(){if(index===last||finished())return;auto=!auto;if(index===0&&auto)go(1);else{controls();dirty=true}}
let down=null,holdTimer,wheelTime=-800,clearView=0;
function touchStart(e){
 if(e.target.closest('button,a,.ys-dialog')||!e.isPrimary)return;down={x:e.clientX,y:e.clientY,id:e.pointerId};root.setPointerCapture(e.pointerId);if(!special(cfg.pages[index-1])&&cfg.pages[index-1]?.type!=='months'&&extra?.begin(e)){down.native=true;return}holdTimer=setTimeout(()=>{if(down)hold=true},320)
}
function touchEnd(e){
 if(!down||down.id!==e.pointerId)return;
 if(down.native){down=null;hold=false;extra.end(e);return}
 let dx=e.clientX-down.x,dy=e.clientY-down.y,dist=max(abs(dx),abs(dy)),isHeld=hold;cancel();
 if(dist>33){go((abs(dy)>=abs(dx)?dy:dx)<0?(extra?extra.nextPage():index+1):(extra?extra.prevPage():index-1));return}
 if(isHeld||dist>10)return;
 let b=root.getBoundingClientRect(),x=(e.clientX-b.left-anchorX)/scale,y=(e.clientY-b.top-anchorY)/scale;
 if(!index&&theme==='trail'){let pick=coverHits.find(([u,v])=>abs(x-u)<Math.min(66,143/Math.max(1,coverHits.length-1))&&y>v-29&&y<v+61);if(pick){go(pick[2]);if(pick[3]>=0)select(pick[3]);return}}
 if(index===last){savePoster();return}
 let hit=hits.find(([l,a,r,h])=>x>=l&&x<=l+r&&y>=a&&y<=a+h);
 if(hit){select(hit[4]);return}
 go(index===0||x>107?(extra?extra.nextPage():index+1):(extra?extra.prevPage():index-1))
}
function cancel(){if(down?.native)extra?.cancel();clearTimeout(holdTimer);down=null;hold=false}
function onWheel(e){if(!modal.hidden||abs(e.deltaY)<12)return;e.preventDefault();let now=performance.now();if(now-wheelTime>540)go(e.deltaY>0?(extra?extra.nextPage():index+1):(extra?extra.prevPage():index-1));wheelTime=now}
function onKey(e){
 if(!modal.hidden){if(e.key==='Escape')closePoster();return}
 if(e.target.matches('button,a')&&['Enter',' '].includes(e.key))return;
 if(['ArrowDown','ArrowRight','PageDown'].includes(e.key))go(extra?extra.nextPage():index+1);else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key))go(extra?extra.prevPage():index-1);else if(e.key===' ')toggle();else return;e.preventDefault()
}
function savePoster(){
 if(!modal.hidden)return;
 const end=index===last;
 if(!end&&!printable(index))return;
 if(auto){auto=false;controls()}
 if(end&&needPoster)draw();
 const canvas=end?currentPoster:pagePoster(index);
 if(!canvas)return;
 const part=end?(night?choice?'晨光版':'夜行版':'年度总览'):index?pad(index)+'-'+cfg.pages[index-1].label:'封面';
 let png=canvas.toDataURL('image/png'),a=$('.ys-dialog a'),name=cfg.year+'-'+cfg.brand+'-'+part+'.png';a.download=name;a.href=png;$('.ys-dialog img').src=png;$('.ys-dialog img').alt=part+'海报';modal.hidden=false;$('.ys-dialog button').focus();let share=$('.ys-share');share.hidden=true;
 if(canvas.toBlob&&typeof URL!=='undefined'&&URL.createObjectURL)canvas.toBlob(b=>{
  if(!b||modal.hidden||a.href!==png)return;
  a.href=URL.createObjectURL(b);
  if(navigator.canShare&&navigator.share&&typeof File!=='undefined'){
   const files=[new File([b],name,{type:'image/png'})];
   if(navigator.canShare({files})){share.hidden=false;share.onclick=()=>navigator.share({files}).catch(()=>{})}
  }
 },'image/png')
}
function closePoster(){let file=$('.ys-dialog a').href;if(file&&file.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(file),30000);modal.hidden=true;$('.ys-dialog img').removeAttribute('src');$('.ys-dialog a').removeAttribute('href');$(index===last?'.ys-final .ys-main':'.ys-page').focus()}
$('.ys-page').onclick=savePoster;
btn.onclick=toggle;$('.ys-prev').onclick=()=>go(extra?extra.prevPage():index-1);$('.ys-next').onclick=()=>go(finished()?0:extra?extra.nextPage():index+1);$('.ys-cover button').onclick=()=>go(1);$('.ys-final .ys-main').onclick=savePoster;$('.ys-replay').onclick=()=>go(0);picks.forEach((b,j)=>b.onclick=()=>changeChoice(j));$('.ys-dialog button').onclick=closePoster;
function touchMove(e){if(down?.native&&e.pointerId===down.id)extra.drift(e)}
function onVisibility(){isHidden=document.hidden;prevTime=performance.now();cancel();dirty=true}
root.addEventListener('pointermove',touchMove);
root.addEventListener('pointerdown',touchStart);root.addEventListener('pointerup',touchEnd);root.addEventListener('pointercancel',cancel);root.addEventListener('wheel',onWheel,{passive:false});
document.addEventListener('keydown',onKey);document.addEventListener('visibilitychange',onVisibility);
const ro=new ResizeObserver(resize);ro.observe(root);resize();go(0,true);prevTime=performance.now();frame=requestAnimationFrame(tick);
function stop(){
 alive=false;cancelAnimationFrame(frame);ro.disconnect();cancel();
 root.removeEventListener('pointermove',touchMove);root.removeEventListener('pointerdown',touchStart);root.removeEventListener('pointerup',touchEnd);root.removeEventListener('pointercancel',cancel);root.removeEventListener('wheel',onWheel);
 document.removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',onVisibility)
}
return {go,introReplay,lengthSec,pause(v){suspended=v;prevTime=performance.now()},poster,pagePoster,get page(){return index},get playing(){return auto},get length(){return total},stop};
}
