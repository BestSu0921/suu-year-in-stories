function sledZ(u){
 const progress=smooth(.39,5.8,u);
 return -2.32+4.64*(progress-.16*sin(TAU*9*progress)/(TAU*9))
}
const raceTimer=parts3D.timer.material.map,clockCanvas=raceTimer.image;
const raceEnd=me.clock.split(':').reduce((n,v)=>n*60+Number(v),0);
let clockValue=-1;
function setRaceTime(u){
 const n=raceEnd-Math.ceil(max(0,4.04-u));
 if(n===clockValue)return;
 clockValue=n;
 const str=[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0')).join(':');
 const c=clockCanvas.getContext('2d'),w=clockCanvas.width,h=clockCanvas.height;
 c.resetTransform();c.clearRect(0,0,w,h);c.save();
 c.textAlign='left';c.textBaseline='alphabetic';c.fillStyle='#ffdf8d';c.font='bold 210px Consolas,monospace';
 const m=c.measureText(str),bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,bh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
 c.translate(w/2,h/2);c.scale(.92*w/bw,.68*h/bh);
 c.fillText(str,(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
 c.restore();raceTimer.needsUpdate=true
}
for(const o of member.limbs){
 const s=o.side,m=o.fingers.material,g=o.wrap=group(o.hand);
 ball(g,s*.052,0,-.06,.077,.115,.064,m);
 ball(g,s*.015,-.012,-.111,.079,.085,.067,m);
 for(let j=0;j<4;j++){
  const y=.078-j*.049;
  finger(g,[[s*.075,y,-.055],[s*.089,y,.016],[s*.054,y,.072],[-s*.017,y,.085],[-s*.057,y,.052]],.025,m)
 }
 finger(g,[[.02*s,.05,-.086],[-s*.058,.058,-.065],[-s*.086,.069,.002],[-s*.062,.066,.056]],.032,m);
 flatten(g);g.visible=false
}
function armIK(o,A,B,C,goal,k,pole,aim){
 C.lerp(goal,k);
 const axis=C.clone().sub(A).normalize();
 pole.addScaledVector(axis,-pole.dot(axis)).normalize();
 B.lerp(A.clone().lerp(C,.5).addScaledVector(pole,sqrt(max(.003,.436**2-C.distanceToSquared(A)/4))),k);
 if(aim)o.hand.quaternion.slerp(aim,k)
}
function handBasis(dir,thumb){
 dir.normalize();const x=V().crossVectors(dir,thumb).normalize();
 return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,dir,thumb.crossVectors(x,dir)))
}
// Temporary materials keep shared skin, outfit and window finishes intact outside the shot.
function dissolve(group,alpha){
 group.visible=alpha>0;
 if(!alpha||alpha===1&&!group.userData.fading)return;
 if(!group.userData.fading){
  const list=[];
  group.traverse(o=>{
   if(!o.isMesh)return;
   const original=o.material,ghost=original.clone();
   ghost.transparent=true;ghost.depthWrite=false;
   list.push({o,original,ghost})
  });
  group.userData.fading=list
 }
 for(const {o,original,ghost} of group.userData.fading){
  ghost.opacity=original.opacity*alpha;o.material=alpha===1?original:ghost
 }
}
function trainerCue(u){
 const wave=sin(idleClock*3.6)*(1-smooth(2.59,3.06,u)),nod=sin(PI*variantProgress);
 const offer=smooth(.36,1.67,u)*(1-smooth(3.64,4.18,u));
 return {
  idle:idleClock,
  body(r,b,h){h.rotation.y-=.19*offer+.18*nod;h.rotation.x+=.074*offer+.047*wave+.135*nod},
  step(){},
  reach(o,A,B,C,b){
   const q=b.getWorldQuaternion(new T.Quaternion()).invert();
   const raised=handBasis(V(-.1,1,.1),V(.58,.05,1)).premultiply(q);
   armIK(o,A,B,C,b.worldToLocal(V(.203+.025*wave,1.926+.031*wave,.948+.022*wave)),offer,V(-.56,-1,-.37),raised);
   o.fingers.morphTargetInfluences[0]*=1-offer
  }
 }
}
// Separate lift, squeeze and controlled lowering. An extra rep follows a reading break.
function curlEffort(u,rest){
 const rep=(v,a,b,c,d)=>smooth(a,b,v)*(1-smooth(c,d,v));
 if(rest>0)return .883*rep(rest%5.96,1.028,1.88,2.224,3.447);
 return .945*rep(u,.182,.819,.98,1.73)+rep(u,1.86,2.491,2.655,3.437)+rep(u,3.62,4.377,4.749,5.897)
}
function directAction(id,u){
 lightRoom(id);placeMemories(id,u);
 dissolve(chars,id===5?1-smooth(2.37,3.39,u):id===6?1-smooth(2.91,3.85,u):1);
 if(id===5)dissolve(glazing,1-smooth(2.88,3.8,u));
 const r=member.root;
 r.position.y=0;
 if(id===7)return null;
 if(id===4)return {idle:idleClock,body(){},step(){},reach(){}};
 if(id===0)return ignite(u);
 const rest=restingTime(id);
 const effort=id===1?curlEffort(u,rest):0;
 let yaw=.205,dist=0,walk=0;
 if(id===1){
   const g=sculptures[1],f=smooth(2.76,3.768,u);
   parts3D.strengthSign.material.opacity=smooth(2.817,3.581,u);
  g.visible=f>.002;g.position.set(.992,.391,.177);g.rotation.y=.47*(1-f);g.scale.setScalar(.607*f);
  parts3D.meter.rotation.y=.22*cos(2*u+rest*.82)+TAU*f;
  yaw=.24+.094*effort
 }
 if(id===2){
  const g=sculptures[2],f=smooth(2.394,3.226,u);
  yaw=PI-.066-.227*smooth(2.12,3.62,u);r.position.set(-.612,0,1.214);
  mirrorSweep(u,rest);
  g.visible=f>.001;g.position.set(1.006,1.927,0);g.scale.setScalar(.534*f);g.rotation.y=.12;
  parts3D.age.position.y=.058*sin(2*u+rest*1.56)
 }
 if(id===3){
  const g=sculptures[3],z=sledZ(u);
  g.position.set(0,0,0);g.scale.setScalar(1);g.rotation.y=0;
  setRaceTime(u);dist=z+2.32;walk=smooth(.36,1.08,u)*(1-smooth(5.11,5.88,u));
  yaw=0;r.position.set(0,.123,z-1.555)
 }
 if(id===5){
  const f=smooth(.04,2.09,u),g=sculptures[5];
  dist=Math.hypot(.279,1.68)*f;walk=smooth(.01,.49,u)*(1-smooth(1.51,2.09,u));yaw=PI-Math.atan2(.279,1.68);
  r.position.set(-.959+.279*f,0,3.06-dist);
  g.position.set(0,0,-16.91);g.scale.setScalar(1);g.rotation.y=0;

  tick[5](max(0,u-2.394)+rest*.67,u+rest*.67)
 }
 if(id===6){
  yaw=.37;r.position.set(-.446,0,.715);
  const g=sculptures[6];g.position.set(0,4.023,2.184);g.rotation.y=.074;g.scale.setScalar(.95);
  galaxy.rotation.y=(u+rest)*.031;galaxy.position.y=4.15;

 }
 const pathLength=id===5?Math.hypot(.279,1.68):4.64,pace=pathLength/(id===5?4:9);
 const phase=dist/pace,releaseGrip=smooth(5.09,5.79,u),stand=smooth(5.29,6.12,u);
 const cheer=smooth(5.74,6.51,u)+.09*sin(PI*smooth(6.51,6.96,u));
 return {
  focus:id===1?effort:id===3?walk:0,
  wonder:id===2?smooth(2.21,2.96,u)*(1-smooth(3.21,3.55,u)):id===6?smooth(.3,1.27,u):0,
  smile:id===1?u>5.48&&u<5.876:id===2?u>3.54&&u<4.53:id===3?u>5.82:id===6?u>2.18:false,
  body(root,b,h){
   root.rotation.y=yaw;
   if(walk>0){b.position.y-=walk*(.023+.016*cos(TAU*phase));b.rotation.y+=.087*walk*cos(PI*phase);b.rotation.z+=.032*walk*cos(PI*phase)}
    if(id===1){b.rotation.x=.049-.053*effort;h.rotation.x+=.124*effort;h.rotation.y-=.245*effort-.251*smooth(3.13,4.49,u)}
   if(id===2){h.rotation.x=.046+.143*sin(4.8*max(0,u-2.71))*smooth(2.71,3.44,u)*(1-smooth(3.88,4.6,u));h.rotation.y=-.195*smooth(2.11,3.46,u);h.rotation.z+=.08*smooth(3.56,4.56,u)}
   if(id===3){
    const drive=cos(TAU*phase)*walk,shift=sin(PI*phase)*walk;
    const pitch=.566+.146*walk+.039*drive;
    b.position.set(.054*shift,mix(.86-.021*walk-.023*drive,.945,stand),(.121+.018*drive)*(1-stand));
    b.rotation.set(pitch*(1-stand)-.05*cheer,.073*shift,.038*shift);
    h.rotation.x=mix(-.67*pitch,-.061,stand);h.rotation.y=-.046*shift
   }
   if(id===5)h.rotation.y=-.293*facing(u);
   if(id===6){h.rotation.x=-.08-.552*smooth(.12,1.628,u);h.rotation.y=-.3*smooth(.27,1.72,u);b.rotation.x=-.113}
  },
  step(o){
   if(id!==3&&id!==5)return;
   // Keep the supporting foot fixed in room coordinates during each half stride.
   const contact=Math.floor((phase+(o.s>0?1.5:.5))/2)*2-(o.s>0?1:0);
   const from=contact<0&&id===3?-.22:max(0,contact*pace),to=min(pathLength,(contact+2)*pace);
   const swing=sat((dist-max(0,(contact+.5)*pace))/max(.001,min(pathLength,(contact+1.5)*pace)-max(0,(contact+.5)*pace)));
   const k=sin(PI*swing);
   const stride=mix(from,to,smooth(0,1,swing))-dist;
   if(id===3){
    const kick=smooth(.097,.282,-stride)*(1-smooth(.2,.58,swing));
    const roll=.154*kick+.276*k*(1-swing);
    o.boot.position.set(.211*o.s,.084*k+.259*sin(roll),stride+.259*(1-cos(roll)));
    o.boot.rotation.set(roll,.072*o.s,0)
   }else{
    o.boot.position.set(.212*o.s,.064*k,stride);
    o.boot.rotation.set(-.086*k,.14*o.s,0)
   }
  },
  reach(o,A,B,C,b){
   const s=o.side;
   if(id===3){
    const grip=1-releaseGrip;
    o.wrap.visible=grip>.52;o.fingers.visible=!o.wrap.visible;
    const handle=b.worldToLocal(V(s*.46,1.255,sledZ(u)-.369));
    armIK(o,A,B,C,handle,grip,V(.719*s,-.71,-.21),b.getWorldQuaternion(new T.Quaternion()).invert());
    if(s===1){
     const lift=min(1,cheer);
     armIK(o,A,B,C,V(.81+.052*sin(rest*2.46),1.09+.035*sin(rest*2.46)+.12*(cheer-1),.21),lift,V(.86,-.34,-.29),handBasis(V(.22,1,0),V(-1,.15,.4)));
     o.fingers.morphTargetInfluences[0]=min(1,grip+lift)
    }
    return
   }
   if(walk){
    const swing=s*.189*cos(PI*phase);
    armIK(o,A,B,C,V(s*.479,-.345,.122+swing),walk,V(.226*s,-.283,-.78),handBasis(V(.145*s,-1,.26+swing*2),V(-s*.84,0,1)))
   }
  }
 }
}
function facing(t){return smooth(.32,1.98,t)}
