// Each sculpt sits on the same stamped weight plate.
const chapters=[
 [0,'年度训练','每一次发力，都算数',''],
 [8,'力量储蓄','最后一组，一起练','攒下的力量，藏在每次发力里。'],
 [16,'活力回报','身体年龄，'+(me.age??'—')+' 岁','体测单上，身体给了你另一种答案。'],
 [24,'年度高光','站上起点，试试身手','全年 '+me.races+' 次体能挑战  ·  '+me.race+' '+me.station],
 [32,'训练合伙人','谁陪你数完最后一组？','有些坚持，靠的是身边那句「再来一个」。'],
 [40,'健康足迹','两座城，同一个账户',me.locations.map(c=>c.name+' '+c.count+' 家').join('，')+'。每一练都算数。'],
 [48,'新体验','给健康账户添点新鲜感',me.firstLabel+'，第一次来到 MOVE。'],
 [56,'年度珍藏','你的坚持，有了模样',me.lessons+' 节私教课，'+me.days+' 个训练日。']
];
const duration=64.8,parts3D={};
const metrics=!me.hasTest?[]:[['骨骼肌','+'+me.muscle,'kg','肌肉存款，成功入账','骨骼肌增加 '+me.muscle+' kg，一组一组练出来的。'],['腰围','−'+me.waist,'cm','腰围的变化，也记一笔','体测记录里，腰围减少了 '+me.waist+' cm。'],['体脂率','−'+me.fat,'个百分点','这次，翻到体脂率','体脂率下降 '+me.fat+' 个百分点。'],['体重','−'+me.weight,'kg','账单里的体重记录','体重减少 '+me.weight+' kg。数字只记录变化的一部分。']];
const partners=me.trainers.map(c=>[c.name,c.count]);
let metric=0,partner=0,city=-1,film=0;
const lilac=mat('#ab81fc',.28,.25),ink3=mat('#442673',.36,.18),blossom=mat('#ff68a8',.26,.17),apricot=mat('#ff9459',.28,.35),aqua=mat('#76d7f6',.21,.36),honey=mat('#ffe18e',.22,.42);
const pearl=new T.MeshPhysicalMaterial({color:'#ffcbe7',metalness:.28,roughness:.2,clearcoat:1,iridescence:.95});
const shell=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`
 varying vec3 norm,eye;void main(){vec4 p=modelViewMatrix*vec4(position,1.);eye=-p.xyz;norm=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec3 norm,eye;void main(){
 vec3 n=normalize(norm),v=normalize(eye);float f=1.-max(dot(n,v),0.);
 vec3 tint=.78+.22*cos(vec3(.3,2.,4.)+f*9.+n.y*3.);
 float gleam=pow(max(0.,dot(n,normalize(vec3(-.45,.7,.55)))),72.);
 float rim=pow(f,1.7);gl_FragColor=vec4(tint+vec3(gleam+rim*.54),.105+rim*.9+gleam*.84);
 }`});
