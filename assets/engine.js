function yearEngine(root,cfg,loaded){
'use strict';
const theme=cfg.theme, last=cfg.pages.length+1, TAU=Math.PI*2, PI=Math.PI, {sin,cos,abs,pow,min,max}=Math,
 palette={
 isles:['#16374b','#ffffee','#ffe379'],cinema:['#0b1a28','#fff7e7','#ffe5ab'],prints:['#f4f0e6','#30382e','#9b4424'],mist:['#0b2132','#fff7e7','#ffe5ab'],
 diorama:['#edf7fb','#1c3b4d','#1b6469'],zoom:['#102432','#f9fbf3','#a4e8f6'],choice:['#f7f5e7','#234942','#9d4727'],runner:['#222e49','#fff7de','#ffe97a'],
 museum:['#262325','#fff1d5','#ffc581'],box:['#fff1ec','#521a29','#ad3841'],vinyl:['#f7dfd2','#2e2530','#962e40'],scroll:['#f0f3e8','#1c4141','#a03c20'],
 passport:['#f5f2e4','#194e47','#aa4431'],letter:['#faf2e3','#483c31','#a34231'],
 reel:['#0c0c10','#fff5e5','#ffb077'],trail:['#f3f6ed','#123f40','#bb4c2d'],opal:['#f2f5fb','#182336','#455aa7'],album:['#f7f6f0','#282927','#a0432c'],breeze:['#faf9f0','#183e50','#b43c25'],bloom:['#fcf5e8','#3a493a','#a74728'],
 rush:['#d2fa30','#121511','#ff5725'],film:['#103a42','#fff8e7','#ffe18e'],folio:['#f7f1df','#352017','#b63420'],echo:['#140e22','#fff7fc','#ff83bd'],form:['#2144ef','#ffffff','#bcf0fc']
 }[theme], [bg,ink,accent]=identity(palette),
 serif='"Songti SC","STSong","Noto Serif CJK SC",serif', sans='Arial,"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif', mono='"Courier New",monospace',
 face=['cinema','prints','scroll','passport','letter','mist','museum','folio','film','album','breeze','bloom','reel'].includes(theme)?serif:sans,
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
 if(theme==='museum'){let b=blend(v,'#100f13',.78);return [b,'#fff9ed',tone(blend(v,'#ffffff',.61),b)]}
 return [base[0],base[1],tone(v,base[0])]
}
function changeCard(p,f){
 const peak=max(1,p.baseline,p.value);
 [p.baseline,p.value].forEach((v,j)=>{
   const y=198+j*90,u=arc(j*.23,.72+j*.23,f),w=308*v/peak;
   opacity(u,()=>{
    text(j?'现在':'原来',40,y,16,ink,'left',600,sans);
    text(fmt(v)+p.unit,348,y,21,ink,'right',700,sans,211);
    opacity(.16,()=>rect(40,y+24,308,11,ink));
    opacity(j?1:.56,()=>rect(40,y+24,w*u,11,j?accent:ink))
   })
 });
 const diff=+(p.value-p.baseline).toFixed(3);
 opacity(arc(.63,1,f),()=>text(diff===0?'与原来持平':(diff>0?'增加 ':'减少 ')+fmt(abs(diff))+p.unit,40,370,17,accent,'left',600,sans,307))
}
function bridge(old,q){
 const u=arc(0,1,q),pulse=sin(PI*u);
 save(()=>{
  c.scale(cv.width/390,cv.height/760);
  const shot=()=>c.drawImage(old,0,0,390,760);
  if(theme==='form'){
   for(let j=0;j<9;j++){
    let f=arc(j*.038,.68+j*.038,q),x=dir>0?-422*f:422*f;
    cropBox(0,j*85,390,86,()=>{c.translate(x,0);shot();rect(dir>0?390:-19,j*85,19,86,accent)})
   }
   const at=i=>i===last?[195,260,.38]:!i?[195,418,1]:cfg.pages[i-1].type==='metric'?[195,258,.65]:[305,114,.2];
   let a=at(from),b=at(index);
   opacity(pulse,()=>form(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-68*pulse,a[2]+(b[2]-a[2])*u,1,index))
  }else if(theme==='trail'){
   let y=dir>0?760*u:760*(1-u);
   cropBox(0,dir>0?y:0,390,760*(1-u),shot);
   opacity(pulse,()=>{line(17,0,17,760,ink,1);dot(17,y,11,accent);dot(17,y,4,bg);line(28,y,390,y,accent,1)})
  }else{
   opacity(1-u,()=>move(195-dir*284*u,380,-dir*.05*u,1-.32*u,()=>c.drawImage(old,-195,-380,390,760)));
   opacity(.58*pulse,()=>{let x=195+dir*440*(.5-u);polygon([[x-16,0],[x+16,0],[x+198,760],[x-198,760]],gradient(x,0,x,760,'#fff2c5cb','#ffcc7500'))})
  }
 })
}

