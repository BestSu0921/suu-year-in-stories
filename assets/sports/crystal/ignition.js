// The entry and the training floor share the same handedness and guard pose.
function readyArms(o,A,B,C,adjust,brace,loosen){
 const s=o.side;
 const guard=V(s*(.443+.028*brace),.031+.233*brace,.443-.086*brace);
 const target=s<0?V(.036,.214,.49):V(-.092,.164,.571);
 const q=handBasis(V(-s*(.26+.78*adjust),.51+brace*.45,.91-.66*adjust),V(-s*.65,.91,-.27));
 armIK(o,A,B,C,guard.lerp(target,adjust),1-loosen,V(.42*s,-1,-.423),q);
 const closed=sat((.68+brace*.47)*(1-adjust)*(1-loosen));
 o.fingers.morphTargetInfluences[1]=closed;
 o.fingers.morphTargetInfluences[0]=mix(s>0?.94-.34*adjust:.98,1,loosen)*(1-closed)
}
function warmup(t,action){
 const grasp=smooth(.86,1.36,t)*(1-smooth(1.69,2.22,t));
 const free=smooth(1.69,2.33,t),power=smooth(.03,.65,action);
 const shift=sin(PI*smooth(1.31,1.69,t));
 const greet=free*(1-power),salute=smooth(1.82,2.41,t)*(1-smooth(3.01,3.73,t))*(1-power);
 return {
  smile:t>2.07&&t<2.86&&!leaving,focus:power*.71,
  body(r,b,h){
   r.rotation.y=0;
   b.position.y-=.063*power+.025*grasp;
   b.position.x-=.069*greet;
   b.rotation.set(.092*grasp+.154*power,-.121*grasp-.172*free+.29*power,-.072*free+.072*power);
   h.rotation.set(.38*grasp-.059*free+.121*power+.023*sin(t*2.41),.172*free-.17*power,-.126*free-.067*salute+.051*power)
  },
  step(o){
   if(o.s===1){
    const roll=.236*greet;
    o.boot.position.set(.238+.053*greet,.307*sin(roll),.036-.122*greet);
    o.boot.quaternion.setFromEuler(new T.Euler(roll,.23+.11*greet,0,'YXZ'))
   }
  },
  reach(o,A,B,C){
   const rest=(o.side<0?.86:.16)*free*(1-power);
   readyArms(o,A,B,C,grasp,power+.36*free*(1-power),rest);
   if(o.side===1){
    C.x-=.058*shift;C.y-=.024*shift;
    const wave=.113*sin(12.1*t);
    armIK(o,A,B,C,V(.754+wave,.802,.428),salute,V(.88,-1,-.28),handBasis(V(.35+wave*4,1,.08),V(-1,.42,.12)));
    o.fingers.morphTargetInfluences[0]*=1-salute;o.fingers.morphTargetInfluences[1]*=1-salute
   }
  }
 }
}
const vaultFloor=group(runway),lightBanks=[],pulseRings=[],bankLights=[];
const amethyst=mat('#342355',.23,.63),trackDark=mat('#1d1735',.68,.32);
const liveWhite=basic('#fff5ef'),liveLilac=basic('#b496ff');
function bloom(p,x,y,z,w,h,color,opacity){
 const light=plane(p,x,y,z,w,h,basic(color,{...additive,map:fuzzy,opacity}));
 light.receiveShadow=false;return light
}
{
 const g=vaultFloor;
 grad(g,0,3,-14,80,25,['#090622','#120c32','#492282','#1d0e38']);
 const groundMap=painted(512,512,(c,w,h)=>{
  c.fillStyle='#221437';c.fillRect(0,0,w,h);
  for(let j=0;j<6000;j++){c.fillStyle=j%2?'#ad8fe918':'#0a001c44';c.fillRect(j*73%512,(j*j*31+j*719)%511,1+(j%6),1)}
 });
 groundMap.wrapS=groundMap.wrapT=T.RepeatWrapping;groundMap.repeat.set(11,11);
 box(g,0,-.104,0,42,.2,44,mat('#ffffff',.32,.42,{map:groundMap}));
 for(let s of [-1,1]){
  for(let i=0;i<3;i++)box(g,s*(.99+i*.115),.001,-5,i===0?.027:.011,.002,23,i?amethyst:metalBand);
  // Racks stay in the wings, outside the lens path.
  const rack=group(g,s*2.79,0,-2.17);rack.rotation.y=-s*.72;
  for(const x of [-1.02,1.02]){
   box(rack,x,1.77,0,.11,3.55,.122,amethyst,.035);
   box(rack,x+.046,.04,0,.261,.078,.871,metalBand,.032);
   for(let k=0;k<18;k++)cyl(rack,x,.53+k*.159,.063,.021,.012,chrome,'z')
  }
  for(let h of [1.665,3.51])cyl(rack,0,h,.053,.042,h>3?2.15:2.817,chrome,'x');
  for(const a of [-1,1]){
   for(let k=0;k<3;k++)cyl(rack,a*(1.12+.084*k),1.665,.053,.407-.076*k,.082,k===1?trim:trackDark,'x');
   ring(rack,a*1.33,1.665,.053,.211,.014,chrome,'x')
  }
  for(let j=0;j<2;j++){
   box(rack,0,.26+j*.426,.24,1.89,.061,.437,amethyst);
   for(let i=-2;i<=2;i++){const d=weight(rack,1.15,metalBand);d.position.set(i*.365,.417+j*.426,.24);d.rotation.y=PI/2}
  }
  const side=group(g,s<0?-6.65:24,0,0);side.rotation.y=-s*PI/2;
  grad(side,0,3,-1,42,18,['#120825','#412475','#1c112e']);
  for(let j=-7;j<=7;j++){
   box(side,j*1.31,2.172,0,.099,4.345,.13,amethyst);
   box(side,j*1.31,2.172,.07,.032,4.345,.016,liveLilac)
  }
  for(let h of [.22,3.77])box(side,0,h,0,20,.065,.104,metalBand);
 }
 for(let i=0;i<6;i++){
  const z=-1.275-i*1.798,bank=group(runway,0,0,z);
  const lamp=basic('#211135'),aura=basic('#9b53ff',{...additive,map:fuzzy,opacity:0});
  lightBanks.push({lamp,aura});
  for(const s of [-1,1]){
   const x=s*3.63;
   box(bank,x,2.32,0,.173,4.64,.21,amethyst,.045);
   box(bank,x,2.32,.115,.057,4.63,.024,lamp);
   plane(bank,x,2.32,.135,.973,6.3,aura);
   const reflection=plane(bank,x,.005,1.34,.61,5.72,aura);reflection.rotation.x=-PI/2;
   const runwayX=s*(1.149+.06*(i%2));
   box(bank,runwayX,.009,1.34,.042,.015,1.725,lamp);
   box(bank,s*2.653,4.498,0,1.923,.041,.107,lamp);
   box(bank,s*.975,.008,1.46,.079,.014,.025,lamp)
  }
  flatten(bank)
 }
 const mist=bloom(g,0,2.72,-8,17,14,'#6438c5',.344);
 for(let s of [-1,1]){
  let o=bloom(g,1.54*s,2.66,-1.416,1.616,7.31,'#8576ff',.271);o.rotation.z=-s*.381;
  const sheen=bloom(g,s*1.47,.011,-1.76,.462,10,'#ac6bff',.356);sheen.rotation.x=-PI/2
 }
 for(let j=0;j<3;j++){
  const pool=ring(runway,.25,.013,1.196,1,j===1?.047:.012,basic(j?'#c7a0ff':'#ffffde',{...additive}));
  pulseRings.push(pool)
 }
 for(const c of ['#b477ff','#ffcc9d']){
  let light=new T.PointLight(c,0,5.2);runway.add(light);bankLights.push(light)
 }
 flatten(g)
}
const medal=pieces[0].clone(true);medal.visible=true;
const trophy=new T.Group();
cyl(trophy,0,.123,0,1.116,.243,amethyst);
ring(trophy,0,.241,0,1.056,.039,gold);
medal.position.y=1.223;medal.rotation.x=-.159;trophy.add(medal);
const headline=group(runway,0,3.958,.408),countMesh=group(headline);
const headlineGeometry=new T.ExtrudeGeometry(font.generateShapes(String(me.lessons),1.36),{
 depth:.194,bevelEnabled:true,bevelSize:.019,bevelThickness:.036,bevelSegments:4,curveSegments:12
});
headlineGeometry.center();headlineGeometry.computeBoundingBox();
const dim=headlineGeometry.boundingBox.getSize(V()),fit=min(3.22/dim.x,1.35/dim.y);
const quartz=new T.ShaderMaterial({
 uniforms:{shine:{value:0},lengthY:{value:dim.y}},
 vertexShader:`varying vec3 N;varying vec3 pos;
 void main(){N=normalize(normalMatrix*normal);pos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float shine,lengthY;varying vec3 N;varying vec3 pos;
 void main(){
 vec3 n=normalize(N);float y=pos.y/lengthY+.5;
 float q=y-.107*pos.x;
 vec3 col=mix(vec3(.41,.24,.93),vec3(.93,.84,1.),smoothstep(.08,.8,q));
 col=mix(col,vec3(1.,.96,.88),.88*smoothstep(.77,.96,q)+.77*(1.-smoothstep(-.04,.18,q)));
 col+=vec3(.22,.23,.14)*exp(-abs(q-.41)*32.);
 float l=dot(n,normalize(vec3(-.65,.9,.35)));
 vec3 edge=mix(vec3(.20,.035,.416),vec3(.85,.65,1.),smoothstep(-.87,.6,l));
 edge+=pow(abs(l),7.)*vec3(.87,.82,.53);
 col=mix(edge,col,smoothstep(.94,.989,n.z));
 col+=exp(-pow(abs(pos.x-.58*pos.y-shine)*3.45,2.))*.48;
 gl_FragColor=vec4(col,1.);}`
});
const digits=obj(countMesh,headlineGeometry,quartz);
digits.scale.setScalar(fit);digits.castShadow=false;
const under=obj(countMesh,headlineGeometry,mat('#a166ff',.22,.36),0,-.052,-.08);
under.scale.setScalar(fit);under.castShadow=false;
const unit=label(countMesh,'节  私  教  课',0,-.894,.235,1.227,.254,'#ffffd9');
const corona=bloom(headline,0,0,-.37,6.93,3.6,'#c670ff',.64);
const twinkles=[[-1.41,.399],[1.362,-.425],[.51,.69]].map(([x,y])=>{
 const s=new T.Sprite(new T.SpriteMaterial({map:starMap,...additive,color:'#fff3b2'}));
 countMesh.add(s);s.position.set(x*min(1,dim.x*fit/3.31),y,.214);return s
});
// Each streak terminates on the actual bevel of a lesson digit.
const tracers=group(headline),trailN=me.lessons,segments=11;
const trailXYZ=new Float32Array(trailN*segments*6),trailColors=new Float32Array(trailXYZ.length);
const heads=new Float32Array(trailN*3);
const lines=new T.BufferGeometry(),headsGeo=new T.BufferGeometry();
lines.setAttribute('position',new T.BufferAttribute(trailXYZ,3).setUsage(T.DynamicDrawUsage));
lines.setAttribute('color',new T.BufferAttribute(trailColors,3));
headsGeo.setAttribute('position',new T.BufferAttribute(heads,3).setUsage(T.DynamicDrawUsage));
const ribbon=new T.LineSegments(lines,new T.LineBasicMaterial({...additive,vertexColors:true}));
const flashHeads=new T.Points(headsGeo,new T.PointsMaterial({...additive,map:fuzzy,size:.099,color:'#fffbea'}));
ribbon.frustumCulled=flashHeads.frustumCulled=false;tracers.add(ribbon,flashHeads);
const railEnd=Array.from({length:trailN},(_,j)=>{
 const pos=headlineGeometry.attributes.position;
 const v=V().fromBufferAttribute(pos,Math.floor((j*.618034+.157)%1*pos.count)).multiplyScalar(fit);
 const hue=j%4===0?[1,.83,.41]:j%3?[.67,.356,1]:[.98,.845,1];
 for(let k=0;k<segments*2;k++){
  const m=pow(k/(segments*2),2);
  for(let l=0;l<3;l++)trailColors[(j*segments*2+k)*3+l]=hue[l]*m
 }
 return v
});
function showTraces(u){
 const exit=u>=5.03;
 tracers.visible=(u>1.32&&u<3.69)||(exit&&u<6.157);
 if(!tracers.visible)return;
 for(let j=0;j<trailN;j++){
  const v=railEnd[j],frac=j/trailN,a=TAU*frac*3.0,side=v.x>0?1:-1;
  const phase=exit?(u-5.03-frac*.271)/.59:(u-1.32-frac*.883)/1.177;
  let lastX,lastY,lastZ;
  for(let k=0;k<=segments;k++){
   const f=sat(phase-.276*(1-k/segments)),t=smooth(0,1,f),arc=sin(PI*t),r=1.318+cos(a)*.38;
   let x,y,z;
   if(exit){
    x=v.x*(1-t)+arc*r*cos(a+TAU*t);
    y=v.y*(1-t)+arc*r*.74*sin(a+TAU*t);
    z=.23+arc*.436
   }else{
    const close=smooth(.72,1,t),lane=side*(1.28+.398*sin(a+t*2.75));
    x=mix(lane+side*.964*arc,v.x,close);
    y=mix(-3.902,0,t)+arc*(.6+frac*.46)+v.y*close;
    z=mix(-5.7+2.117*frac,.21,t)-arc*1.45
   }
   if(k>0){
    const ix=(j*segments+k-1)*6;
    trailXYZ[ix]=lastX;trailXYZ[ix+1]=lastY;trailXYZ[ix+2]=lastZ;
    trailXYZ[ix+3]=x;trailXYZ[ix+4]=y;trailXYZ[ix+5]=z
   }
   lastX=x;lastY=y;lastZ=z
  }
  heads[j*3]=lastX;heads[j*3+1]=lastY;heads[j*3+2]=phase<=0||phase>=1?-80:lastZ
 }
 lines.attributes.position.needsUpdate=headsGeo.attributes.position.needsUpdate=true
}
const flare=bloom(runway,0,3.835,.85,6.8,1.99,'#fff5bd',0);
const footLight=bloom(runway,.25,.017,1.196,2.67,2.7,'#eaadff',0);footLight.rotation.x=-PI/2;
function ignite(u){
 const step=smooth(.014,.46,u),hit=smooth(.415,.486,u)*(1-smooth(.51,1.16,u)),settle=smooth(.43,1.28,u);
 const load=sin(PI*step),impactPose=sin(PI*smooth(.36,.84,u));
 const look=smooth(1.583,3.16,u),release=smooth(4.37,5.37,u),pop=smooth(2.86,3.438,u),collapse=smooth(5.21,5.982,u);
 const r=member.root,rest=restingTime(0);
 // Settle onto the lead foot, then punch the air on the deposit.
 const shift=smooth(4.18,5.16,u),curl=smooth(4.55,5.18,u);
 const gather=sin(PI*smooth(4.2,4.81,u))+.6*sin(PI*smooth(6.35,6.74,u));
 const punch=sin(PI*smooth(4.74,5.59,u))+.91*sin(PI*smooth(6.58,7.24,u));
 const sway=sin(rest*1.63),lift=sin(rest*2.46);
 const heel=.386*shift+.085*punch+.022*sway;
 r.position.set(0,0,.866);
 key.color.set('#ffe7e5');rim.color.set('#dcabff');key.intensity=2.26+.52*hit;
 rim.intensity=4.36+hit*3.34;scene.environmentIntensity=.412;
 footLight.material.opacity=.075+hit*.89;
 bankLights[0].position.set(.18,.346,1.66);bankLights[0].intensity=1.15+hit*4.43;
 bankLights[1].position.set(-.38,3.129,1.78);bankLights[1].intensity=1.5+pop*2.6;
 pulseRings.forEach((o,j)=>{
  const f=sat((u-.428-j*.059)/1.18);
  o.visible=f>0&&f<1;o.scale.setScalar(.187+5.23*(1-pow(1-f,2)));
  o.material.opacity=(1-f)*(j===1?.49:.97)
 });
 lightBanks.forEach(({lamp,aura},j)=>{
  const lit=smooth(.453+j*.16,.721+j*.16,u);
  lamp.color.set('#271641').lerp(new T.Color(j%2?'#996cff':'#ffdfa8'),lit*(1-.6*pop));
  aura.opacity=lit*.285
 });
 const size=pop*(1+.086*sin(PI*smooth(3.18,3.716,u)))*(1-collapse);
 countMesh.visible=size>.001;
 countMesh.scale.set(max(.001,size),max(.001,size),max(.001,size));
 countMesh.rotation.set(.232*(1-pop),-.9*(1-pop)+.092*sin(u*1.86),.084*(1-pop)-.23*collapse);
 unit.material.opacity=smooth(3.42,3.74,u)*(1-smooth(5.03,5.34,u));
 quartz.uniforms.shine.value=mix(-3,3,smooth(3.37,4.64,u));
 twinkles.forEach((o,i)=>o.scale.setScalar(.09+.32*pow(.5+.5*sin(i*2.163+u*5.93),3)));
 flare.material.opacity=.306*sin(PI*smooth(3.07,3.7,u))+.488*sin(PI*smooth(5.68,6.16,u));
  corona.material.opacity=.324*pop;
 showTraces(u);
 return {
  focus:1-settle,smile:u>3.665&&u<4.462||u>4.87&&u<5.73||u>6.47,
  body(root,b,h){
   root.rotation.y=-.076;
   b.position.set(.041*step+.081*shift+.012*sway,.878-.045*impactPose+.043*settle-.052*gather+.024*punch+.009*lift,.048+.063*step+.058*shift);
   b.rotation.set(.138*(1-settle)-.083*look+.135*gather+.119*release-.106*punch,
    -.184+.288*step+.354*look-.159*release+.13*punch+.029*sway,
    -.06*impactPose-.115*shift-.066*punch+.058*gather);
   h.rotation.set(.119*(1-settle)-.335*look+.301*release+.045*sin(u*3.97)+.094*gather-.062*punch,
    -.18+.382*look-.559*release-.078*punch,.065*look+.19*release+.105*punch)
  },
  step(o){
   const front=o.s===1;
   if(front){
    o.boot.position.set(.24,.107*load,.036+step*.283);
    o.boot.rotation.set(-.114*load,.16,0)
   }else{
    // Roll onto the forefoot, keeping the toe at the same depth.
    const tap=sin(PI*shift);
    o.boot.position.set(-.24-.069*shift,.307*sin(heel)+.052*tap+.037*punch,-.036+.307*(1-cos(heel)));
    o.boot.quaternion.setFromEuler(new T.Euler(heel,-.16-.159*shift,0,'YXZ'))
   }
  },
  reach(o,A,B,C){
   const s=o.side;
   readyArms(o,A,B,C,0,1-settle,.843*settle);
   if(s===-1){
    const fist=V(-.759-.115*punch,.68+.24*punch-.123*gather+.033*lift,.428-.098*punch);
    armIK(o,A,B,C,fist,curl,V(-.76,-1,-.18),handBasis(V(.143,1,.245),V(1,-.12,.26)));
    const amount=max(1-settle,curl);
    o.fingers.morphTargetInfluences[1]=amount;
    o.fingers.morphTargetInfluences[0]=1-amount
   }else{
    armIK(o,A,B,C,V(.348,.064,.131),shift,V(1,-.261,-.18),handBasis(V(-.875,-.45,.35),V(-.49,.89,.17)));
    o.fingers.morphTargetInfluences[0]=mix(o.fingers.morphTargetInfluences[0],.79,shift);
    o.fingers.morphTargetInfluences[1]*=1-shift;
   }
  }
 }
}
