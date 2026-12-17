import {FontLoader} from 'three/addons/loaders/FontLoader.js';
import typeface from 'three/examples/fonts/helvetiker_bold.typeface.json';
const font=new FontLoader().parse(typeface);
function letter(p,ch,x,y,z,h,c){
 let geo=new T.ExtrudeGeometry(font.generateShapes(ch,h),{depth:.046,bevelEnabled:true,bevelSize:.005,bevelThickness:.005,bevelSegments:2,curveSegments:5});
 geo.center();return obj(p,geo,c,x,y,z)
}
let seed=3195;
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const rad=2.73;
// The deposited plates form the core. Only the clear protective sleeve remains here.
cyl(plinth,0,-.303,0,rad,.437,glass);
for(let h of [-.579,-.55,-.11,-.059]){
 ring(plinth,0,h,0,rad-.064,.045,h===-.55||h===-.11?led:trim);
}
cyl(plinth,0,-.597,0,2.62,.074,trim);
cyl(plinth,0,-.049,0,2.68,.084,floor);
ring(plinth,0,-.009,0,2.54,.017,led);
ring(plinth,0,-.01,0,2.48,.012,chrome);
for(let j=0;j<120;j++){
 const a=j/120*TAU;
 const rr=2.656;
 if(j%2===0)cyl(plinth,(rr+.041)*sin(a),-.321,(rr+.041)*cos(a),.009,.36,glass)
}
for(const s of [-1,1]){
 let g=group(plinth,s*1.91,-.316,1.93);g.rotation.y=s*.775;
 box(g,0,0,-.025,.714,.216,.099,trim,.073);box(g,0,0,.019,.564,.116,.047,metalBand,.023);box(g,0,0,.039,.51,.039,.024,led,.01)
}
const nameplate=group(plinth,0,-.318,2.722);
box(nameplate,0,0,0,1.29,.415,.11,chrome,.055);box(nameplate,0,0,.058,1.23,.362,.038,milk,.038);
for(let j=0;j<4;j++)letter(nameplate,'2026'[j],(j-1.5)*.212,0,.104,.217,trim).rotation.z=-.09;
for(let s of [-1,1])for(let k of [-1,1])ball(nameplate,s*.54,k*.105,.081,.027,.027,.015,gold);
const valid=trainingDates(me);
const starts=[0,31,59,90,120,151,181,212,243,273,304,334,365];
const dateLists=starts.slice(0,12).map((start,m)=>valid.filter(x=>x>=start&&x<starts[m+1]).map(x=>x-start+1));
const monthMarks=group(world);
let dots=[];
for(let i=0;i<12;i++){
 let g=group(monthMarks);g.rotation.y=-i*TAU/12;
 box(g,0,.004,2.287,.022,.009,.164,trim,.002);
 const l=label(g,String(i+1).padStart(2,'0'),0,.008,2.1,.157,.098,'#6a5984');l.rotation.x=-PI/2;
}
for(let i of valid){
 const month=starts.findIndex(day=>day>i)-1;
 const m=group(monthMarks);m.rotation.y=-(month+(i-starts[month]+.5)/(starts[month+1]-starts[month]))*TAU/12;
 const o=box(m,0,.006,2.344,.022,.012,.131,accent,.004);dots.push(o)
}
const stamps=painted(2048,2048,(c)=>{
 c.translate(1024,1024);c.font='bold 13px Arial';c.textAlign='center';c.textBaseline='middle';
 for(let m=0;m<12;m++){
  const total=starts[m+1]-starts[m];
  for(let j=0;j<total;j++){
   c.save();c.rotate((m+(j+.5)/total)*TAU/12);
   const active=dateLists[m].includes(j+1);
   c.fillStyle=active?'#55267d':'#b798bf';c.translate(0,963);c.rotate(PI*.5);c.fillText(String(j+1).padStart(2,'0'),0,0);c.restore()
  }
 }
});
const printDays=plane(monthMarks,0,.016,0,5.19,5.19,basic('#ffffff',{map:stamps,transparent:true,depthWrite:false}));printDays.rotation.x=-PI/2;
const spring=1.75,R=2.02,inner=1.48,Z=-1.34;
function arch(p,inn,out,base,z,th,c){
 let path=new T.Shape();path.moveTo(-out,0);path.lineTo(-out,base);path.absarc(0,base,out,PI,0,true);path.lineTo(out,0);path.lineTo(inn,0);path.lineTo(inn,base);path.absarc(0,base,inn,0,PI,false);path.lineTo(-inn,0);path.closePath();
 let geo=new T.ExtrudeGeometry(path,{depth:th,bevelThickness:.025,bevelSize:.025,bevelSegments:3,curveSegments:40});return obj(p,geo,c,0,0,z)
}
arch(set,inner,R,spring,Z,.285,wall);
for(const [r,th,c] of [[2.02,.037,trim],[1.488,.035,led],[1.545,.012,chrome],[1.97,.009,white]]){
 ring(set,0,spring,Z+.318,r,th,c,'z',PI);
 for(const s of [-1,1])cyl(set,s*r,spring/2,Z+.318,th,spring,c)
}
for(let j=0;j<7;j++){
 let a=(j-3)*.201;let l=letter(set,'MOMENTS'[j],1.751*sin(a),spring+1.751*cos(a),Z+.371,.267,ice);
 l.rotation.z=-a
}
function windowView(i){
 const tex=painted(1024,1024,(c,W,H)=>{
 let g=c.createLinearGradient(0,0,0,H);
 [['#8796f1','#e4bcfa','#ffd3e4','#fff4e6'],['#f6836f','#ffd283','#fff7be','#d78f70'],['#071333','#394998','#f79aab','#3c6ab4']][i].forEach((color,j)=>g.addColorStop(j/3,color));c.fillStyle=g;c.fillRect(0,0,W,H);
 let cx=i===1?613:370,cy=i===1?302:224;
 let glow=c.createRadialGradient(cx,cy,5,cx,cy,303);glow.addColorStop(0,'#fffdebe8');glow.addColorStop(.62,i===2?'#c682f140':'#ffe5c95c');glow.addColorStop(1,'#ffae8f00');c.fillStyle=glow;c.fillRect(0,0,W,H);
 if(i===2)for(let j=0;j<215;j++){c.fillStyle='#ffffffcd';c.beginPath();c.arc(rand()*W,rand()*540,rand()*2.1,0,TAU);c.fill()}
 if(i!==2)for(let j=0;j<118;j++){
 let x=rand()*W,y=rand()*585;
 c.fillStyle=i===0?'#fff7ff49':'#fffbe334';c.beginPath();c.ellipse(x,y,28+rand()*107,5+rand()*22,-.05,0,TAU);c.fill()
 }
 c.shadowColor=i===2?'#bad1ff':'#fffac2';c.shadowBlur=38;c.fillStyle='#fffed8';c.beginPath();c.arc(cx,cy,i===1?64:39,0,TAU);c.fill();c.shadowBlur=0;
 for(let j=0;j<70;j++){
 let x=rand()*W,y=388+rand()*300;
 c.fillStyle=i===2?'#252861cd':i===1?'#af60554d':'#a87dc445';c.fillRect(x,y,50,H);
 for(let a=0;a<8;a++)for(let b=0;b<3;b++){if(rand()>.42)continue;c.fillStyle=i===2?'#ffbd76':'#fff8df75';c.fillRect(x+5+b*13,y+7+a*18,7,10)}
 }
 });
 const shape=new T.Shape();shape.moveTo(-1.54,0);shape.lineTo(-1.54,spring);shape.absarc(0,spring,1.54,PI,0,true);shape.lineTo(1.54,0);shape.closePath();
 const geo=new T.ShapeGeometry(shape,48),uv=geo.attributes.uv,pt=geo.attributes.position;
 for(let j=0;j<uv.count;j++)uv.setXY(j,(pt.getX(j)+1.54)/3.08,pt.getY(j)/3.29);
 let sk=obj(styles[i],geo,basic('#ffffff',{map:tex,side:T.DoubleSide}),0,0,Z+.025,false)
}
windowView(0);
for(let x of [-.83,0,.83]){let h=spring+sqrt(inner**2-x**2);box(set,x,h/2,Z+.066,.029,h,.05,trim,.009)}
for(let y of [.98,1.82,2.485])box(set,0,y,Z+.068,2*sqrt(inner**2-(max(0,y-spring))**2),.033,.047,trim,.006);
for(const s of [-1,1]){
 const g=group(set,s*1.866,0,-1.04);g.rotation.y=-s*.45;
 box(g,0,1,0,.647,2,.44,wall,.086);
 for(let y of [.08,1.94])box(g,0,y,.052,.753,.1,.6,trim,.036);
 box(g,0,1.04,.233,.48,1.62,.024,trim,.008);
 for(const j of [-1,1])box(g,j*.202,1,.26,.014,1.47,.034,led,.004)
}
function plant(g,x,y,z,sc){
 const p=group(g,x,y,z);p.scale.setScalar(sc);cyl(p,0,.155,0,.213,.31,milk,'y',.161);ring(p,0,.315,0,.21,.023,trim);
 cyl(p,0,.313,0,.188,.02,'#714651');
 const colors=['#196450','#328660','#8cc769','#b6de7c'];
 for(let j=0;j<13;j++){
 const h=.31+rand()*.55,a=j*2.39,dir=group(p,0,.28,0);dir.rotation.y=a;
 let len=.34+rand()*.24;
 curve(dir,[[0,0,0],[0,h*.58,.065],[0,h*.88,len*.59]],.008,'#388345');
 let leaf=ball(dir,0,h*.79,len*.46,.083+rand()*.04,.016,h*.39,colors[j%4]);leaf.rotation.x=-.39-rand()*.56;leaf.rotation.y=rand()*.32
 }
 shade(p,0,.008,0,.72,.67,.4)
}
plant(set,1.88,2,-1,.88);plant(set,-1.89,2,-1,.78);plant(set,2.075,0,-.265,1.29);
const rack=group(props,-1.586,.004,-.419);rack.rotation.y=.17;
shade(rack,0,.007,0,1.95,.974);
for(let s of [-1,1]){box(rack,s*.683,.47,0,.073,.938,.125,chrome,.017);box(rack,s*.683,.039,0,.172,.08,.576,coal,.019)}
for(let j of [0,1]){
 box(rack,0,.311+j*.481,0,1.42,.06,.25,chrome,.019);
 for(let i of [-1,1]){let d=weight(rack,1.19,j?discs:pad);d.position.set(.329*i,.49+j*.48,0)}
}
for(let j of [0,1]){
 let g=group(props,1.75+j*.13,.135+j*.276,.29-j*.15);g.rotation.z=.014;
 cyl(g,0,0,0,.151,.705,pad,'x');
 for(let r of [.084,.131])ring(g,.351,0,0,r,.007,ice,'x')
}
for(let i of [0,1]){
 let d=weight(props,1.14,i?trim:discs);d.position.set(-.31+i*.415,.15,1.418+i*.322);d.rotation.y=-.42+i*.947;
 shade(props,d.position.x,.012,d.position.z,1,.46,.44)
}
let bottle=group(props,1.573,0,1.095);cyl(bottle,0,.19,0,.104,.38,pep);cyl(bottle,0,.407,0,.106,.065,coal);box(bottle,0,.45,0,.106,.05,.088,coal,.013);label(bottle,'26',0,.22,.107,.144,.075);shade(bottle,0,.008,0,.48,.47);
flatten(styles[0]);flatten(plinth);flatten(props);flatten(set);
const stageShadow=shade(scene,0,-.69,0,8.7,7.9,.58);
const rimlight=new T.PointLight('#ff88cb',6.2,6);rimlight.position.set(3.3,1.8,.35);scene.add(rimlight);
const fill=new T.PointLight('#ffd3aa',6,6);fill.position.set(-.4,3.3,2.47);scene.add(fill);
const contactShade=shade(scene,0,-.659,0,6.9,6.9,.48);
shade(world,0,.012,-.86,5.9,1.71,.23);
shade(world,1.92,.012,.34,1.53,1.7,.38);
shade(world,-1.55,.014,-.42,2.17,1.71,.3);
const halo=group(world,0,2.12,1.06);
for(let i=-1;i<=1;i++){
 let h=group(halo);h.rotation.z=i*.637;
 box(h,0,.16,0,.051,.172,.053,emit('#ffae26',.63),.021)
}
const starMap=painted(128,128,c=>{c.fillStyle='#fff';c.translate(64,64);c.beginPath();c.moveTo(0,-64);for(let j=0;j<4;j++){c.quadraticCurveTo(0,0,64,0);c.rotate(PI/2)}c.fill()});
const dust=Array.from({length:65},(_,i)=>{
 const sp=new T.Sprite(new T.SpriteMaterial({map:i%3?fuzzy:starMap,color:i%4?'#ffffff':'#ffe49d',transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}));scene.add(sp);
 return {sp,i,a:rand()*TAU,y:rand()*4.57,r:1.95+rand()*1.71,s:.058+rand()*.139}
});