function seal(p,y,r){
 cyl(p,0,y,0,r,.138,trim);cyl(p,0,y+.08,0,r*.97,.068,ice);
 ring(p,0,y+.114,0,r*.86,.022,gold);ring(p,0,y-.037,0,r,.02,led)
}
function star3(p,x,y,z,r,c){
 const q=new T.Shape();q.moveTo(0,r);q.quadraticCurveTo(.1*r,.09*r,.78*r,0);q.quadraticCurveTo(.09*r,-.11*r,0,-r);q.quadraticCurveTo(-.1*r,-.09*r,-.78*r,0);q.quadraticCurveTo(-.09*r,.12*r,0,r);
 return obj(p,new T.ExtrudeGeometry(q,{depth:.034,bevelSize:.016,bevelThickness:.019,bevelSegments:3}),c,x,y,z)
}
function type3(g,word,h,depth,color){
 const mesh=letter(g,word,0,0,0,h,color);mesh.scale.z=depth;return mesh
}
function arcDots(p,r,n,c){
 for(let j=0;j<n;j++){const a=j*TAU/n;ball(p,r*cos(a),0,r*sin(a),.028,.028,.028,c)}
}
const sculptures=[null,group(world),group(world),group(world),null,group(world),group(world),null];
const tick=[];
{
 const p=sculptures[1],g=group(p,0,1.92,0),rim=group(g);
 parts3D.meter=g;
 cyl(g,0,0,0,1.305,.34,lilac,'z');cyl(g,0,0,.187,1.17,.064,ink3,'z');
 for(let s of [-1,1]){
  ring(rim,0,0,s*.18,1.245,.056,gold,'z');ring(rim,0,0,s*.22,1.07,.019,ice,'z');
  for(let j=0;j<48;j++){
   let a=j*TAU/48;
   box(rim,1.153*sin(a),1.153*cos(a),s*.21,.021,j%4?.072:.116,.023,j%4?milk:gold,.008).rotation.z=-a
  }
 }
 gymMark(g,0,.696,.232,1.15,'#f6d6ff');
 const nums=metrics.map(([k,num,u])=>{
  const m=group(g);type3(m,num.replace('−','-'),.495,1.5,ice).position.set(0,.071,.275);
  label(m,u,0,-.487,.238,u.length===2?.37:.86,.234,'#ffe299');return m
 });
 const bob=[];
 for(let s of [-1,1]){
  const d=weight(p,2.06,s===1?blossom:accent);d.position.set(1.43*s,1.8,.38);d.rotation.z=s*.55;d.rotation.y=-.43;bob.push(d);
  star3(p,s*1.6,2.07-s*.56,-.45,.18,honey)
 }
 flatten(rim);
 tick[1]=(u,t)=>{g.rotation.set(-.095,.34*cos(u*1.39)+TAU*smooth(0,1.19,u),-.076);g.position.y=1.93+.086*sin(t*2);
 const swing=sin(PI*variantProgress);
 rim.rotation.z=-u*.13+.85*swing;g.rotation.z+=.16*swing;
 nums.forEach((m,i)=>{m.visible=i===(variantProgress<.35?oldMetric:metric);m.scale.setScalar(1-.45*sin(PI*min(1,variantProgress/.7))+.09*sin(PI*smooth(.7,1,variantProgress))) });
 bob.forEach((d,i)=>{d.position.y=1.76+(i?.79:-.79)+.15*sin(t*2+i*3);d.rotation.x=t*.82})}
}
{
 const p=sculptures[2],g=group(p,0,1.92,0);parts3D.age=g;
 ball(g,0,0,0,1.395,1.395,1.395,shell).castShadow=false;
 const age=me.age==null?group(g):type3(g,String(me.age),1.08,4,blossom);age.position.set(-.028,.04,.23);
 label(g,'身体年龄',0,.897,.19,1.02,.306,'#753760');
 label(g,'岁',0,-.75,.27,.203,.31,'#753760');
 const path=group(g);path.rotation.z=.22;path.rotation.x=1.45;path.position.z=-.19;
 ring(path,0,0,0,1.68,.023,chrome);ring(path,0,0,0,1.746,.012,ice);arcDots(path,1.83,44,gold);
 for(let j=0;j<6;j++){const v=j*1.047;let r=j%2?.08:.134;ball(path,1.68*cos(v),0,1.68*sin(v),r,r,r,[pearl,lilac,gold][j%3])}
 for(const s of [-1,1]){
  star3(g,s*1.25,.94*s,.36,.191,gold);
  ball(g,1.61*s,-.87*s,-.23,.226,.226,.226,pearl)
 }
 flatten(path);
 tick[2]=(u,t)=>{g.position.y=1.93+.083*sin(u*2);g.scale.setScalar(1+.055*sin(4*u)*Math.exp(-u*.25));
 path.rotation.y=u*1.07;age.rotation.y=.2*sin(1.6*u)}
}
{
 const p=sculptures[3],track=group(p),sled=group(p),flags=[];
 Object.assign(parts3D,{sled,track});
 box(track,0,.05,0,2.51,.094,15,ink3,.044);
 for(let s of [-1,1]){
  for(let j=0;j<37;j++)box(track,s*.76,.106,-7.2+.4*j,.039,.014,.233,ice);
  box(track,s*1.152,.11,0,.081,.015,15,pep);
  box(track,s*1.21,1.76,.12,.193,3.4,.316,apricot,.058);
  box(track,s*1.21,1.34,.287,.093,2.08,.014,ice);
  for(let j=0;j<3;j++)box(track,s*1.21,2.05-j*.21,.304,.13,.078,.02,pep).rotation.z=.47;
  box(track,s*1.21,.19,.12,.45,.335,.61,trim,.074);
  for(let j=0;j<3;j++){
   const x=s*(2.36+j*.205),z=-2.91+j*.36;
   if(s<0){cyl(track,x,.557,z,.198,1.07,j%2?trim:lilac);cyl(track,x,1.09,z,.197,.038,gold)}
  }
 }
 for(let j=0;j<14;j++)for(let k=0;k<2;k++)box(track,(j-6.5)*.152,.114,.22+k*.151,.153,.016,.15,(k+j)%2?ice:coal);
 box(track,0,3.62,.12,2.96,.786,.45,pep,.12);
 box(track,0,3.62,.349,2.64,.564,.08,coal,.038);
 parts3D.timer=label(track,me.clock||'00:00:00',0,3.62,.393,2.40,.49,'#ffda8e');
 for(const s of [-1,1])gymMark(track,s*1.142,4.18,.123,.33,'#7e324a',true);
 label(track,me.race+' '+me.station,0,4.18,.118,1.83,.406,'#622344',true);
 for(let k of [-1,1]){
  box(sled,k*.46,.1,0,.156,.162,1.04,chrome,.062);
  for(let j of [-1,1]){
   const trimHeight=j<0?.146:0;
   cyl(sled,k*.46,.722-trimHeight/2,j*.369,.047,1.36-trimHeight,chrome);
   cyl(sled,k*.46,1.25-trimHeight,j*.369,.058,.361,trim)
  }
 }
 box(sled,0,.21,0,1.13,.131,.801,apricot,.044);
 cyl(sled,0,.784,0,.06,1.08,chrome);
 for(let j=0;j<4;j++){cyl(sled,0,.36+.153*j,0,.392,.15,j%2?apricot:pep);ring(sled,0,.413+.153*j,0,.39,.016,ice)}
 shade(sled,0,.012,0,1.6,1.75,.72);
 for(let j=0;j<47;j++)flags.push(box(p,0,0,0,.055,.135,.022,[honey,blossom,ice,aqua][j%4]));
 flatten(track);flatten(sled);
 const tape=box(p,0,1.42,.28,2.34,.12,.025,emit('#fff2be',1.3));
 const burst=new T.Sprite(new T.SpriteMaterial({map:fuzzy,color:'#ffeb9a',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 p.add(burst);burst.position.set(0,1.48,.69);
 tick[3]=u=>{const cut=smooth(3.11,3.54,u);tape.scale.x=1-cut;tape.visible=cut<1;burst.scale.setScalar(3.8*sin(PI*cut));sled.position.set(0,.124,sledZ(u));
 flags.forEach((q,j)=>{let f=(u-4.016-j%8*.056)/3.47;q.visible=f>0&&f<1;
 q.position.set((j%2?1:-1)*(1.1+sin(f*4+j)*.68),2.52+f*(4+j%6*.51)-9.6*f*f,.3+Math.cos(j)*.81+f);
 q.rotation.set(j+f*8,f*15,j+f*10)})}
}
{
 const p=sculptures[5],model=group(p),pins=[],caps=[];
 const river=mat('#83cbed',.27,.42);cyl(model,0,.067,0,2.131,.125,river);
 for(let s of [-1,1]){
  const bank=group(model,s*1.138,.175,-.17*s);
  cyl(bank,0,0,0,.935,.206,lilac);cyl(bank,0,.103,0,.91,.045,milk);ring(bank,0,.084,0,.923,.021,gold);
  for(let j=0;j<9;j++){
   const x=.63*cos(.69*j),z=.62*sin(.69*j),h=(2+j*7%5)*.153;
   const building=group(bank,x,.121,z);
   if(j%4===0){
    cyl(building,0,.178,0,.032,.34,trim);ball(building,0,.38,0,.156,.25,.156,aqua)
   }else{
    box(building,0,h/2,0,.28,h,.262,j%2?lilac:pearl,.029);
    for(let m=0;m<3;m++)box(building,0,h*(.268+m*.232),.134,.191,.039,.01,ice)
   }
  }
  const pin=group(p,s*1.138,2.05,-s*.17);
  const color=s<0?blossom:accent;
  cyl(pin,0,-.446,0,.319,.617,color,'y',.019);
  ball(pin,0,0,0,.427,.427,.17,color);
  cyl(pin,0,0,.164,.25,.027,ice,'z');
  const count=letter(pin,String((me.locations[s<0?0:1]||me.locations[0]).count),0,0,.19,.267,color);count.rotation.z=-.12;
  box(pin,0,.718,0,1.08,.385,.102,ink3,.05);
  label(pin,(me.locations[s<0?0:1]||me.locations[0]).name,0,.718,.061,.61,.33);
  gymMark(pin,0,-.492,.313,.203,'#ffffff',true);
  pins.push(pin);flatten(pin)
 }
 box(model,0,.254,.52,1.653,.088,.42,ice,.04);
 for(let z of [.34,.7]){
  for(let s of [-1,1]){
   box(model,.372*s,.64,z,.059,.878,.065,gold);
   for(let j=-2;j<=2;j++)bar(model,[.372*s,1.03,z],[.372*s+j*.156,.286,z],.01,trim)
  }
 }
 const route=Array.from({length:23},(_,i)=>[-1.138+2.276*i/22,1.33+.45*sin(PI*i/22),.17-.34*i/22]);
 for(let j=0;j<route.length;j++)caps.push(ball(p,...route[j],.048,.048,.048,gold));
 flatten(model);
 tick[5]=(u,t)=>{pins.forEach((g,i)=>{g.position.y=2.05+.078*sin(2.4*u+i);g.scale.setScalar((1+abs(cityAim())*((cityAim()>0)===(i===1)?.18:-.22))*(.32+.68*smooth(.04+i*.37,1+i*.37,u)))});
 caps.forEach((q,i)=>{q.visible=u>.42+i*.064;q.scale.setScalar(.048+.059*Math.exp(-(((t*12)%30-i)**2)/3))})}
}
{
 const p=sculptures[6],system=group(p,0,1.82,0),rings=group(system),moons=group(system);
 const reel=group(system);parts3D.system=system;
 for(let j=0;j<24;j++){
  const strip=group(reel);strip.rotation.y=j*TAU/24;
  box(strip,0,0,1.77,.443,.465,.045,j%2?apricot:honey,.021);
  for(let y of [-.181,.181])for(let k=-1;k<=1;k++)box(strip,k*.12,y,1.798,.073,.052,.016,ice,.007);
  if(j%2===0)gymMark(strip,0,0,1.801,.29,'#a54a28',true)
 }
 flatten(reel);
 const globe=ball(system,0,0,0,1.186,1.186,1.186,apricot);
 ball(system,0,0,0,1.27,1.27,1.27,shell).castShadow=false;
 for(let j=0;j<10;j++){
  let y=(j-4.5)*.199;ring(system,0,y,0,sqrt(1.4-y*y),.012,honey)
 }
 for(let j=0;j<6;j++)ring(rings,0,0,0,1.42+j*.119,j===1?.085:.018,[ice,gold,pearl][j%3]);
 arcDots(rings,2.157,47,milk);
 const brand=type3(system,'MOVE',.389,2.6,milk);brand.position.set(0,.169,1.292);brand.rotation.z=.158;
 for(let i=0;i<me.groups;i++){
  const spin=group(moons);spin.rotation.y=i*TAU/me.groups;
  const g=group(spin,1.856,0,0);
  ball(g,0,0,0,.217,.217,.217,i%2?lilac:pearl);
  weight(g,.567,i%2?gold:pep).position.z=.199;
 }
 for(let s of [-1,1])star3(p,1.33*s,2.89-s*.293,-.27,.218,honey);
 flatten(moons);flatten(rings);
 tick[6]=(u,t)=>{system.position.y=1.845+.107*sin(t*1.6);rings.rotation.set(.295,0,.241);moons.rotation.set(.295,u*.724,.241,'ZXY');
 const blend=mix(oldFilm,film,variantProgress);
 reel.visible=blend>0;reel.scale.setScalar(blend);reel.rotation.set(-.27,.25*u+.6*(1-blend),-.21);
 moons.visible=rings.visible=blend<1;moons.scale.setScalar(1-blend);rings.scale.setScalar(1-blend);
 brand.rotation.z=.147+.043*sin(t*2);system.rotation.y=.19*sin(u*1.86)+blend*PI*.07}
}