let mark=null;
let c, index=0, choice=0, selected=0, focused=false, t=0, phase=0, hold=false, suspended=false, auto=false, clock=0, prevTime=0, isHidden=document.hidden, from=0, dir=1, dirty=true, transition=null, currentPoster=null, needPoster=true;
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
 save(()=>{c.font=weight+' '+size+'px '+font;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.translate(x,y);const tw=c.measureText(str).width;if(tw>width)c.scale(width/tw,1);c.transform(1,0,skew,1,0,0);c.fillText(str,0,0)})}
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
function book(x,y,s,p){
 move(x,y,0,s,()=>{
 let r=80*ease(p*1.45);
 dot(-26,-83,r,'#cb452e');opacity(.32,()=>{for(let j=-145;j<-5;j+=3)line(-145,j,100,j,'#ffe2cb',.5)});
 for(let i=0;i<2;i++)move(0,0,0,1,()=>{if(i)c.scale(-1,1);for(let n=0;n<26;n++){
 let a=n/25,w=(160-a**2*105)*(.15+.85*p),yy=-6-(145+sin(t+i*1.4)*7)*a**1.77;
 c.beginPath();c.moveTo(0,79);c.bezierCurveTo(w*.22,26+(1-p)*60,w*.62,yy+69,w,yy+49);c.lineTo(w-5,yy-16);c.bezierCurveTo(w*.7,yy+2,w*.36,yy-21,0,41);c.closePath();c.fillStyle=n%2?'#fcf7e8':'#f6efd9';c.strokeStyle='#44281d';c.lineWidth=1.05;c.fill();c.stroke()
 }});
 polygon([[0,42],[15,26],[19,126],[10,118],[0,132]],accent);
 for(let i=0;i<8;i++)move(sin(i*29)*152, -62+cos(i*22.7)*79+sin(t+i)*8,i*3+.3*t,.45+.5*sin(i+1)**2,()=>polygon([[-7,-3],[10,-5],[7,4],[-7,6]],i%3?accent:ink))
 })
}
function echo(x,y,s,p,k=0){
 move(x,y,t*.13+k*.6,s,()=>{
 for(let i=0;i<156;i++){
 let a=TAU*i/156, l=clamp((p*1.38-i/455)*1.2);
 if(l<=0)continue;
 let r=140+25*cos(5*a+t*.62)+16*sin(3*a+t)+8*cos(9*a-.52*t);
 let h=sin(a-t*.15)*34+326+23*cos(a*3+t*.37);
 move(0,0,a,l,()=>{let g=gradient(0,0,r,0,'#421d92','hsl('+h+',95%,64%)','hsl('+(h+34)+',100%,68%)');
 c.beginPath();c.moveTo(27,0);c.quadraticCurveTo(r*.55,-r*.29,r,r*.07);c.lineWidth=2.5+sin(a*3-t);c.strokeStyle=g;c.stroke();
 dot(r,r*.07,1.25,'#ffbeb2')})}
 dot(0,0,42*p,'#181124');dot(0,0,36*p,'#ffc5e0');dot(0,0,6*p,bg);if(p>.94){line(12,0,28,0,bg,2);line(-28,0,-12,0,bg,2)}
 })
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
const secondMap={rush:4,film:10,folio:7,echo:5,form:6,reel:15,trail:9,opal:8,album:9,breeze:12,bloom:11,isles:5,cinema:13,prints:6,mist:8,diorama:9,zoom:12,choice:6,runner:4,museum:11,box:4,vinyl:7,scroll:14,passport:5,letter:10};
const lengthSec=cfg.introSeconds||secondMap[theme]||8;
let coverHits=[];
const fresh=['reel','trail','opal','album','breeze','bloom'].includes(theme);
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
function meshData(size){
 if(cache.has('mesh'+size))return cache.get('mesh'+size);
 const off=create(size,size),ctx=off.getContext('2d'),im=ctx.createImageData(size,size);
 const data={off,ctx,im,z:new Float32Array(size*size),v:new Float32Array(204*33*6)};
 cache.set('mesh'+size,data);return data
}
// Smoothly shaded trefoil. Perspective, per-vertex environment lighting and software depth buffer.
function opalBody(x,y,s,q,turn=0,hi=false){
 if(s<.002||q<=0)return;
 const N=hi?700:s<.65?300:458,{off,ctx,im,z:Z,v:V}=meshData(N),out=im.data;
 Z.fill(-10000);out.fill(0);
 const roll=-.36+.22*sin(t*.51)+turn, tilt=-.2+.24*cos(t*.42)+turn*.54,
 spin=-.5+.24*sin(t*.3)+turn*.73,ca=cos(roll),sa=sin(roll),cb=cos(tilt),sb=sin(tilt),cc=cos(spin),sc=sin(spin),
 A=202,B=32,span=TAU*q,scale3=N/7.58;
 function axis(u){
  const R=2+.96*cos(3*u),a=R*cos(2*u),b=R*sin(2*u),d=1.03*sin(3*u);
  const m=ca*a-sa*b,n=sa*a+ca*b,h=cb*d+sb*n;
  return [m*cc+h*sc,n*cb-sb*d,h*cc-m*sc]
 }
 for(let i=0;i<=A;i++){
  const u=span*i/A,pt=axis(u),n=axis(u+.001),m=axis(u-.001);
  let ax=n[0]-m[0],ay=n[1]-m[1],az=n[2]-m[2],inv=1/Math.hypot(ax,ay,az);
  ax*=inv;ay*=inv;az*=inv;
  let bx=ay,by=-ax,bz=0;inv=1/Math.hypot(bx,by);bx*=inv;by*=inv;
  let cx=-az*by,cy=az*bx,cz=ax*by-ay*bx;
  let thick=.644*(q>.984?1:.085+.915*arc(0,.075,i/A)*arc(0,.08,1-i/A));
  for(let j=0;j<=B;j++){
   const U=TAU*j/B,cs=cos(U),ss=sin(U),nx=bx*cs+cx*ss,ny=by*cs+cy*ss,nz=cz*ss,
   px=pt[0]+nx*thick,py=pt[1]+ny*thick,pz=pt[2]+nz*thick,ps=scale3*12/(12-pz);
   let l=(i*(B+1)+j)*6;
   V[l]=N*.5+px*ps;V[l+1]=N*.5+py*ps;V[l+2]=pz;
   let fres=1-abs(nz),r=ny*.75+nx*.53+.33*sin(u*3+turn)+.12*sin(t*.74),k=u*4+nx*2.8+ny*1.7+t*.46;
   let bright=cos(6.5*r+.3*sin(k)),spec=pow(max(0,cos(9*r+.5*cos(u*3))),14)*.7+pow(max(0,cos(21*r+u)),12)*.24;
   let shade=180+42*bright+15*nx-22*ny+94*spec+12*pz-84*pow(fres,3);
   let h=2.4*sin(k)+.85*cos(u*3-t*.44)-ny;
   V[l+3]=min(255,max(3,shade-6+34*sin(h)+16*ny));
   V[l+4]=min(255,max(3,shade+12+20*sin(h+2)));
   V[l+5]=min(255,max(3,shade+42+22*cos(h+1.2)));
  }
 }
 function tri(a,b,d){
  const x0=V[a],y0=V[a+1],x1=V[b],y1=V[b+1],x2=V[d],y2=V[d+1],ux=x1-x0,uy=y1-y0,vx=x2-x0,vy=y2-y0,det=ux*vy-uy*vx;
  if(abs(det)<.000001)return;
  const xmin=max(0,Math.ceil(min(x0,x1,x2))),xmax=min(N-1,Math.floor(max(x0,x1,x2))),
  ymin=max(0,Math.ceil(min(y0,y1,y2))),ymax=min(N-1,Math.floor(max(y0,y1,y2))),du=vy/det,dv=-uy/det;
  for(let iy=ymin;iy<=ymax;iy++){
   let u=((xmin-x0)*vy-(iy-y0)*vx)/det,v=((iy-y0)*ux-(xmin-x0)*uy)/det;
   for(let ix=xmin;ix<=xmax;ix++,u+=du,v+=dv){
    if(u<-.00001||v<-.00001||u+v>1.00001)continue;
    const h=1-u-v,j=iy*N+ix,z=V[a+2]*h+V[b+2]*u+V[d+2]*v;
    if(Z[j]>=z)continue;Z[j]=z;
    const k=j*4;
    out[k]=V[a+3]*h+V[b+3]*u+V[d+3]*v;out[k+1]=V[a+4]*h+V[b+4]*u+V[d+4]*v;out[k+2]=V[a+5]*h+V[b+5]*u+V[d+5]*v;out[k+3]=255
   }
  }
 }
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){
  let a=(i*(B+1)+j)*6,b=a+6,d=a+6*(B+1);tri(a,b,d);tri(b,d+6,d)
 }
 ctx.putImageData(im,0,0);let L=336*s;c.drawImage(off,x-L/2,y-L/2,L,L)
}
function opal(x,y,s,p,k=0){

 save(()=>{c.translate(x,y+146*s);c.scale(1,.09);let g=c.createRadialGradient(0,0,0,0,0,108*s);g.addColorStop(0,'#4b5da13f');g.addColorStop(1,'#8091cc00');dot(0,0,108*s,g)});
 opalBody(x,y+sin(t)*6*s,s,p,k,!!(c.canvas&&c.canvas.height>=1620&&s<.6))
}
function opalShot(q){
 let a=arc(0,.2,q),b=arc(.16,.57,q),d=arc(.35,.78,q),e=arc(.62,.95,q);
 let yy=367-79*e,sz=.68+.73*a-.5*d,turn=-4.3+2.2*a+1.37*b+.73*d;
 for(let j=0;j<4;j++)opacity(.22*(1-e),()=>{move(195,yy,turn*.4+j*PI/4,1,()=>{c.beginPath();c.ellipse(0,0,70+(143+j*7)*a,12+105*b,0,0,TAU);c.strokeStyle='#6279c7';c.lineWidth=.75;c.stroke()})});
 let r=rnd(324);for(let i=0;i<88;i++){
  let l=r()*290+39,u=r()*TAU,w=u+turn*.5+t*.03,z=sin(u+t*.35),f=.22+r()*.6;
  opacity((.32+.6*sin(i+t)**2)*(1-.78*e),()=>dot(195+cos(w)*l,yy+sin(w)*l*(.28+.75*f),max(.4,1+z*.72)*f,'#5573b8'))
 }
 let yYear=122-13*e;
 opacity(.75*(1-arc(.04,.19,q)),()=>text(cfg.year,195,368,84,ink,'center',300,sans,291));
 opal(195,yy,sz,.02+.98*arc(0,.49,q),turn);
 for(let j=0;j<3;j++){let u=t*.88+j*2.1;gleam(195+cos(u)*127,yy+sin(u)*111,10+12*abs(sin(u)),.8*sin(t*1.7+j)**4)}
 opacity(e,()=>{line(34,110,94,110,'#8796b0',.6);line(296,110,356,110,'#8796b0',.6);text(cfg.year,195,yYear,16,'#435574','center',500,mono,150);for(let u of [35,355])dot(u,110,2,accent)});
 maskLetters(cfg.title.join(''),195,517,54,331,arc(.54,.89,q),1,ink,sans,600);
 opacity(arc(.76,.99,q),()=>text(cfg.intro,195,581+14*(1-e),16,'#46546a','center',400,sans,318))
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
function plate(j,x,y,w,h,f=1,p){
 const pool=[cfg,...(printing?[]:cfg.pages)].filter(v=>imgFor(v)),img=imgFor(p)||imgFor(pool[j%max(1,pool.length)])||layer('still'+j%4,360,450,()=>study(j%4));
 cropBox(x,y,w,h,()=>crop(img,x-w*(f-1)*.5,y-h*(f-1)*.5,w*f,h*f))
}
function album(x,y,s,p,k=0){
 move(x,y,-.045,s,()=>{cropBox(-134,-110,268,220*p,()=>{plate(k,-134,-110,248,202);rect(16,-30,119,142,bg);plate(k+1,22,-24,111,134)})})
}
function albumShot(q){
 const intro=arc(0,.21,q),drift=arc(.08,.57,q),fold=arc(.38,.76,q),lock=arc(.51,.87,q);

 opacity(fold,()=>text(cfg.year,32,132-45*(1-fold),80,ink,'left',400,'Georgia,"Times New Roman",serif',272));
 opacity(fold,()=>{text('V O L .',356,112,12,ink,'right',500,mono);text('01',356,138,24,ink,'right',400,serif);line(31,178,357,178,ink,.65)});
 let w=270+160*intro-188*fold,h=340+320*intro-335*fold,xx=(390-w)/2-43*fold;
 let top=350-h/2+18*fold-10*drift;
 for(let j=0;j<3;j++){
  let d=arc(.1*j,.1*j+.205,q),z=arc(.12+.091*j,.28+.142*j,q);
  let dx=(1-d)*(j%2?-292:324);
  if(j<2)dx-=z*(j===0?-504:502);
  let X=xx+w/2+dx,Y=top+h/2+(1-d)*(j===0?69:-76)+z*(j===2?0:36);
  move(X,Y,(j-1)*.23*(1-fold)+.12*(1-d),1,()=>{
    let ww=w+(1-d)*50,hh=h+(1-d)*60;
    save(()=>{c.shadowColor='#22222233';c.shadowBlur=27*(1-fold);c.shadowOffsetY=12*(1-fold);rect(-ww/2-5,-hh/2-5,ww+10,hh+10,bg)});
    plate([3,2,0][j],-ww/2,-hh/2,ww,hh,1.18-.18*drift+.007*sin(.7*t));
  })
 }
 opacity((1-fold)*(1-arc(.24,.48,q)),()=>{rect(-300,76,995,78,bg);text(cfg.year,195,117,40,ink,'center',400,'Georgia,serif',300);rect(-300,634,990,140,bg)});
 opacity(arc(.41,.79,q),()=>{let x=236+174*(1-lock);rect(x-6,339,129,190,bg);plate(1,x,345,122,167,1.07+.026*cos(t*.66));text('II',x+101,317,19,ink,'center',400,serif);line(x+76,333,x+122,333,ink,.6)});
 let title=cfg.title.join('');
 cropBox(26,529,334*arc(.62,.86,q),66,()=>text(title,29,562,52,ink,'left',700,serif,329));
 opacity(arc(.745,.97,q),()=>{text(cfg.intro,32,613,15,ink,'left',400,sans,320);line(32,638,358,638,ink,.55)});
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
 return [-55+336*v+124*l*sin(d),392-124*v-57*sin(PI*2*v)+112*l*cos(d)]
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
 const crane=arc(.03,.75,q),sun=arc(0,.48,q),seed=arc(.32,.83,q);
 rect(-400,-480,1200,1770,gradient(0,-70,0,694,'#75bfde','#b3e0ec','#fdf5d9','#fffaf0'));
 let yy=773-326*sun;
 dot(97,yy,53,'#ffefb9');
 c.drawImage(layer('cumulus',610,400,()=>cloudField(1)),-170+77*crane+7*cos(t*.2),-70+192*crane,610,400);
 c.drawImage(layer('sea',630,272,seaLayer),-105-22*crane,617-297*crane,630,272);
 c.drawImage(layer('bluff',610,266,bluff),-221+109*crane,699-299*crane,610,266);
 rect(-400,557,1200,520,gradient(0,557,0,671,'#faf9f000','#faf9f0','#faf9f0'));
 for(let i=0;i<9;i++){let x=32+(i*73+t*8)%325;gleam(x,458+17*sin(3*i),2.4,seed*(.3+.35*sin(t*1.8+i)))}
 for(let i=0;i<5;i++){let x=25+25*i+84*(1-crane)+16*sin(t*.3),y=305+26*sin(30*i)+78*(1-crane);move(x,y,-.12,.65+i*.04,()=>{let b=5*sin(t*3+i);curve([-8,b-2],[-6,-2],[-2,-2],[0,1],'#3e6e78',1.2);curve([0,1],[2,-2],[6,-2],[8,b-2],'#3e6e78',1.2)})}
 let point=airplaneAt(q),nx=airplaneAt(q+.004),r=arc(.72,.88,q);
 opacity(.88-.47*seed,()=>{save(()=>{c.setLineDash([3,5]);c.lineWidth=1.3;c.strokeStyle='#b3442f';c.beginPath();
  for(let i=0;i<=180;i++){let v=i/180*min(q,.82),pt=airplaneAt(v);if(i===0)c.moveTo(...pt);else c.lineTo(...pt)}c.stroke()})});
 glider(point[0]+7*r*sin(t),point[1]+7*r*cos(t),Math.atan2(nx[1]-point[1],nx[0]-point[0])*(1-r)-.2*r+.08*sin(t),.75+.58*sin(PI*q));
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
 let v=arc(0,.19,q);
 move(195,389,0,1,()=>{opacity((1-up)*.9,()=>{dot(0,0,7,'#a46e32');for(let i=0;i<14;i++)move(0,i*0,i*TAU/14,1,()=>{oval(0,-23-v*89,6+v*7,18+20*v,'#edb046',v*.7)})})});
 spray(195,266+68*lift,1.32-.35*lift,arc(.1,.83,q));
 let route=arc(.02,.8,q),xx=195-133*sin(route*1.6*PI),yy=369-194*route+39*sin(4*PI*route);
 butterfly(xx+9*sin(t),yy+11*cos(1.3*t),.42*cos(t*.85),.72+.37*sin(route*PI));
 opacity(arc(.5,.8,q),()=>{text(cfg.year,195,121,19,accent,'center',600,serif);line(105,121,143,121,accent,.7);line(246,121,285,121,accent,.7)});
 maskLetters(cfg.title.join(''),195,522,48,314,arc(.61,.92,q),0,ink,serif,700);
 opacity(arc(.8,1,q),()=>text(cfg.intro,195,589,16,ink,'center',500,serif,322));
 paper(.045)
}
// Each legacy template gets its own first act and a seamless hand-off to its cover.
function overture(q){
 const u=arc(0,.7,q),stretch=arc(.26,.82,q),out=arc(.47,.88,q);
 backdrop(true);
 if(theme==='rush'){
  for(let j=0;j<33;j++){let x=((j*367+q*(390+j*27))%850)-360,y=94+(j*31)%529;opacity(.15+sin(j)**2*.57,()=>line(x,y,x+32+86*sin(j)**2,y-17,ink,1.3))}
  move(195,312,-.19,1+1.5*stretch,()=>{for(let i=-1;i<=1;i++)text(cfg.year,0,114*i+123*(1-u),132,ink,'center',900,sans,342,-.12)});
  rush(-100+610*stretch,514-175*u,1.5,.05+.95*u)
 }else if(theme==='film'){
  let w=39+280*arc(.06,.77,q);
  for(let d of [-1,1])rect(d===1?195+w:-490, -321, d===1?632:685-w,1500,bg);
  rect(-90,-300,598,612-222*u,bg);rect(-90,456+204*u,612,510,bg);
  text(cfg.year,195,375-179*u,34+40*u,ink,'center',500,serif,314);glider(-142+739*stretch,392-130*stretch,-.3,.7)
 }else if(theme==='folio'){
  dot(195,367,82+89*u,'#bb3b27');
  opacity(1-stretch,()=>text(cfg.year,195,365,58,bg,'center',700,serif,237));
  book(195,895-450*stretch,1.18-.3*stretch,.01+.99*stretch)
 }else if(theme==='echo'){
  for(let i=0;i<80;i++){let y=(.5+.5*cos(i*.36+t*3))*(24+135*u);
   line(i*5,388-y,i*5,388+y,'#f7add5',2)}
  dot(195,388,65+176*u,bg);echo(195,388,.51+1.13*u,.04+.96*u);text(cfg.year,195,601,44,ink,'center',700,sans)
 }else{
  for(let i=0;i<9;i++){
   const f=arc(.023*i,.42+i*.023,q),x=(i%3-1)*124*(1-stretch),y=(Math.floor(i/3)-1)*118*(1-stretch);
   move(x+195,y+356-(1-f)*319,t*.6+i*.35+stretch*4,f*(1-.79*stretch),()=>{polygon([[0,-53],[56,-24],[0,4],[-56,-24]],'#f4ffff',bg);polygon([[-56,-24],[0,4],[0,60],[-56,29]],(theme==='form'&&cfg.brandColor?accent:'#adcfff'),bg);polygon([[56,-24],[0,4],[0,60],[56,29]],(theme==='form'&&cfg.brandColor?bg:'#568df9'),bg)})
  }
  opacity(1-u,()=>text(cfg.year,195,600,54,ink,'center',700,mono));if(stretch>.001)form(195,353,1.5-.37*u,stretch)
 }
 if(out>0)save(()=>{
 c.beginPath();let f=arc(.485,.86,q);
 if(theme==='rush'){let dx=-480+1130*f;polygon([[-300,-360],[dx+240,-360],[dx-175,1180],[-300,1180]])}
 else if(theme==='film'){c.rect(-280,374-710*f,1000,1420*f)}
 else if(theme==='form'){c.rect(-380,1080-1440*f,1220,1640)}
 else{c.arc(195,380,822*f,0,TAU)}
 c.clip();classicCover(.1+arc(.48,.99,q)*1.5)
 })
}
function coverPage(seconds){if(extra)return extra.cover(clamp(seconds/lengthSec));
 let q=clamp(seconds/lengthSec);rect(-400,-520,1200,1900,bg);
 if(theme==='reel')reelShot(q);
 else if(theme==='trail')trackShot(q);
 else if(theme==='opal')opalShot(q);
 else if(theme==='album')albumShot(q);
 else if(theme==='breeze')skyShot(q);
 else if(theme==='bloom')bloomShot(q);
 else if(q<.88)overture(q);else classicCover(.15+arc(.48,.99,q)*1.5)
}
// Use real date markers when supplied. Otherwise the route lists chapters in narrative order.
function itinerary(posterOnly=false){
 let ids=cfg.pages.map((p,i)=>i).filter(j=>!posterOnly||cfg.pages[j].share!==false);
 let time=ids.find(i=>cfg.pages[i].type==='timeline');
 if(!posterOnly&&time!=null)return cfg.pages[time].items.map(([date,label],j)=>[date,label.split(/[·｜|]/)[0].trim(),time+1,j]);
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
 let on=arc(-.088,.058,q*1.065-(n>1?j/(n-1):0)),rad=compact?19:23;
 dot(x,y,rad+1.8,on>.25?(cfg.brandColor&&theme==='trail'?ink:'#166561'):'#a6bcb6');dot(x,y,rad,bg);
 seal(x,y,j,rad*(.6+.32*on),(cfg.brandColor&&theme==='trail'?ink:'#164c4c'));
 if(compact)return;
 let [a,b,pg,row]=entries[j];
 opacity(.15+.85*on,()=>{text(a,x,y+rad+13,compact?12:14,'#a8472c','center',700,mono,121);text(b,x,y+rad+(compact?29:35),compact?12:16,ink,'center',600,face,compact?120:136)});
 if(!compact&&root&&index===0)coverHits.push([195+x,y,pg,row])
 });
 let [xx,yy]=route[iEnd];
 if(q<1||!compact){let u=xx+(q===1?22:0),v=yy+(q===1?-18:0);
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
 const phaseIn=arc(.018,.86,q),z=arc(.64,.98,q);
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
  for(let k=9;k>0;k-=2){c.drawImage(card,-92+k*.84,-132+k*.83,184,264);rect(-82+k*.84,-81+k*.83,160,191,'#0000002c')}
  c.drawImage(card,-92,-132,184,264);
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
 maskLetters(cfg.title.join(''),195,522,49,317,arc(.729,.965,q),0,ink,serif,700);
 opacity(arc(.82,.995,q),()=>text(cfg.intro,195,585,16,ink,'center',500,serif,310));
 if(q>.16&&q<.72)opacity(arc(.16,.24,q)*(1-arc(.545,.72,q)),()=>text(cfg.year+'   /   '+(q<.54?'记录流转':'底片显影'),195,588,15,'#ffe5c2','center',500,sans));
}

