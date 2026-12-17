// Locations share the avatar, with one visible environment at a time.
const rooms=Array.from({length:7},()=>group(world));
const [runway,gym,spa,arena,loft,terrace,observatory]=rooms;
const neon=emit('#ffd7a4',1.28),mint=emit('#beffef',1.03),violet=emit('#ac82ff',1.24);
const clearPane=basic('#ebffff',{transparent:true,opacity:.123,depthWrite:false,side:T.DoubleSide});
function grad(p,x,y,z,w,h,colors){
 const map=painted(8,512,(c,W,H)=>{const a=c.createLinearGradient(0,0,0,H);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));c.fillStyle=a;c.fillRect(0,0,W,H)});
 const o=plane(p,x,y,z,w,h,basic('#fff',{map}));o.receiveShadow=false;return o
}
function ground(p,c,lines,spacing=1.5,y=0){
 box(p,0,y-.094,0,45,.18,40,c);
 for(let j=-9;j<=9;j++){
  box(p,j*spacing,y-.002,0,.012,.003,28,lines);
  box(p,0,y-.002,j*spacing,28,.003,.012,lines)
 }
}
function blinds(p,x,y,z,h,color,n=26){
 for(let j=0;j<n;j++)box(p,x+j*.148,y,z,.088,h,.12,color,.02)
}
function skyline(p,z,y,cols,paint){
 for(let j=-cols;j<=cols;j++){
  const h=.58+((j+cols+9)*37%17)*.16;
  const x=j*.74,b=z+.25*cos(4*j);
  box(p,x,y+h/2,b,.711,h,.672,paint[(j+cols)%paint.length]);
  for(let i=1;i* .3<h;i++)for(let k=-1;k<=1;k++)if((i+j*k)%3)box(p,x+.178*k,y+i*.3,b+.339,.105,.119,.009,(i+j)%4?neon:pearl)
 }
}
{
 const p=gym,graphite=mat('#3b3158',.68,.07);
 ground(p,graphite,metalBand,1.25);
 box(p,0,2,-3.12,36,9,.21,coal);
 blinds(p,-6,2,-2.87,7,rubber,85);
 for(let j=-5;j<=5;j++){
  box(p,j*1.24,2.381,-2.75,.039,4.7,.054,j%3? violet:mint);
  box(p,j*1.24,4.731,.07,.044,.062,5.7,led)
 }
 parts3D.strengthSign=label(p,'STRENGTH',0,3.78,-2.68,3.482,.514,'#ecdfff',true);
 for(let k of [-1,1]){
  const g=group(p,k*2.17,0,-1.386);g.rotation.y=-k*.53;
  for(let s of [-1,1])bar(g,[s*1.08,0,.1],[s*1.08,1.625,-.19],.064,chrome);
  for(let i=0;i<3;i++){
   box(g,0,.313+i*.465,-.091*i,2.39,.088,.53,trim,.041);
   for(let j=-2;j<=2;j++){let a=weight(g,1.39,i%2?metalBand:rubber);a.position.set(j*.45,.501+i*.465,-.091*i);a.rotation.y=PI/2}
  }
 }
 const bench=group(p,-.6,0,-.874);bench.rotation.y=-.44;
 for(let s of [-1,1]){cyl(bench,s*.78,.271,0,.059,.54,chrome);cyl(bench,s*.78,.06,0,.063,.68,coal,'z')}
 box(bench,0,.588,0,2.15,.156,.528,pad,.072);
 for(const x of [-1.86,.31])box(p,x,0,.68,.039,.004,4.39,led);
 flatten(p)
}
const mirrorRoot=group(spa),mirrorActor=member.root.clone(true),mirrorPairs=[];
mirrorRoot.scale.z=-1;mirrorRoot.add(mirrorActor);
function linkMirror(a,b){
 b.castShadow=false;mirrorPairs.push([a,b]);a.children.forEach((n,i)=>linkMirror(n,b.children[i]))
}
linkMirror(member.root,mirrorActor);
function syncMirror(){
 for(const [a,b] of mirrorPairs){
  b.position.copy(a.position);b.quaternion.copy(a.quaternion);b.scale.copy(a.scale);b.visible=a.visible;
  if(a.morphTargetInfluences)b.morphTargetInfluences[0]=a.morphTargetInfluences[0]
 }
}
const scanBar=group(spa),scope=group(spa,.075,1.65,.082);
const lensMap=painted(1024,1024,(c,w,h)=>{
 c.strokeStyle='#007b9254';c.lineWidth=2;c.beginPath();
 for(let i=1;i<16;i++){c.moveTo(i*64,0);c.lineTo(i*64,h);c.moveTo(0,i*64);c.lineTo(w,i*64)}
 c.stroke();
 for(const x of [0,w])for(const y of [0,h]){
  c.save();c.translate(x,y);c.scale(x?-1:1,y?-1:1);
  c.shadowBlur=17;c.shadowColor='#2fffff';c.lineWidth=14;c.strokeStyle='#008896';c.beginPath();c.moveTo(9,97);c.lineTo(9,9);c.lineTo(97,9);c.stroke();
  c.lineWidth=6;c.strokeStyle='white';c.stroke();
  for(let j=0;j<19;j++){c.fillStyle=j%4?'#108990a8':'#00678b';c.fillRect(6,124+20*j,j%4?14:29,4)}
  c.restore()
 }
});
const sweepMap=painted(1024,256,(c,w,h)=>{
 const band=c.createLinearGradient(0,0,0,h);
 for(const [k,v] of [[0,'#09faef00'],[.37,'#00e9f556'],[.461,'#00a6b7e6'],[.485,'#3cfff9'],[.492,'white'],[.516,'white'],[.526,'#9fffff'],[.55,'#0199aff0'],[.63,'#08ffff8c'],[1,'#00ffff00']])band.addColorStop(k,v);
 c.fillStyle=band;c.fillRect(0,0,w,h);
 for(let j=0;j<42;j++){c.fillStyle='#ebffffd9';c.fillRect(j*25,123-6*(j%5===0?3:1),3,8*(j%5===0?3:1))}
 for(const x of [33,991]){const g=c.createRadialGradient(x,128,0,x,128,37);g.addColorStop(0,'white');g.addColorStop(.36,'#fff');g.addColorStop(1,'#6fffff00');c.fillStyle=g;c.fillRect(x-38,90,76,76)}
});
const scanSheet=plane(scope,0,0,0,2.47,3.035,basic('#fff',{map:lensMap,transparent:true,depthWrite:false}));
const sweep=plane(scanBar,0,0,0,2.7,.72,basic('#fff',{map:sweepMap,transparent:true,depthWrite:false}));
scanSheet.renderOrder=5;sweep.renderOrder=6;
function mirrorSweep(u,rest){
 const idle=rest>0?(rest+1)%7:0,repeat=idle>4.9;
 const t=repeat?(idle-4.9)*1.34:u;
 const a=prefersQuiet?0:smooth(.015,.235,t)*(1-smooth(2.37,2.82,t))*(repeat?.52:1);
 scope.visible=scanBar.visible=a>.001;
 if(!scope.visible)return;
 const down=smooth(.05,1.285,t),up=smooth(1.28,2.54,t);
 scanBar.position.set(.075,3.059-2.836*(down-up),.116);
 sweep.material.opacity=a;scanSheet.material.opacity=a*(.78+.22*sin(PI*t*2));
 scope.scale.setScalar(1.105-.105*smooth(0,.29,t)-.092*smooth(2.34,2.81,t))
}
{
 const p=group(spa);
 ground(p,mat('#c6e7ed',.24,.2),ice);
 grad(p,0,2,-4.25,32,11,['#69a7c4','#b6f2ed','#ffdfed']);
 for(let j=-5;j<=5;j++)box(p,j*.834,2,-3.4,.034,6,.071,mint);
 plane(p,0,1.99,0,4.34,3.95,clearPane);
 for(let s of [-1,1]){
  box(p,s*5.18,2,0,6,6,.2,plaster);
  blinds(p,s>0?2.26:-6,2,.11,5,milk);
  box(p,s*2.18,2,.056,.108,4.17,.12,chrome,.05);
  cyl(p,s*2.109,2,.086,.039,4.02,mint);
  box(p,0,1.998+s*1.969,.042,4.29,.057,.133,mint,.026);
  plant(p,s*2.52,0,.407,1.05);
 }
 box(p,0,4.93,0,9,1.74,.144,plaster);
 gymMark(p,0,3.51,.078,1.5,'#187c86');
 lookingGlass.visible=false;flatten(p)
}
{
 const p=arena;
 ground(p,mat('#bc564c',.63),apricot,1.32);
 for(let s of [-1,1]){
  const side=group(p,s<0?-4.3:23,0,0);side.rotation.y=-s*PI/2;
  grad(side,0,2,-1,35,18,['#fd768b','#ffdeb0','#e37867']);
  for(let j=0;j<6;j++){
   box(side,0,.31*j,-.35*j,20,.342,.44,j%2?pep:apricot);
   for(let k=-14;k<=14;k++)box(side,k*.58,.31*j+.225,-.35*j,.44,.215,.349,(k+j)%4?berry:ice,.054)
  }
  box(side,0,.58,1.131,22,1.16,.183,rubber);
  for(let j=-3;j<=3;j++)label(side,'MOVE',j*3,.574,1.234,2.19,.479,'#ffbc79',true);
  for(let h of [1.18,.092])box(side,0,h,1.142,21,.045,.211,neon)
 }
 grad(p,0,2,-7.81,29,15,['#e67aaf','#ffd3a2','#ff935c']);
 for(let s of [-1,1])for(let j=-3;j<=3;j++){
  const m=group(p,s<0?-3.93:22.64,2.83,j*2.71);m.rotation.y=-s*.92;
  cyl(m,0,-1.28,0,.055,3.12,ink3);
  box(m,0,0,0,1.317,.635,.105,rubber,.041);
  for(let k=-2;k<=2;k++)for(let h of [-1,1])cyl(m,k*.247,h*.139,.082,.091,.09,neon,'z')
 }
 flatten(p)
}
{
 const p=loft;
 ground(p,mat('#f4bf91',.4),apricot,.85);
 grad(p,0,2.1,-7.24,30,12,['#a97ef3','#fc9e97','#ffe6aa','#fdccce']);
 skyline(p,-5.31,-1.23,11,[panel,lilac,plaster]);
 cyl(p,1.49,2.14,-6.49,1.55,.05,neon,'z');
 for(let j=-5;j<=5;j++)box(p,j*1.62,2,-2.55,.051,6,.121,trim);
 for(let h of [.16,3.79,4.26])box(p,0,h,-2.55,16,.109,.145,ice);
 for(let s of [-1,1]){
  const g=group(p,s*2.44,0,-1.18);g.rotation.y=-s*.72;
  for(let j=0;j<3;j++){
   cyl(g,.44*j-.44,.7,0,.195,1.4,[lilac,pearl,apricot][j]);cyl(g,.44*j-.44,1.401,0,.138,.014,ice)
  }
  ball(g,-s*.73,.566,.39,.57,.57,.57,s===1?pearl:lilac);
  plant(g,.824*s,0,0,1.24)
 }
 box(p,0,.001,.451,3.85,.011,1.572,pad,.005);flatten(p)
}
const glazing=group(terrace);
{
 const p=group(terrace);
 grad(p,0,1,-24,64,40,['#190f54','#7045c7','#ffacba','#423785']);
 skyline(p,-20,-.76,16,[ink3,trim,metalBand]);
 for(let s of [-1,1]){const g=group(p,s*4.043,0,-17);g.rotation.y=-s*1.18;skyline(g,0,-1.23,5,[ink3,metalBand,trim])}
 box(p,0,-1.53,-14,30,.15,36,ink3);
 for(let j=0;j<7;j++)ring(p,0,-.61-j*.025,-16.91,2.32+j*.293,.011,j%2?mint:violet);
 box(glazing,0,-.092,5,21,.18,10,panel);
 for(let j=-4;j<=4;j++)box(glazing,j*2.65+1.325,2.32,0,.065,4.65,.127,chrome);
 box(glazing,0,.093,0,19,.19,.39,ice);
 plane(glazing,0,2.33,.014,17,4.71,clearPane);flatten(p)
}
const galaxy=group(observatory);
{
 const p=observatory;
 const glow=plane(p,0,5.83,-3.2,11,11,basic('#c74aaf',{map:fuzzy,transparent:true,opacity:.62,blending:T.AdditiveBlending,depthWrite:false}));
 glow.receiveShadow=false;
 grad(p,0,5,-12,54,36,['#201137','#201454','#7942ae','#ee8aba']);
 const coords=[];
 for(let i=0;i<1040;i++)coords.push(sin(i*756.47)*16,6+11*cos(i*256.2),-3.4+sin(i*.37)*2.48);
 const stars=new T.BufferGeometry();stars.setAttribute('position',new T.Float32BufferAttribute(coords,3));
 galaxy.add(new T.Points(stars,new T.PointsMaterial({map:starMap,size:.121,opacity:.83,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));
 for(let j=0;j<3;j++)ring(galaxy,0,.08,-.91,4.52+j*.967,.008,j%2?neon:violet).rotation.z=.23;
 box(p,0,-.068,0,20,.13,18,ink3);skyline(p,-6,-.933,11,[metalBand,ink3,coal])
}
const lighting=[['#fff3dc','#ffc799'],['#eee5ff','#ac9bff'],['#ffefe4','#9efff6'],['#ffe2be','#ff986f'],['#ffe5cd','#ffae66'],['#e9d7ff','#95e9ff'],['#dccdff','#80eaff'],['#ffe7d7','#ffd3ff']];
function lightRoom(id){
 rooms.forEach((r,j)=>r.visible=j===id);
 const from=motion?itinerary[motion.from]:id,to=motion?itinerary[motion.to]:id;
 const f=motion?smooth(.2,.8,motion.p):0,blend=values=>mix(values[from],values[to],f);
 for(const [j,light] of [key,rim].entries())light.color.set(lighting[from][j]).lerp(new T.Color(lighting[to][j]),f);
 key.intensity=blend([2.38,1.92,2.06,2.73,2.02,1.94,1.58,2.17]);
 rim.intensity=blend([3.89,3.82,3.11,3.65,4.4,3.51,4.38,3.45]);
 scene.environmentIntensity=blend([.51,.39,.61,.5,.49,.43,.35,.46]);
 hemi.intensity=blend([.49,.47,.51,.49,.49,.46,.34,.49]);
 if(id===7)return;
 stageShadow.visible=hall.visible=props.visible=set.visible=styles[0].visible=windowSlide.visible=panoramic.visible=false;
 ringShadows.forEach(m=>m.visible=false);coach.root.visible=id===4;chars.visible=true
}
