// A chapter earns one physical plate. Its id, never the swipe count, addresses the collection.
const deposits=itinerary.slice(0,-1);
const plateNames=['坚持','力量','活力','突破','陪伴','足迹','探索'];
const earned=new Set(),slots=[];
const violetEdges=['#702bc0','#5832b1','#087b91','#ca4824','#bf356e','#454bc7','#8c31bf'];
const account=new T.Scene(),frontLens=new T.OrthographicCamera(-1,1,1,-1,.05,16);
frontLens.position.z=6;account.environment=scene.environment;account.environmentIntensity=.64;
const leftLight=new T.DirectionalLight('#fff6dc',3.45);
leftLight.position.set(-4,6,4);
account.add(leftLight,new T.HemisphereLight('#fff1ff','#d090ff',1.31));
const bevelGold=mat('#ffd785',.167,.69),platinum=mat('#efe9ff',.18,.61);
const hub=group(world),assembly=group(world);
const gemText=plateNames.map((str,j)=>painted(512,512,(c,w,h)=>{
 c.translate(256,256);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff6da';
 c.font='900 66px "Microsoft YaHei",sans-serif';c.fillText(str,0,-135);
 const word='MOMENTS';c.font='900 37px Arial';
 for(let k=0;k<word.length;k++){c.save();c.rotate((3-k)*.211);c.fillText(word[k],0,166);c.restore()}
 for(const s of [-1,1]){c.save();c.translate(157*s,0);c.rotate(PI/4);c.fillRect(-13,-13,26,26);c.restore()}
}));
const plateForm=new T.Shape();plateForm.absarc(0,0,.969,0,TAU,false);
const hole=new T.Path();hole.absarc(0,0,.202,0,TAU,true);plateForm.holes.push(hole);
const blank=new T.ExtrudeGeometry(plateForm,{depth:.18,bevelThickness:.029,bevelSize:.028,bevelSegments:3,curveSegments:45});
blank.center();
const pieces=deposits.map((id,j)=>{
 const g=group(assembly),skin=new T.MeshPhysicalMaterial({color:violetEdges[id],metalness:.36,roughness:.203,clearcoat:1,clearcoatRoughness:.095,iridescence:.43});
 obj(g,blank,skin);
 for(let s of [-1,1]){
  ring(g,0,0,s*.11,.906,.029,bevelGold,'z');
  ring(g,0,0,s*.124,.792,.014,platinum,'z');
  ring(g,0,0,s*.114,.245,.051,platinum,'z');
  ring(g,0,0,s*.118,.313,.018,bevelGold,'z');
  const badge=plane(g,0,0,s*.125,1.896,1.896,basic('#fff',{map:gemText[id],transparent:true,depthWrite:false}));
  if(s<0)badge.rotation.y=PI
 }
 ring(g,0,0,0,.997,.012,j%2?platinum:bevelGold,'z');
 for(let k=0;k<48;k++){
  const a=k/48*TAU,rad=.995;
  box(g,rad*cos(a),rad*sin(a),0,.008,.024,k%4?.109:.163,k%4?trim:platinum).rotation.z=a
 }
 flatten(g);g.visible=false;return g
});
const dustTrail=Array.from({length:30},(_,j)=>{
 const sprite=new T.Sprite(new T.SpriteMaterial({map:j%4?fuzzy:starMap,color:j%3?'#fffbd1':'#e5bcff',transparent:true,depthWrite:false,toneMapped:false}));
 account.add(sprite);return sprite
});
const foundation=group(hub);
const floatGlass=mat('#eee4ff',.14,.4,{transparent:true,opacity:.47,depthWrite:false});
cyl(foundation,0,-.047,0,2.655,.079,floatGlass).castShadow=false;
ring(foundation,0,-.041,0,2.65,.022,platinum);
const flashBand=ring(hub,0,0,0,1,.029,basic('#fff5c2',{transparent:true,opacity:1,depthWrite:false,blending:T.AdditiveBlending}));
const glints=Array.from({length:57},(_,j)=>{
 const star=new T.Sprite(new T.SpriteMaterial({map:j%3?starMap:fuzzy,color:j%3?'#fff6bf':'#ffffff',transparent:true,depthWrite:false,toneMapped:false}));
 hub.add(star);return star
});
const depositNames=['坚持已存入','力量已存入','活力已存入','突破已存入','陪伴已存入','足迹已存入','新体验已存入'];
const notice=$('#receiptNote');
function startSavings(){
 earned.clear();slots.length=0
}
function credit(id,landed=false){
 if(id===7||earned.has(id))return;
 earned.add(id);if(landed)effect('coin')
}
let depositPlaying=true;
// The same clear shell travels with the member and finally encloses the gym.
const bank=group(account),bodyMount=group(bank,0,-2.062,0),fittings=group(bodyMount);
const capPivot=group(cover,0,4.131,-2.47),capTop=group(capPivot,0,0,2.47);
const bottomRim=ring(cover,0,.046,0,2.56,.046,bevelGold);
ring(capTop,0,.062,0,2.55,.054,bevelGold);
ring(capTop,0,.114,0,2.43,.028,platinum);
const capFace=group(capTop);
cyl(capFace,0,.052,0,2.524,.139,ink3);
cyl(capFace,0,.134,0,2.31,.052,platinum);
box(capFace,0,.172,0,3.049,.086,.346,ink3,.039);
for(const s of [-1,1])box(capFace,0,.193,s*.216,3.15,.058,.059,bevelGold,.023);
const emblem=group(capFace,0,-.048,0);emblem.rotation.x=PI/2;
ring(emblem,0,0,0,1.886,.043,bevelGold,'z');
label(emblem,'2026',0,0,.011,2.716,.826,'#fff5c7',true);
cyl(fittings,0,.004,0,2.651,.38,ink3);
cyl(fittings,0,.214,0,2.568,.106,metalBand);
ring(fittings,0,-.127,0,2.62,.057,bevelGold);
ring(fittings,0,.247,0,2.539,.071,platinum);
const glaze=mat('#9871ff',.16,.35,{transparent:true,opacity:.37,depthWrite:false,side:T.DoubleSide});
const enamel=basic('#fff4ff',{transparent:true,opacity:.64,depthWrite:false});
const tintGlass=obj(fittings,new T.CylinderGeometry(2.535,2.535,3.87,72,1,true),glaze,0,2.16,0,false);
for(const a of [-1.27,-.991,1.27,1.352]){
 cyl(fittings,2.59*sin(a),2.148,2.59*cos(a),a===-.991?.081:.029,3.58,enamel)
}
const crest=group(fittings,0,2.45,2.6);
cyl(crest,0,0,0,.755,.14,ink3,'z');
ring(crest,0,0,.068,.704,.059,bevelGold,'z');
 gymMark(crest,0,0,.1,1.03,'#ffedbb',true);