function motif(x,y,s,p,k=0){if(extra)return extra.art(x,y,s);if(p<=0)return;({rush,folio:book,echo,form,film:book,opal,album,breeze,bloom:spray,trail:trackArt,reel}[theme])(x,y,s,p,k)}
function skyTop(v){return ['#084e78','#134965','#292553','#234646'][v%4]}
function backdrop(cover=false){
 rect(-310,-480,1100,1760,bg);
 if(theme==='film'){
 let v=cover?0:(index+1+selected)%4,a=layer('scene'+v,460,815,()=>landscape(v));let aw=max(460,(root?w/scale:0)+14),left=195-aw/2+5*sin(t*.3);c.drawImage(a,left,-25,aw,815);rect(-340,-175,1080,200,gradient(0,-50,0,25,skyTop(v),'#0d344900'));
 train(124+sin(t*.35)*69);rect(-250,-320,900,1080,gradient(0,-20,0,761,'#041e32a8','#12304410','#03233000','#10233104','#0d2635e0'));rect(-250,605,900,300,gradient(0,605,0,760,'#0d283400',bg));paper(.08);if(!cover)rect(-300,-300,990,1450,'#092333c4')
 }
 if(theme==='reel'){lightPool(195,370,338,'#683e2c',.19)}
 if(theme==='bloom'){paper(.04);opacity(.53,()=>{leaf(398,42,-1,1.25);leaf(-5,642,1,.95,2)})}
 if(theme==='album'){paper(.03)}
 if(theme==='breeze'){rect(-410,-110,1210,409,gradient(0,-55,0,299,'#c8e9f5','#faf9f0'))}
 if(theme==='opal'){for(let x of [33,357])for(let y of [94,637]){line(x-4,y,x+4,y,'#7993c5',.8);line(x,y-4,x,y+4,'#7993c5',.8)}}
 if(theme==='folio'){paper(.064);border(19,78,352,557,'#ab886c',.8);border(23,82,344,549,'#ad876a',.5)}
 if(theme==='form'){opacity(.15,()=>{for(let i=-7;i<=16;i++)line(i*32+3,-300,i*32+3,1200,ink,.7);for(let i=-14;i<36;i++)line(-340,i*32+2,780,i*32+2,ink,.7)});for(let x of [35,355])for(let y of [98,610]){line(x-5,y,x+5,y);line(x,y-5,x,y+5)}}
 if(theme==='echo'){let rand=rnd(24);for(let j=0;j<80;j++)opacity(.3+sin(j+t)*.23,()=>dot(rand()*390,rand()*760,rand()*1.23,ink))}
}
function classicCover(el){
 let a=ease(el/.93),u=ease((el-.16)/.99),h=ease((el-.35)/.68),[one,two]=cfg.title;
 const year=cfg.year, pair=one+two;
 backdrop(true);
 if(theme==='rush'){
  opacity(a,()=>{text(year,359,113,24,ink,'right',900,mono,96,-.16);for(let j=0;j<6;j++)polygon([[34+j*8,98],[39+j*8,98],[32+j*8,112],[27+j*8,112]],ink)});
  [one,two].forEach((str,i)=>{let f=ease((el-i*.115)/.72);opacity(f,()=>text(str,28-(1-f)*310,163+i*86,82,ink,'left',900,sans,326,-.16))});
  motif(193,443+(1-u)*140,.955,u);
  opacity(h,()=>text(cfg.intro,195,606,17,ink,'center',700,sans))
 }else if(theme==='film'){
  if(imgFor(cfg)){crop(imgFor(cfg),-85,-125,560,1010);rect(-85,-125,560,1010,gradient(0,40,0,720,'#061523aa','#091c2630','#092836d9'))}
  opacity(a,()=>{text(year.split('').join('  '),195,125,18,ink,'center',500,serif,106);line(85,125,132,125);line(258,125,305,125)});
  rect(-400,-340,1100,687,gradient(0,67,0,345,'#06314e11','#00395160','#09263600'));let w=min(70,316/Array.from(pair).length);
  Array.from(pair).forEach((ch,i)=>{let f=ease((el-i*.095)/.77);opacity(f,()=>text(ch,195+(i-(Array.from(pair).length-1)/2)*w,200+26*(1-f),w*.92,ink,'center',700,serif))});
  opacity(h,()=>text(cfg.intro,195,265,16,imgFor(cfg)?ink:'#0e3342','center',700,serif));
  rect(-60,0,510,381*(1-a),bg);
  rect(-60,760-381*(1-a),510,460*(1-a),bg);
 }else if(theme==='folio'){
  opacity(a,()=>{text(year.split('').join('  '),195,120,17,accent,'center',600,serif,106);line(99,120,139,120,accent,.65);line(251,120,291,120,accent,.65)});
  opacity(u,()=>{text(pair,195,193-(1-u)*39,58,ink,'center',700,serif,305);text(cfg.intro,195,255,16,ink,'center',500,serif,295)});
  motif(193,452,.92,u);opacity(h,()=>{text('藏',195,594,14,accent,'center',700,serif);border(182,581,26,26,accent,1.5)})
 }else if(theme==='echo'){
  motif(194,291,1.05,a);opacity(h,()=>{text(year,32,104,19,accent,'left',700,mono);for(let i=0;i<13;i++){let l=4+16*abs(sin(i*.57+t*2));line(294+i*5,104-l*.5,294+i*5,104+l*.5,accent,2)}});
  opacity(u,()=>{text(pair,195,524+72*(1-u),74,ink,'center',900,sans,343);text(cfg.intro,195,597,17,accent,'center',500,sans)})
 }else{
  opacity(a,()=>{text(year,51,123,19,ink,'left',600,mono);text(pair,195,191-(1-a)*85,60,ink,'center',900,sans,313);text(cfg.intro,195,255,16,ink,'center',500,sans,313)});
  motif(195,446,1.02,u);opacity(h,()=>{line(86,593,304,593,'#94cbff');dot(86,593,3,ink);dot(304,593,3,ink)})
 }
}
function note(str,y,x=195,align='center',w=320,sz=16){
 let lines=[];c.font='500 '+sz+'px '+face;
 String(str).split('\n').forEach(row=>{let l='';for(const ch of row){if(c.measureText(l+ch).width>w){lines.push(l);l=''}l+=ch}if(l)lines.push(l)});
 lines.forEach((s,i)=>text(s,x,y+i*sz*1.57,sz,ink,align,500,face,w))
}
function badge(label,x,y,center){
 let w=min(188,32+Array.from(label).length*14),left=center?x-w/2:x;
 if(theme==='rush'){polygon([[left+6,y-14],[left+w,y-14],[left+w-6,y+14],[left,y+14]],ink);text(label,left+w/2,y,14,bg,'center',700,sans,w-12)}
 else if(theme==='folio'){text('〔 '+label+' 〕',x,y,15,accent,'center',600,face,270)}
 else{if(!center){line(x,y-9,x,y+9,accent,3);x+=12}text(label,x,y,15,accent,center?'center':'left',700,face,240)}
}
function summary(p){return p.type==='moment'?p.heading:fmt(p.value)+' '+p.unit}
function number(p,x,y,sz,maxW,f,align='left'){
 if(p.type==='moment'){
  const letters=Array.from(p.heading),size=min(46,Math.floor(maxW/letters.length)),u=ease(f/.85);
  save(()=>{
   const left=align==='center'?x-maxW/2:x;
   c.beginPath();c.rect(left-4,y-42,(maxW+8)*u,92);c.clip();
   text(p.heading,x,y+13*(1-u),size,ink,align,800,face,maxW);
  });
  return
 }
 let lu=Array.from(p.unit).length,unitW=lu?min(80,lu*19+10):0,nstr=fmt(p.value,ease(f)),st=fmt(p.value),fw=theme==='folio'?serif:sans;
 c.font='800 '+sz+'px '+fw;
 let actual=min(c.measureText(st).width,maxW-unitW);
 let start=align==='center'?x-(unitW+actual)/2:x;
 let yy=y+(1-ease(f*1.6))*40;
 opacity(ease(f*3),()=>{text(nstr,start+actual,yy,sz,theme==='folio'?accent:ink,'right',800,fw,actual+1,theme==='rush'?-.13:0);if(lu)text(p.unit,start+actual+9,yy+sz*.2,18,ink,'left',700,face,unitW-8)});
}
function postcard(x,y,w,h,r,p,el,v){
 let a=ease(el);
 move(x,y+(1-a)*125,r+(1-a)*.2+sin(t+v)*.018,.88+.12*a,()=>{
 save(()=>{c.shadowColor='#110c0733';c.shadowBlur=20;c.shadowOffsetY=10;rect(-w/2-9,-h/2-9,w+18,h+39,'#fff9ed')});
 let img=imgFor(p)||imgFor(cfg);
 if(img)crop(img,-w/2,-h/2,w,h);
 else{let l=layer('scene'+v,460,815,()=>landscape(v));c.drawImage(l,0,530,920,550,-w/2,-h/2,w,h);if(v===0)save(()=>{c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();c.translate(-w/2,-h/2);c.scale(w/460,h/275);c.translate(0,-265);train(126)})}
 text([cfg.year,p.label].join('   /   '),-w/2,h/2+14,12,'#33312c','left',600,mono,w-4)
 })
}
let hits=[];
function barView(p,u){
 const list=p.items,step=199/list.length,peak=max(1,...list.map(z=>abs(z[1])));
 for(let i=0;i<list.length;i++){
 let [k,v]=list[i],yy=352+(i+.5)*step,f=ease((u-i*.068)/.7),vmax=fmt(v);
 opacity(f,()=>{
 text(k,43,yy-6,15,ink,'left',600,face,166);text(vmax,347,yy-6,17,ink,'right',700,mono,122);
 opacity(.21,()=>rect(43,yy+11,304,6,ink));if(v!==0)rect(43,yy+11,max(1,304*abs(v)/peak*f),6,i===selected?accent:ink);
 if(theme==='reel'){for(let k=0;k<30;k++)rect(46+k*10,yy+12,5,4,bg)}
 else if(theme==='bloom')blossom(i%4,43+304*abs(v)/peak*f,yy+14,t*.44,.13,f);
 else if(i===selected)dot(43+304*abs(v)/peak*f,yy+14,5+sin(t*3),accent)
 });hits.push([36,yy-step*.5,321,step,i])
 }
}
function collectionView(p,u){
 let a=p.items,m=a.length;
 for(let i=0;i<m;i++){
 let f=ease((u-i*.09)/.7),n=i%2,j=Math.floor(i/2),x=m%2&&i===m-1?195:n?268:122,y=455+(j-(Math.ceil(m/2)-1)*.5)*(m>4?68:89);
 move(x,y+(1-f)*80+4*sin(t*1.25+i),theme==='form'?0:(n?1:-1)*(.045+.045*sin(t+i)),f,()=>{
 let on=i===selected,fill=on?accent:bg;
 if(theme==='folio'){rect(-65,-26,130,52,fill);border(-65,-26,130,52,accent);border(-61,-22,122,44,accent,.5)}
 else if(theme==='rush')polygon([[-53,-26],[68,-26],[53,26],[-68,26]],on?ink:bg,ink,2)
 else if(theme==='reel'){
 rect(-65,-26,130,52,on?accent:bg);border(-65,-26,130,52,accent,1.1);
 for(let k=0;k<15;k++)for(let top of [-23,19])rect(-60+k*8.2,top,5,4,on?bg:accent)
 }
 else if(theme==='album'){rect(-65,-26,130,52,fill);border(-65,-26,130,52,ink,.9);text(pad(i+1),-59,-17,9,on?bg:ink,'left',600,mono,20)}
 else{c.beginPath();if(c.roundRect)c.roundRect(-66,-26,132,52,theme==='form'?0:26);else c.rect(-66,-26,132,52);c.fillStyle=fill;c.fill();c.strokeStyle=on?accent:ink;c.lineWidth=1.3;c.stroke()}
 text(a[i],0,0,17,on?(theme==='rush'||theme==='folio'?bg:theme==='form'?'#183bb5':bg):ink,'center',700,face,106)
 });hits.push([x-67,y-29,134,58,i])
 }
}
function timelineView(p,u){
 let m=p.items.length,step=min(66,222/m),start=450-(m-1)*step/2;
 let y=start+(m-1)*step*ease(u/.98);
 opacity(.53,()=>line(114,start,114,y,ink,1.4));
 p.items.forEach(([date,label],i)=>{
 let f=ease((u-i*.096)/.51),yy=start+i*step,hi=i===selected;
 opacity(f,()=>{
 if(hi)opacity(.13,()=>rect(38,yy-16,315,32,ink));
 text(date,98,yy,14,hi&&theme!=='rush'?accent:ink,'right',700,mono,53);
 if(theme==='reel')rect(109,yy-6,10,12,hi?accent:ink);else dot(114,yy,hi?5:3,hi?accent:ink);if(hi)opacity(.45,()=>dot(114,yy,9+sin(t*3)*2,accent));
 text(label,132+(1-f)*35,yy,hi?16:15,ink,'left',hi?700:500,face,212)
 });hits.push([35,yy-step/2,319,step,i])
 })
}
function monthName(p,i){
 const v=p.months[i];return (i+1)+' 月 · '+(v===null?'暂无数据':fmt(v)+' '+p.unit)
}
function monthView(p,el){
 rect(-310,-480,1100,1760,bg);
 paper(.035);
 badge(p.label,36,112,false);
 text(cfg.year,353,112,16,ink,'right',600,mono,110);
 text(p.heading,36,166,26,ink,'left',700,face,318);
 const peak=max(1,...p.months);
 text(focused?monthName(p,selected):'合计  '+summary(p),36,215,32,ink,'left',800,face,320);
 opacity(.4,()=>line(36,250,354,250));
 p.months.forEach((v,i)=>{
  const x=72+82*(i%4),y=302+94*Math.floor(i/4),u=ease((el-i*.048)/.72),active=focused&&selected===i;
  hits.push([x-39,y-40,78,89,i]);
  opacity(focused&&!active?.74:1,()=>{
   if(active)dot(x,y,33,ink);
   const col=active?bg:ink;
   if(v===null)line(x-7,y,x+7,y,col,1.5);
   else if(!v){c.beginPath();c.arc(x,y,11,0,TAU);c.strokeStyle=col;c.lineWidth=1;c.stroke()}
   else save(()=>{
    c.translate(x,y);c.rotate((u-1)*.67);
    const r=(12+19*Math.sqrt(v/peak))*u, petals=5+i%4;
    for(let k=0;k<petals*3;k++){
     c.rotate(TAU/(petals*3));c.beginPath();
     c.ellipse(0,-r*.47,r*(.19+.11*cos(k*TAU/3)),r*.53,.28,0,TAU);
     c.strokeStyle=active?bg:k%3?accent:ink;c.lineWidth=k%3?.82:1.35;c.stroke()
    }
    dot(0,0,3.4*u,col)
   });
   text((i+1)+'月',x,y+44,13,ink,'center',600,sans,70)
  })
 });
 opacity(.4,()=>line(36,559,354,559));
 note(p.text,590,36,'left',318,16);
 text('点月份看数值  ·  空圈为零，横线表示缺数据',195,653,12,ink,'center',500,sans,322)
}
function inside(p,el){
 if(p.type==='months')return monthView(p,el);
 if(extra)return extra.inside(p,el);
 backdrop();let u=ease(el/.78),f=el-.15,m=['metric','photo','moment'].includes(p.type),hasPicture=(p.type==='photo'&&(!fresh||imgFor(cfg)))||imgFor(p)||theme==='film',
 center=['folio','echo','film','bloom','opal','reel'].includes(theme),x=center?195:36,align=center?'center':'left';
 const graphicFirst=m&&['echo','film','breeze','opal','reel'].includes(theme);
 let by=theme==='folio'?119:112,hy=graphicFirst?406:179,ny=graphicFirst?486:259;
 if(m&&theme==='form'){hy=414;ny=497}
 if(m){
 if(p.type==='metric'&&Number.isFinite(p.baseline)&&theme==='form'&&!hasPicture){changeCard(p,clamp(el/1.1))}
 else if(hasPicture){
 let py=graphicFirst||theme==='form'?252:443;
 if(theme==='film')postcard(182,py-12,235,144,-.12,{label:p.label},el-.02,(index+1)%4);
 postcard(theme==='film'?204:195,py,253,151,.065,p,el-.16,index%4)
 }else{let sy=graphicFirst?254:theme==='form'?261:453;motif(195,sy,theme==='echo'?.675:theme==='rush'?.69:theme==='opal'?.688:theme==='bloom'?.56:theme==='album'?.95:theme==='breeze'?.96:theme==='trail'?1.26:theme==='reel'?.81:.71,u,index)}
 }else{
 if(theme==='form')form(305,114,.208,u,index);
 if(theme==='reel'){for(let j=0;j<4;j++)rect(300+j*14,106,8,11,'#efaa71')}
 if(theme==='trail')seal(309,112,index-1,25*arc(0,1,u),ink);
 if(theme==='album'){text(cfg.year,352,113,18,ink,'right',500,serif,105);line(38,139,352,139,ink,.55)}
 if(theme==='bloom')blossom(2,319,113,t*.13,.48,u);
 if(theme==='breeze')opacity(.7,()=>{for(let i=0;i<3;i++)curve([272+i*12,100+i*8],[295+i*7,110+i*8],[320,89+i*8],[342,99+i*8],'#417b87',1)})
 if(theme==='opal')for(let j=0;j<4;j++)line(298+j*14,106,304+j*14,117,'#5679b9',1);
 if(theme==='rush'){opacity(.68,()=>{for(let i=0;i<12;i++)line(302+i*4,97,290+i*4,128,ink,1.6)})}
 if(theme==='echo')for(let i=0;i<16;i++){let h=3+9*sin(t*3+i*.6)**2;line(41+i*3,112-h,41+i*3,112+h,accent,1.8)}
 if(theme==='folio')line(84,321,306,321,'#b98567',.8)
 }
 opacity(u,()=>badge(p.label,x,by,center));
 if(p.type==='moment')ny=(hy+ny)/2;
 else opacity(u,()=>text(p.heading,x,hy+(1-u)*22,23,ink,align,700,face,311));
 number(p,x,ny,theme==='folio'?71:84,311,f,align);
 if(theme==='trail')trackMargin(arc(0,.93,el));let start=el-.32;
 if(p.type==='bars')barView(p,start);
 if(p.type==='timeline')timelineView(p,start);
 if(p.type==='collection')collectionView(p,start);
 let activeNote=focused&&p.notes?.[selected];opacity(ease((el-.55)/.7),()=>note(activeNote||p.text,theme==='folio'?579:593,center?195:36,align,312,16));
 if(hits.length&&p.type!=='timeline')opacity(.8*ease((el-1)/.6),()=>text(p.notes?(focused?'再点一次，回到总览':'轻触一项，看背后的故事'):p.type==='collection'?'轻触标签可切换焦点':'轻触横条可高亮',195,659,12,ink,'center',400,sans));
 if(p.type==='timeline')opacity(.8*ease((el-1)/.6),()=>text(p.notes?(focused?'再点一次，回到总览':'轻触日期，回到那一天'):'轻触日期可标记瞬间',195,659,12,ink,'center',400,sans));

}
function poster(style){
 printing=true;let out=create(1080,1620),old=c,ot=t,orig=index;t=.5;index=0;c=out.getContext('2d');c.scale(1080/390,1080/390);
 if(theme==='film'){save(()=>{c.scale(1,.8);backdrop(true)});if(imgFor(cfg))crop(imgFor(cfg),0,0,390,585);rect(0,0,390,585,gradient(0,0,0,585,'#0924345e','#09243416','#06273acf','#072e3b'))}
 else{if(theme==='folio'){rect(0,0,390,585,bg);paper(.062);border(12,12,366,561,'#996d4a');border(16,16,358,553,'#996d4a',.6)}
 else backdrop(true)}
 let title=cfg.title.join(''),pages=cfg.pages.filter(p=>p.share!==false),n=pages.length;
 if(mark){let fit=min(42/mark.width,21/mark.height);rect(31,31,46,26,'#ffffff');c.drawImage(mark,54-mark.width*fit/2,44-mark.height*fit/2,mark.width*fit,mark.height*fit)}
 text(cfg.brand,mark?84:32,44,14,ink,'left',700,face,mark?187:244);text(cfg.year,358,44,17,ink,'right',700,mono,72);line(32,64,358,64,ink,.8);
 if(!n){
  // A standalone print made only from public cover fields.
  rect(0,67,390,422,bg);
  const cy=style?236:295;
  save(()=>{
   c.translate(195,cy);
   for(let i=0;i<108;i++){
    c.rotate(TAU/108);
    const a=TAU*i/108;
    c.beginPath();c.ellipse(0,-68-11*cos(5*a),36+8*sin(3*a),63+12*sin(2*a),.41*sin(3*a),0,TAU);
    c.lineWidth=.82;c.strokeStyle=i%9===0?ink:accent;c.globalAlpha=.35+.5*(.5+.5*cos(a));c.stroke()
   }
  });
  text(cfg.year,195,cy,20,ink,'center',700,mono,84);
  text(title,195,style?443:115,36,ink,'center',800,face,320);
 }else if(!style){
  text(title,195,109,41,ink,'center',900,face,322,theme==='rush'?-.12:0);
  if(theme!=='film')motif(195,237,theme==='rush'?.616:theme==='folio'?.56:theme==='album'?.83:theme==='breeze'?.83:theme==='bloom'?.548:theme==='reel'?.74:theme==='trail'?.56:.51,1);
  if(extra)extra.augment();
  let rows=Math.ceil(n/2),gap=135/rows;
  pages.forEach((p,i)=>{
   let x=i%2===0?33:207, y=353+gap*Math.floor(i/2);
   if(i%2===0)opacity(.54,()=>line(32,y,358,y,ink,.65));
   text(p.label,x,y+gap*.26,12,ink,'left',500,face,144);
   text(summary(p),x,y+gap*.68,p.type==='moment'?17:min(26,gap*.5),ink,'left',800,sans,148)
  })
 }else{
  if(theme==='film')rect(0,65,390,463,'#08283765');else if(theme==='trail')seal(315,117,5,39,accent);else motif(308,122,.23,1);
  text(title,31,119,30,ink,'left',900,face,211);
  let step=303/n;
  pages.forEach((p,i)=>{
   let yy=179+step*i;
   opacity(.62,()=>line(33,yy,357,yy,ink,.8));text(p.label,33,yy+step*.51,15,ink,'left',500,face,115);text(summary(p),356,yy+step*.51,p.type==='moment'?20:min(38,step*.58),ink,'right',800,sans,192)
  })
 }
 line(32,490,358,490,ink,.8);text(cfg.ending,195,516,17,ink,'center',700,face,320);
 text((cfg.example?'示例数据  ·  ':'')+cfg.year+'   '+cfg.period,195,549,12,ink,'center',500,mono,324);
 c=old;t=ot;index=orig;printing=false;return out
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
let action=null,dial=0,dist=0,dragging=false,open=false,started=0,scrub=null,mistCanvas=null,erased=new Set(),revealed=-1,ready=false,stamp=false,spots=[],won=new Set(),history=[],memo=new Set(),pre=0;
const n=cfg.pages.length,relative=()=>max(0,index-1),seq=()=>relative()%4;
const prompts={
 isles:'按住浮岛蓄力，在金色区松手',cinema:'轻触画面进入下一镜 · 也可自动播放',prints:'点相纸看背面 · 向左拖换页',mist:'用手指擦掉雾气',
 diorama:'左右拖着转一转 · 点建筑看这一章',zoom:'按住画面，穿入下一层',choice:'选下一段想看的经历',runner:'按住画面奔跑 · 松开暂停',
 museum:'点展品开灯 · 再点走向下一件',box:'点礼盒，拆开一段回忆',vinyl:'沿着唱片转一圈 · 也能轻点换曲',scroll:'向左拖动画卷，展开下一章',passport:'按住印章，盖下这一站',letter:'向上抽出信纸，读这封信'
};
function picture(j,x,y,w,h,which=0){
 let im=imgFor(printing?cfg:cfg.pages[j])||imgFor(cfg);
 if(im){crop(im,x,y,w,h);return}
 clip(x,y,w,h,()=>{c.translate(x+w*.5,y+h*.5);let z=max(w/390,h/684);c.scale(z,z);c.translate(-195,-325);
   if(['zoom','museum','prints'].includes(theme)){
    let scene=layer('stillView'+which%4,390,698,()=>vista(which%4,.4,0),root?1.6:1);c.drawImage(scene,0,0,390,698)
   }else vista(which%4,t,0)})
}
function paths(){
 const unvisited=cfg.pages.map((p,i)=>i+1).filter(i=>i!==index&&!memo.has(i));
 return unvisited.length?unvisited.slice(0,2):[last]
}
function stage(i,q,role){
 const k=i%4,r=rnd(31+i*803),intro=role==='cover',real=role==='page',rec=cfg.pages[i]||cfg.pages[0],art=role==='poster';
 const yn=art||intro?cfg.year:rec.label;
 const v=real?dist:0,anim=real&&action?clamp((t-action.start)/action.len):0;
 const z=intro?arc(.16,.87,q):q;
 const surge=sin(z*PI);
 if(theme==='isles'||theme==='runner'){
  let running=theme==='runner',motion=running?(real?clamp(v):z):0;
  clip(-195,-138,390,276,()=>{
   c.translate(-195,-251);
   gameBase(k,-.66*motion);
   if(running){
    const hues=['#ffdae2','#dcff94','#ffb070','#f4ffff'];
    for(let j=0;j<11;j++){
     let x=mod(j*48-214*motion+32,529)-70;let h=31+33*sin(j*7)**2;
     rect(x,328-h,7,h+4,'#594751');
     for(let d=0;d<4;d++){let w=16+7*d;rect(x+4-w/2,293-h+d*10,w,13,hues[k])}
    }
    for(let j=-1;j<5;j++)block(j*121+53,339,0,k);
    for(let j=0;j<20;j++)rect(mod(j*137-t*22-369*motion,421)-15,155+mod(j*37+t*28,180),4,5,hues[k]);
    let xx=55+270*motion;hero(xx,333-abs(sin(motion*45))*9,0,motion>0,.91);
    for(let j=0;j<3;j++)if(xx<117+j*81)medal(126+j*81,282+5*sin(j+t*3),.73);
    rect(343,259,4,73,'#384352');rect(347,260,29,19,'#eb5242');
    round(58,355,274,6,3,'#d0e2e880');round(58,355,max(6,274*motion),6,3,'#ffdc6d')
   }else{
    let x=gx[k],f=intro?sin(PI*arc(.08,.85,q))**2:real&&action?clamp(anim*1.48):0;
    const aim=real&&dragging?power(t-started):goal(k),on=abs(aim-goal(k))<.12;
    block(68,328,0,k);block(x,307,1,k);
    if(f<.82){glow(x,225,31,'#fff688af');medal(x,224+4*sin(t*3),1.22)}
    if(real&&dragging)for(let j=1;j<=15;j++){let s=j/16;dot(mix(68,66+home+242*aim,s),mix(302,285,s)-4*92*s*(1-s),2,on?'#ffe55b':'#fff')}
    let assist=real&&action&&!action.good;
    let xx=mix(68,x,f)+(assist?42*sin(f*PI):0),yy=mix(322,301,f)-4*94*f*(1-f);
    if(assist&&f>.47&&f<1){move(xx,yy-64,0,.7,()=>{for(let j=-2;j<=2;j++){rect(j*14-7,abs(j)*4-12,14,20-abs(j)*3,j%2?'#fff8d2':'#ea6543');line(j*14,7,0,42,'#33495d',1.5)}})}
    hero(xx,yy,dragging?.88:0,f>0&&f<1,.88);
    if(real&&!action){
     round(58,357,274,9,4,'#eef8ff88');round(58+(goal(k)-.12)*274,357,66,9,4,'#ffcd31');round(54+274*(dragging?aim:0),351,8,21,3,'#fff');
     if(dragging&&on)text('松手！',195,161,17,'#fff','center',800,sans)
    }
    if(real&&action&&anim>.61)text(action.good?'星晶 +1':'小伞接住了你',195,172,19,'#fff','center',700,sans)
   }
  });return
 }
 if(theme==='cinema'||theme==='mist'){
   picture(i,-195,-140,390,280,theme==='mist'?1:k);return
 }
 if(theme==='prints'){
  const turning=real&&action?.kind==='flip',r=turning?smooth(anim):0,a=real&&open?1-r:r,slide=real&&action?.kind==='swap'?smooth(anim):0;
  for(let j=1;j>=0;j--)move(j?18:clamp(abs(v)/350)*Math.sign(v)*290-435*slide,0,j?.075:-.046+v*.0009-slide*.17,1,()=>{
   c.shadowColor='#35230b3a';c.shadowBlur=19;c.shadowOffsetY=10;
   if(!j)c.scale(max(.01,abs(cos(PI*a))),1);
   rect(-135,-121,270,239,'#fffef9');c.shadowColor='transparent';
   if(!j&&a>.5){
    text(cfg.year+'    /    '+rec.label,-111,-86,15,ink,'left',600,face,206);
    for(let h=0;h<4;h++)line(-113,-35+36*h,109,-35+36*h,'#b4bbb9',.7);
    note(rec.text,-50,-111,'left',225,15);
    move(85,78,-.21,1,()=>{border(-25,-20,50,40,accent,.9);text(pad(i+1),0,0,19,accent,'center',500,mono)})
   }else{
    picture(j?(i+1)%n:i,-126,-112,252,177,(k+j)%4);
    text(yn,-113,90,18,ink,'left',700,serif,163);text(pad(i+1),110,91,14,accent,'right',600,mono);
    move(-38,-119,.05,1,()=>rect(-38,-12,76,24,'#eac77da8'))
   }
  });return
 }
 if(theme==='diorama'){
  let angle=.71+(art?0:intro?(1-z)*3.73+sin(t*.42)*.1:dial+.082*sin(t*.74)),ca=cos(angle),sa=sin(angle);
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
   let page=(Math.floor(i/6)*6+j)%n,activepage=page===i&&!art;
   let s=arc(.03*j,.53+.07*j,q),hh=h*s+((activepage&&real)?9:0);
   let pal=activepage?['#ffc681','#dd653f','#f5935e']:j%2?['#f4fbef','#59aab4','#9bc4bc']:['#e0f2ff','#4e72a6','#789ac8'];
   cube(x,y,hh,j>3?10:20,j>3?10:20,pal,5);cube(x,y,5*s,9,8,['#ffffff','#a1b6c0','#c5cece'],5+hh);
   if(real&&s>.5){let [u,v]=pt(x,y,hh+19);spots.push([u,v,page+1,hh]);dot(u,v,10,activepage?'#d44725':'#17405b');text(pad(page+1),u,v,11,'#fff','center',600,mono)}
  });
  for(let j=0;j<8;j++){let p=pt(90*cos(j*1.2),90*sin(j*1.2),7);dot(...p,6,'#478573');dot(p[0],p[1]-5,5,'#88bb71')}
  return
 }
 if(theme==='zoom'){
  let val=intro?2.005*z:real?clamp(v):0;
  clip(-193,-132,386,264,()=>{for(let j=0;j<6;j++){
    let s=pow(.42,j-val%1);let g=i+j+Math.floor(val);
    move(0,0,sin(g*PI/2)*.045,s,()=>{
      let col=['#a8d6ed','#223950','#ffb26b','#e2e3d5'][g%4];
      rect(-217,-155,434,310,col);
      picture(g%n,-191,-134,382,268,g%4);
      for(let k=0;k<4;k++){border(-118+k*9,-83+k*6,236-k*18,166-k*12,k%2?'#fff6d1':'#183940',3)}
    })
  }});
  diamond(0,0,10+4*sin(t*3),'#fff8e1');return
 }

 if(theme==='choice'){
  let pathsTo=real?paths():[1,n],cols=['#326d64','#ae5935'];
  let origin=[0,107];
  for(let j=0;j<pathsTo.length;j++){
   let sign=pathsTo.length===1?0:j?1:-1,x=sign*88,f=arc(j*.12,.67+j*.1,q),y=-39-19*f;
   let coord=u=>[x*(1-cos(PI*u))*.5,107-135*u+13*sin(PI*u*2)];
   for(let m=0;m<f*21;m++){
    let a=coord(m/21),b=coord((m+.9)/21);line(...a,...b,cols[j],4)
   }
   move(x,y,sign*.055*(real?.5:1)+sin(t*.8+j)*.023,max(.001,f),()=>{
    round(-79,-59,158,117,12,'#00000014');round(-79,-63,158,117,12,'#fffdf6',cols[j]);
    let target=pathsTo[j];
    seal(0,-29,j?2:0,22,cols[j]);
    text(art?(j?'回望':'出发'):target===last?(cfg.poster===false?'重看':'收藏海报'):cfg.pages[target-1].label,0,13,17,ink,'center',700,face,136);
    text(target===last?'FIN':pad(target),0,37,13,cols[j],'center',600,mono)
   })
  }
  oval(0,107,29,7,'#426d6836');hero(0,103+3*cos(t*2),0,false,.84);return
 }
 if(theme==='museum'){
  let light=intro?arc(.2,.84,q):art?1:real&&open?1:0;
  for(let j=-1;j<=1;j++){
   move(j*153-j*104*(1-z),j===0?-8:4,0,j===0?1:.68,()=>{
    const id=mod(i+j,n);
    rect(-71,-86,142,164,'#8b6041');rect(-68,-83,136,158,'#dabc85');rect(-64,-79,128,150,'#f6f1e7');
    if(!printing&&!imgFor(cfg.pages[id])&&!imgFor(cfg)&&/团队|公司|科技|企业|集团|工作室/.test(cfg.brand)){
     const item=cfg.pages[id],colors=['#245854','#d26440','#305478','#937440'],tone=cfg.brandColor?bg:colors[id%4];
     rect(-55,-70,110,121,tone);
     let f=intro?arc(.14,.63,q):1;
     if(item.type==='bars'){
      let peak=max(1,...item.items.map(v=>v[1]));
      item.items.forEach((v,j)=>{let w=81/item.items.length,h=58*v[1]/peak*f;rect(-40+j*w,11-h,w-4,h,j?'#f6dfb8':'#fff9e6')})
     }else if(item.type==='collection'){
      for(let j=0;j<item.items.length;j++){let angle=j*TAU/item.items.length+.06*t;line(0,-18,26*cos(angle),-18+26*sin(angle),'#f7ce95');dot(26*cos(angle),-18+26*sin(angle),5+3*f,'#fff2d1')}
      dot(0,-18,8,'#ffc876')
     }else if(item.type==='timeline'){
      let l=item.items.length;line(-41,-18,41,-18,'#fff3cd',1.6);
      for(let j=0;j<l;j++){let x=l>1?-39+j*78/(l-1):0;dot(x,-18,4,'#ffedbc');line(x,-18,x,-18+(j%2?15:-15),'#ffedbc',1)}
     }else{
      for(let j=2;j>=0;j--){let x=-28+6*j,y=-39-6*j*f;rect(x,y,47,50,'#fcf0ce');border(x,y,47,50,tone,1);for(let h=0;h<3;h++)line(x+7,y+11+11*h,x+33-h*4,y+11+11*h,tone,2.5)}
     }
     text(summary(item),0,31,14,'#fff6d9','center',700,sans,98)
    }else if(printing&&!imgFor(cfg)&&/团队|公司|科技|企业|集团|工作室/.test(cfg.brand)){
     rect(-55,-70,110,121,['#d26440','#245854','#305478'][j+1]);seal(0,-12,j+2,36,'#ffedcb')
    }else picture(id,-55,-70,110,121,(k+4+j)%4);
    rect(-43,90,86,16,'#e6ce9d');
    text(art?cfg.year:cfg.pages[id].label,0,98,11,'#362615','center',600,serif,78);
    if(j)rect(-72,-88,144,168,'#1b20277a')
   })
  }
  let beam=gradient(0,-137,0,109,'#fff1be93','#fff6c440','#fff0c40b');
  opacity(.44+.56*light,()=>{polygon([[-11,-131],[11,-131],[95,115],[-95,115]],beam);oval(0,116,91,7,'#ffda913b')});
  rect(-13,-136,26,6,'#f6d59f');glow(0,-127,44,'#f7c873b0');
  if(real&&!open)rect(-75,-104,150,177,'#19152273');return
 }
 if(theme==='box'){
  let a=intro?arc(.4,.76,q):art?1:action?.kind==='open'?smooth(anim):open?1:0;
  let f=22*(1-z);oval(0,111,113,15,'#592d2025');
  move(0,8+f+sin(t*2)*3,.04*sin(t*6)*(1-a),.72+.28*arc(0,.5,q),()=>{
    if(a>0){glow(0,3,163*a,'#ffc251bb');for(let j=0;j<43;j++){
      let th=r()*TAU,u=(64+98*r())*a;move(cos(th)*u,sin(th)*u*.7-18,th*5+t,.4+r(),()=>rect(-3,-6,6,12,['#ffaf21','#dc5343','#36795b','#ffd7a0'][j%4]))
    }}
    rect(-79,-1,158,95,'#e86e4b');rect(-79,-1,158,16,'#c34935');rect(-15,-1,30,95,'#ffd578');rect(-12,-1,9,95,'#ffe4a7');
    move(-35*a,-17-81*a,-.25*a,1,()=>{
      for(let d of [-1,1]){curve([0,-12],[d*54,-82],[d*88,-10],[0,-12],'#f3ad2d',10)}
      rect(-88,-14,176,30,'#fa8a5e');rect(-17,-14,34,30,'#ffde82')
    });
    if(a>.2)move(0,-26,0,a,()=>{star(0,0,35,'#ffcd44',5,.54,-PI/2);diamond(0,-4,12,'#fff8dd')})
  });return
 }
 if(theme==='vinyl'){
  let a=t*.56+v*TAU+z*3;
  move(-16+96*(1-z),-3,0,.91+.09*z,()=>{
   round(-148,-126,315,252,13,'#b96139');round(-148,-132,315,252,13,'#ed996c');
   for(let j=0;j<74;j++){let y=r()*242-124;line(-136,y,150,y+r()*3,'#843e281f',r()*1.8)}
   dot(-18,0,117,'#573e33');
   move(-18,-3,a,1,()=>{
    dot(0,0,115,'#16212a');
    for(let j=0;j<35;j++){c.beginPath();c.arc(0,0,49+j*1.83,0,TAU);c.lineWidth=.61;c.strokeStyle='#637180';c.stroke()}
    for(let j=0;j<3;j++){let b=TAU/3*j;c.beginPath();c.moveTo(0,0);c.arc(0,0,115,b,b+.4);c.fillStyle='#fff5d21a';c.fill()}
    dot(0,0,45,'#ffd779');dot(0,0,40,'#b84234');dot(0,0,4,'#fff2d6');
    text(cfg.year,0,-16,15,'#fff3d2','center',700,mono,57);star(0,20,8,'#fff2a9',5,.46)
   });
   move(127,-74,.22+.35*z+.05*sin(t*.63),1,()=>{
    line(0,0,0,121,'#342d2b',10);line(-2,0,-2,119,'#f8e8d0',4);dot(0,0,19,'#28343e');dot(0,0,11,'#dcdbcc');rect(-10,111,20,36,'#374856');rect(-6,118,12,26,'#eddec3')
   })
  });return
 }
 if(theme==='scroll'){
  let f=.15+.85*arc(.01,.78,q),shift=real?v:100*(1-z);
  clip(-158*f,-116,316*f,232,()=>{
    rect(-185,-117,370,235,'#fbf6e7');
    let paint=layer('paint'+k,790,232,()=>{
     let rr=rnd(750+k);dot(115,53,25,'#c85842');
     for(let u=0;u<4;u++){
      let m=0;for(let x=0;x<790;x+=2){
       m=m*.83+(rr()-.5)*8;let h=83+u*28+18*sin(.036*x+k+u)+29*sin(.021*x+2*u)+m;
       rect(x,h,2.3,230-h,gradient(0,h,0,221,['#8b9894','#5c817d','#395d61','#244b48'][u],'#f2eddb'))
      }
     }
     for(let u=0;u<89;u++){let x=rr()*790,y=178+rr()*24;rect(x,y,rr()*25,.7,'#51676668')}
     for(let m=0;m<6;m++){let x=124+m*15;curve([x,36+sin(m)*10],[x+3,31],[x+7,31],[x+10,27],'#334444',1.3)}
     for(let x of [189,380,510,660])boat(x,186,.37)
    });
    c.drawImage(paint,-165+Math.min(0,Math.max(-428,shift-100*(k%3)-14+8*sin(.45*t))),-116,790,232);
    dust(.06);rect(83,-93,36,73,'#faf1d9e6');Array.from(yn).slice(0,4).forEach((ch,j)=>text(ch,101,-80+j*16,14,'#2f473e','center',700,serif,26));
    rect(94,-10,15,15,'#b74937');text('记',101,-2,11,'#fff5de','center',700,serif)
  });
  for(let m of [-1,1]){let x=158*m*f;rect(x-6,-134,12,268,'#5f432a');rect(x-10,-118,20,236,gradient(x-10,0,x+10,0,'#99835c','#fff6dc','#cdbd94','#846f44'))}
  return
 }
 if(theme==='passport'){
  let a=real?(action?.kind==='stamp'?smooth(anim):stamp?1:0):art?1:arc(.42,.77,q);
  move(0,0,-.095+.17*(1-z),.8+.2*arc(.01,.51,q),()=>{
   round(-153,-107,306,222,13,'#175852');rect(-145,-102,289,206,'#f7edcf');
   for(let x=-135;x<145;x+=4)curve([x,-101],[x-13,-27],[x+16,34],[x,100],'#558c7328',.8);
   rect(-15,-100,30,202,gradient(-15,0,15,0,'#d5c59c00','#b9a47b7e','#d5c59c00'));
   text('PASSPORT',-75,-79,17,'#285952','center',600,mono);
   text(cfg.year,73,-78,15,'#285952','center',700,mono,120);
   for(let j=0;j<3;j++){let x=j===1?89:-75,y=j===0?-25:46;
    move(x,y,j*.29-.35,1,()=>{border(-45,-23,90,46,'#568781',1.6);seal(-24,0,j+1,16,'#337572');text(j===1?'MEMORY':j?'JOURNEY':'ENTRY',13,0,12,'#337572','center',600,mono,54)})
   }
   if(a>0)opacity(min(1,a*2),()=>move(64,-17,.23,1.82-.82*a,()=>{
    for(let rad of [43,37]){c.beginPath();c.arc(0,0,rad,0,TAU);c.strokeStyle='#b84733';c.lineWidth=2;c.stroke()}
    text(yn,0,-4,17,'#ac3c26','center',700,face,66);text(art?'★':pad(i+1),0,18,13,'#ac3c26','center',600,sans)
   }))
  });return
 }
 if(theme==='letter'){
  let a=art?1:intro?arc(.21,.82,q):action?.kind==='unseal'?smooth(anim):open?1:min(.9,v/110);
  move(0,37+.8*sin(t*2),-.053,1,()=>{
   polygon([[-134,-43],[0,-52-89*a],[134,-43],[134,69],[-134,69]],'#bc7a4a');
   let top=-36-122*a;
   rect(-111,top,222,min(161,68-top),'#fffdf5');
   if(a>.1){text(cfg.year+'     /     '+(real?yn:cfg.brand),-94,top+24,13,ink,'left',600,face,185);
    for(let i=0;i<4;i++)line(-96,top+55+i*21,96,top+55+i*21,'#d6cab1',1);
    if(real)note(rec.text,top+49,-92,'left',181,13);else text(cfg.title.join(''),0,top+74,23,ink,'center',650,serif,192)
   }
   polygon([[-134,-44],[0,9],[134,-44],[134,77],[-134,77]],'#edb783');
   polygon([[-134,77],[0,0],[134,77]],'#ffd49c');
   if(a<1)opacity(1-a,()=>polygon([[-134,-44],[0,28-100*a],[134,-44]],'#ffd9a1'));
   dot(0,22,24,'#b04d37');dot(0,22,19,'#983725');seal(0,23,1,16,'#ffe8bb')
  });return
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

const gx=[272,315,244,291],gy=[391,421,372,399],home=75,base=443;
const pal=[
 ['#519bcb','#86cae6','#ffdfac','#6fb6d3','#417d9b','#497376','#b1d55f','#51974e','#184448'],
 ['#61b5b5','#a1d5be','#fff0b9','#73b4ab','#418484','#437579','#d9d96c','#52955a','#154a46'],
 ['#8966a4','#f99587','#ffdf92','#cf7d78','#754d74','#6b4463','#fabb64','#cb664f','#4d314e'],
 ['#26345f','#70558a','#d48784','#6b5488','#493967','#382d58','#67cabe','#428782','#142a40']
];
function pixelSky(i){
 let p=pal[i],r=rnd(708+i*43);
 rect(-85,0,584,510,gradient(0,0,0,389,p[0],p[1],p[2]));
 rect(-64,373,580,335,gradient(0,371,0,700,p[3],p[4],p[8]));
 for(let j=0;j<2;j++)for(let x=-65;x<455;x+=5){
  let y=Math.round((300+49*j+41*sin(x*.019+i+j)+9*cos(x*.084)+21*cos(x*.036)+r()*8)/5)*5;
  rect(x,y,5,max(0,375-y),p[j+3]);
  if(j===1&&r()>.55){let h=5+5*Math.floor(r()*5);rect(x,y-h,5,h,p[4]);rect(x-5,y-h*.5,15,h*.5,p[4])}
 }
 for(let i=0;i<540;i++)rect(Math.floor(r()*102)*5-45,375+Math.floor(r()*47)*5,5+Math.floor(r()*5)*5,3,r()>.5?'#ffedb23a':'#19223d25')
 if(i===3)for(let j=0;j<110;j++)rect(r()*412,r()*380,2,2,'#fffdd8bb');
}
function pixels(x,y,grid,scale,cols){
 let k=0;
 for(const row of grid){for(let n=0;n<row.length;n++)if(cols[row[n]])rect(x+scale*n,y+k*scale,scale+.25,scale+.25,cols[row[n]]);k++}
}
function hero(x,y,squash,flight,boost=1){
 move(x,y,flight?-.06:0,boost,()=>{
 c.scale(1+.14*squash,1-.26*squash);
 const col={a:'#183543',w:'#fff8e3',g:'#c9dbcb',p:'#ffb090',r:'#ea503b',y:'#ffbd4d',k:'#80483c'};
 pixels(-28,-59,[
 '    aa    aa  ','   awwa  awwa ','   awgwwwwwga ','  awwwwwwwwwwa','  awwwwwwwwwwa',sin(t*2.1)<-.974?'  awwwwwaawaaa':'  awwwwawwwawa',
 '  awwwppwawwwa','   agwwwwwwga ','  aaarrRRRra  '.replaceAll('R','r'),' aykaayaywwa  ',' aykaawwawwga ',' akwagwwwwgaa ','  aagggggga   ',flight?' agaa  awwa   ':'   awga awwa  ',flight?' aa      aa   ':'   aaa  aaaa  '],4,col);
 let u=sin(t*8)*3;rect(-34,-25+u,18,8,'#af4531');rect(-28,-27+u,14,7,'#ff6645');rect(-17,-26,13,7,'#ff6546');
 })
}
function block(x,y,kind,i){
 let r=rnd(593+kind*29+i),p=pal[i];
 move(x,y,0,1,()=>{
 for(let j=0;j<21;j++){let u=j*6-63,h=6*Math.floor(6+11*(1-abs(u)/79)+r()*6);rect(u,0,6,h,p[8]);rect(u,6,6,h*.55,'#744940');rect(u,8,6,6*(1+Math.floor(4*r())),'#ae7549');
 for(let k=0;k<6;k++){let y=6+6*Math.floor(r()*(h/6-3));rect(u,y,6,6,r()<.54?'#f7a25444':'#31223544')}
 rect(u,0,6,12+6*Math.floor(r()*3),p[7]);rect(u,-5,6,6+6*Math.floor(r()*2),p[6]);if(r()>.77)rect(u,-11,5,8,p[6])}
 rect(-63,-6,126,4,'#fff3a0');
 for(let k=0;k<6;k++){let a=k%2?42+r()*16:-40-r()*17,h=6+Math.floor(r()*5)*4;rect(a,-h,3,h-5,p[7]);rect(a-3,-h,7,5,k%2?'#ff985b':'#fff6cf')}
 if(kind){rect(37,-54,4,48,p[8]);rect(37,-56,4,4,'#fff5b4');for(let j=0;j<4;j++)rect(41,-51+j*4,23-j*2+Math.floor(2*sin(t*5+j)),4,j<3?'#e94839':'#ab352c');rect(46,-48,5,5,'#ffe8a8')}
 })
}
function medal(x,y,s,lit=true){
 move(x,y,0,s,()=>{pixels(-15,-15,['   aaa   ','  aywya  ',' aywwyya ','aywwyyyya','aywyyyyya',' ayyyyya ','  ayyya  ','   aya   ','    a    '],3.3,lit?{a:'#9e571a',y:'#ffcb35',w:'#ffffc8'}:{a:'#ffffff7f',y:'#ffffff33',w:'#ffffff44'})})
}
function pixelCloud(x,y,s,a){opacity(a,()=>move(x,y,0,s,()=>{
 let h=[1,2,2,4,5,5,5,3,4,4,2,2,1];
 h.forEach((k,j)=>{rect(j*7,-k*7,7.2,k*7,'#ffffe8');rect(j*7,-5,7.2,6,'#e6e5da')})
}))}
function gameBase(i,dx){
 const p=pal[i];c.drawImage(layer('px'+i,470,700,()=>{c.translate(40,0);pixelSky(i)},1),-40+dx*20,0,470,700);
 const x=309+dx*25,y=252;
 glow(x,y,79,'#fff5c978');for(let k=-7;k<=7;k++){let ww=Math.round(sqrt(57-k*k))*5;rect(x-ww,y+k*5,ww*2,5,'#fff6c9')}
 for(let j=0;j<8;j++){let a=mod(j*137+t*5+dx*59,601)-136;pixelCloud(a,[109,240,326,282,176,87,136,315][j],.77+(j%4)*.32,j%2?.62:.33)}
 for(let j=0;j<17;j++)opacity(.6+.36*sin(j+t*2),()=>{let x=(j*73)%369+11,y=115+(j*421)%231;rect(x,y,3,9,'#fffde1');rect(x-3,y+3,9,3,'#fffde1')})
 rect(0,0,390,339,gradient(0,0,0,339,'#15364b94','#14314178','#19354a00'));

 rect(0,459,390,241,gradient(0,459,0,684,'#14273300','#122536ae','#102438f4'))
}
function power(time){let x=mod(time*1.08,2);return x<=1?x:2-x}
function goal(i){return (gx[i]-home-66)/242}

function cover(q){
 const i=0;
 rect(-390,-400,1250,1600,bg);
 let full=['cinema','mist','isles','runner','zoom'].includes(theme);
 if(full){
  if(theme==='cinema'||theme==='mist'){
   let z=theme==='cinema'?1+.67*(1-arc(.03,.8,q)):1.04;
   save(()=>{c.translate(195,350);c.scale(z,z);picture(0,-213,-348,426,705,theme==='mist'?1:0)});
   if(theme==='mist'){let a=1-arc(.05,.8,q);
     save(()=>{c.beginPath();c.rect(-180,-210,790,1180);c.arc(195+104*sin(q*11),343+48*sin(q*15),672*(1-a),0,TAU);c.clip('evenodd');rect(-170,-10,760,790,'#c8dce6f9');dust(.16);yearTopCaption()});
     let r=rnd(32);for(let j=0;j<180;j++){let x=r()*395,y=mod(705*r()+t*r()**9*11,705),z=.7+3.3*r()**4;
     opacity(min(1,abs(195-x)/182+a),()=>{oval(x,y,z,z*1.36,'#20516749');oval(x-z*.2,y-z*.6,z*.65,z*.48,'#ffffffab')})}}
   rect(-178,-160,730,357,gradient(0,30,0,188,bg,bg+'00'));
   rect(-170,319,730,720,gradient(0,325,0,665,bg+'00',bg+'bf',bg));
   if(theme==='cinema'){let a=347*(1-arc(0,.38,q));rect(-180,0,760,a,bg);rect(-180,730-a,760,a+150,bg);
     let x=570-1030*arc(.16,.61,q);
     if(q<.61)for(let j=0;j<2;j++){let xx=x+j*245;rect(xx-9,0,22,800,'#0e1a25');rect(xx+13,0,3,800,'#ffcaa3a0');polygon([[xx+30,0],[xx+94,0],[xx-89,760],[xx-143,760]],'#ffffff19')}
    }
  }else{
   move(195,303,0,1,()=>stage(i,q,'cover'));
  }
 }else{
   if(['prints','letter','scroll','passport'].includes(theme))paper(.045);
   const f=arc(0,.44,q),left=1-f;
   const pose={
    prints:[-330*left,-140*left,-.47*left,1+.2*left],
    letter:[0,300*left,.12*left,1],
    passport:[0,0,-.22*left,1+.4*left],
    choice:[0,34*left,0,1],
    vinyl:[-225*left,0,0,1],
    box:[0,-300*left-33*Math.abs(sin(f*PI*2))*left,.15*sin(PI*4*f)*left,1],
    scroll:[0,0,0,1],
    diorama:[0,28*left,0,.47+.53*f],
    museum:[0,0,0,1+.63*(1-arc(.02,.84,q))]
   }[theme];
   move(195+pose[0],303+pose[1],pose[2],pose[3],()=>stage(i,q,'cover'));
   if(theme==='museum'){
    const u=arc(.1,.73,q);
    opacity(1-u,()=>{rect(-210,-250,850,1400,bg);glow(195,166,42+92*u,'#ffd385b9')})
   }
   if(theme==='passport')opacity(1-arc(.29,.64,q),()=>{let v=arc(.09,.47,q);move(261,-92+357*v,.23,1,()=>{round(-45,-16,90,32,6,'#8e5031');round(-17,-67,34,59,9,'#513729');dot(0,-66,28,'#733c27')})})
   if(theme==='vinyl')for(let j=0;j<23;j++){let h=2+8*(.5+.5*sin(t*5+j*1.1));opacity(arc(.33,.65,q),()=>line(118+j*7,462-h,118+j*7,462+h,accent,2))}
   if(theme==='letter')opacity(arc(.43,.76,q),()=>{let u=arc(.44,.8,q);curve([58,465],[139,450],[207,478],[58+264*u,463],accent,1.1)})

 }
 let show=arc(.05,.28,q);
 if(theme==='museum'||theme==='cinema'){show=arc(.32,.61,q)}
 if(theme==='scroll'){
  let title=Array.from(cfg.title.join('')),w=min(48,312/title.length);
  title.forEach((v,j)=>opacity(arc(.36+.42*j/title.length,.54+.42*j/title.length,q),()=>text(v,195+(j-(title.length-1)/2)*w,521,w*.94,ink,'center',700,serif,w)));
 }else if(theme==='runner'||theme==='isles'){
  let f=arc(.32,.79,q);
  clip(24,481,343*f,86,()=>text(cfg.title.join(''),195,521,50,ink,'center',900,sans,321));
  if(f<1)rect(24+343*f,496,6,49,accent);
 }else if(theme==='cinema'||theme==='museum'||theme==='mist'){
  let f=arc(theme==='mist'?.38:.53,.89,q);
  opacity(f,()=>move(195,520,0,1.32-.32*f,()=>text(cfg.title.join(''),0,0,49,ink,'center',600,serif,318)))
 }else if(theme==='box'||theme==='passport'){
  let f=arc(theme==='box'?.48:.41,.79,q);
  opacity(f*3,()=>move(195,522,-.08*(1-f),1+(1-f)*.42*cos(PI*2*f),()=>text(cfg.title.join(''),0,0,50,ink,'center',800,face,320)))
 }else if(theme==='letter'||theme==='prints'){
  let f=arc(.4,.89,q);
  clip(24,480,345*f,90,()=>text(cfg.title.join(''),195,521,47,ink,'center',600,face,317))
 }else maskLetters(cfg.title.join(''),195,522,51,331,arc(theme==='vinyl'?.32:.47,.91,q),theme==='choice'?1:0,ink,face,700);
 opacity(.95*show,()=>{text(cfg.year,195,112,17,ink,'center',600,mono,115);line(65,112,121,112,ink,.7);line(269,112,325,112,ink,.7)});
 if(theme!=='mist')opacity(1-arc(.02,.25,q),()=>text(cfg.year,195,104,25,ink,'center',700,mono,190));

 opacity(arc(.72,.98,q),()=>text(cfg.intro,195,590,16,ink,'center',500,face,326));

 function yearTopCaption(){text(cfg.brand,195,380,28,'#193e4d','center',600,serif,310)}
}
function art(x,y,s){
 let small=s<.3;
 move(x,y,0,small?.222:theme==='isles'?.557:.695,()=>stage(0,1,'poster'))
}
function layout(p){
 return p.items?{x:195,y:160,s:.55}:{x:195,y:247,s:.926}
}
function mistLayer(){
 if(!mistCanvas){mistCanvas=create(390,760);let m=mistCanvas.getContext('2d'),r=rnd(15);
  m.fillStyle='#dcebf3ed';m.fillRect(0,0,390,760);
  for(let i=0;i<370;i++){let x=r()*390,y=r()*760,z=r()**3*4+.3;m.fillStyle='#416f802a';m.beginPath();m.ellipse(x,y,z,z*1.23,0,0,TAU);m.fill();m.fillStyle='#ffffffa1';m.fillRect(x-.3*z,y+.6*z,.8*z,.57*z)}
 }
 let a=(!auto&&revealed<0)?1:1-arc(0,.65,t-revealed);
 opacity(a,()=>{
  c.drawImage(mistCanvas,0,0,390,760);
  text(cfg.pages[index-1].label,195,140,27,'#223d50','center',700,serif,306);
  if(!scrub&&erased.size<10){let x=195+75*sin(2*t),y=363+24*sin(4*t);dot(x,y,26,'#fffc');dot(x,y,12,'#99b4bd')}
  round(48,563,294,71,15,'#203e53e8');
  text('擦开雾气，找回这段记忆',195,591,15,'#fff','center',600,sans);
  round(80,611,230,4,2,'#ffffff60');round(80,611,max(5,230*clamp(erased.size/189)),4,2,'#ffda98')
 })
}
function insidePage(p,el){
 const info=layout(p),i=relative(),thumb=imgFor(p),withArt=['cinema','mist'].includes(theme),list=!!p.items;
 let cap=1,hitText=prompts[theme],sec=el;
 if(theme==='box'&&!open){cap=0;hitText='点一下礼盒，看看里面是什么'}
 if(theme==='letter'&&!open){cap=0;hitText='向上拉开信封，也可以轻点拆信'}
 if(theme==='museum'&&!open){cap=0;hitText='点一下展品，打开聚光灯'}
 if(theme==='mist'&&revealed>=0)hitText='轻触继续';
 if(theme==='passport'&&stamp)hitText='已盖章 · 点一下进入下一站';
 if(theme==='prints'&&open)hitText='再点看正面 · 向左拖换页';
 if(theme==='choice'&&paths().length===1)hitText=paths()[0]===last?(cfg.poster===false?'点卡片重看':'点卡片收藏海报'):'点卡片查看剩余章节';
 if(open&&['box','letter','museum'].includes(theme)){sec=low?4:max(0,t-pre);hitText=theme==='museum'?'再点展品，看下一件':'再点一下，进入下一页'}
 if(withArt){
  picture(i,-12,0,414,704,seq());
  rect(-90,-98,590,282,gradient(0,17,0,157,bg,bg+'00'));
  rect(-90,list?135:290,580,630,gradient(0,list?135:298,0,list?367:579,bg+'00',bg+'d7',bg));
 }else{
  if(['prints','letter','scroll','passport'].includes(theme))paper(.04);
  let f=ease(el/.9);
  if(!cap&&!list)info.y+=43;

  move(info.x,info.y+18*(1-f),0,info.s*(.92+.08*f),()=>{
    if(thumb&&!['prints','museum','zoom','box','letter'].includes(theme)&&['photo','moment'].includes(p.type)){
      clip(-150,-110,300,220,()=>crop(thumb,-150,-110,300,220));
    }else stage(i,f,'page')
  });
 }
 const center=['prints','box','letter','museum','vinyl','choice','scroll','passport'].includes(theme);
 let x=center?195:36,align=center?'center':'left',hy=list?260:433,ny=list?311:508;
 if(!cap){text(p.label,195,list?322:514,25,ink,'center',650,face,297);text(hitText,195,list?395:579,15,accent,'center',600,sans,320)}
 else{
  opacity(ease(sec/.68),()=>text(p.type==='moment'?p.label:p.heading,x,hy+10*(1-ease(sec/.52)),list?19:22,ink,align,600,face,314));
  number(p,x,ny,list?52:78,312,sec-.14,align);
  if(list){let span=sec-.32;
   if(p.type==='bars')barView(p,span);
   if(p.type==='timeline')timelineView(p,span);
   if(p.type==='collection')collectionView(p,span);
  }
  let sentence=(focused&&p.notes?.[selected])||p.text;
  opacity(ease((sec-.38)/.68),()=>note(sentence,585,x,align,311,16));
  if(list&&p.notes)hitText=focused?'再点一次收起故事':hitText+' · 点明细读故事';
  opacity(.91,()=>text(hitText,195,661,14,accent,'center',600,sans,339))
 }
 if(theme==='mist'&&!ready)mistLayer()
}
function clearMode(next){
 if(theme==='choice'){
  if(next===0){history=[];memo.clear()}
  else if(next<=n){
   if(history.at(-2)===next)history.pop();
   else if(history.at(-1)!==next)history.push(next);
   memo=new Set(history)
  }
 }
 if(next===0)won.clear();
 action=null;dragging=false;open=false;dist=0;started=t;scrub=null;mistCanvas=null;erased.clear();revealed=-1;ready=false;stamp=false;spots=[];pre=t
}
function nextPage(){return theme==='choice'&&index>0&&index<=n?paths()[0]:index+1}
function prevPage(){return theme==='choice'?(index===last?history.at(-1)||n:history.at(-2)||0):index-1}
function point(e){
 let b=root.getBoundingClientRect();return {x:(e.clientX-b.left-anchorX)/scale,y:(e.clientY-b.top-anchorY)/scale}
}
function rub(pt){
 if(!mistCanvas||revealed>=0)return;
 let prev=scrub.last,b=mistCanvas.getContext('2d'),steps=1+Math.ceil(Math.hypot(pt.x-prev.x,pt.y-prev.y)/13);
 b.lineCap='round';b.globalCompositeOperation='destination-out';
 for(let i=0;i<3;i++){b.strokeStyle=i===2?'#fff':'#ffffff6a';b.lineWidth=99-15*i;b.beginPath();b.moveTo(prev.x,prev.y);b.lineTo(pt.x+.1,pt.y+.1);b.stroke()}
 for(let q=0;q<=steps;q++){
  let x=Math.floor(mix(prev.x,pt.x,q/steps)/15),y=Math.floor(mix(prev.y,pt.y,q/steps)/15);
  for(let j=-2;j<3;j++)for(let k=-2;k<3;k++)if(x+j>=0&&x+j<26&&y+k>=2&&y+k<=47)erased.add((y+k)*26+x+j)
 }
 if(erased.size>=189){revealed=t;if(low)ready=true}
}
function begin(e){
 if(index<1||index>n)return false;
 const p=cfg.pages[index-1],a=point(e),frame=layout(p);
 if(action)return true;
 const needs=(!open&&['letter','box','museum'].includes(theme))||theme==='mist'&&!ready;
 if(!needs&&theme!=='cinema'&&abs(a.y-frame.y)>frame.s*156)return false;
 if(theme==='cinema'||theme==='mist'&&ready)return false;
 if(auto){auto=false;controls()}
 dragging=true;started=t;clock=0;dirty=true;
 scrub={id:e.pointerId,x:a.x,y:a.y,last:a,old:dist,angle:Math.atan2(a.y-frame.y,a.x-frame.x+34*frame.s)};
 if(theme==='mist')rub(a);return true
}
function drift(e){
 if(!scrub||e.pointerId!==scrub.id||action)return;
 let a=point(e),dx=a.x-scrub.x,dy=a.y-scrub.y,L=layout(cfg.pages[index-1]);
 if(theme==='mist')rub(a);
 if(theme==='prints')dist=dx;
 if(theme==='diorama')dial+=(a.x-scrub.last.x)*.016;
 if(theme==='scroll')dist=min(0,dx);
 if(theme==='letter')dist=max(0,-dy);
 if(theme==='vinyl'){
  let angle=Math.atan2(a.y-L.y,a.x-L.x+34*L.s);
  dist+=(mod(angle-scrub.angle+PI,TAU)-PI)/TAU;scrub.angle=angle
 }
 scrub.last=a;dirty=true
}
function resetTouch(){scrub=null;dragging=false;if(!action&&theme!=='runner')dist=0;dirty=true}
function launch(kind,len,more={}){
 action={kind,start:t,len:low?.02:len,...more};dirty=true;clock=0;dragging=false;scrub=null
}
function end(e){
 if(!scrub||e.pointerId!==scrub.id)return;
 drift(e);
 let frame=layout(cfg.pages[index-1]),pt=point(e),u=(pt.x-frame.x)/frame.s,vv=(pt.y-frame.y)/frame.s;
 let dx=pt.x-scrub.x,dy=pt.y-scrub.y,small=max(abs(dx),abs(dy))<12;
 scrub=null;dragging=false;dirty=true;
 if(theme==='isles'){let good=abs(power(t-started)-goal(seq()))<.12;launch('jump',1.25,{good});return}
 if(theme==='mist')return;
 if(theme==='runner'||theme==='zoom'){if(theme==='zoom')dist=0;return}
 if(theme==='diorama'){
  if(small){let near=spots.map(([x,y,id,h])=>[Math.hypot(u-x,vv-min(max(vv,y),y+h)),id]).sort((a,b)=>a[0]-b[0])[0];if(near&&near[0]<42)go(near[1])}
  return
 }
 if(theme==='choice'){let p=paths();go(p[1]&&u>0?p[1]:p[0]);return}
 if(theme==='prints'){
  if(dx<-63)launch('swap',.38);else if(dx>63&&index>1)go(index-1);else if(small)launch('flip',.48);else launch('snap',.32,{v:dist});
  return
 }
 if(theme==='box'||theme==='letter'||theme==='museum'){
  dist=0;
  if(open)go(index+1);else if(small||theme!=='letter'||dy<-28)launch(theme==='box'?'open':'unseal',theme==='museum'?.27:.61);
  return
 }
 if(theme==='vinyl'){if(abs(dist)>.48||small)launch('spin',.52,{v:dist});else dist=0;return}
 if(theme==='scroll'){if(dx<-56)launch('unroll',.44,{v:dist});else if(dx>56)go(index-1);else dist=0;return}
 if(theme==='passport'){if(stamp)go(index+1);else launch('stamp',.46);return}
}
function tick(dt){
 if(!index||index===last||cfg.pages[index-1].type==='months')return false;
 if(!ready&&theme==='mist'&&(auto&&phase>.72||revealed>=0&&t-revealed>.64)){ready=true;dirty=true}
 if(auto&&!open&&['box','museum','letter'].includes(theme)&&phase>.54&&!action)launch(theme==='box'?'open':'unseal',.54);
 if(auto&&theme==='passport'&&!stamp&&phase>.82&&!action)launch('stamp',.44);
 if(theme==='runner'&&(dragging||auto)){
  dist=clamp(dist+dt/(auto?duration():1.68));if(dist>=1){go(index+1);return true}
 }
 if(theme==='zoom'&&dragging){dist=clamp((t-started)/1.12);if(dist>=1){go(index+1);return true}}
 if(theme==='passport'&&dragging&&!stamp&&t-started>.53)launch('stamp',.46);
 if(!action)return false;
 let a=action,r=clamp((t-a.start)/a.len);dirty=true;
 if(a.kind==='snap')dist=a.v*cos(r*6)*pow(1-r,3);
 if(a.kind==='spin')dist=a.v+ease(r);
 if(a.kind==='unroll')dist=mix(a.v,-349,smooth(r));
 if(r<1)return false;
 action=null;dist=0;
 if(a.kind==='jump'||a.kind==='swap'||a.kind==='spin'||a.kind==='unroll'){
  if(a.good)won.add(index);go(index+1);return true
 }
 if(a.kind==='open'||a.kind==='unseal'){open=true;pre=t}
 if(a.kind==='stamp')stamp=true;
 if(a.kind==='flip')open=!open;
 return false
}
function transitionFX(old,q){
 let v=smooth(q),z=sin(PI*q);
 save(()=>{c.scale(cv.width/390,cv.height/760);
 const drawOld=()=>c.drawImage(old,0,0,390,760);
 let j=max(0,from-1)%4;
 if(theme==='cinema'){
  if(j===0){
   let x=270-75*v,y=226+154*v;
   save(()=>{c.beginPath();c.rect(-700,-700,2000,2000);c.arc(x,y,697*v,0,TAU);c.clip('evenodd');c.translate(x,y);c.scale(1+v*1.8,1+v*1.8);c.translate(-270,-226);drawOld()});
   opacity(.42*z,()=>glow(x,y,290+410*v,'#ffeaa6'))
  }else if(j===1){
   let x=410-1140*v;
   clip(-700,0,max(.1,x+712),760,drawOld);
   move(x,-20,-.03,1,()=>{
    rect(0,-12,695,835,'#132e37');rect(0,115,695,467,'#29525c');rect(0,582,695,50,'#d36b39');
    for(let b=0;b<4;b++){let a=b*170+17;round(a,153,151,361,14,'#051621');
     clip(a+5,160,141,345,()=>{c.translate(-x,0);picture(relative(),0,0,390,740,seq());c.translate(x,0);polygon([[a,460],[a+92,158],[a+149,158],[a+44,460]],'#ffffff34')});
     line(a,290,a+151,290,'#19353c',8)}
   })
  }else if(j===2){
   opacity(1-arc(.29,.65,q),drawOld);
   let x=290-214*v,y=250-62*v;glow(x,y,750*z,'#ffd493fa');opacity(.65*z**4,()=>rect(0,0,390,760,'#ffd18e'))
  }else{
   c.translate(0,770*v);drawOld();c.translate(0,-770*v);
   for(let k=0;k<24;k++)lantern(mod(k*92+66,485)-49,mod(179*k+900-818*v,990)-126,(.18+.14*(k%5))*z)
  }
  rect(0,0,390,45*z,'#080d14');rect(0,760-45*z,390,45*z,'#080d14')
 }else if(theme==='zoom'||theme==='museum'){
  move(195,278,0,1+v*3,()=>opacity(1-v,()=>c.drawImage(old,-195,-278,390,760)))
 }else if(theme==='vinyl'){
  move(195,377,dir*PI*1.3*v,max(.01,1-v),()=>opacity(1-v,()=>c.drawImage(old,-195,-377,390,760)))
 }else if(theme==='letter'||theme==='box'||theme==='mist'){
   c.translate(0,-dir*770*v);opacity(1-v,drawOld)
 }else{
   c.translate(-dir*403*v,0);opacity(1-v*v,drawOld)
 }
 })
}
function augment(out){
 if(theme==='isles'){let nPublic=cfg.pages.filter((p,i)=>p.share!==false&&won.has(i+1)).length;text('收集星晶 × '+nPublic,195,328,13,accent,'center',600,sans)}
}
return {paths,get position(){return history.length},cover,inside:insidePage,art,reset:clearMode,begin,drift,end,cancel:resetTouch,tick,transitionFX,prevPage,nextPage,augment,
 get busy(){return !!(action||dragging||revealed>=0&&!ready)},get hold(){return !!scrub},get hint(){return prompts[theme]}}
}

