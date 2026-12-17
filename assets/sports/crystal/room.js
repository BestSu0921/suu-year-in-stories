// A single floor, window and moving camera connect the stations.
const hall=group(world),upperDeck=group(world),cover=group(world),table=group(world);
const plaster=mat('#ffdbf3',.5),panel=mat('#c49ee8',.46),plank=mat('#ffe3ee',.48);
box(hall,0,-.088,0,19,.155,18,plank);
for(let j=-10;j<=10;j++)box(hall,j*.615,-.009,0,.012,.006,12,wall);
for(let j=0;j<15;j++)box(hall,0,-.009,-2+j*.73,13,.007,.009,wall);
const partition=mat('#dec9fe',.28,.1,{transparent:true,opacity:.95});
for(let s of [-1,1]){
 box(hall,s*4.07,1.97,-1.61,4.5,4,.172,plaster,.067);
 for(let j=0;j<17;j++)box(hall,s*(2.15+j*.185),1.96,-1.485,.098,3.85,.112,j%5?panel:milk,.025);
 for(let h of [.167,3.73,3.88])box(hall,s*3.49,h,-1.354,3.1,.047,.13,led,.018);
 for(let h of [2.52,3.11,3.7])box(hall,s*3.67,h,.08,2.16,.053,1.28,pad,.02);
 box(hall,s*2.43,1.44,.29,.09,2.88,2.08,partition,.033);
 box(hall,s*2.421,2.87,.29,.123,.062,2.1,chrome);
 box(hall,s*2.431,1.45,1.31,.11,2.9,.083,trim);
 box(hall,s*2.45,.001,.35,.065,.012,7.8,trim);
 plant(hall,s*2.186,.008,.83,.95)
}
flatten(hall);
const fading=[];
hall.traverse(o=>{if(!o.isMesh)return;
 const clone=o.material.clone();fading.push([clone,clone.opacity]);o.material=clone;clone.transparent=true
});
const windowSlide=group(world,0,0,2.85);
for(let s of [-1,1]){
 const frame=group(windowSlide,s*1.91,0,0);
 cyl(frame,0,1.72,0,.056,5.81,trim);
 cyl(frame,.065*s,1.72,0,.022,5.81,led)
}
box(windowSlide,0,-.42,0,5.822,.166,.27,ice,.052);
box(windowSlide,0,4.03,0,5.822,.095,.23,trim,.043);
const lookingGlass=group(sculptures[2],0,0,-.382);
const silver=mat('#a8b1ee',.17,.56);
arch(lookingGlass,1.655,1.811,1.984,-.18,.181,chrome);
arch(lookingGlass,1.558,1.638,1.984,-.087,.114,led);
box(lookingGlass,0,1,-.14,3.18,2,.125,silver,.052);
cyl(lookingGlass,0,1.98,-.14,1.591,.126,silver,'z');
for(let j=0;j<2;j++)box(lookingGlass,-.574+j*.307,2.12,-.064,j?.043:.162,2.506,.016,pearl).rotation.z=-.463;
flatten(lookingGlass);
const roofGlass=mat('#cab1ff',.2,.35,{transparent:true,opacity:.83,depthWrite:false});
const roofEdge=mat('#d0cbff',.18,.52,{transparent:true,opacity:.83,depthWrite:false});
const leaves=[];
for(let s of [-1,1]){
 const leaf=group(upperDeck,2.27*s,3.95,-.19);
 box(leaf,-s*1.127,0,0,2.257,.109,3.73,roofGlass,.05);
 for(let j=-2;j<=2;j++)box(leaf,-s*1.121,.027,j*.922,2.244,.085,.041,roofEdge);
 for(let x of [0,2.234])box(leaf,-s*x,.018,0,.052,.087,3.75,roofEdge);
 leaves.push(leaf)
}
const lidMaterial=mat('#ffe8ff',.13,.18,{transparent:true,opacity:.068,depthWrite:false,side:T.DoubleSide});
const edgeMaterial=mat('#f3eaff',.22,.52,{transparent:true,opacity:.77});
const caseRadius=2.58;
const tube=obj(cover,new T.CylinderGeometry(caseRadius,caseRadius,4.12,112,1,true),lidMaterial,0,2.06,0,false);
tube.receiveShadow=false;
for(let h of [.028,4.128])ring(cover,0,h,0,caseRadius,.024,edgeMaterial);
cyl(cover,0,4.118,0,caseRadius,.018,lidMaterial).castShadow=false;
for(let a of [-1.26,1.31,-1.16,1.265]){
 const r=a===1.31?.018:.009;
 cyl(cover,caseRadius*sin(a),2.056,caseRadius*cos(a),r,4.082,edgeMaterial).castShadow=false
}
const deskTop=mat('#fad7dd',.51,.08);
cyl(table,0,-.782,0,4.48,.22,deskTop);
ring(table,0,-.872,0,4.47,.021,gold);
const trinket=weight(table,.945,pearl);trinket.position.set(-2.771,-.542,.732);trinket.rotation.y=.48;
for(let j=0;j<2;j++){const z=1.15+.266*j;const g=group(table,2.973+j*.32,-.61,z);cyl(g,0,0,0,.292,.109,j?gold:trim);ring(g,0,.056,0,.23,.016,ice)}
const ringShadows=world.children.filter(o=>o.isMesh);
const panoramic=group(world);
const sill=box(panoramic,0,-.325,-2.75,8,.361,.898,wall,.093);
box(panoramic,0,3.741,-2.01,5.208,.105,.2,trim,.028);
for(let s of [-1,1]){
 box(panoramic,s*2.14,1.888,-2.001,.058,3.76,.07,trim);
 for(let j=0;j<6;j++){
  const h=.41+((j*739)%13)*.152;
  box(panoramic,s*(.43+j*.61),h*.5-.26,-2.61,h*.281,h,.385,panel,.042)
 }
}
function placeScene(id,u,t){
 const reveal=id===7,open=reveal?smooth(.161,2.907,u):0;
 const grow=id===3?1:smooth(-.18,.865,u),leave=id===7?0:smooth(chapters[id+1][0]-.65,chapters[id+1][0]+.04,t);
 const training=id===1||id===4||reveal;
 const room=id!==5;
 hall.visible=room&&open<.835;panoramic.visible=id===5;
 chars.visible=room;props.visible=training||id===6;
 coach.root.visible=id===4||id===6||reveal;
 member.root.position.x=[-1.051,-.823,-.93,-1.413,-.959,-.959,-.959,-.959][id];
 coach.root.position.x=.959;
 member.root.position.z=[.526,.55,.739,.623,.49,.49,.49,.49][id];
 set.visible=room;styles[0].visible=room;
 ringShadows.forEach(m=>m.visible=training);
 fading.forEach(([m,opacity])=>m.opacity=opacity*(1-smooth(.071,.835,open)));
 windowSlide.visible=id===5;
 windowSlide.scale.x=.26+1.52*smooth(0,1.72,u);
 windowSlide.position.z=2.02+.55*smooth(0,2,u);
 hall.scale.set(1,1,1);
 hall.position.y=-open*.712;
 plinth.visible=monthMarks.visible=table.visible=reveal;
 cover.visible=reveal&&u>8.82;cover.position.y=6.72*(1-smooth(8.82,11.695,u))+.025+.043*sin(25*max(0,u-11.695))*Math.exp(-10*max(0,u-11.695));
 roofGlass.opacity=roofEdge.opacity=.823*(1-smooth(.27,.886,open));
 leaves.forEach((leaf,j)=>{leaf.rotation.z=(j?-1:1)*open*1.56;leaf.position.y=3.95+open*.31;leaf.position.x=(j?1:-1)*(2.27+.54*open)});
 upperDeck.visible=reveal&&open<.888;
 sculptures.forEach((g,i)=>{
  if(!g)return;g.visible=i===id;
  if(!g.visible)return;
  const size=[0,.648,.715,.821,0,1.005,.952][i];
  g.scale.setScalar(size*(.68+.32*grow-.105*leave));
  g.rotation.y=.52*(1-grow)-.39*leave;
  g.position.set([0,.959,.805,.326,0,0,0][i],i===6?3.11+.99*grow:0,[0,.411,.22,.396,0,0,.373][i]);
  const drift=restingTime(id)*(id===6?.58:.8);
  tick[i](u+drift,t+drift)
 })
}
