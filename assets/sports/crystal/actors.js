function weight(p,size,color=discs){
 const g=group(p);g.scale.setScalar(size);
 cyl(g,0,0,0,.039,.54,chrome,'x');
 for(const k of [-1,1]){
  for(let j=0;j<2;j++){let x=k*(.16+j*.058);cyl(g,x,0,0,.126-j*.014,.063,color,'x');ring(g,x+k*.024,0,0,.112-j*.014,.011,milk,'x')}
  cyl(g,k*.26,0,0,.045,.033,chrome,'x');cyl(g,k*.278,0,0,.022,.008,coal,'x')
 }
 return g
}
function tuft(p,pts,r,c,thin=.65){
 const path=new T.CatmullRomCurve3(pts.map(v=>V(...v)));const geo=new T.TubeGeometry(path,15,r,10,false),pos=geo.attributes.position;
 for(let i=0;i<=15;i++){let u=i/15,center=path.getPointAt(u),f=.012+.988*pow(sin(PI*u),.42)*(1.3-.67*u);
 for(let j=0;j<=10;j++){let k=i*11+j,d=V().fromBufferAttribute(pos,k).sub(center);pos.setXYZ(k,center.x+d.x*f,center.y+d.y*f,center.z+d.z*f*thin)}}
 geo.computeVertexNormals();return obj(p,geo,c)
}
function actor(left){
 const sign=left?1:-1,root=group(chars,-sign*.979,0,left?.49:.415);
 root.rotation.y=sign*.18;
 const skin=mat(left?'#ffb786':'#ed9562',.52),peach=mat(left?'#f58775':'#db7055',.55);
 const hair=mat(left?me.locks[0]:'#231b25',.31),hair2=mat(left?me.locks[1]:'#302532',.36),shoes=left?outfit:pep;
 const dark=mat('#161831',.6),shirt=left?outfit:dark,pants=left?mat(me.pants,.6):mat('#303351',.52),eyes=mat('#21162a',.22),lip=mat('#70313b',.6);
 const spine=group(root,0,.73,0),body=group(spine),head=group(spine,0,1.091,.014),face=group(head),coif=group(head);
 const feet=[],legs=[],limbs=[],lids=[],brows=[],smile=[],blush=[];
 const broad=!left||sporty,v=broad?1.08:1;head.scale.setScalar(broad?.914:.938);
 shade(root,0,.012,0,1.36,.84,.284);
 for(let s of [-1,1]){
 const boot=group(root,s*.238,0,s*sign*.036);boot.rotation.y=.23*s;boot.scale.set(1.11,1.02,1.11);
 shade(boot,0,.017,.065,.55,.75,.54);
 sneaker(boot,shoes,left);
 const shin=group(root),calf=group(shin);calf.rotation.x=-PI/2;calf.position.y=-.5;
 lastShape(calf,[[0,.082,-.08,.078],[.28,.09,-.09,.09],[.57,.11,-.094,.117],[.76,.111,-.096,.116],[1,.101,-.093,.096]],.96,skin);
 const thigh=cyl(root,0,0,0,.141,1,skin,'y',.104),hem=cyl(root,0,0,0,.144,1,pants,'y',.157),knee=ball(root,0,0,0,.106,.104,.106,skin);
 const piping=cyl(root,0,0,0,.149,1,left?binding:pep);
 legs.push({s,boot,shin,thigh,hem,piping,knee});flatten(boot)
 }
 box(body,0,.002,0,.539,.214,.363,pants,.092);
 const jersey=group(body);jersey.rotation.x=-PI/2;
 lastShape(jersey,[[.04,.249,-.152,.15],[.09,.273,-.177,.159],[.145,.267,-.179,.164],[.224,.246,-.157,.156],[.306,.263,-.172,.168],[.406,.314,-.205,.183],[.472,.354,-.211,.186],[.517,.339,-.191,.174],[.56,.273,-.158,.161],[.594,.159,-.136,.131]].map(([h,x,f,b])=>[h,x*v,f,b]),.87,shirt);
 const seam=ring(body,0,.098,0,.269*v,.016,left?binding:pep);seam.scale.y=.637;
 cyl(body,0,.634,0,.136,.224,skin);
 const collar=ring(body,0,.587,0,.159,.022,left?milk:pep);collar.scale.y=.86;
 if(left){
  gymMark(body,.043,.402,.213,.156,'#ffffff',true);
  gymMark(body,0,.437,-.195,.408).rotation.y=PI;
  for(const s of [-1,1]){
   curve(body,[[s*.203,.555,.12],[s*.209,.46,.172],[s*.168,.29,.132],[s*.195,.112,.131]],.009,binding);
   curve(body,[[s*.184,.045,.135],[s*.23,.013,.105],[s*.263,-.047,.055]],.012,binding)
  }
 }else{
  gymMark(body,0,.434,.218,.377);
  label(body,'COACH',0,.353,.209,.22,.052,'#ffdfbb');
  gymMark(body,0,.432,-.195,.401).rotation.y=PI;
 }
 const geo=new T.SphereGeometry(1,80,56),pt=geo.attributes.position,rgb=[];
 const base=new T.Color(left?'#ffc097':'#efa270'),flush=new T.Color(left?'#fc5557':'#eb5146'),shadeColor=new T.Color('#c86952');
 for(let i=0;i<pt.count;i++){
 const x=pt.getX(i),y=pt.getY(i),z=pt.getZ(i),u=abs(x);
 const cheek=Math.exp(-(((u-.57)/.216)**2+((y+.297)/.163)**2))*smooth(.1,.62,z);
 pt.setXYZ(i,x*.545*(1+.036*Math.exp(-(((y+.32)/.24)**2))),y*.49,.02+z*.506);
 const col=base.clone().lerp(flush,cheek*.82).lerp(shadeColor,.3*smooth(.08,.6,y)+.24*smooth(.7,1,-y));rgb.push(col.r,col.g,col.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();obj(face,geo,mat(0xffffff,.59,0,{vertexColors:true}));
 for(const s of [-1,1]){
 ball(face,.523*s,-.071,.001,.101,.115,.082,skin);
 ball(face,.566*s,-.062,.055,.033,.065,.024,peach);
 const eye=group(face,.206*s,-.042,.488);eye.rotation.y=.38*s;
 ball(eye,0,0,0,.052,.073,.022,eyes);ball(eye,-.013,.03,.022,.014,.016,.006,basic('#fff'));
 ball(eye,.022,-.023,.021,.006,.007,.003,ice);
 if(left&&!sporty)curve(eye,[[0,.062,.012],[.04*s,.051,.006],[.071*s,.064,0]],.008,eyes);
 lids.push(eye);
 const happy=group(face,.208*s,-.045,.488);happy.rotation.y=.38*s;
 curve(happy,[[-.064,-.029,0],[-.05,.004,.003],[-.025,.026,.005],[0,.033,.006],[.025,.026,.005],[.05,.004,.003],[.064,-.029,0]],.015,eyes);smile.push(happy);
 if(left&&!sporty)for(let j=0;j<2;j++)curve(happy,[[.048*s,.011,.006],[.069*s,.014+.013*j,.005],[.084*s,.02+.021*j,.004]],.0085,eyes)
 brows.push(tuft(face,[[s*.122,.079,.506],[s*.162,.106,.495],[s*.225,.113,.469],[s*.291,.08,.434]],left?.019:.032,hair,.58));
 for(let j=0;j<3;j++){
  const x=s*(.285+.023*j),y=-.145+.004*sin(j),z=.024+.506*sqrt(1-(x/.562)**2-(y/.49)**2);
  const dab=ball(face,x,y,z,.004,.012,.005,left?'#ffb1a1':'#ffac91');dab.rotation.z=-.37
 }
 }
 ball(face,0,-.106,.514,.026,.018,.017,skin);
 const mouth=group(face,0,-.168,.497);mouth.rotation.x=.36;
 curve(mouth,[[-.058,.016,0],[-.026,-.006,.004],[.012,-.009,.006],[.048,.004,.002],[.064,.021,0]],.009,lip);
 const laugh=group(face,0,-.18,.5);laugh.rotation.x=.37;
 const grin=new T.Shape();grin.moveTo(-.096,.059);grin.quadraticCurveTo(0,.032,.096,.059);grin.bezierCurveTo(.085,-.13,-.085,-.13,-.096,.059);
 obj(laugh,new T.ShapeGeometry(grin),mat('#721d26',.78));ball(laugh,0,-.039,.005,.061,.032,.006,'#ff747d');
 ball(coif,0,.108,-.126,.576,.511,.5,hair);
 ball(coif,0,.293,-.032,.568,.339,.527,hair);
 for(const s of [-1,1]){
 const side=ball(coif,s*.472,.089,.086,.112,.273,.234,hair);side.rotation.z=-s*.12;
 if(left&&!sporty){tuft(coif,[[s*.342,.338,.22],[s*.468,.208,.31],[s*.478,-.072,.286],[s*.45,-.26,.25]],.073,hair2)}
 }
 const crop=left?coif:group(head);
 if(left&&!sporty){
 const bun=group(coif,-.21,.562,-.288);bun.rotation.z=.43;
 if(me.hair==='pony'){
  bun.position.set(0,.415,-.43);bun.rotation.z=0;
  ball(bun,0,.037,0,.219,.184,.165,hair2);
  for(let i=-1;i<=1;i++)tuft(bun,[[.05*i,0,0],[.114*i,.06,-.198],[.162*i,-.182,-.286],[.168*i,-.532,-.283],[.18*i,-.747,-.12]],.154,hair,.84);
  ring(bun,0,-.023,.034,.17,.055,binding,'z')
 }else{
  ball(bun,0,.077,0,.316,.27,.27,hair);
  for(let i=-1;i<=1;i++){let o=ball(bun,i*.124,.064,.015,.159,.286-.033*abs(i),.269-abs(i)*.023,i?hair:hair2);o.rotation.z=-.2}
  ring(bun,0,-.118,0,.247,.049,binding);
 }
 tuft(coif,[[-.23,.54,.194],[-.14,.437,.434],[.048,.32,.508],[.11,.234,.483],[.071,.149,.493]],.138,hair2,.64);
 tuft(coif,[[-.16,.55,.142],[.092,.444,.402],[.221,.332,.435],[.249,.246,.414],[.203,.163,.467]],.121,hair,.72);
 tuft(coif,[[.054,.539,.15],[.296,.403,.326],[.373,.232,.332],[.415,.109,.315]],.116,hair2,.7);
 tuft(coif,[[-.08,.53,.22],[-.239,.406,.38],[-.325,.225,.418],[-.436,.084,.31]],.145,hair,.7);
 tuft(coif,[[-.37,.26,.29],[-.442,.044,.343],[-.406,-.144,.341],[-.34,-.205,.36]],.067,hair2);
 tuft(coif,[[-.33,.53,-.315],[-.491,.095,-.361],[-.541,-.187,-.379],[-.467,-.258,-.423]],.114,hair);
 const cans=group(coif);
 curve(cans,[[-.577,0,0],[-.554,.313,-.05],[-.363,.568,-.05],[0,.653,-.01],[.363,.568,-.05],[.554,.313,-.05],[.577,0,0]],.049,binding);
 for(const s of [-1,1]){
 let h=group(cans,.571*s,-.045,.029);
 cyl(h,0,0,0,.194,.098,trim,'x');ball(h,s*.056,0,0,.078,.188,.171,binding);
 cyl(h,s*.12,0,0,.122,.037,milk,'x');ring(h,s*.138,0,0,.103,.009,chrome,'x');
 bar(h,[s*.146,0,-.071],[s*.146,0,.071],.009,outfit);
 for(const k of [-1,1])box(h,s*.146,0,.044*k,.013,.072,.025,accent,.005);
 }
 }else{
 tuft(crop,[[-.406,.145,.305],[-.309,.341,.388],[-.178,.502,.323],[-.334,.637,.183]],.158,hair2,.86);
 tuft(crop,[[-.251,.207,.414],[-.12,.415,.445],[-.143,.563,.315],[-.337,.699,.272]],.191,hair,.94);
 tuft(crop,[[-.19,.214,.459],[.063,.405,.444],[.076,.585,.356],[-.121,.747,.222]],.184,hair2,.95);
 tuft(crop,[[.032,.256,.482],[.243,.385,.407],[.303,.532,.215],[.144,.642,.026]],.148,hair,.94);
 tuft(crop,[[.177,.365,.396],[.368,.38,.326],[.511,.269,.211],[.59,.2,.081]],.146,hair2,.87);
 tuft(crop,[[.227,.296,.418],[.432,.274,.346],[.491,.12,.201],[.575,.049,.147]],.096,hair,.87);
 tuft(crop,[[-.296,.216,.401],[-.465,.329,.232],[-.546,.229,.095],[-.604,.16,.074]],.098,hair,.87);
 }
 if(left&&sporty){
  const band=ring(coif,0,.119,0,.558,.043,binding);band.scale.y=.91;
  for(const s of [-1,1])ball(coif,.575*s,-.091,.123,.046,.055,.039,binding)
 }
 if(left){
  if(me.gear==='ribbon'){
   for(const s of [-1,1])ball(coif,.159*s,.479,-.457,.184,.109,.123,binding).rotation.z=s*.32
  }
  if(me.gear==='bib'){
   box(body,0,.325,.217,.327,.195,.038,ice,.018);
   label(body,'026',0,.333,.241,.275,.144,'#1f3451')
  }
  if(['gold','star','pin'].includes(me.gear)){
   const token=group(body,-.155,.439,.193);
   cyl(token,0,0,0,.068,.034,gold,'z');ring(token,0,0,.016,.056,.008,ice,'z');
   label(token,me.gear==='gold'?'★':me.gear==='pin'?'N':'1',0,0,.021,.065,.081,'#522880')
  }
 }
 flatten(coif);flatten(body);
 const accentBand=mat('#ef8065',.28,.32),updo=group(head);
 if(!left){
  tuft(updo,[[-.24,.51,.19],[-.16,.438,.437],[.04,.34,.49],[.38,.18,.35]],.151,hair2,.72);
  tuft(updo,[[-.14,.53,.22],[-.27,.37,.406],[-.4,.19,.37],[-.48,-.09,.29]],.128,hair,.74);
  ball(updo,0,.676,-.325,.34,.337,.32,hair2);
  ring(updo,0,.542,-.325,.295,.041,accentBand);
  for(const s of [-1,1])tuft(updo,[[s*.45,.23,.22],[s*.52,-.03,.23],[s*.49,-.36,.18],[s*.38,-.46,.14]],.085,hair)
 }
 function dress(person){
  updo.visible=person.style==='bun';crop.visible=!updo.visible;accentBand.color.set(person.color);updateBoard(person)
 }
 for(const side of [-1,1]){
 const sleeve=cyl(spine,0,0,0,.123,1,shirt,'y',.137);
 const band=cyl(spine,0,0,0,.126,1,left?milk:pep);
 const shoulder=ball(spine,side*(broad?.353:.326),.441,0,.133,.131,.133,shirt);
 const upper=cyl(spine,0,0,0,.089,1,skin,'y',.102);
 const fore=cyl(spine,0,0,0,.074,1,skin,'y',.09);
 const elbow=ball(spine,0,0,0,.091,.091,.091,skin),wrist=cyl(spine,0,0,0,.085,1,left?outfit:accentBand);
 const hand=group(spine),held=group(hand);let fingers;
 if(side===sign||left){
  fingers=obj(hand,sculpt,skin);fingers.scale.x=side
 }
 if(side!==sign){
  if(left)grip(held,skin);else logbook(held,skin);
  flatten(held)
 }
 const joint=ball(spine,0,0,0,.074,.074,.074,skin);
 const cuff=ring(spine,0,0,0,.077,.009,left?binding:pep);
 const accessory=group(spine);
 if(left&&side===-1){
  if(me.gear==='watch'||me.gear==='gold'){
   cyl(accessory,-.027,0,.071,.071,.036,coal,'z');ring(accessory,-.027,0,.094,.068,.008,gold,'z');
   bar(accessory,[-.027,0,.097],[-.027,.045,.097],.006,ice)
  }
  if(me.gear==='wraps')for(let j=-1;j<=1;j++)cyl(accessory,0,.024*j,0,.088,.011,binding)
 }
 limbs.push({side,sleeve,band,shoulder,upper,fore,elbow,wrist,hand,joint,cuff,fingers,held,accessory})
 }
 function pose(t,beat,joy,turn,flex,empty=false,greeting=false,strike=0,act=null,offer=1){
 const rest=act?.rest||0,live=t+(act?.idle||0)+rest;
 const breathe=sin(live*3.31+(left?0:.86))*.009+.018*sin(rest*2.46),settle=sin(beat*PI);
 const squat=left?.038*(1-flex)*(1-joy):.015*sin(t*2.25);
 const lean=beat;
 spine.position.set(sign*(lean*(left?.129:.107)-(greeting?.049:0)),.943+breathe-squat-.043*beat,.084*beat);
 spine.rotation.x=0;spine.rotation.z=sign*(-.079*beat+(greeting?.062:.011)*cos(t*1.9));
 spine.rotation.y=sign*(.099*turn+.024*sin(t*1.81));
 root.rotation.y=sign*(.205+.123*turn);
 head.rotation.y=sign*(.18*turn+.023+.056*sin(t*1.8));
 head.position.y=1.094;
 head.rotation.x=(left?.13*(1-flex)*(1-joy):.025)+.032*sin(t*3.4)-.068*beat;
 head.rotation.z=sign*(-.038*joy+.107*beat+.029*cos(2.1*t));
 coif.rotation.z=.014*sin(t*4)*sign;
 if(act)act.body(root,spine,head);
 if(rest>0){
  const weight=.024*sin(rest*1.63);
  spine.rotation.z+=weight;spine.rotation.x+=.015*sin(rest*2.46);
  head.rotation.y+=.083*sin(rest*1.31)*sign;head.rotation.z-=weight*1.84;
  head.rotation.x+=.044*sin(rest*2.46);
  coif.rotation.z+=.028*sin(rest*2.46-.23)*smooth(0,.3,rest)
 }
 const happy=act?.smile??((t>6.64&&t<8.04)||joy>.98);
 for(let i=0;i<2;i++){const v=lids[i];v.visible=!happy;smile[i].visible=happy;v.scale.y=(1+.24*(act?.wonder||0))*(1-.965*pow(max(0,cos(2.08*live+(left?2.5:1.25))),95));const focus=act?.focus||0;brows[i].rotation.z=(i?1:-1)*focus*.22;brows[i].position.y=-.061*focus+.035*(act?.wonder||0)}
 mouth.scale.set(1-.31*(act?.focus||0),1-.81*(act?.focus||0),1);head.rotation.x-=.076*(act?.wonder||0);
 mouth.visible=!happy;laugh.visible=happy;
 for(const o of legs){
  const hop=left&&o.s===-1?beat:0;
  o.boot.position.set(o.s*(.238+.222*hop),.293*hop,o.s*sign*.036-.349*hop);
  o.boot.position.applyAxisAngle(up,-sign*.123*turn*(1-hop));
  o.boot.rotation.x=hop*.68;o.boot.rotation.z=-hop*.44;o.boot.rotation.y=.23*o.s-sign*.123*turn*(1-hop);
  if(act)act.step(o);
  o.boot.children[0].visible=o.boot.position.y<.06;
  const a=V(o.s*.14,0,0).applyQuaternion(spine.quaternion).add(spine.position);
  const e=o.boot.localToWorld(V(0,.293,0));root.worldToLocal(e);
  const delta=e.clone().sub(a),axis=delta.clone().normalize();
  const kneeDir=V(o.s*.179,0,1);kneeDir.addScaledVector(axis,-kneeDir.dot(axis)).normalize();
  const d=max(.01,delta.length()),upperLen=left?.367:.371,lowerLen=left?.316:.32;
  const along=(d*d+upperLen**2-lowerLen**2)/(2*d);
  const k=a.clone().addScaledVector(axis,along).addScaledVector(kneeDir,sqrt(max(.0016,upperLen**2-along**2)));
  o.knee.position.copy(k);align(o.shin,e,k);align(o.thigh,k,a);align(o.hem,a,k.clone().lerp(a,.415));align(o.piping,k.clone().lerp(a,.425),k.clone().lerp(a,.481))
 }
 spine.updateWorldMatrix(true,false);
 for(const o of limbs){
 const s=o.side,high=s===sign||empty;
 const reach=s===sign?beat:0;
 o.shoulder.position.set(s*(broad?.353:.326),.441+.11*reach,reach*(left?.113:.138));
 const A=o.shoulder.position.clone();
 if(o.fingers){o.fingers.visible=high;o.fingers.morphTargetInfluences[1]=0}
 o.held.visible=!high;
 let C,B;o.hand.scale.setScalar(1);
 if(greeting){
 const wave=sin(t*2.42)*.034*(1-strike);
 if(s===1){
  C=V(.466+wave*.36,-.225,.184).lerp(V(.646+wave,.706+.033*cos(t*2.42),.495),offer);
  C.z+=.13*sin(PI*offer);
  C.lerp(V(.303,.711,.879),strike);
  const axis=C.clone().sub(A).normalize(),d=C.distanceTo(A);
  const pole=V(1,-1,-.25);pole.addScaledVector(axis,-pole.dot(axis)).normalize();
  B=A.clone().lerp(C,.471).addScaledVector(pole,sqrt(max(.004,.441**2-(d*.471)**2)));
  o.hand.scale.setScalar(1+.1*offer);o.hand.rotation.set(mix(-.42,.07,offer),mix(-.43,-PI/2+.21*(1-strike),offer),mix(2.68,-.21-wave,offer),'ZXY');
  o.fingers.morphTargetInfluences[0]=.76
 }else{
  B=V(-.569,.135,-.049);C=V(-.38,-.094,.224);
  o.hand.rotation.set(-.52,.43,-2.68,'YXZ');o.fingers.morphTargetInfluences[0]=.92
 }
 }else if(high){
 const yaw=.52;
 const target=spine.worldToLocal(V(-sign*.058*cos(yaw),2.022,.866+sign*.058*sin(yaw)));
 const local=V(s*.474,-.384,.177);
 C=local.lerp(target,beat);C.y+=settle*.067;C.z+=.24*settle;C.x-=s*.238*settle;
 handPose(o,spine,s,beat,settle,yaw);
 const mid=C.clone().lerp(A,.5),unit=C.clone().sub(A).normalize();
 const bend=V(s*.39,-.42,-.354).lerp(V(-s*.54,-.82,.263),smooth(.33,.9,beat));
 bend.addScaledVector(unit,-bend.dot(unit)).normalize();
 const elbow=mid.addScaledVector(bend,sqrt(max(.003,.441**2-A.distanceToSquared(C)/4)));
 B=elbow;
 }else{
 B=V(s*.413,.031,.037);
 C=V(s*.443,-.21,.235);
 if(left){
 const angle=.37+1.86*flex*(1-joy*.85)+beat*1.54;
 B.set(s*.449,.028,.077+.056*flex);
 o.hand.rotation.set(PI/2-angle,-.092,-.045,'YXZ');
 C.copy(B).add(V(0,0,.408).applyQuaternion(o.hand.quaternion));
 }else{C.set(s*.473,.024,.406);o.hand.rotation.x=-.16}
 }
 if(o.wrap)o.wrap.visible=false;
 if(act&&high)act.reach(o,A,B,C,spine);
 o.hand.position.copy(C);o.elbow.position.copy(B);
 const end=C.clone().add(V(...(o.wrap?.visible?[0,-.025,-.106]:high?[0,-.063,0]:left?[0,-.012,-.103]:[0,.022,-.064])).applyQuaternion(o.hand.quaternion));
 o.joint.visible=!high;o.joint.position.copy(end);
 const seam=B.clone().lerp(end,high?.952:.87);
 align(o.upper,A,B);align(o.sleeve,A,A.clone().lerp(B,.61));align(o.band,A.clone().lerp(B,.53),A.clone().lerp(B,.612));align(o.fore,B,B.clone().lerp(end,.83));align(o.wrist,B.clone().lerp(end,.59),seam);
 o.accessory.position.copy(o.wrist.position);o.accessory.quaternion.copy(o.wrist.quaternion);
 o.cuff.position.copy(seam);o.cuff.quaternion.copy(o.wrist.quaternion);o.cuff.rotateX(PI/2)
 }
 }
 return {root,dress,pose,grasp:limbs.find(o=>o.side!==sign).hand,limbs,legs,head,spine}
}
const member=actor(true),coach=actor(false);