const extra=['isles','cinema','prints','mist','diorama','zoom','choice','runner','museum','box','vinyl','scroll','passport','letter'].includes(theme)?createExperience():null;
if(!root)return {thumb,poster,shot,lengthSec};
const $=sel=>root.querySelector(sel),cv=$('canvas'),ctx=cv.getContext('2d',{alpha:false}),track=$('.ys-track'),btn=$('.ys-play'),modal=$('.ys-dialog'),picks=Array.from(root.querySelectorAll('.ys-choices button'));
let introStop=false,allowMotion=!still;
let pos=[330,330],fly=[330,330], alive=true, frame, initial=true, w=0,h=0,scale=1,anchorX=0,anchorY=0;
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
 btn.hidden=end;btn.textContent=auto?'Ⅱ  暂停':'▷  自动';btn.setAttribute('aria-label',auto?'暂停自动播放':'自动播放');btn.setAttribute('aria-pressed',auto);
 $('.ys-brand b').textContent=(cfg.example?'示例 · ':'')+cfg.brand;
 $('.ys-cover').hidden=index!==0;$('.ys-foot').hidden=index===0;$('.ys-final').hidden=!end;
 $('.ys-foot').style.bottom=end?'auto':'';$('.ys-foot').style.top=end?'calc(var(--top) + 8px)':'';$('.ys-foot').style.left=end?'auto':'';
 if(finished()){auto=false;btn.hidden=true}
 $('.ys-next').hidden=end;$('.ys-foot span').hidden=end;$('.ys-foot span').textContent=pad(theme==='choice'?extra.position:index)+' / '+pad(last-1);$('.ys-next').textContent=finished()?'重看':(extra?extra.nextPage()===last:index===last-1)?'看海报':'下一页';
 picks.forEach((b,i)=>b.setAttribute('aria-pressed',i===choice));
 const shared=cfg.pages.filter(p=>p.share!==false);
 picks[1].textContent=!shared.length?'题签版':shared.every(p=>p.type==='moment')?'摘录版':'数据版';
 let p=cfg.pages[index-1],a=index===0?cfg.title.join('')+'，'+cfg.intro:end?cfg.ending+' '+shared.map(p=>p.label+' '+summary(p)).join('。'):(p.type==='moment'?p.label:p.heading)+' '+summary(p)+'。'+p.text+' '+(p.items||[]).map(i=>Array.isArray(i)?i.join(' '):i).join('，');
 const period=cfg.period.trim().startsWith(cfg.year)?cfg.period:cfg.year+' '+cfg.period;
 const spoken=a.trim(),hint=extra&&p&&p.type!=='months'?extra.hint:'';
 $('.ys-sr').textContent=period+'。'+spoken+(hint?(/[。！？.!?]$/.test(spoken)?'':'。')+hint:'');
 let details=$('.ys-details');details.replaceChildren();
 if(p&&theme==='choice')for(const j of extra.paths()){
   const button=document.createElement('button');button.textContent=j===last?(finished()?'重看':'收藏海报'):cfg.pages[j-1].label;
   button.onclick=()=>go(j===last&&finished()?0:j);details.append(button)
 }
 if(!index&&theme==='trail')for(const [date,event,pg,row] of itinerary()){
   const button=document.createElement('button');button.textContent=date+' '+event;
   button.onclick=()=>{go(pg);if(row>=0)select(row)};details.append(button)
 }
 if(p&&p.type==='months')p.months.forEach((v,j)=>{let b=document.createElement('button');b.textContent=monthName(p,j);b.onclick=()=>select(j);details.append(b)});
 if(p&&p.items)p.items.forEach((k,j)=>{let b=document.createElement('button');b.textContent=Array.isArray(k)?k.join(' '):k;b.onclick=()=>select(j);details.append(b)});
}
function duration(){let p=cfg.pages[index-1];return !p?6:max(5.8,3.6+p.text.length*.066+(p.items||[]).length*.56)}
function go(i,force=false){
 if(i===last&&cfg.poster===false&&theme==='choice'&&finished())i=0;
 if(i<0||i>=total||(!force&&i===index))return;
 if(extra)extra.reset(i);
 transition=null;if(!still&&!initial&&cv.width>0&&i!==last){transition=create(cv.width,cv.height);transition.getContext('2d').drawImage(cv,0,0)}
 if(i===0){introStop=false;t=0;allowMotion=!still}from=index;dir=i>=from?1:-1;fly=pos.slice();index=i;focused=false;selected=0;choice=0;phase=0;clock=0;needPoster=true;dirty=true;hits=[];if(index===last||index===0)auto=false;controls();initial=false;draw()
}
function changeChoice(i){choice=i;needPoster=true;dirty=true;phase=0;controls();draw()}
function select(j){
 focused=j!==selected||!focused;selected=j;clock=0;dirty=true;phase=max(.94,phase);
 const p=cfg.pages[index-1],row=p.items?.[j];
 $('.ys-sr').textContent=p.type==='months'?(focused?monthName(p,j):'合计 '+summary(p)):'已选中 '+(Array.isArray(row)?row.join(' '):row)+'。'+(p.notes?.[j]||'')
}
function draw(){
 if(!w||!h)return;
 let el=!index?(allowMotion?phase:lengthSec):still?5:extra&&theme==='cinema'&&from!==index?max(0,phase-.85):phase,k=still?1:ease(phase/.59),fx=scale*cv.width/w,fy=scale*cv.height/h;
 c=ctx;c.setTransform(1,0,0,1,0,0);rect(0,0,cv.width,cv.height,bg);
 c.save();c.setTransform(fx,0,0,fy,anchorX*cv.width/w,anchorY*cv.height/h);hits=[];
 if(index===last){
  if(needPoster){currentPoster=poster(choice);needPoster=false}
  if(theme==='folio')paper(.045);
  let pw=min(330,(h<530?h-155:h<720?h-215:h*.63)/scale/1.5),ph=pw*1.5,py=(h*(h<720?.44:.456)-anchorY)/scale;
  move(195,py+(1-k)*65,(1-k)*-.13,.82+k*.18,()=>{c.shadowBlur=32;c.shadowColor='#0004';c.shadowOffsetY=8;c.drawImage(currentPoster,-pw/2,-ph/2,pw,ph);c.shadowColor='transparent';border(-pw/2,-ph/2,pw,ph,ink,.8)})
 }else{
  if(index===0){
    coverPage(el);paintClock(el);
   }else inside(cfg.pages[index-1],el);
  if(index===0&&!['album','trail'].includes(theme)&&h>680&&anchorY+650*scale<h-106)opacity(.93*arc(.87,1,el/lengthSec),()=>text(cfg.period,195,theme==='film'?630:647,12,ink,'center',500,mono,316))
 }
 c.restore();
 if(transition&&index&&['form','trail','museum'].includes(theme)){
  let q=phase/({form:.85,trail:.82,museum:1.12}[theme]);if(q<1)bridge(transition,q);else transition=null
 }else if(extra&&transition){let q=phase/(theme==='cinema'?1.45:.62);if(q<1)extra.transitionFX(transition,q);else transition=null}
 else if(transition&&k<1){
  save(()=>{c.scale(cv.width/390,cv.height/760);
   let kind=index?cfg.pages[index-1].type:'cover';
   if(kind==='timeline'){c.translate(0,-dir*k*760);c.rotate(dir*.045*k)}
   else if(kind==='bars'){c.beginPath();for(let j=0;j<9;j++){let ratio=clamp(k*1.35-(dir>0?j:8-j)*.04);c.rect((dir<0?390*ratio:0),j*85,390*(1-ratio),86)}c.clip()}
   else if(kind==='collection'){c.translate(195,380);c.rotate(-dir*k*.13);c.scale(1+k*.58,1+k*.58);c.translate(-195,-380)}
   else if(theme==='reel'){c.translate(390*dir*k,-268*dir*k);c.rotate(-k*.38)}else if(theme==='trail'){c.translate(0,-765*k*dir)}else if(theme==='opal'){c.translate(195,380);c.scale(1+1.4*k,1+1.4*k);c.rotate(k*dir*.44);c.translate(-195,-380)}
   else if(theme==='breeze'){c.translate(0,-k*dir*795);c.rotate(k*.07)}
   else if(theme==='bloom'){c.beginPath();c.arc(195,362,449*(1-k),0,TAU);c.clip()}
   else if(theme==='album'){c.translate(390*dir*k,0);c.rotate(.16*dir*k)}
   else if(theme==='folio'){c.translate(-390*dir*k,0);c.transform(1,0,.19*dir*k,1,0,0)}
   else if(theme==='film'){c.translate(0,-dir*k*780);c.rotate(-.07*k*dir)}
   else if(theme==='rush'){c.translate(-k*dir*515,k*dir*45);c.transform(1,0,.16*k*dir,1,0,0)}
   else if(theme==='echo'){c.translate(195,380);c.rotate(k*dir*.6);c.scale(1-k,1-k);c.translate(-195,-380)}
   else{c.translate(0,dir*k*760);c.scale(1,1-.42*k)}
   c.globalAlpha=1-k**(kind==='photo'?2:3);c.drawImage(transition,0,0,390,760)
  })
 }else transition=null;
 if(!extra&&index!==last&&index!==0&&cfg.pages[index-1].type!=='months'&&!['form','trail'].includes(theme)){
  let target=(index%2?[331,313]:[55,317]);
  let f=ease(el/.86);pos=[fly[0]+(target[0]-fly[0])*f,fly[1]+(target[1]-fly[1])*f-112*sin(PI*f)];
  save(()=>{c.setTransform(fx,0,0,fy,anchorX*cv.width/w,anchorY*cv.height/h);let [xx,yy]=pos;yy+=3*sin(2*t);
    if(theme==='bloom')butterfly(xx,yy,-.21+.3*sin(t*1.8),.74);
    else if(theme==='breeze')glider(xx,yy,.17*sin(t*1.5)-.22,.34);
    else if(theme==='reel'){lightPool(xx,yy,31,'#ffa65d',.32);gleam(xx,yy,9+4*sin(t*3),.95,'#fff0cb')}
    else if(theme==='album')move(xx,yy,.04+sin(t)*.12+f*TAU,1,()=>{rect(-10,-11,20,22,'#fdfcf7');border(-10,-11,20,22,ink,.85);rect(-6.5,-7,13,12,ink);dot(2,-3,2.4,'#ffebcc')});
    else star(xx,yy,11+9*sin(PI*f),accent,theme==='rush'?9:4,.28,t*.55+f*PI*2)})
 }
 const step=theme==='choice'&&index>0&&index!==last?extra.position:index;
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
skip.onclick=()=>{if(!allowMotion||phase>=lengthSec){introReplay();return}phase=t=lengthSec;introStop=false;transition=null;dirty=true;draw()};
freeze.onclick=()=>{introStop=!introStop;prevTime=performance.now();dirty=true;draw()};
function tick(now){
 if(!alive)return;frame=requestAnimationFrame(tick);if(isHidden||suspended||!modal.hidden||hold){prevTime=now;return}
 let dt=(now-prevTime)/1000;
 if(!index&&introStop){prevTime=now;if(dirty)draw();return}
 if(dt<((!index&&phase<lengthSec)||phase<1.5?.016:.033)&&!dirty)return;
 dt=min(.32,max(0,dt));prevTime=now;
 if(!dirty&&index===last&&phase>1)return;if(!still||dirty||auto||extra?.busy||(!index&&allowMotion&&phase<=lengthSec)){t+=still&&index&&!extra?.busy?0:dt;phase+=dt;if(auto)clock+=dt;if(extra?.tick(dt))return;if(auto&&clock>=duration()){go(extra?extra.nextPage():index+1);return}draw()}
}
function toggle(){if(index===last||finished())return;auto=!auto;if(index===0&&auto)go(1);else{controls();dirty=true}}
let down=null,holdTimer,wheelTime=-800;
function touchStart(e){
 if(e.target.closest('button,a,.ys-dialog')||!e.isPrimary)return;down={x:e.clientX,y:e.clientY,id:e.pointerId};root.setPointerCapture(e.pointerId);if(cfg.pages[index-1]?.type!=='months'&&extra?.begin(e)){down.native=true;return}holdTimer=setTimeout(()=>{if(down)hold=true},320)
}
function touchEnd(e){
 if(!down||down.id!==e.pointerId)return;
 if(down.native){down=null;hold=false;extra.end(e);return}
 let dx=e.clientX-down.x,dy=e.clientY-down.y,dist=max(abs(dx),abs(dy)),isHeld=hold;cancel();
 if(dist>33){go((abs(dy)>=abs(dx)?dy:dx)<0?(extra?extra.nextPage():index+1):(extra?extra.prevPage():index-1));return}
 if(isHeld||dist>10)return;
 let b=root.getBoundingClientRect(),x=(e.clientX-b.left-anchorX)/scale,y=(e.clientY-b.top-anchorY)/scale;
 if(!index&&theme==='trail'){let pick=coverHits.find(([u,v])=>abs(x-u)<67&&y>v-29&&y<v+61);if(pick){go(pick[2]);if(pick[3]>=0)select(pick[3]);return}}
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
 if(needPoster)draw();
 let png=currentPoster.toDataURL('image/png'),a=$('.ys-dialog a'),name=cfg.year+'-'+cfg.brand+'.png';a.download=name;a.href=png;$('.ys-dialog img').src=png;modal.hidden=false;$('.ys-dialog button').focus();let share=$('.ys-share');share.hidden=true;
 if(currentPoster.toBlob&&typeof URL!=='undefined'&&URL.createObjectURL)currentPoster.toBlob(b=>{
  if(!b||modal.hidden||a.href!==png)return;
  a.href=URL.createObjectURL(b);
  if(navigator.canShare&&navigator.share&&typeof File!=='undefined'){
   const files=[new File([b],name,{type:'image/png'})];
   if(navigator.canShare({files})){share.hidden=false;share.onclick=()=>navigator.share({files}).catch(()=>{})}
  }
 },'image/png')
}
function closePoster(){let file=$('.ys-dialog a').href;if(file&&file.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(file),30000);modal.hidden=true;$('.ys-final .ys-main').focus()}
btn.onclick=toggle;$('.ys-prev').onclick=()=>go(extra?extra.prevPage():index-1);$('.ys-next').onclick=()=>go(finished()?0:extra?extra.nextPage():index+1);$('.ys-cover button').onclick=()=>go(1);$('.ys-final .ys-main').onclick=savePoster;$('.ys-replay').onclick=()=>go(0);picks.forEach((b,j)=>b.onclick=()=>changeChoice(j));$('.ys-dialog button').onclick=closePoster;
root.addEventListener('pointermove',e=>{if(down?.native&&e.pointerId===down.id)extra.drift(e)});
root.addEventListener('pointerdown',touchStart);root.addEventListener('pointerup',touchEnd);root.addEventListener('pointercancel',cancel);root.addEventListener('wheel',onWheel,{passive:false});
document.addEventListener('keydown',onKey);document.addEventListener('visibilitychange',()=>{isHidden=document.hidden;prevTime=performance.now();cancel()});
const ro=new ResizeObserver(resize);ro.observe(root);resize();go(0,true);prevTime=performance.now();frame=requestAnimationFrame(tick);
return {go,introReplay,lengthSec,pause(v){suspended=v;prevTime=performance.now()},poster,get page(){return index},get playing(){return auto},get length(){return total},stop(){alive=false;cancelAnimationFrame(frame);ro.disconnect()}};
}
