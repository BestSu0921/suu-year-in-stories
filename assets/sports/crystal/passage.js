// Camera-near objects bridge two stations. Their motion follows the finger in either direction.
const flyScene=new T.Scene(),lens=new T.OrthographicCamera(-1,1,1,-1,.05,20);
lens.position.set(0,0,6);flyScene.environment=scene.environment;flyScene.environmentIntensity=.75;
const stripKey=new T.DirectionalLight('#ffedff',2.68);stripKey.position.set(-2,4,5);flyScene.add(stripKey,new T.HemisphereLight(0xfff4ff,0xd09aff,1.24));
const bridges=Array.from({length:7},()=>group(flyScene));
const cool=mat('#9669ef',.24,.41),silverBand=mat('#ffebff',.16,.55);
for(const i of [0,1,6]){
 const disc=bridges[i],edge=i===6?gold:cool;
 cyl(disc,0,0,0,1.04,.235,i===6?apricot:lilac,'z');
 for(const r of [.24,.72,.81,.988,1.16])ring(disc,0,0,.132,r,r===.988?.042:.013,r>.85?edge:silverBand,'z');
 for(let j=0;j<60;j++){
  const a=j*TAU/60;
  box(disc,.893*sin(a),.893*cos(a),.125,.012,j%5?.061:.134,.022,ice).rotation.z=-a
 }
 cyl(disc,0,0,.122,.197,.091,silverBand,'z');cyl(disc,0,0,.177,.098,.032,ink3,'z');
 label(disc,i===6?'2026':i===0?String(me.lessons):'力量',0,.459,.144,i===6?.638:.479,.249,'#ffeabb',true);
 if(i===6){ring(disc,0,0,.184,1.37,.045,gold,'z');ring(disc,0,0,.189,1.5,.008,ice,'z')}
 flatten(disc)
}
for(let s of [-1,1]){
 for(let j=0;j<4;j++)box(bridges[2],s*(.92+j*.11),0,.14,.042,6,.018,j%2?gold:ice);
 box(bridges[4],s*.65,0,.13,.057,5,.13,chrome);
 for(let j=0;j<3;j++)box(bridges[4],s*(.78+j*.09),0,.14,.032,5,.014,j%2?milk:lilac)
}
const imprint=painted(512,512,c=>{
 c.translate(256,256);c.rotate(-.24);c.strokeStyle=c.fillStyle='#a02260';
 for(const r of [199,215]){c.lineWidth=r===215?11:3;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}
 c.font='900 104px "Microsoft YaHei"';c.textAlign='center';c.fillText('已入账',0,36);
 c.font='900 40px Arial';c.fillText('2026',0,-88);
 c.font='700 34px "Microsoft YaHei"';c.fillText('健 萌 健 身',0,128)
});
plane(bridges[0],.32,-.326,.061,.812,.812,basic('#ffffff',{map:imprint,transparent:true}));
box(bridges[2],0,0,0,1.645,6,.107,silver);
box(bridges[2],0,0,.055,.482,6,.051,led);
box(bridges[3],0,0,0,6,1.272,.077,cool);
for(let j=-12;j<=12;j++)for(let s of [-1,1])box(bridges[3],j*.256,s*.458,.042,.256,.17,.012,j%2?ice:ink3);
label(bridges[3],'FINISH',0,0,.047,.612,.184,'#fff8ed',true);
box(bridges[4],0,0,0,1.16,5,.115,pearl);
for(let j=0;j<7;j++){
 const a=j*.088;
 ring(bridges[5],0,-2.7,.112,2.54+a,.039,[gold,silverBand,led,cool][j%4],'z')
}
// A moving glint follows the deposit across each foreground object.
const sparksPath=[];
for(let j=0;j<24;j++){
 const glint=new T.Sprite(new T.SpriteMaterial({map:j%6?fuzzy:starMap,color:j%2?'#fce8ad':'#f2c5ff',transparent:true,depthWrite:false,toneMapped:false}));
 flyScene.add(glint);sparksPath.push(glint)
}
const flares=Array.from({length:22},(_,i)=>{
 const o=new T.Sprite(new T.SpriteMaterial({map:i%4?fuzzy:starMap,color:i%2?'#fff2aa':'#ffffff',transparent:true,depthWrite:false,toneMapped:false}));
 flyScene.add(o);return o
});
const wash=$('#wash');
const skies=['#170e36 #532283 #100a25','#bdacff #d1c0ff #b4a7ed','#b2edea #e1f8ff #b3ece8','#ffa378 #ffe8cd #ec9fc1','#fbc3b7 #ffeedc #ffcb9e','#ada2ff #dfd7ff #b69dff','#2d184f #442587 #241043','#d2c4fa #f8e5f5 #ecb6da'].map(row=>row.split(' ').map(c=>new T.Color(c)));
function washPassage(p){
 const style=document.body.style;
 wash.style.opacity=smooth(.20,.435,p)*(1-smooth(.565,.80,p));
 wash.classList.toggle('deposit',!!motion?.skip);
 if(!motion){
  for(const name of ['--top','--bg','--end'])style.removeProperty(name);
  return
 }
 const a=skies[itinerary[motion.from]],b=skies[itinerary[motion.to]],f=smooth(.2,.8,p);
 ['--top','--bg','--end'].forEach((name,i)=>style.setProperty(name,'#'+a[i].clone().lerp(b[i],f).getHexString()))
}
function drawBridge(i,p){
 p=smooth(.12,.88,p);
 const a=cam.aspect,w=max(1,a),t=smooth(0,1,p),arc=sin(PI*t),g=bridges[i];
 lens.left=-a;lens.right=a;lens.updateProjectionMatrix();
 bridges.forEach(o=>o.visible=o===g);
 const q=t*2-1;
 g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(w);
 switch(i){
  case 0:g.position.y=q*2.61*w;g.rotation.set(-.63*q,.43*q,q*2.51);g.scale.setScalar(w*(.62+1.09*arc));break;
  case 1:case 6:{
   g.position.set(-q*2.58*w,q*.413,0);
   g.scale.setScalar(w*(.59+arc*.98));g.rotation.set((i===6?1.09:-.46)*q,.65*q,t*2.5);break}
  case 2:g.position.x=-q*2.89*w;g.rotation.z=-.419;g.scale.setScalar(w*1.63);break;
  case 3:g.position.y=q*2.454*w;g.rotation.z=.255*cos(t*PI);g.scale.setScalar(w*1.648);break;
  case 4:g.position.x=q*3.781*w;g.scale.setScalar(w*1.839);g.rotation.y=.51*q;break;
  case 5:g.position.y=-q*2.16*w;g.rotation.z=-.19;g.scale.setScalar(w*1.51);break
 }
 sparksPath.forEach((s,j)=>{
  const f=t-j*.0097,sign=i%2?-1:1;
  const x=sin(f*TAU*1.161+i*.427)*.62;
  s.position.set(a*x*sign,f*2.86-1.319,3.2);
  s.scale.setScalar(arc*(1-j/24)*(j?.093:.215))
 });
 flares.forEach((o,j)=>{
  const r=(.72+.263*cos(j*7.3))*(.1+1.431*t),b=j*2.395+p;
  o.position.set(r*cos(b)*w,r*sin(b),2.718);o.scale.setScalar(arc*(.035+(j%5)*.023))
 });
 renderer.autoClear=false;renderer.clearDepth();renderer.render(flyScene,lens);renderer.autoClear=true
}
