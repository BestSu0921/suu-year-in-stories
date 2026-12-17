const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const measurePeriod=film=>(film||state.auto||state.paused)?1.18:2.35;
let safeTop=0,safeBottom=0,agreed=true,lastTime=0,suppressClick=0,press=null,msgTimer=0;
const state={index:0,time:0,auto:false,sound:true,paused:false,month:-1,pick:null,trans:null};
const current=()=>route[state.index];
function itemCount(id){return id===2?data.measures.length:id===5?data.coaches.length:id===6?me.venues.length:id===7?filmTitles.length:id===8?4:1}
function selected(id,t,film=false){
 if(!film&&state.pick!=null&&id===current())return state.pick;
 if(!film&&reduced&&!state.auto&&!state.paused&&id!==8)return 0;
 if(id===8)return min(3,floor(t/seasonSeconds));
 const n=itemCount(id);
 if(id===2)return min(n-1,floor(max(0,t-.9)/measurePeriod(film)));
 if(id===6)return min(n-1,floor(t/(!film&&!state.auto?3:timings[id]/n)));
 if(id===5)return min(n-1,t>=3.94?2:t>=2.06?1:0);
 if(id===7)return max(0,filmStops.filter(at=>at<=t).length-1);
 return 0
}
function resize(){
 const ratio=min(940,max(680,innerHeight/innerWidth*W)),w=min(innerWidth,innerHeight*W/ratio);
 H=round(ratio);stage.style.width=w+'px';stage.style.height=w*H/W+'px';
 pixel=min(3,max(1.35,w*devicePixelRatio/W));
 canvas.width=W*pixel;canvas.height=H*pixel;
 const inset=document.createElement('div');
 inset.style.cssText='position:absolute;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);pointer-events:none';
 stage.append(inset);const style=getComputedStyle(inset);
 safeTop=parseFloat(style.paddingTop)*W/w;safeBottom=parseFloat(style.paddingBottom)*W/w;inset.remove();
 state.trans=null;
 if(grain){targets();draw()}
}
function scene(id,t,opt={}){
 const sel=opt.sel??selected(id,t,opt.film);
 ctx.setTransform(pixel,0,0,pixel,0,0);
 ctx.save();
 if(id===0)cover(t);
 if(id===1)account(t);
 if(id===2)wall(t,sel,opt);
 if(id===3)water(t);
 if(id===4)challenge(t);
 if(id===5)partners(t,sel,opt);
 if(id===6)facade(t,sel,opt.film);
 if(id===7){
  beyond(t,sel,opt);
  if(!opt.film){
   for(const el of document.querySelectorAll('#touch [data-action^=i]'))el.style.top=(66.5+17*opt.inside)+'%'
  }
 }
 if(id===8)seasonPage(t,sel,opt);
 if(id===9)calendar(t,-1,opt.print||opt.film);
 opacity([2,3,5].includes(id)?.014:.05,()=>rect(0,0,W,H,grain));
 if(opt.chrome!==false)chrome(id,t,opt);
 if(!opt.film&&state.month>=0&&id===9&&!opt.print)detailSheet(state.month);
 ctx.restore()
}
// Cut on a different action in each scene. Live playback and the renderer share the same durations.
function cutLength(from,to){
 if(to<from)return .43;
 return [.45,1.18,.73,.65,.72,.47,.68,.83,.98,.78][to]
}
function transition(prev,id,t,d,fromT){
 const q=sat(t/d),p=smooth(0,1,q),snap=prev.frame;
 if(p===1||!snap)return;
 const old=(alpha=1,x=0,y=0,s=1,anchorX=X,anchorY=H*.5)=>{
  opacity(alpha,()=>place(x+anchorX,y+anchorY,0,s,s,()=>ctx.drawImage(snap,-anchorX,-anchorY,W,H)))
 };
 if(id<prev.id){
  // Reverse navigation never replays the reveal.
  const top=H*p;
  group(()=>{ctx.beginPath();ctx.rect(0,top,W,H-top);ctx.clip();old(1,0,top*.47)});
  halo(X,top,W,'#ffffffff',10);
  return
 }
 if(prev.id===0&&id===1){
  const launch=smooth(0,.68,q);
  if(q<.67)opacity(1-smooth(.47,.67,q),()=>{
   cover(fromT+t,launch);
   opacity(1-smooth(0,.26,q),()=>chrome(0,fromT,{film:prev.film}))
  });
  // Pass between two banks of retreating covers, leaving the center clear.
  const depth=smooth(.12,.97,q),vanish=H*.484;
  opacity(sin(PI*depth),()=>{
   rect(0,0,W,H,gradient(0,H,['#483875','#998cd9','#ffe8d5','#897aba','#292245']));
   halo(X,vanish,211,'#fff5d6',114);
   for(let row=0;row<4;row++){
    const z=1.18/(1.38+row*.44-depth*1.4+.11);
    for(const side of [-1,1]){
     const x=X+side*113*z,y=vanish+z*(row%2?-154:143);
     place(x,y,.24*side,z,z*.52,()=>{
      ctx.transform(1,side*.24,.03,1,0,0);
      sleeve(mural[mod(row*2+(side===1?1:0),mural.length)],-54,-54,108,true)
     })
    }
   }
   for(let k=0;k<32;k++){
    const a=k*2.4,r=42+fract(rnd(k)-depth)*351;
    line(X+r*cos(a),vanish+r*sin(a),X+r*1.22*cos(a),vanish+r*1.22*sin(a),'#fff9',.74)
   }
  });
  opacity(smooth(.28,.53,q)*(1-smooth(.66,.96,q)),()=>litFlight(X,lerp(H*.493,H*.518,p),83,t));
  return
 }
 if(id===2){
  // The layered album flattens and the next layer of tiles comes up behind it.
  old(1-smooth(.12,.45,q),0,-p*H*.21,1+.28*p);
  opacity(.96*sin(PI*sat((q-.08)/.50)),()=>rect(0,0,W,H,gradient(0,H,['#b1a8fa','#fff5ff','#ffcedf'])));
  for(let k=0;k<4;k++){
   const u=smooth(.03+k*.053,.76+k*.072,q),x=X+(k%2?-1:1)*(36+u*288);
   const y=lerp(H*(.73+.041*k),H*(k<2?.04:.97),u);
   opacity(.85*sin(PI*u),()=>place(x,y,.18+(k%2?1:-1)*u*.61,.54+u*1.36,.38+u*.76,()=>{
    ctx.rotate(.51);sleeve(mural[k],-92,-92,184,true)
   }))
  }
  return
 }
 if(id===3||id===4){
  const tile=prev.id===2&&id===3?tileCenters(data.measures.length)[prev.sel??0]:null;
  const sx=tile?tile[0]:X,sy=tile?H*tile[1]-14:H*.387;
  const x=lerp(sx,X,p),y=lerp(sy,H*(tile?.387:.523),p);
  const radius=(tile?66:119)*smooth(.01,.44,q)+H*.87*smooth(.35,1,q);
  group(()=>{
   ctx.beginPath();ctx.rect(0,0,W,H);
   ctx.moveTo(x+radius,y);ctx.arc(x,y,radius,0,TWO);ctx.clip('evenodd');
   old(1,x-sx,y-sy,1+.68*p,sx,sy)
  });
  opacity(sin(PI*p),()=>{
   for(let k=0;k<3;k++){
    ctx.beginPath();ctx.arc(x,y,radius+7*k,0,TWO);
    ctx.strokeStyle=k===0?'#fffef9':'#fff8';ctx.lineWidth=k===0?3:1;ctx.stroke()
   }
   halo(x,y,radius+53,tile?'#fff4ffab':'#fff0bde6');
   sparkle(x+radius*cos(p*PI),y-radius*sin(p*PI),18)
  });
  return
 }
 if(id===5){
  // The finish stripe sweeps past the camera.
  const x=W+91-(W+182)*p;
  group(()=>{
   ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(x-58,0);ctx.lineTo(x+58,H);ctx.lineTo(-4,H);ctx.clip();
   old(1,-W*p*.42,0,1+.3*p,X,H*.76)
  });
  for(const [offset,w,c] of [[-15,2,'#ffdaa8'],[0,18,'#fff9e6'],[16,4,'#ffa66a']])line(x-58+offset,0,x+58+offset,H,c,w);
  return
 }
 if(id===6&&prev.id===5){
  const x=lerp(X,122,p),y=lerp(H*.31,H*.34,p)-68*sin(PI*p);
  old(1-smooth(0,.39,q),0,0,1+.16*p,X,H*.31);
  const r=lerp(min(112,H*.13),11,p);
  opacity(1-smooth(.64,.97,q),()=>{
   halo(x,y,r+34,'#fff2c8cc');dot(x,y,r+5,white);
   coachFace(prev.sel??0,x,y,r);
   opacity(p,()=>dot(x,y,r,'#ff4083'));
   if(p>.53)sparkle(x,y,12*sin(PI*p))
  });
  return
 }
 if(id===7){
  old(1-smooth(.05,.84,q),0,-H*.087*p,1+.43*p,X,H*.667);
  return
 }
 if(id===8){
  // Swiping from a different stop must not jump to the frozen reel.
  if(prev.id!==7||(!prev.film&&!prev.held)){
   old(1-smooth(0,.85,q));
   return
  }
  const lift=smooth(.21,1,q);
  clearSky(q);
  opacity(1-smooth(.45,.95,q),()=>{
   const scale=1+.24*lift;
   place(X+121*lift,H*(.425-.265*lift),-.14*lift,scale,scale,()=>{
    ctx.translate(-X,-H*.425);
    if(lift===0)ctx.drawImage(heldReel(),0,0,W,H);
    else{
     reelStrip(8.9,1,min(1,H/810),.74,1,174);
     tourFlight(8.9)
    }
   })
  });
  old(1-smooth(0,.28,q));
  return
 }
 if(id===9){
  old(1-smooth(0,.72,q),0,-H*.04*p);
  opacity(sin(PI*p)*.6,()=>halo(315,H*.74,180,'#fffef6',118));
  return
 }
 old(1-p)
}
function draw(){
 const id=current(),u=state.time;
 scene(id,reduced?([1,2,3,4,5,6,7,8,3,4][id]):u,{sel:selected(id,u)});
 const tr=state.trans;
 if(tr&&u<tr.duration)transition(tr,id,u,tr.duration,tr.start);
 else state.trans=null;
}
function notice(str){const n=$('#msg');n.hidden=false;n.textContent=str;clearTimeout(msgTimer);msgTimer=setTimeout(()=>n.hidden=true,2200)}
function jump(index,direct=false){
 if(index<0||index>=route.length)return;
 if(!current()&&index>0&&!agreed){state.auto=false;notice('请先勾选体验示例');targets();draw();return}
 const prev=current();
 let trans=null;
 if(!reduced&&!direct){
  const frame=makeBuffer(canvas.width,canvas.height);frame.getContext('2d').drawImage(canvas,0,0);
  const sel=selected(prev,state.time);
  const held=prev===7&&tourClock(state.time,sel,{})>=8.9;
  trans={id:prev,sel,held,start:state.time,frame,duration:cutLength(prev,route[index])}
 }
 Object.assign(state,{index,time:0,pick:null,pickedAt:0,month:-1,trans,paused:false});
 if(current()!==8)parkWeather();
 if(current()===7&&!reduced)plateVideo(0);
 silence();
 if(index===route.length-1||!index)state.auto=false;
 $('#msg').hidden=true;lastTime=performance.now();describe();targets();draw()
}
function manual(direction){
 if(!current()&&direction>0&&!agreed){jump(1);return}
 if(state.index+direction<0||state.index+direction>=route.length)return;
 state.auto=false;state.paused=false;audioOn();
 if(state.month!==-1){state.month=-1;resumeEffects();targets();draw();return}
 jump(state.index+direction)
}
function chooseItem(i){
 const id=current(),n=itemCount(id);
 if(n<=1&&id!==2)return;
 state.previous=selected(id,state.time);state.pick=mod(i,n);state.pickedAt=state.time;state.auto=false;state.paused=false;state.trans=null;
 if(id===8){state.time=state.pick*seasonSeconds+.1;state.pickedAt=state.time}
 if(id===7){
  state.time=max(.91,filmStops[state.pick]+.01);state.pickedAt=state.time
 }
 audioOn();effect(id===8?['breeze','rain','leaf','snow'][state.pick]:id===7?'flip':id===2?'lift':'switch');targets();describe();draw()
}
function toggleAuto(){
 if(!current()&&!agreed){jump(1);return}
 if(state.index===route.length-1){
  state.paused=!state.paused;
  if(state.paused)silence();else audioOn();
 }else if(state.auto){state.auto=false;state.paused=true;silence()}
 else{
  const resume=state.paused;
  if(current()===7&&state.pick!=null&&!resume){
   const stop=tourClock(state.time,state.pick,{});
   state.time=me.first?stop:(stop-2.1)/.79
  }
  state.auto=true;state.pick=null;state.paused=false;
  if(!current()&&!resume){silence();state.time=0}
  else if(!resume&&state.time>timings[current()]-1.5)state.time=timings[current()]-1.5;
  if(!resume&&current()!==0){silence();}
  audioOn();
 }
 lastTime=performance.now();targets();draw()
}
function savePoster(){
 const id=current(),sel=selected(id,state.time),oldH=H,oldPixel=pixel;
 const b=makeBuffer(1080,id===9?1944:1800);
 try{
  H=id===9?702:650;pixel=b.width/W;
  paintOn(b,pixel,()=>{
   if([2,3,5].includes(id)){
    satin(3,'6-1','#fff5ff','#928afa85');
    if(id===5){circleArt(2,X,H*.427,124);runner(X-10,H*.578,117,1.62)}
    else if(id===3){ornament('5-6',X,H*.419,357);litFlight(X,H*.434,108,1.71)}
    else{circleArt(0,X,H*.427,126);runner(X-34,H*.59,108,1.49)}
    const ink=graphite;
    txt({2:'每一次发力，都算数。',3:'活力，自有答案。',5:'最后一组，一起完成。'}[id],X,H*.724,25,ink,700);
    txt('运动 2026 年度报告',X,51,18,ink);txt('把坚持铸成光   ·   示例数据',X,H*.887,14,ink)
   }else if(id===1){
    corridor(2.4);litFlight(X,H*.5,51,2);
    rich([['这一年我上了 ',graphite],[String(me.lessons),violet,39],[' 节私教课',graphite]],X,H*.358,23);
    txt('每一次走进馆里，都算数。',X,H*.637,18,plum);
    chrome(1,3,{print:true})
   }else if(id===6){
    satin(3,'7-1','#ffeaf6','#ffc8e5ac');circleArt(me.venues[sel][2],X,H*.419,122);
    txt('在 '+data.cities.length+' 座城市的 '+me.venues.length+' 家训练馆',X,H*.71,23,plum);
    txt('留下过我的训练记录。',X,H*.77,20,plum);
    chrome(6,3,{print:true})
   }else scene(id,id===4?4.85:id===8?sel*seasonSeconds+1.6:4.2,{print:true,film:true,sel})
  })
 }finally{H=oldH;pixel=oldPixel}
 silence();const url=b.toDataURL('image/png'),dlg=$('#share');dlg.querySelector('img').src=url;dlg.querySelector('a').href=url;dlg.querySelector('a').download='运动2026-'+chapterNames[id]+'.png';dlg.showModal()
}
function act(key){
 if(!key||$('#share').open||$('#chapters').open)return;
 if(key==='chapters'){openCuts();return}
 if(key==='consent'){agreed=!agreed;$('#msg').hidden=true}
 else if(key==='next')manual(1);
 else if(key==='prev')manual(-1);
 else if(key==='auto')toggleAuto();
 else if(key==='sound'){state.sound=!state.sound;if(state.sound){audioOn();effect('switch')}else silence()}
 else if(key==='share')savePoster();
 else if(key==='replay')jump(0);
 else if(key==='end'){jump(0);notice('本次查看已结束')}
 else if(key==='dismiss'){state.month=-1;resumeEffects()}
 else if(key.startsWith('month')){state.month=Number(key.slice(5));state.auto=false;silence()}
 else if(key==='prevItem'||key==='nextItem')chooseItem(selected(current(),state.time)+(key==='prevItem'?-1:1));
 else if(key.startsWith('i'))chooseItem(Number(key.slice(1)));
 targets();draw()
}
function openCuts(){
 const dialog=$('#chapters'),list=$('#cuts');
 silence();parkWeather();list.replaceChildren();
 route.forEach((id,index)=>{
  const b=document.createElement('button'),stamp=document.createElement('span');
  stamp.textContent=fmt(floor(beats[index]/60))+':'+fmt(beats[index]%60);
  b.textContent=({0:'序幕',7:'穿过场馆胶片'})[id]||chapterNames[id];
  b.dataset.chapter=id;
  b.setAttribute('aria-current',String(index===state.index));b.append(stamp);
  b.onclick=()=>{
   dialog.close();
   if(!current()&&index>0&&!agreed){notice('请先勾选体验示例');return}
   state.auto=false;state.paused=false;jump(index,true);
  };
  list.append(b)
 });
 dialog.showModal();
 list.children[state.index].focus()
}
function setup(){
 $('#closeCuts').onclick=()=>$('#chapters').close();
 $('#chapters').onclose=()=>{lastTime=performance.now();draw()};
 $('#close').onclick=()=>$('#share').close();
 $('#share').onclose=()=>{lastTime=performance.now();resumeEffects();draw()};
 stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  press={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,action:e.target.dataset.action};
  stage.setPointerCapture(e.pointerId)
 });
 stage.addEventListener('pointercancel',()=>{press=null;resumeEffects()});
 stage.addEventListener('pointerup',e=>{
  if(!press||press.id!==e.pointerId)return;
  const p=press;press=null;
  if(performance.now()-p.t>205)resumeEffects();
  const x=e.clientX-p.x,y=e.clientY-p.y;
  suppressClick=performance.now()+420;
  if(state.month>=0){act('dismiss');return}
  if(abs(y)>max(36,abs(x)*1.2)){manual(y<0?1:-1);return}
  if(abs(x)>max(33,abs(y)*1.2)){act(x<0?'nextItem':'prevItem');return}
  if(abs(x)+abs(y)>18)return;
  if(p.action)act(p.action);
  else if(!current())act('next');
  else if(current()===8)act('nextItem');
  else if(!me.lessons)act('end');
  else if(state.auto||state.paused)toggleAuto()
 });
 stage.addEventListener('click',e=>{if(!e.detail||performance.now()>suppressClick)act(e.target.dataset.action)});
 document.addEventListener('keydown',e=>{
  if($('#share').open||$('#chapters').open)return;
  if(e.code==='Escape'&&state.month>=0){act('dismiss');return}
  if(e.target.closest('button')&&['Enter','Space'].includes(e.code))return;
  if(state.month!==-1)return;
  const key={ArrowUp:'prev',PageUp:'prev',ArrowDown:'next',PageDown:'next',ArrowRight:'nextItem',ArrowLeft:'prevItem',Space:'auto',Enter:'next',Home:'replay'}[e.code];
  if(key){e.preventDefault();act(key)}
 });
 let wheelAt=0;
 stage.addEventListener('wheel',e=>{if(performance.now()-wheelAt>800&&abs(e.deltaY)>18){wheelAt=performance.now();manual(e.deltaY>0?1:-1)}},{passive:true});
 window.addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>{lastTime=performance.now();if(document.hidden){silence();parkWeather()}else resumeEffects()})
}
function tick(now){
 requestAnimationFrame(tick);
 const hold=press&&now-press.t>205;
 if(hold||document.hidden||$('#share').open||$('#chapters').open||state.month>=0||state.paused){if(current()===8)parkWeather();if(hold&&audioCtx)silence();lastTime=now;return}
 if(now-lastTime<1000/54)return;
 const delta=min(.4,max(0,(now-lastTime)/1000)),id=current(),before=state.time;
 lastTime=now;
 state.time+=delta;
 if([2,5,6,7,8].includes(id)&&state.pick===null&&selected(id,before)!==selected(id,state.time)){
  describe();if(reduced)draw()
 }
 if(!reduced){
  if(state.sound&&audioCtx&&before<=timings[id]&&((id!==8&&id!==2&&id!==5&&id!==7)||state.pick===null)){
   for(const [key,at,level]of soundEvents(id)){
    if(id===2&&key==='switch'&&!state.auto)continue;
    if(before<=at&&state.time>at)effect(key,level)
   }
  }
  if(id===2&&!state.auto&&selected(id,before)!==selected(id,state.time))effect('switch');
  draw()
 }
 if(state.auto&&state.time>=timings[id])jump(state.index+1);
}
// Seekable deterministic timeline used for video exports and reviewing the H5.
let filmPrev=null;
function frameAt(sec){
 const i=beats.findLastIndex(t=>t<=sec),id=route[i],t=sec-beats[i],duration=cutLength(route[i-1],id);
 if(i&&t<duration&&filmPrev?.to!==id){
  const prev=route[i-1],frame=makeBuffer(canvas.width,canvas.height);
  paintOn(frame,pixel,()=>scene(prev,timings[prev],{film:true}));
  filmPrev={id:prev,sel:selected(prev,timings[prev],true),to:id,frame,film:true}
 }
 scene(id,t,{film:true});
 if(i&&t<duration)transition(filmPrev,id,t,duration,timings[route[i-1]]);
}
async function init(){
 resize();await loadAssets();
 if(params.has('render')){
  H=844;pixel=Number(params.get('scale'))||2;canvas.width=W*pixel;canvas.height=H*pixel;
  frameAt(0)
 }else{
  setup();targets();describe();draw();lastTime=performance.now();requestAnimationFrame(tick)
 }
 if(params.has('render'))window.movie={renderAt,canvas,beats,lengthSeconds,route};
 window.ready=true
}
init().catch(e=>{console.error(e);notice('画面暂时无法载入，请重新打开文件。')});
