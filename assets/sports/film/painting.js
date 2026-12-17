const {cos,sin,PI,abs,min,max,round,floor,pow,sqrt,exp}=Math,TWO=PI*2;
const $=s=>document.querySelector(s),stage=$('#stage'),canvas=$('canvas');
const W=390,X=195,white='#ffffff',gold='#ffe6a7',dark='#171522';
const sans='Arial,"PingFang SC","Microsoft YaHei",sans-serif',serif='Serif,"Songti SC",SimSun,serif',brush='Brush,KaiTi,serif';
let H=844,pixel=2,ctx=canvas.getContext('2d',{alpha:false}),img={},covers={},photos={},grain;
const sat=x=>max(0,min(1,x)),lerp=(a,b,p)=>a+(b-a)*p,fract=a=>a-floor(a),rnd=i=>fract(sin(i*14.7231+47.17)*43813.842),mod=(i,n)=>(i%n+n)%n;
function smooth(a,b,x){let p=sat((x-a)/(b-a));return p*p*(3-2*p)}
const out=p=>1-(1-sat(p))**3;
function group(f){ctx.save();f();ctx.restore()}
function opacity(a,f){if(a>.001)group(()=>{ctx.globalAlpha*=sat(a);f()})}
function place(x,y,angle,sx,sy,f){group(()=>{ctx.translate(x,y);ctx.rotate(angle);ctx.scale(sx,sy);f()})}
function line(x,y,a,b,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function box(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);ctx.fill()}
function dot(x,y,r,color,ry=r){if(r<=0||ry<=0)return;ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,r,ry,0,0,TWO);ctx.fill()}
function polygon(points,col){ctx.fillStyle=col;ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);ctx.closePath();ctx.fill()}
function gradient(y0,y1,cols,x=0,x2=0){
 const g=ctx.createLinearGradient(x,y0,x2,y1);
 cols.forEach((v,i)=>Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(cols.length-1),v));return g
}
const sky=(cols,a=0,b=H)=>rect(0,a,W,b-a,gradient(a,b,cols));
function halo(x,y,r,col,ry=r,end='transparent'){
 if(ry<.02||r<.02)return;
 if(end==='transparent'&&col[0]==='#')end=col.length<6?col.slice(0,4)+'0':col.slice(0,7)+'00';
 place(x,y,0,1,ry/r,()=>{const g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(1,end);rect(-r,-r,2*r,2*r,g)})
}
function txt(str,x,y,s=16,col=white,weight=600,align='center',face=sans,limit=W-36){
 if(str==null||str==='')return;
 ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=col;ctx.font=weight+' '+s+'px '+face;
 ctx.fillText(String(str),x,y,limit)
}
function rich(words,x,y,size,align='center',maxW=345){
 let w=0;const parts=words.map(elt=>{
  const [text,col=white,s=size,weight=700,font=sans]=Array.isArray(elt)?elt:[elt];
  ctx.font=weight+' '+s+'px '+font;const width=ctx.measureText(text).width;w+=width;return [text,col,s,weight,font,width]
 });
 const k=min(1,maxW/w);
 place(x,y,0,k,k,()=>{let off=align==='center'?-w/2:align==='left'?0:-w;
  for(const [text,col,s,weight,font,width] of parts){txt(text,off,0,s,col,weight,'left',font,w+3);off+=width}
 })
}
function rise(t,delay,f,duration=.72){
 const p=out((t-delay)/duration);opacity(p,()=>{ctx.translate(0,(1-p)*23);f()})
}
function makeBuffer(w,h){const b=document.createElement('canvas');b.width=round(w);b.height=round(h);return b}
function paintOn(buffer,dpr,fn){
 const old=ctx;ctx=buffer.getContext('2d');ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);
 try{fn()}finally{ctx.restore();ctx=old}
}
function art(id,x,y,w,h=w,lettered=false){
 const p=(lettered?covers:photos)[id];const side=p.width;
 if(h<w)ctx.drawImage(p,0,side*(1-h/w)*.5,side,side*h/w,x,y,w,h);
 else ctx.drawImage(p,side*(1-w/h)*.5,0,side*w/h,side,x,y,w,h)
}
function sleeve(id,x,y,s,edge=false){
 if(edge){rect(x-1.6,y-1.6,s+3.2,s+3.2,'#ffffffbe');rect(x-5,y,s*.021,s,'#31253d')}
 art(id,x,y,s,s,true);
 if(edge){rect(x,y,s*.026,s,'#03041b66');rect(x+s*.025,y,s*.009,s,'#ffffff8c');rect(x,y,s,s,gradient(y,y+s,['#fff1','#fff0','#fff1','#fff0'],x,x+s*.74))}
}
async function loadAssets(){
 Object.assign(img,illustrations());
 await Promise.all(Object.entries(SRC).map(async ([key,url])=>{const im=new Image();im.src=url;await im.decode();img[key]=im}));
 await Promise.all([document.fonts.load('700 34px Digits'),document.fonts.load('400 35px Brush'),document.fonts.load('400 33px Serif')]);
 const labels={0:'握紧',1:'力量',2:'冲线',3:'专注',6:'主场',18:'出发',19:'晨光'};
 const venues={6:[img.venue1,.71],18:[img.venue2,.48],19:[img.venue3,.28]};
 for(const i of Object.keys(labels).map(Number)){
  const venue=venues[i],src=venue?venue[0]:img.equipment;
  const a=src.width/2,d=venue?src.height:floor(a)-10,b=makeBuffer(d,d),photo=makeBuffer(d,d);
  const sx=venue?(src.width-d)*venue[1]:round(i%2*a)+5,sy=venue?0:round(floor(i/2)*a)+5;
  paintOn(photo,1,()=>ctx.drawImage(src,sx,sy,d,d,0,0,d,d));
  photos[i]=photo;
  paintOn(b,d/240,()=>{
   ctx.drawImage(photo,0,0,240,240);
   rect(0,145,240,95,gradient(145,240,['#0000','#0708204a','#02061199']));
   ctx.shadowColor='#150f2fbb';ctx.shadowBlur=4;
   txt(labels[i],225,197,30,'#fffdf6',400,'right',brush);
   txt('TRAINING   /   '+fmt(Object.keys(labels).indexOf(String(i))+1),224,222,7.8,white,700,'right');
   rect(11,12,38,12,'#17142261');txt('2026',30,18.5,8,'#fff',700);
  });covers[i]=b;
 }
 const g=makeBuffer(173,179),c=g.getContext('2d'),noise=c.createImageData(g.width,g.height);
 for(let i=0;i<noise.data.length;i+=4){const val=rnd(i+1)*255;noise.data.set([val,val,val,255],i)}
 c.putImageData(noise,0,0);grain=ctx.createPattern(g,'repeat');
}
function dust(t,count=60,col='#fff',top=0,bottom=H){
 for(let i=0;i<count;i++){
  const x=rnd(i)*W,y=top+fract(rnd(i+23)-t*(.007+.022*rnd(i+1)))*(bottom-top);
  opacity(.44+.36*sin(t*1.7+i*34),()=>dot(x+6*sin(i+t*.85),y,.4+rnd(i*3)*1.15,col))
 }
}
function sparkle(x,y,r,col=white){
 halo(x,y,r*2,col+'66');polygon([[x,y-r],[x+r*.12,y-r*.15],[x+r*.7,y],[x+r*.12,y+r*.15],[x,y+r],[x-r*.12,y+r*.15],[x-r*.7,y],[x-r*.12,y-r*.15]],col)
}
function burst(x,y,age,r,hue,count=52,gravity=32,daylight=false){
 if(age<-.6||age>2.15)return;
 group(()=>{
  ctx.globalCompositeOperation=daylight?'source-over':'lighter';
  if(age<0){
   const u=-age/.6,Y=y+u*u*H*.72;
   line(x+u*52,Y,x+u*52+9,Y+74,gradient(Y,Y+74,['#fff','#f4eeaf00']),1.5);halo(x+u*52,Y,11,'#ffe6af');return
  }
  const power=(1-smooth(.37,2.1,age));
  halo(x,y,38+r*.9,hue+'36');
  halo(x,y,72*exp(-age*2.8),'#ffffd9');
  for(let i=0;i<count;i++){
   const a=TWO*(i+rnd(i))/count,k=.38+.68*rnd(i*133),u=r*k*1.04;
   const dx=cos(a)*u,dy=sin(a)*u,ph=1-exp(-age*1.9),tail=1-exp(-max(0,age-.35-.16*rnd(i))*1.85);
   const bx=x+ph*dx,by=y+ph*dy+age*age*gravity;
   const a1=x+tail*dx,b1=y+tail*dy+(age-.24)**2*gravity;
   ctx.globalAlpha=power*(.4+.55*rnd(i));
   ctx.globalAlpha*=.25;line(a1,b1,bx,by,hue,4);ctx.globalAlpha*=3;
   line(a1,b1,bx,by,hue,1.35);
   line(lerp(a1,bx,.53),lerp(b1,by,.53),bx,by,white,.78);dot(bx,by,rnd(i)*1.5+.25,white);
   for(let j=0;j<4;j++){
    const u=rnd(i*328+j);
    dot(lerp(a1,bx,u)+3*cos(i*7+j),lerp(b1,by,u)+4*sin(i+j),rnd(i*j+5)+.28,hue)
   }
  }
 })
}
function mist(t,x,y,size,c){
 for(let i=0;i<8;i++)halo(x+(rnd(i)*2-1)*size+7*sin(t*.72+i),y+(rnd(i+1)-.5)*size*.94,size*(.4+.42*rnd(i+12)),c,size*.28)
}
function circleArt(id,x,y,r){
 group(()=>{ctx.beginPath();ctx.arc(x,y,r,0,TWO);ctx.clip();art(id,x-r,y-r,r*2)})
}
