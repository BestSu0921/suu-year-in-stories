let recall=false,waiting=false,met=false;
function meetCoach(){
 waiting=false;met=true;auto=true;last=performance.now();awake=true
}
const keepsakes=group(world),objects=[];
function miniature(id,src,x,y,z,scale,yaw){
 if(!itinerary.includes(id))return;
 const slot=group(keepsakes,x,y,z),m=src.clone(true);
 slot.rotation.y=yaw;m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.setScalar(scale);slot.add(m);
 objects.push({id,slot,base:y});return m
}
miniature(0,trophy,-1.42,.012,1.453,.255,.341);
miniature(3,parts3D.sled,1.069,0,1.686,.411,-.42);
miniature(6,parts3D.system,1.768,2.746,.458,.214,-.33);
miniature(2,parts3D.age,-1.754,2.772,.291,.217,.32);
const pinModel=new T.Group();
cyl(pinModel,0,.043,0,.31,.083,lilac);
cyl(pinModel,0,.22,0,.161,.342,blossom,'y',.023);
ball(pinModel,0,.417,0,.205,.205,.094,blossom);
cyl(pinModel,0,.417,.084,.114,.031,ice,'z');
miniature(5,pinModel,.047,.002,1.148,.898,.105);
function placeMemories(id,u){
 keepsakes.visible=id===7;
 if(id!==7)return;
 for(const {slot,id:n,base} of objects){
  const f=smooth(.41+n*.108,2.29+n*.121,u);
  slot.position.y=base+(prefersQuiet?0:.032*sin(idleClock*2.1+n)*smooth(11.7,12.8,u));
  slot.scale.setScalar(.001+.999*f+.104*sin(PI*f));slot.visible=f>0
 }
}
const memoryList=$('#archive'),memoryButton=$('#memories');
function toggleMemories(on){
 memoryList.hidden=!on;memoryButton.setAttribute('aria-expanded',String(on))
}
function revisit(id){
 const i=itinerary.indexOf(id);
 if(motion||entering||sheetDialog.open||i<0||current()!==7||anim!==duration)return;
 showMonths(false,true);
 toggleMemories(false);recall=true;chain=false;enterPart(i)
}
function returnToCase(){
 recall=false;chain=false;enterPart(itinerary.length-1);anim=duration;auto=false
}
for(let id of itinerary.slice(0,-1)){
 const b=document.createElement('button');b.textContent=chapters[id][1];b.onclick=()=>revisit(id);memoryList.append(b)
}
memoryButton.onclick=()=>toggleMemories(memoryList.hidden);
document.addEventListener('pointerdown',e=>{if(!memoryList.hidden&&!memoryList.contains(e.target)&&e.target!==memoryButton)toggleMemories(false)});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!memoryList.hidden)toggleMemories(false)});
function inspectObject(x,y){
 if(selectedMonth>=0)return;
 const rim=V(0,-.22,0).project(cam);
 if(Math.abs(y-(1-rim.y)*H/2)<H*.062&&abs(x-W*.5)<W*.4){showMonths(true);return}
 const pick=new T.Raycaster();
 pick.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);
 const targets=[...objects,{slot:member.root,id:0},{slot:coach.root,id:4},{slot:props,id:1}].filter(t=>itinerary.includes(t.id));
 let best=Infinity,chosen=-1;
 for(const {slot,id} of targets){
  const hits=pick.intersectObject(slot,true);
  for(const h of hits){
   if(h.distance>=best||h.object.material.opacity<.5)continue;
   let visible=true;for(let p=h.object;p;p=p.parent)if(!p.visible)visible=false;
   if(visible){chosen=id;best=h.distance;break}
  }
 }
 if(chosen>=0)revisit(chosen)
}