const jarGlow=plane(bank,0,0,-3.05,11,10,basic('#edbaff',{map:fuzzy,...additive,opacity:.38}));
const jarShadow=plane(bank,0,-2.397,0,7.93,5.51,basic('#1b082e',{map:fuzzy,transparent:true,opacity:.66,depthWrite:false}));
jarShadow.rotation.x=-PI/2;
const spill=ring(bank,0,2.098,0,2.62,.062,basic('#ffedac',{...additive}));
const landing=j=>.554+j*.449;
function storageFlight(id,time,preload=false){
 notice.hidden=true;
 if(motion&&motion.step===1&&!motion.held&&!motion.returning&&motion.p>=.47)credit(motion.kind);
 if(id===7){
  if(!motion)deposits.forEach(i=>earned.add(i));
  return
 }
 const pos=deposits.indexOf(id),a=cam.aspect,u=time-at(id);
 const f=sat((time-end(id)+1.56)/1.525),drift=restingTime(id);
 const already=earned.has(id)&&(!depositPlaying||id!==current());
 const live=!already&&!prefersQuiet&&id===current();
 if(!preload&&!motion&&f>=.728)credit(id,live);
 const fly=live&&f>0&&f<1;
 const open=fly?smooth(.091,.358,f)*(1-smooth(.679,.864,f)):0;
 const lift=smooth(.019,.34,f)*(1-smooth(.773,1,f));
 const strength=live?lift:0;
 const first=id===0?smooth(.761,1,f):0;
 const size=min(.025,a*.059)+min(.037,a*.067)*strength+first*min(.041,a*.085);
 const reveal=id===0?smooth(.47,1.17,u):1;
 // Lift clear of the celebratory pose before crossing back to the centre.
 const across=id===0?smooth(.855,1,f):0,rise=id===0?smooth(.73,.93,f):0;
 const arc=id===0?.079*a*sin(PI*smooth(.675,.995,f)):0;
 const x=mix(mix(min(.719,a*.773),min(.344,a*.532),strength),0,across)+arc;
 const y=mix(mix(-.441,-.303,strength),.334,rise)+.013*sin(drift*2.016);
 bank.scale.setScalar(size*reveal);
 bank.position.set(x,y,0);
 bank.rotation.set(.28+.077*open,-.126+.113*sin(drift*1.62),-.03+.043*sin(PI*f));
 if(fittings.parent!==bodyMount)bodyMount.add(fittings);
 fittings.visible=true;
 if(cover.parent!==bodyMount)bodyMount.add(cover);
 cover.visible=true;cover.position.set(0,0,0);cover.rotation.set(0,0,0);cover.scale.setScalar(1);
 capPivot.rotation.x=-2.24*open;capFace.visible=true;
 jarGlow.material.opacity=.235+strength*.39;
 lightSavings(id,earned.size,x,y,!preload&&id===current()&&u>=stills[id]);
 spill.visible=fly&&f>.618;spill.scale.setScalar(1+.41*smooth(.628,.92,f));spill.material.opacity=sin(PI*smooth(.62,.92,f));
 const show=!motion||motion.p<.47||motion.p>.537;
 bank.visible=show&&reveal>.001;
 const impactAt=.728;
 const rack=[...deposits.filter(k=>earned.has(k)&&k!==id)];
 if(earned.has(id)&&!live)rack.push(id);
 rack.sort((l,r)=>l-r);
 for(const [j,piece] of pieces.entries()){
  const k=deposits[j],slot=rack.indexOf(k),fall=k===id&&fly;
  if(piece.parent!==account)account.add(piece);
  piece.visible=show&&(slot>=0||k===id&&(fall||f>=1));
  if(!piece.visible)continue;
  const n=slot<0?rack.length:slot;
  const turn=smooth(.26,.532,f),drop=smooth(.455,impactAt,f);
  const localY=mix(5.297,landing(n)-2.062,fall?drop:1);
  const spot=V(0,localY,0).applyQuaternion(bank.quaternion).multiplyScalar(size*reveal).add(bank.position);
  const gather=fall?smooth(.17,.5,f):1;
  const radius=fall?mix(min(.168,.31*a),size*2.025,turn)*smooth(0,.155,f):size*2.025*reveal;
  const bounce=fall&&f>impactAt?.018*abs(sin(25*(f-impactAt)))*Math.exp(-12*(f-impactAt)):0;
  piece.position.set(mix(id===0?0:a*.275,spot.x,gather)+.11*sin(PI*gather)*min(a*2,1),mix(id===0?.36:.064,spot.y,gather)+bounce,spot.z+.92*(1-gather));
  piece.scale.set(radius,radius,radius*mix(1,.869,gather));
  piece.rotation.set(mix(.024,-PI/2+bank.rotation.x,gather),fall?TAU*(1-smooth(.0,.266,f)):0,.041+j*.17*gather,'ZXY')
 }
 dustTrail.forEach((s,j)=>{
  s.visible=fly&&f>.665&&f<.93;
  if(!s.visible)return;
  const k=smooth(.665,.93,f),th=j*2.4;
  s.position.set(x+cos(th)*size*(2.5+k*2.26),y+size*(1.8+sin(th)*k*3.4),.543);
  s.scale.setScalar((j%4?.028:.063)*sin(PI*k))
 });
 if(!preload&&live&&!motion&&f>.71&&f<.98){
  notice.hidden=false;notice.textContent=depositNames[id];notice.style.top='76%';
  notice.style.opacity=smooth(.71,.776,f)*(1-smooth(.88,.98,f))
 }
 frontLens.left=-a;frontLens.right=a;frontLens.updateProjectionMatrix();
 renderer.autoClear=false;renderer.clearDepth();renderer.render(account,frontLens);renderer.autoClear=true
}
function openBank(u){
 if(cover.parent!==world)world.add(cover);
 const release=smooth(.52,2.362,u),early=u<2.363;
 if(fittings.parent!==cover)cover.add(fittings);
 fittings.visible=early;
 capFace.visible=early;capPivot.rotation.x=early?-1.59*smooth(.085,.813,u):0;
 if(early){
  cover.visible=true;cover.position.set(0,2.675+release*5.78,.962);
  cover.scale.setScalar(.269+.211*release);
  cover.rotation.set(0,-.14+.347*release,0)
 }else{
  // Discard the bank's forward offset before the lid drops onto the plinth.
  cover.position.x=cover.position.z=0;cover.rotation.set(0,0,0);cover.scale.set(1.02,1.025,1.02)
 }
}
// All earned meshes leave the account and become the load-bearing layers of the plinth.
function settleLayers(u,on){
 assembly.visible=hub.visible=on;
 if(!on){stageShadow.visible=true;stageShadow.position.y=-.69;for(const g of pieces)g.visible=false;return}
 openBank(u);
 const count=pieces.length,slice=.472/count,assemblyLift=smooth(5.416,6.536,u),offset=-.609*(1-assemblyLift);
 let collision=-100;
 for(const [j,g] of pieces.entries()){
  if(g.parent!==assembly)assembly.add(g);
  g.children.forEach(mesh=>{if(mesh.material?.iridescence)mesh.material.emissiveIntensity=0});
  const k=count>1?j/(count-1):0;
  const appear=smooth(.27+.09*(count-1-j),1.921+.042*(count-1-j),u);
  const interval=min(.83,1.698/max(1,count-1)),start=2.784+j*interval,finish=start+1.343;
  const plunge=smooth(start,finish,u),land=smooth(start+.53,finish,u);
  const phase=TAU*((j+.07)/count)+.274*sin(u*.75);
  const a=phase+plunge*1.613;
  const radius=mix(3.111,2.542,smooth(1.95,3.21,u));
  const x0=0;
  const x1=radius*sin(a),z1=radius*cos(a);
  const y1=1.644+2.247*cos(phase)+.155*sin(j+u*2.45);
  const bounce=u>finish?.089*Math.exp(-9*(u-finish))*abs(sin(17*(u-finish))):0;
  g.visible=true;
  const stackY=-.567+(j+.5)*slice+offset+bounce;
  const along=smooth(start+.32,finish-.045,u);
  g.position.set(mix(x0,x1,appear)*(1-along),
    mix(mix(2.675+.269*landing(j),y1,appear),stackY,smooth(start,finish-.161,u)),mix( .962,z1*.263+1.91,appear)*(1-along));
  const w=mix(mix(.544,.48+.044*cos(j+u*2),appear),2.667,land);
  g.scale.set(w,w,mix(.51,slice/.237,land));
  g.rotation.order='YXZ';
  g.rotation.set(mix(mix(-PI/2,.116*sin(phase),appear),-PI/2,smooth(start,finish-.335,u)),(.34*sin(phase+u)+TAU*(appear-1))*(1-plunge),-.22*cos(phase)+plunge*TAU,'YXZ');
  if(u>finish)collision=max(collision,finish)
 }
 foundation.visible=u>=.35&&u<6.57;foundation.scale.setScalar(.935+.065*smooth(.46,3.26,u));
 const snap=6.54;
 if(u>=snap)collision=snap;
 const fx=sat((u-collision)/.426);
 flashBand.visible=fx<1;
 flashBand.position.y=offset-.127;
 flashBand.scale.setScalar(2.19+.632*fx);flashBand.material.opacity=1-fx;
 const stars=smooth(5.21,6.523,u)*(1-smooth(7.31,8.974,u));
 glints.forEach((s,j)=>{
  const theta=TAU*j/57+u*.34,r=2.36+.216*sin(j*1.63+u*2);
  s.position.set(sin(theta)*r,-.08+.623*(.5+.5*sin(2.53*u+j*4.2)),cos(theta)*r);
  s.scale.setScalar(.224*stars*(.5+.5*cos(9*u+j)))
 });
 table.position.y=offset-4.97*(1-smooth(2.49,4.324,u));table.visible=u>2.49;
 plinth.visible=u>5.21;plinth.scale.y=.008+.992*smooth(5.23,6.49,u);plinth.position.y=offset;
 monthMarks.visible=u>=6.37;
 stageShadow.position.y=-.69+offset;stageShadow.visible=u>4.022
}
