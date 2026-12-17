import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),PI=Math.PI,TAU=2*PI,{sin,cos,pow,sqrt,abs,min,max}=Math,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
function smooth(a,b,x){let u=sat((x-a)/(b-a));return u*u*(3-2*u)}
function ease(t){return t<.5?4*t*t*t:1-pow(-2*t+2,3)/2}
const canvas=$('canvas');
let renderer;
try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false})}
catch(error){window.showFailure(true);throw error}
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.06,85),pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
scene.environment=pmrem.fromScene(room,.025).texture;pmrem.dispose();room.dispose();
function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
const world=group(scene),set=group(world),chars=group(world),plinth=group(world),props=group(world);
const key=new T.DirectionalLight(0xfff4eb,2.24),rim=new T.DirectionalLight(0xffcaed,2.7),hemi=new T.HemisphereLight(0xfff9ff,0xffded3,.76);
scene.add(hemi,key,rim);key.position.set(-3.8,7.3,5.4);rim.position.set(3.2,4.8,-4.3);key.castShadow=true;
Object.assign(key.shadow.camera,{left:-4.45,right:4.45,top:4.6,bottom:-3.8,near:1,far:18});key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.012;key.shadow.bias=-.00022;
const mats=new Map(),geos=new Map();
function mat(c,r=.45,m=0,extras={}){return new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...extras})}
function M(c){if(c?.isMaterial)return c;if(!mats.has(c))mats.set(c,mat(c));return mats.get(c)}
const basic=(c,o={})=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
const emit=(c,i=.5)=>mat(c,.33,.08,{emissive:c,emissiveIntensity:i});
const chrome=mat('#dbdefa',.16,.86),ice=mat('#fff8ff',.28,.12),coal=mat('#26243c',.41,.23),gold=mat('#ffb966',.22,.69),berry=mat('#f65f67',.36),rubber=mat('#3c3458',.59);
function cached(k,fn){if(!geos.has(k))geos.set(k,fn());return geos.get(k)}
function obj(p,geo,c,x=0,y=0,z=0,shadow=true){let o=new T.Mesh(geo,M(c));p.add(o);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;return o}
function box(p,x,y,z,w,h,d,c,r=0){return obj(p,cached([w,h,d,r].join(','),()=>r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)),c,x,y,z)}
function ball(p,x,y,z,w,h,d,c){let n=w>.35?36:w>.075?20:12;let o=obj(p,cached('ball'+n,()=>new T.SphereGeometry(1,n,n*.67|0)),c,x,y,z);o.scale.set(w,h,d);return o}
function cyl(p,x,y,z,r,h,c,axis='y',r2=r){let n=r>1?144:r>.3?48:r>.07?24:14;let o=obj(p,cached('c'+[r,h,r2,n],()=>new T.CylinderGeometry(r,r2,h,n)),c,x,y,z);if(axis==='z')o.rotation.x=PI/2;if(axis==='x')o.rotation.z=-PI/2;return o}
function ring(p,x,y,z,r,t,c,axis='y',span=TAU){
 let o=obj(p,cached('r'+[r,t,span],()=>new T.TorusGeometry(r,t,10,r>1?132:40,span)),c,x,y,z);if(axis==='y')o.rotation.x=-PI/2;else if(axis==='x')o.rotation.y=PI/2;return o
}
const editionMark=painted(1240,160,c=>{
 c.font='italic 900 135px Arial';c.fillStyle='white';c.fillText('M O M E N T S',16,130,1190)
});
$('header img').src=editionMark.image.toDataURL();
const insignia=painted(416,256,c=>{
 c.fillStyle='white';c.fill(new Path2D('M208 5L242 95L370 128L242 161L208 251L174 161L46 128L174 95Z'))
});
function gymMark(p,x,y,z,w,color='#ffffff',badge=false){
 const mesh=plane(p,x,y,z,w,w*(badge?32/52:40/310),basic(color,{map:badge?insignia:editionMark,transparent:true,depthWrite:false}));
 mesh.renderOrder=4;return mesh
}
const up=V(0,1,0);
function align(o,a,b){o.position.lerpVectors(a,b,.5);let dir=b.clone().sub(a);o.scale.y=dir.length();o.quaternion.setFromUnitVectors(up,dir.normalize());return o}
function bar(p,a,b,r,c,r2=r){return align(cyl(p,0,0,0,r,1,c,'y',r2),V(...a),V(...b))}
function curve(p,points,r,c){const path=new T.CatmullRomCurve3(points.map(a=>V(...a)));return obj(p,new T.TubeGeometry(path,points.length*4,r,7,false),c)}
function painted(w,h,fn){let ca=document.createElement('canvas');ca.width=w;ca.height=h;fn(ca.getContext('2d'),w,h);const t=new T.CanvasTexture(ca);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function plane(p,x,y,z,w,h,c){return obj(p,new T.PlaneGeometry(w,h),c,x,y,z,false)}
function label(p,text,x,y,z,w,h,color='#ffffff',italic=false){
 const t=painted(1024,256,(c,W,H)=>{c.font=(italic?'italic ':'')+'1000 168px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.translate(W/2,H/2);c.scale(930/c.measureText(text).width,1.31);c.fillText(text,0,7)});
 const l=plane(p,x,y,z,w,h,basic(0xffffff,{map:t,transparent:true,depthWrite:false}));l.renderOrder=4;return l
}
const fuzzy=painted(128,128,(c,w,h)=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'white');g.addColorStop(.35,'#ffffffbb');g.addColorStop(.72,'#ffffff35');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,w,h)});
function shade(p,x,y,z,w,d,alpha=.34){let o=plane(p,x,y,z,w,d,basic('#311339',{map:fuzzy,transparent:true,opacity:alpha,depthWrite:false}));o.rotation.x=-PI/2;return o}
function flatten(g){
 const meshes=new Map();g.updateWorldMatrix(true,true);const inv=g.matrixWorld.clone().invert();
 g.traverse(o=>{if(!o.isMesh||o.material.transparent||o.userData.keep)return;let id=o.material.uuid+o.castShadow;if(!meshes.has(id))meshes.set(id,[]);meshes.get(id).push(o)});
 for(const list of meshes.values()){
  if(list.length<2)continue;
  const geo=mergeGeometries(list.map(o=>(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))));
  if(!geo)continue;obj(g,geo,list[0].material,0,0,0,list[0].castShadow);for(let o of list)o.removeFromParent()
 }
}
const theme=[
 ['#d8cdff','#fcfbff','#8564eb','#a38aff','#987ac6','#ffe0ec','#835ec5','#e3ccff','#e1d9ff','#fff6ff','#f694b4'],
 ['#f5c486','#fff2d0','#347970','#5a9589','#ac6534','#ffebbf','#e9633f','#ffcf68','#fae0b8','#fff3cb','#ff845e'],
 ['#173075','#4562a5','#362f95','#12dfea','#382281','#292675','#7f72fa','#50fcff','#273976','#f5f6ff','#ff8946']
];
const tint=theme[0].map((x,i)=>mat(x,i===4||i===6?.23:.42,[4,6,7].includes(i)?.48:.1));
const [wall,milk,accent,pad,trim,floor,discs,led,sky,white,pep]=tint;
const metalBand=mat('#8876d6',.18,.52),glass=mat('#bba6ff',.15,.24,{transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide});
const styles=[group(world)];
let design=0;
function style(i){
 design=i;document.body.dataset.look=i;
 tint.forEach((m,j)=>{m.color.set(theme[i][j]);if([7,3,10].includes(j)){m.emissive.copy(m.color);m.emissiveIntensity=j===7?(i===2?1.95:.68):(i===2?.42:.04)}});
 metalBand.color.set(['#9972db','#b16734','#2d449d'][i]);glass.color.set(['#dfc8ff','#ffb864','#42caff'][i]);
 key.color.set([0xfff3ee,0xffdbb3,0xb5dcff][i]);rim.color.set([0xffcdf1,0xffb259,0x91fffe][i]);
 key.intensity=[2.12,2.44,1.77][i];rim.intensity=[2.65,3.5,3.34][i];scene.environmentIntensity=[.75,.66,.47][i];
 renderer.toneMappingExposure=[.91,.91,.97][i];
 wall.color.set('#b28cde');floor.color.set('#e2b5e1');pep.color.set('#ff7838');accent.color.set('#9761d4');
 metalBand.color.set('#bd7cf7');glass.opacity=.28;
 key.color.set('#ffe7d7');rim.color.set('#ffd3ff');rim.position.set(-2,4.25,-4.8);
 scene.fog=new T.FogExp2(0xffcaef,.008);
 scene.environmentIntensity=[.52,.46,.37][i];
 hemi.intensity=.49;key.intensity=2.17;rim.intensity=3.45;scene.environmentIntensity=.46;
 sky.color.set('#ffe5fd');
 styles.forEach((o,j)=>o.visible=i===j);
 all('[data-style]').forEach((e,j)=>e.setAttribute('aria-pressed',i===j))
}
