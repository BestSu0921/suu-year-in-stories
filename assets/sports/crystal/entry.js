// The opening and the report share one rig. Only its environment changes.
const lobby=new T.Scene(),turntable=group(lobby),rimWheel=group(lobby,0,1.456,-.665);
lobby.environment=scene.environment;lobby.environmentIntensity=.52;
const warmKey=new T.DirectionalLight('#fff2e3',2.46),edgeKey=new T.DirectionalLight(me.glow,5.1);
warmKey.position.set(-3,4,4.7);edgeKey.position.set(2,2,-2.65);
const kicker=new T.PointLight('#ffcaf8',5.7,5.6);kicker.position.set(-1.45,2.76,-1.12);
const lobbyHemi=new T.HemisphereLight(0xffedff,0xbd8ef5,.2);
lobby.add(warmKey,edgeKey,kicker,lobbyHemi);
const additive={transparent:true,depthWrite:false,blending:T.AdditiveBlending};
const spotBeam=obj(lobby,new T.CylinderGeometry(.35,1.13,4.9,64,1,true),new T.ShaderMaterial({
 ...additive,uniforms:{power:{value:0},reach:{value:0}},
 vertexShader:`varying vec2 coord;
 void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float power,reach;varying vec2 coord;
 void main(){
  float y=coord.y,x=sin(6.283185*coord.x);
  float fog=smoothstep(0.,.8,y)*smoothstep(1.-reach,1.24-reach,y);
  gl_FragColor=vec4(1.,.69,1.,power*fog*pow(max(0.,1.-x*x),1.4));
 }`
}),0,2.45,0,false);
const scanRing=group(lobby);
const scanCore=ring(scanRing,0,0,0,.87,.009,basic('#fff5df',additive));
const scanGlow=ring(scanRing,0,0,0,.87,.047,basic(me.glow,additive));
const glowColor=basic(me.glow),starWhite=basic('#fffbe4'),night=mat('#241a48',.21,.63);
const haloMat=basic(me.glow,{transparent:true,opacity:.47,depthWrite:false,blending:T.AdditiveBlending});
const stage=group(lobby);
for(const [r,w,c] of [[.911,.009,starWhite],[.938,.019,glowColor],[1.06,.004,glowColor],[1.169,.0035,starWhite]]){
 ring(stage,0,.005,0,r,w,c)
}
const reflection=shade(lobby,0,.009,0,2.7,1.52,.88);
for(const s of [-1,1])shade(turntable,.242*s,.015,.045,.61,.88,.97);
const marks=group(stage);
for(let j=0;j<365;j++){
 const a=TAU*j/365,hit=valid.includes(j);
 box(marks,1.113*sin(a),.003,1.113*cos(a),.009,.009,hit?.092:.022,hit?starWhite:glowColor).rotation.y=a
}
flatten(marks);
for(const [r,w,c,arc] of [[1.508,.008,glowColor,TAU],[1.473,.019,starWhite,1.35],[1.417,.004,starWhite,TAU],[1.606,.012,glowColor,2.51]]){
 const v=ring(rimWheel,0,0,0,r,w,c,'z',arc);v.rotation.z=arc*2.13
}
for(let j=0;j<72;j++){
 const a=TAU*j/72;
 box(rimWheel,1.527*sin(a),1.527*cos(a),0,j%6?.008:.024,j%6?.045:.115,.01,j%6?haloMat:starWhite).rotation.z=-a;
}
const wheelWhite=basic('#fffbe4',{transparent:true,depthWrite:false});
const wheelGlow=basic(me.glow,{transparent:true,depthWrite:false});
for(const o of rimWheel.children){
 if(o.material===starWhite)o.material=wheelWhite;
 if(o.material===glowColor)o.material=wheelGlow
}
const orbiters=[];
for(let i=0;i<4;i++){
 const g=group(lobby);
 if(i%2){
  cyl(g,0,0,0,.225,.083,night,'z');ring(g,0,0,.047,.192,.023,binding,'z');
  ring(g,0,0,.047,.077,.024,chrome,'z');cyl(g,0,0,.049,.049,.031,chrome,'z');
  for(let j=0;j<3;j++){
   const a=j*TAU/3;
   box(g,.136*sin(a),.136*cos(a),.046,.079,.028,.016,outfit,.008).rotation.z=-a
  }
 }else weight(g,1.22,i?outfit:binding);
 if(i%2){
  ring(g,0,0,-.047,.192,.023,binding,'z');ring(g,0,0,-.047,.077,.024,chrome,'z');
  cyl(g,0,0,-.049,.049,.031,chrome,'z')
 }
 flatten(g);orbiters.push(g)
}
const motes=Array.from({length:52},(_,i)=>{
 const m=new T.SpriteMaterial({map:i%4?fuzzy:starMap,color:i%3?me.glow:'#fffdeb',transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
 const o=new T.Sprite(m);lobby.add(o);
 return {o,phase:i*2.399,speed:.096+i%5*.026,r:1.17+(i%11)*.112}
});
member.root.position.set(0,0,0);member.pose(.43,0,0,0,1,true);member.root.rotation.y=0;
member.root.updateWorldMatrix(true,true);
// A transparent portrait pass preserves the outer silhouette, without showing inner meshes.
const portraitLayer=3;
member.root.traverse(o=>o.layers.enable(portraitLayer));
for(const light of [warmKey,edgeKey,kicker,lobbyHemi])light.layers.enable(portraitLayer);
const figureBuffer=new T.WebGLRenderTarget(16,16,{depthTexture:new T.DepthTexture(16,16),minFilter:T.LinearFilter,magFilter:T.LinearFilter});
const forming=new T.ShaderMaterial({
 transparent:true,depthWrite:false,depthTest:false,
 uniforms:{imageMap:{value:figureBuffer.texture},depthMap:{value:figureBuffer.depthTexture},worldFromClip:{value:new T.Matrix4()},px:{value:new T.Vector2()},wave:{value:0},lightUp:{value:0},time:{value:0}},
 vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 st;
 uniform sampler2D imageMap,depthMap;
 uniform mat4 worldFromClip;
 uniform vec2 px;
 uniform float wave,lightUp,time;
 void main(){
  vec4 src=texture2D(imageMap,st);
  vec2 x=vec2(px.x,0.),y=vec2(0.,px.y);
  vec4 edge=texture2D(imageMap,st+x)+texture2D(imageMap,st-x)+texture2D(imageMap,st+y)+texture2D(imageMap,st-y);
  float outline=abs(src.a-.25*edge.a);
  if(src.a<.01&&outline<.01)discard;
  float d=texture2D(depthMap,st).r;
  vec4 p=worldFromClip*vec4(st*2.-1.,2.*d-1.,1.);
  vec3 v=p.xyz/p.w;
  float z=wave-v.y+.034*sin(v.x*13.+time*3.)+.018*sin(v.z*28.+4.*time);
  float k=smoothstep(-.106,.162,z);
  float lines=pow(.5+.5*sin(147.*v.y-time*5.),3.);
  float frontier=exp(-abs(z)*11.)*src.a;
  vec3 ghost=mix(vec3(.13,.073,.47),vec3(.47,.31,1.),lines);
  vec3 real=src.rgb/max(src.a,.001);
  float a=mix(src.a*(.086+.091*lines),src.a,k);
  vec3 col=mix(ghost,real,k)+vec3(1.05,.59,1.95)*frontier;
  if(src.a<.01){col=vec3(.54,.37,1.);a=outline*.48*(1.-smoothstep(2.7,3.3,wave));}
  else{col+=vec3(.36,.24,.74)*outline*(1.-k);a+=.65*outline*(1.-k)+frontier*.58;}
  gl_FragColor=vec4(col,clamp(a*lightUp,0.,1.));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
});
const filmPlane=plane(lobby,0,0,0,2,2,forming);
filmPlane.frustumCulled=false;filmPlane.renderOrder=3;filmPlane.visible=false;
const sampleGroups=[],coords=[],offsets=[];
member.root.traverseVisible(o=>{
 if(!o.isMesh||o.material.transparent)return;
 const pos=o.geometry.attributes.position,skip=max(3,Math.ceil(pos.count/195));
 const base=coords.length/3;
 for(let i=0;i<pos.count;i+=skip){
  coords.push(pos.getX(i),pos.getY(i),pos.getZ(i));
  offsets.push((offsets.length*.61803398875+.457)%1)
 }
 sampleGroups.push({o,base,end:coords.length/3})
});
const sparksGeo=new T.BufferGeometry(),targets=new T.Float32BufferAttribute(coords,3);
sparksGeo.setAttribute('position',targets.setUsage(T.DynamicDrawUsage));
sparksGeo.setAttribute('seed',new T.Float32BufferAttribute(offsets,1));
const sparksMat=new T.ShaderMaterial({...additive,
 uniforms:{lag:{value:0},wave:{value:0},beam:{value:new T.Color(me.glow)},res:{value:1},time:{value:0}},
 vertexShader:`attribute float seed;uniform float wave,res,time,lag;varying float sparkle,tone;
 void main(){
  vec3 v=position;float delta=wave-v.y-lag;
  float spread=1.-smoothstep(-1.19,.012,delta-seed*.075);
  float a=seed*52.+spread*1.49+time*.88;
  float r=spread*(.24+1.76*fract(seed*17.));
  v.xz+=r*vec2(sin(a),cos(a));v.y+=spread*(fract(seed*71.)-.5)*1.31;
  float incoming=smoothstep(-1.51,-.19,delta);
  sparkle=smoothstep(.018,.46,time)*(.134+.866*incoming)*(1.-smoothstep(.0,.26,delta))*(.26+.68*fract(seed*41.));
  if(lag>0.)sparkle*=smoothstep(.1,.46,spread)*.73*(1.-lag*6.2);
  sparkle*=1.-smoothstep(3.03,3.42,wave);
  tone=fract(seed*131.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
  gl_PointSize=(1.88+3.2*pow(seed,5.)+4.6*step(.958,seed))*res*(1.-lag*3.3);
 }`,
 fragmentShader:`uniform vec3 beam;varying float sparkle,tone;
 void main(){
  float d=length(gl_PointCoord-vec2(.5));
  vec3 color=tone>.81?vec3(1.,.88,.49):mix(beam,vec3(1.,.91,1.),tone);
  gl_FragColor=vec4(color,(1.-smoothstep(.035,.5,d))*sparkle*.84);
 }`
});
const sparks=new T.Points(sparksGeo,sparksMat);lobby.add(sparks);
sparks.frustumCulled=false;sparks.renderOrder=4;
// A subset of the particles keeps a short tail while approaching the surface.
const tailGeo=new T.BufferGeometry();
tailGeo.setAttribute('position',targets);
tailGeo.setAttribute('seed',sparksGeo.attributes.seed);
tailGeo.setIndex(offsets.flatMap((s,j)=>s>.932?[j]:[]));
for(let i=1;i<=5;i++){
 const m=sparksMat.clone();
 m.uniforms={...sparksMat.uniforms,lag:{value:i*.024}};
 const tail=new T.Points(tailGeo,m);
 tail.frustumCulled=false;tail.renderOrder=4;sparks.add(tail)
}
const pointSample=V();
let formingActive=false;
function renderFormation(t,wave){
 if(t>=1.97||prefersQuiet){
  if(formingActive){figureBuffer.dispose();formingActive=false}
  renderer.render(lobby,cam);return
 }
 formingActive=true;
 const scale=min(renderer.getPixelRatio(),1.75,Math.sqrt(1350000/(W*H)));
 const width=Math.ceil(W*scale),height=Math.ceil(H*scale);
 if(figureBuffer.width!==width||figureBuffer.height!==height)figureBuffer.setSize(width,height);
 cam.layers.set(portraitLayer);
 renderer.setRenderTarget(figureBuffer);renderer.render(lobby,cam);
 renderer.setRenderTarget(null);cam.layers.set(0);
 const u=forming.uniforms;
 u.worldFromClip.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);
 u.px.value.set(2.4*scale/width,2.4*scale/height);
 u.time.value=sparksMat.uniforms.time.value=t;
 u.lightUp.value=smooth(0,.43,t);
 u.wave.value=sparksMat.uniforms.wave.value=wave;
 sparksMat.uniforms.res.value=renderer.getPixelRatio();
 for(const {o,base,end} of sampleGroups){
  for(let j=base;j<end;j++){
   pointSample.fromArray(coords,j*3).applyMatrix4(o.matrixWorld);
   targets.setXYZ(j,pointSample.x,pointSample.y,pointSample.z)
  }
 }
 targets.needsUpdate=true;
 member.root.visible=false;filmPlane.visible=sparks.visible=true;
 renderer.render(lobby,cam);
 member.root.visible=true;filmPlane.visible=sparks.visible=false
}
sparks.visible=false;
let entering=true,arrived=false,leaving=false,elapsed=0,exitAt=0,heading=0,grab=null,resting=false;
const gate=$('#gate'),cta=$('#enter'),curtain=$('#curtain');
$('#welcome').textContent=me.name+'，把坚持铸成光';
$('#stageCopy small').textContent=badgeStory;
$('#loadCopy').textContent='正在汇聚你的 '+valid.length+' 个训练日';
$('#identity').textContent='会员年报';
$('#persona').textContent=me.name+' · 会员年报';
function startEntry(){
 palm.hidden=true;wash.style.opacity=0;toggleMemories(false);closeTools();$('#arc').classList.remove('used');
 clearHold();showMonths(false,true);walkMonths.hidden=true;tapBank.hidden=true;$('#duoNow').hidden=true;
 exposure.style.opacity=frameEdges.style.opacity=0;checkResume();
 reset();touches.clear();motion=null;chain=false;auto=false;entering=true;arrived=false;leaving=false;resting=false;heading=0;grab=null;
 skipFrom=0;elapsed=prefersQuiet?3:0;turntable.add(member.root);member.root.position.set(0,0,0);
 pauseSound(false);
 if(mixer){mixer.hush();if(!prefersQuiet)effect('form')}
 else enableEffects(true);
 document.body.classList.add('entrance');document.body.classList.remove('ready','launched');
 document.body.style.removeProperty('--veil');$('#status').hidden=true;
 document.body.style.setProperty('--lit',prefersQuiet?1:0);
 $('#loadCopy').style.opacity=prefersQuiet?0:1;
 cta.disabled=true;gate.hidden=false;last=performance.now();curtain.style.opacity=0
}
function beginReport(){
 if(!entering||leaving||!arrived)return;
 enableEffects();if(!prefersQuiet)effect('launch');exitAt=elapsed;last=performance.now();leaving=true;resting=false;grab=null;cta.disabled=true;
 document.body.classList.add('launched')
}
cta.onclick=beginReport;
// Capture the whole introductory gesture, even when it crosses the ready cue.
let introTap=null,skipFrom=0;
window.addEventListener('pointerdown',e=>{
 introTap=entering&&!arrived&&elapsed>=.45&&e.isPrimary&&!e.target.closest('button')
  ?{id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp}:null
},true);
window.addEventListener('pointermove',e=>{
 if(introTap&&Math.hypot(e.clientX-introTap.x,e.clientY-introTap.y)>=8)introTap=null
},true);
window.addEventListener('pointercancel',()=>introTap=null,true);
window.addEventListener('pointerup',e=>{
 const tap=introTap;introTap=null;
 if(!tap||tap.id!==e.pointerId||!entering||arrived||e.timeStamp-tap.time>400||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>=8)return;
 skipFrom=elapsed;elapsed=2.35;last=performance.now()
},true);
const dragArea=$('#turn');
dragArea.onpointerdown=e=>{
 if(!arrived||leaving)return;
 dragArea.setPointerCapture(e.pointerId);grab={x:e.clientX,y:e.clientY,angle:heading,id:e.pointerId};resting=false
};
dragArea.onpointermove=e=>{if(grab&&e.pointerId===grab.id){if(Math.hypot(e.clientX-grab.x,e.clientY-grab.y)>=8){grab.moved=true;$('#arc').classList.add('used')}heading=grab.angle+(e.clientX-grab.x)*.013;resting=false}};
dragArea.onpointerup=e=>{
 if(!grab||grab.id!==e.pointerId)return;
 const dx=e.clientX-grab.x,up=grab.y-e.clientY;
 if((!grab.moved&&Math.hypot(dx,up)<8&&hits(member.root,e.clientX,e.clientY))||(up>55&&up>abs(dx)*1.4))beginReport();
 grab=null
};
dragArea.onpointercancel=()=>grab=null;
function entryFrame(now){
 
 if(resizeDirty){snapFit();resting=false}
 if(resting){last=now;return}
 elapsed+=max(0,min(.105,(now-last)*.001));last=now;
 if(elapsed>=2.51)skipFrom=0;
 const t=skipFrom?mix(skipFrom,elapsed,smooth(2.35,2.51,elapsed)):elapsed,action=leaving?(prefersQuiet?1:sat((t-exitAt)/.85)):0;
 if(action>=1){
  entering=false;chars.add(member.root);gate.hidden=true;document.body.classList.remove('entrance','ready','launched');
  startVisit();
  curtain.style.opacity=0;
  if(!prefersQuiet)curtain.animate([{opacity:1},{opacity:0}],{duration:93,easing:'ease-out'});
  last=performance.now();return
 }
 const lit=smooth(.04,.68,t),scan=smooth(.27,1.965,t),face=smooth(.87,1.56,t);
 const wave=mix(-.39,3.42,scan);
 const offer=smooth(1.58,2.28,t),halo=smooth(1.72,2.29,t);
 if(t<1.55||!arrived){
  document.body.style.setProperty('--lit',lit);
  $('#loadCopy').style.opacity=1-smooth(1.04,1.45,t)
 }
 if(!arrived&&t>=2.25){arrived=true;document.body.classList.add('ready');cta.disabled=false}
 const strike=smooth(.03,.71,action),life=prefersQuiet?.26:t;
 datesInFlight(t);
 warmKey.intensity=.15+2.4*face;lobbyHemi.intensity=.2+.71*scan;
 edgeKey.intensity=5.1*lit;kicker.intensity=5.7*lit;lobby.environmentIntensity=.035+.485*scan;
 spotBeam.material.uniforms.reach.value=1.24*lit;
 spotBeam.material.uniforms.power.value=lit*(.126-.066*face+.21*strike);
 spotBeam.scale.x=spotBeam.scale.z=1+strike*2;
 member.pose(life,0,0,0,1,true,false,0,warmup(t,action));
 turntable.rotation.y=(Math.atan2(sin(heading),cos(heading))-.95*(1-scan)+.056*sin(life*1.07)*offer)*(1-smooth(0,.55,action));
 turntable.position.y=-.14*(1-scan);
 const pulse=smooth(.416,.736,t)*(1-smooth(1.45,1.769,t));
 scanRing.visible=!prefersQuiet&&pulse>0;scanRing.position.y=wave;
 scanCore.material.opacity=.49*pulse;scanGlow.material.opacity=.08*pulse;
 const rise=smooth(.12,.68,t);reflection.visible=rise>0;stage.scale.setScalar(.001+.999*rise);
 rimWheel.visible=halo>0;rimWheel.scale.setScalar(.96+.04*halo+1.8*strike);rimWheel.rotation.z=life*.067;
 wheelWhite.opacity=wheelGlow.opacity=halo;haloMat.opacity=.47*halo;
 marks.rotation.y=-life*.13;
 orbiters.forEach((g,i)=>{
  const a=life*.62+i*2.1,s=i<2?-1:1;
  g.position.set(s*(1.09+.103*cos(a)+strike),[.69,2.49,2.12,.725][i]+.114*sin(a),[-.053,-.75,-.52,.298][i]+.13*cos(a));
  g.rotation.set(sin(a)*.45,-s*.51+.34*sin(a),s*.62+.28*cos(a));
  g.scale.setScalar(.01+smooth(1.76+i*.045,2.24+i*.05,t)*(.77+.076*cos(a)))
 });
 motes.forEach(({o,phase,speed,r},i)=>{
  const a=phase+life*speed;
  o.position.set(r*cos(a),1.47+r*sin(a),-.63+.95*sin(2*a));
  o.visible=!prefersQuiet;o.scale.setScalar(lit*(i%4?.068:.154)*(.81+.44*sin(phase+life*1.43))*(1+strike*2))
 });
 cam.layers.set(0);cam.fov=33;
 const h=max(5.86,2.95/cam.aspect),distance=h/(2*Math.tan(cam.fov*PI/360));
 const press=action<.14?0:pow((action-.14)/.86,1.39),dolly=1-smooth(.36,1.72,t);
 const terminal=max(2.97*(H<620?1.167:1),1.586/cam.aspect),z=terminal/(2*Math.tan(PI*33/360));
 cam.position.set(mix(-.68*dolly,.166+z*.363,press),mix(1.852-.472*dolly,.56+.014*terminal+z*.048,press),mix(distance*(1-.18*dolly),.04+z*.931,press));
 cam.lookAt(.166*press,mix(1.43-.05*dolly,.56+.014*terminal,press),.04*press);
 curtain.style.opacity=.004+.996*smooth(.89,1,action);
 curtain.style.opacity=smooth(.911,1,action);
 renderFormation(t,wave);
 if(prefersQuiet&&arrived&&!leaving)resting=true
}
