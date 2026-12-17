import {MarchingCubes} from 'three/addons/objects/MarchingCubes.js';
// One continuous toy hand. Local +Y points to the fingertips, +Z to the thumb.
function sculptHand(){
 const n=56,volume=new MarchingCubes(n,ice,false,false,25000);
 volume.isolation=0;
 const span=.188,oy=.033,step=2*span/n;
 const bones=[];
 function bone(a,b,r,t,k){
  const [x,y,z]=a,dx=b[0]-x,dy=b[1]-y,dz=b[2]-z;
  bones.push({x,y,z,dx,dy,dz,h:1/(dx*dx+dy*dy+dz*dz),r,t,k})
 }
 for(let j=0;j<4;j++){
  const z=(j-1.5)*.043,h=[.119,.148,.163,.145][j],w=[.022,.024,.0245,.024][j];
  bone([.001,.035,z],[.008,h*.72,z*1.13],w*1.2,w,.009);
  bone([.008,h*.72,z*1.13],[.032,h,z*1.26],w,w*.91,.006)
 }
 bone([.009,-.038,.05],[.013,.002,.086],.041,.033,.021);
 bone([.013,.002,.086],[.014,.043,.113],.033,.027,.012);
 for(let k=0,i=0;k<n;k++)for(let j=0;j<n;j++)for(let l=0;l<n;l++,i++){
  const x=l*step-span,y=j*step-span+oy,z=k*step-span;
  // Smooth unions keep the wrist and knuckles free of sphere seams.
  let d=.054*(1-sqrt((x/.054)**2+((y-.001)/.093)**2+(z/.096)**2));
  const base=.064-sqrt((x+.015)**2+(y+.055)**2+z*z);
  d=max(d,base)+.006*max(0,1-abs(d-base)/.024)**2;
  for(const b of bones){
   const X=x-b.x,Y=y-b.y,Z=z-b.z;
   const u=sat((X*b.dx+Y*b.dy+Z*b.dz)*b.h);
   const f=mix(b.r,b.t,u)-sqrt((X-u*b.dx)**2+(Y-u*b.dy)**2+(Z-u*b.dz)**2);
   d=max(d,f)+.25*b.k*max(0,1-abs(d-f)/b.k)**2
  }
  volume.field[i]=min(d,y+.109)
 }
 volume.update();
 const geo=new T.BufferGeometry();
 for(const attr of ['position','normal']){
  const a=volume.geometry.attributes[attr].array.slice(0,3*volume.count);
  geo.setAttribute(attr,new T.BufferAttribute(a,3))
 }
 volume.geometry.dispose();
 geo.scale(span,span,span);geo.translate(0,oy,0);geo.normalizeNormals();
 // Curl towards the palm, with more flexion in the little finger.
 const p=geo.attributes.position,norm=geo.attributes.normal,rest=p.clone(),restN=norm.clone();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const r=mix(.063,.102,smooth(-.06,.068,z)),base=.042;
  const a=max(0,y-base)/r,fold=smooth(.06,.124,z)*smooth(-.062,.025,y);
  const nx=norm.getX(i),ny=norm.getY(i);
  rest.setXYZ(i,x*cos(a)+r*(1-cos(a))+.051*fold,min(y,base)+(r-x)*sin(a)+.023*fold,z*(1-.19*smooth(.033,.136,y))-.046*fold);
  restN.setXYZ(i,nx*cos(a)+ny*sin(a),ny*cos(a)-nx*sin(a),norm.getZ(i))
 }
 const fist=p.clone(),fistN=norm.clone();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),base=.026;
  const angle=min(3.33,max(0,y-base)/.039);
  const r=.045-x,thumb=smooth(.064,.126,z)*smooth(-.06,.016,y);
  const nx=norm.getX(i),ny=norm.getY(i);
  fist.setXYZ(i,.045-r*cos(angle)+.063*thumb,min(y,base)+r*sin(angle)+.023*thumb,z-.06*thumb);
  fistN.setXYZ(i,nx*cos(angle)+ny*sin(angle),ny*cos(angle)-nx*sin(angle),norm.getZ(i))
 }
 geo.morphAttributes.position=[rest,fist];geo.morphAttributes.normal=[restN,fistN];
 return geo
}
const sculpt=sculptHand();
function handPose(o,spine,s,beat,settle,yaw){
 // Follow the reach in local space and finish with both palms on one world plane.
 const finish=spine.getWorldQuaternion(new T.Quaternion()).invert();
 const reach=V(s*(.305*(1-beat)+.62*settle),-cos(PI*beat),.15*(1-beat)+.72*settle).normalize();
 const thumb=V(-s*1.16,-.14,1).normalize().lerp(V(sin(yaw),0,cos(yaw)).applyQuaternion(finish),smooth(.47,1,beat));
 const back=V().crossVectors(reach,thumb).normalize();
 thumb.crossVectors(back,reach);
 o.hand.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(back,reach,thumb));
 o.fingers.morphTargetInfluences[0]=1-smooth(.12,.78,beat)
}
