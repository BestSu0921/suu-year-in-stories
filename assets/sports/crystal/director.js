let H=0,W=0,spin=0,tilt=0,zoom=1,anim=0,auto=false,dragV=0,last=0,resizeDirty=true,awake=true;
let index=0,chain=false,motion=null,pauseTime=0,hold=0,layoutKey='',pinch=0,idle=0;
const touches=new Map(),stills=[7.28,6.86,6.62,7.36,6.72,6.1,5.83,duration-56];
const at=i=>chapters[i][0],end=i=>at(i)+stills[i],current=()=>itinerary[index];
const nextButton=$('#advance'),run=$('#run'),previous=$('#previous'),view=$('.center');
const toolsButton=$('#tools'),toolsPanel=$('#toolsPanel'),palm=$('#palm');
function closeTools(){toolsPanel.hidden=true;toolsButton.setAttribute('aria-expanded','false')}
toolsButton.onclick=()=>{toolsPanel.hidden=!toolsPanel.hidden;toolsButton.setAttribute('aria-expanded',String(!toolsPanel.hidden))};
toolsButton.hidden=prefersQuiet;
toolsPanel.onclick=closeTools;
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#controls'))closeTools()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTools()});
$('#replay').onclick=rerun;
palm.onclick=()=>{if(waiting&&!motion)meetCoach()};
function hits(target,x,y){
 const ray=new T.Raycaster();
 ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);
 return ray.intersectObject(target,true).some(hit=>{
  for(let g=hit.object;g;g=g.parent)if(!g.visible)return false;
  return true
 })
}
let variantProgress=1,variantTime=1,oldMetric=0,oldFilm=0,oldCity=0,idleClock=0;
let restTime=0,restPaused=false;
// End-of-shot motion never advances the story, retriggers the deposit or animates the copy.
function restingTime(id){
 return !prefersQuiet&&id<7&&id===current()&&anim>=end(id)?restTime:0
}
const cityAim=()=>mix(oldCity,city<0?0:city?1:-1,variantProgress);
const unlocked=(i,t)=>!motion&&t>=at(i)+({1:3.4,4:2.59,5:4.2,6:3}[i]??Infinity);
// Finale camera, room and props use the same cue sheet, in original shot units.
const cueTime=t=>t<56?t:56+(t-56)*12.8/(duration-56);
function chapterAt(t){let i=0;while(i<7&&t>=chapters[i+1][0])i++;return i}
function reset(){spin=tilt=dragV=0;zoom=1}
function startVisit(){
 recall=false;index=0;chain=false;motion=null;metric=partner=film=0;city=-1;hold=0;layoutKey='';
 reset();startSavings();
 const to=resumeAt;resumeAt=0;
 deposits.slice(0,to).forEach(i=>earned.add(i));
 enterPart(to);if(current()===7){anim=duration;auto=false}render()
}
function enterPart(i){
 clearHold();if(selectedMonth>=0||monthMix)showMonths(false,true);
 if(!recall)remember(i);
 closeTools();variantProgress=variantTime=1;idleClock=restTime=0;restPaused=false;waiting=met=false;index=i;reset();touches.clear();motion=null;hold=0;pauseTime=0;idle=0;
 depositPlaying=!earned.has(current());
 cueChapter(current());
 anim=prefersQuiet?end(current()):at(current());
 auto=!prefersQuiet;last=performance.now();awake=true
}
function beginMove(step,held=false){
 if(motion||entering||sheetDialog.open)return false;
 if(recall){returnToCase();return false}
 if(waiting&&step===1)return false;
 const to=index+step;
 if(to<0||to>=itinerary.length)return false;
 if(prefersQuiet){if(step>0)credit(current());enterPart(to);return true}
 motion={skip:step>0&&!earned.has(current()),to,from:index,old:anim,step,prior:auto,held,p:0,returning:false,kind:step===1?current():itinerary[to]};
 if(!held)turnPage();
 auto=false;dragV=0;awake=true;return true
}
function togglePause(){
 if(prefersQuiet||entering||motion||sheetDialog.open||anim>=duration)return;
 if(waiting)return;
 if(anim>=end(current())){restPaused=!restPaused;hold=0;last=performance.now()}
 else{auto=!auto;hold=0;last=performance.now()}
 if(!auto)chain=false;
 pauseSound(anim>=end(current())?restPaused:!auto);
 awake=true
}
function copyFor(t){
 const i=chapterAt(t),u=t-at(i),v=[...chapters[i]];
 if(i===0&&me.gear==='star'){v[2]='还记得第一次来吗？';v[3]='故事从第一次推开训练馆的门开始。'}
 if(i===0&&u>=2.34){
  v[2]=u>=5.48?'这一年，存下 '+me.lessons+' 节私教课':'这一年，你为自己存下了';
  if(me.gear==='star'&&u<5.48)v[2]='从第一节，到今天';
  v[3]=u>=5.48?me.days+' 个训练日，都是你为自己留的时间。':''
 }
 if(i===1&&u>=2.8){
  v[2]=['攒下的力量，看得见了','腰围，也有了变化','从体测看这一年的变化','体重只是其中一个数字'][metric];
  v[3]=['骨骼肌变化','腰围变化','体脂率变化','体重变化'][metric]+' · 两次体测对比'
 }
 if(i===2&&u>=2.55){v[2]='镜子里的你，活力几岁？';v[3]='身体年龄来自体测记录。'}
 if(i===2&&u<2.55){v[2]='时间往前走，身体呢？';v[3]='照照镜子，看看坚持带来的回报。'}
 if(i===3&&u>=1.44){v[2]='最后几步，推过去！';v[3]=me.race+' '+me.station+' · 雪橇推行'}
 if(i===3&&u>=4.04){v[2]='完赛用时 '+me.clock;v[3]='全年 '+me.races+' 次体能挑战，记下'+me.station+'这一刻。'}
 if(i===4&&u<4.04){v[2]='谁陪你数完最后一组？';v[3]='练到最后，还有人和你一起数。'}
 if(i===4&&u>=4.04){
  v[2]='这一掌，送给训练搭子';
  v[3]=partners[partner][1]===me.lessons?'每一节，'+partners[partner][0]+'教练都在。':'这一掌，送给陪你训练的'+partners[partner][0]+'教练。'
 }
 if(waiting&&i===4){
  v[2]=partners[partner][1]===me.lessons?'这 '+me.lessons+' 节课，都有同一个人':'还有一掌，等你来击';
  v[3]='轻触掌心，和'+partners[partner][0]+'教练一起庆祝。'
 }
 if(i===5&&u<2.5){v[2]='去过的训练馆，亮起来了';v[3]='从窗边望出去，看看今年练过的地方。'}
 if(i===5&&city>=0){v[2]=me.locations[city].name+' · '+me.locations[city].count+' 家门店';v[3]='不同的城市，攒进同一份健康账单。'}
 if(i===6&&u>=2.06){v[2]=film?'下次，一起练点新的':'点亮 MOVE 星球';v[3]=film?'带上搭子，一起解锁下一次综合训练。':'从 '+me.firstLabel+'的第一次，到 '+me.groups+' 场综合训练团课。'}
 if(i===7){
  if(u<2.39){v[1]='健康储蓄账户';v[2]='打开你的健康储蓄罐';v[3]=''}
  else if(u<6.58){v[1]='年度结存';v[2]='一片一片，托起这一年';v[3]=deposits.length+' 枚杠铃片，拼出你的训练馆。'}
  else if(u<9.72){v[1]='训练年历';v[2]='你来过的每一天';v[3]=me.days+' 个训练日，都刻在了这里。'}
  else if(selectedMonth>=0){v[1]='我的训练刻度';v[2]=(selectedMonth+1)+' 月 · '+dateLists[selectedMonth].length+' 个训练日';v[3]='沿着底座转一转，回到每一个月。'}
  else {v[1]='你的年度称号';v[2]=me.title;v[3]=me.ending}
 }
 return v
}
function rerun(){
 if(motion||prefersQuiet||entering||sheetDialog.open)return;
 mixer?.hush();
 enterPart(index);auto=true
}
function optionsFor(i){
 if(i===1)return metrics.map(v=>v[0]);
 if(i===4&&partners.length>1)return partners.map(v=>v[0]);
 if(i===5)return [...me.locations.map(c=>c.name),'两座城'];
 if(i===6)return ['初体验','下一站'];
 return []
}
function selectVariant(i,j){
 if(!unlocked(i,anim)||current()!==i)return;
 oldCity=cityAim();oldMetric=metric;oldFilm=film;
 effect(i===6?'film':i===5?'pin':'tap',.82);
 if(i===1)metric=j;
 if(i===4)partner=j;
 if(i===5)city=j===2?-1:j;
 if(i===6)film=j;
 variantProgress=variantTime=prefersQuiet?1:0;awake=true
}
function updateCopy(t,i,opacity){
 const [,k,h,d]=copyFor(cueTime(t)),u=t-at(i),open=unlocked(i,t);
 const tag=String(itinerary.indexOf(i)+1).padStart(2,'0')+' / '+String(itinerary.length).padStart(2,'0')+' · '+k;
 const title=$('h1'),detail=$('#detail');
 if($('#kicker').textContent!==tag)$('#kicker').textContent=tag;
 let before='',value='',after='';
 if(i===0)opacity*=smooth(.62,1.24,u)*(1-.96*sin(PI*smooth(5.27,5.69,u)));
 if(i===1&&u>=4.54){const [name,n,unit]=metrics[metric];before=name+' ';value=n;after=' '+unit}
 if(i===2&&u>=4.77){before='身体年龄 ';value=String(me.age);after=' 岁'}
 if(i===3&&u>=4.04){before='完赛 ';value=me.clock}
 if(i===4&&u>=4.04){before='一起练了 ';value=String(partners[partner][1]); after=' 次'}
 if(i===7&&h===me.title)value=h;
 const text=value?before+value+after:h;
 if(title.textContent!==text){
  if(value){const b=document.createElement('b');b.textContent=value;title.replaceChildren(before,b,after)}
  else title.textContent=text
 }
 if(detail.textContent!==d)detail.textContent=d;
 title.style.opacity=motion&&motion.p>.5?smooth(.75,.96,motion.p):1;
 detail.style.opacity=motion&&motion.p>.5?smooth(.81,1,motion.p):1;
 view.style.opacity=opacity;view.style.transform='translateY('+(1-opacity)*12+'px)';
 const done=i===7&&t>=duration&&!motion,settled=t>=end(i)&&!motion,mode=motion?'travel':done?'end':settled?'rest':auto?'play':'pause';
 const key=[i,mode,restPaused,open,selectedMonth>=0,waiting,recall,chain,metric,partner,city,film].join('-');
 if(layoutKey!==key){
  layoutKey=key;document.body.dataset.part=i;document.body.dataset.mode=mode;
  previous.disabled=recall||index===0||!!motion;if(!done)toggleMemories(false);$('#chain').hidden=recall;
  run.hidden=waiting||done;run.textContent=settled?(restPaused?'继续动效':'暂停动效'):auto?'暂停':'继续';
  document.body.classList.toggle('frozen',!motion&&!entering&&(restPaused||mode==='pause'&&!waiting));
  toolsButton.textContent=chain?'连播中 ···':'•••';toolsButton.classList.toggle('active',chain);
  toolsButton.setAttribute('aria-label',chain?'播放菜单，连播中':'播放菜单');
  if(done||motion)closeTools();
  canvas.setAttribute('aria-label',done?'转动手办，点纪念物回看':waiting?'点击掌心或击掌按钮':'上滑前进，下滑回看，菜单控制播放');
  $('#chain').setAttribute('aria-pressed',String(chain));$('#chain').textContent=chain?'连播中':'连播';
  const cueOnly=!waiting&&!recall;
  nextButton.classList.toggle('cue',cueOnly);
  const actionName=waiting?'击个掌':recall?'返回收藏':i===7?'查看收藏':itinerary[index+1]===7?'上滑揭晓':'上滑继续';
  nextButton.setAttribute('aria-label',actionName);nextButton.textContent=cueOnly?'':actionName;
  $('#hint').textContent=i===7?(done?'旋转手办 · 点物件回看':''):i===5?'城市位置为示意':i===0&&settled?'轻触储蓄罐，查看收藏':'';
  $('#duoNow').hidden=!(i===4&&settled);
  walkMonths.hidden=!done||selectedMonth>=0;
  $('#choices').replaceChildren(...(open?optionsFor(i):[]).map((name,j)=>{
   const b=document.createElement('button');b.textContent=name;
   b.setAttribute('aria-pressed',String(j===(i===1?metric:i===4?partner:i===5?city<0?2:city:film)));
   b.onclick=()=>selectVariant(i,j);return b
  }));
  $('#lastActions').hidden=!done||selectedMonth>=0;$('#reading').hidden=done;
  $('#controls').hidden=done;$('#after').hidden=!done
 }
}
function advance(step){
 if(entering||motion||sheetDialog.open)return;
 if(waiting&&step===1){meetCoach();return}
 if(selectedMonth>=0){showMonths(false);return}
 if(recall){returnToCase();return}
 if(step===1&&current()===7){mixer?.hush();pauseSound(false);anim=duration;chain=auto=false;reset();awake=true;return}
 if(step<0&&index===0){startEntry();return}
 beginMove(step)
}
$('#chain').onclick=()=>{
 if(motion||prefersQuiet)return;
 chain=!chain;hold=0;if(chain)restPaused=false;if(waiting)meetCoach();
 if(chain){pauseSound(false);if(anim>=end(current()))advance(1);else auto=true}
 awake=true
};
previous.onclick=()=>advance(-1);run.onclick=togglePause;
nextButton.onclick=()=>{if(!motion){if(waiting)meetCoach();else advance(1)}};
$('#home').onclick=()=>{reset();awake=true};
$('#again').onclick=()=>{remember(0);startEntry()};
$('#backStory').onclick=()=>advance(-1);
$('#posterBtn').onclick=()=>showSouvenir(0);
$('#duoNow').onclick=()=>showSouvenir(2);
$('#calendarBtn').onclick=()=>showSouvenir(1);
// Time, target xyz, azimuth, elevation, minimum image width and height.
const cameraTracks=[
 [[0,.166,.56,.906,.372,.048,1.586,2.97],[.396,.255,.243,1.19,.69,.021,1.118,2.13],[.91,.15,.504,.98,.904,.036,2.32,4.05],[1.71,0,1.37,.65,1.033,-.038,2.854,5.2],[2.49,0,1.702,.665,.474,-.022,2.34,4.33],[3.28,0,2.38,.278,-.125,.003,4.416,8.23],[3.76,0,2.27,.162,-.098,.017,4.015,7.92],[5.39,0,2.282,.17,.098,.039,4.04,7.84],[6.33,0,2.39,.245,.033,.021,3.99,8.31],[7.28,0,2.36,.252,.018,.03,4.02,8.35]],
 [[0,-1.014,.529,.83,-.54,-.035,1.56,2.74],[.72,-1.206,1.395,1.037,-.654,.041,2.34,4.27],[1.35,-1.043,1.505,.884,-.52,-.04,2.60,4.74],[2.18,-.984,1.491,.954,-.366,.015,2.611,4.76],[2.72,-.648,1.45,.674,-.16,.019,3.02,5.32],[3.47,.005,1.485,.496,-.058,.038,4.23,6.77],[4.41,.031,1.49,.49,.054,.025,4.179,6.58],[6.86,.025,1.49,.49,.042,.03,4.153,6.61]],
 [[0,-.47,1.83,-.71,.62,.033,2.66,4.68],[1.29,-.29,1.55,-.56,.542,.049,3.38,5.9],[2.44,-.286,1.76,-.72,.519,.026,3.04,5.54],[3.69,.86,1.92,.04,.204,.026,2.41,4.31],[4.46,.89,1.91,.041,.19,.02,2.47,4.31],[6.62,.08,1.58,-.22,.392,.065,4.29,6.91]],
 [[0,0,.521,-3.72,1.668,.089,1.927,3.26],[.832,0,1.13,-2.98,1.479,.047,3.324,5.45],[2.46,0,1.183,-1.79,1.551,.042,3.459,5.866],[3.51,0,1.229,-.437,1.753,.082,3.818,6.31],[3.52,0,1.242,.053,.323,-.033,3.21,5.73],[4.36,0,1.629,.72,.161,.009,3.89,6.69],[5.61,0,2.11,.97,.031,.028,4.68,8.32],[7.36,0,1.93,.85,-.163,.016,4.86,8.13]],
 [[0,.99,1.99,.59,.386,.018,2.02,3.76],[1.56,.32,1.79,.643,.27,.028,3.74,6.36],[2.63,0,1.75,.71,.051,.017,4.17,6.48],[3.52,.015,2.04,.836,-.155,-.02,2.74,4.58],[4.04,0,1.98,.861,-.044,.015,3.148,5.32],[4.68,0,1.98,.861,-.044,.015,3.148,5.32],[5.25,0,1.77,.68,.086,.014,3.85,6.67],[6.72,.001,1.62,.62,.016,.056,4.05,6.55]],
 [[0,-.61,1.864,3.953,.92,.025,2.77,4.74],[1.51,-.43,1.997,1.64,.384,.013,3.51,5.72],[2.3,.143,2.133,-2.86,.064,.03,2.53,4.2],[3.46,0,1.51,-13.31,.024,.19,3.44,6.25],[4.78,0,1.29,-16.91,-.227,.576,5.53,8.79],[6.1,0,1.26,-16.91,.193,.359,5.09,8.11]],
 [[0,-.524,1.77,.72,.714,-.108,2.48,4.35],[1.43,-.18,2.86,.83,.416,-.202,3.97,7.21],[2.58,0,4.138,1.56,.244,-.155,5.44,9.88],[4.03,0,5.932,2.17,-.24,-.068,4.03,6.77],[5.83,.015,5.57,2.17,.036,.069,5.28,8.35]],
 [[0,0,1.782,.283,-.089,.099,4.735,8.01],[1.45,0,1.557,.465,.139,.398,6.11,9.515],[2.85,0,1.521,.479,.025,.204,7.903,11.49],[4.17,0,.936,.218,-.154,.141,7.48,11.26],[5.839,0,.342,.323,-.066,.048,6.284,9.017],[6.583,0,.55,.265,.085,.154,5.747,8.852],[8.421,0,.485,.038,.645,1.347,6.24,8.625],[9.806,0,1.163,.09,.391,.643,6.388,9.029],[11.73,0,1.627,.084,-.076,.252,6.376,9.826],[12.8,0,1.708,.067,-.026,.19,6.295,9.853]]
];
function shotAt(t){
 const i=chapterAt(t),u=t-at(i),keys=cameraTracks[i];
 let n=0;while(n<keys.length-2&&keys[n+1][0]<u)n++;
 const a=keys[n],b=keys[n+1],r=sat((u-a[0])/(b[0]-a[0]));
 const v=a.map((x,j)=>{
  const y=b[j],p=keys[max(n-1,0)][j],q=keys[min(keys.length-1,n+2)][j];
  if(i===3&&n===3)return x;
  const l=(x-p)*(y-x)>0?.375*(y-p):0,h=(y-x)*(q-y)>0?.375*(q-x):0;
  return mix(x,y,r*r*(3-2*r))+l*r*(1-r)*(1-r)-h*r*r*(1-r)
 });
 if(i===3&&u<3.52)v[3]=sledZ(u)-mix(1.543,.853,smooth(.2,1.08,u));
  // Leave space beside the raised shoulder until the bank clears the face.
  if(i===0&&depositPlaying&&!prefersQuiet)v[1]+=.48*smooth(5.64,6.28,u)*(1-smooth(6.93,7.28,u));
 if(i===5&&u>=4.2){
  const aim=cityAim(),c=abs(aim);v[1]=mix(v[1],Math.sign(aim)*1.07,c);v[6]=mix(v[6],3.63,c);v[7]=mix(v[7],6.33,c)
 }
 if(motion&&motion.p<.5){
  v[6]*=1-.07*smooth(0,.25,motion.p);v[7]*=1-.07*smooth(0,.25,motion.p)
 }
 if(motion&&motion.p<.5&&motion.step===1&&u>2.6){
  const push=.52*smooth(0,.47,motion.p);
  const [x,y,z]=[[0,2.76,.3],[.959,1.58,.411],[.97,1.91,.08],[.04,2.11,1.31],[0,1.99,.85],[0,2.13,-16.91],[0,5.807,2.21]][motion.kind];
  v[1]=mix(v[1],x,.857*push);v[2]=mix(v[2],y,.864*push);v[3]=mix(v[3],z,.89*push);
  v[6]*=1-.594*push;v[7]*=1-.594*push
 }
 return v
}
function snapFit(){
 W=innerWidth;H=innerHeight;renderer.setPixelRatio(min(devicePixelRatio,2.5,sqrt(2180000/(W*H))));
 renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();resizeDirty=false
}
function setCam(t){
 const [,x,y,z,pan,rise,mw,mh]=shotAt(t);
 cam.layers.set(0);cam.fov=33;
 const h=max(mh*(H<620?1.167:1),mw/cam.aspect);
  const m=smooth(0,1,monthMix),target=V(x,mix(y+.014*h,.94,m),z);
  const yaw=pan+spin+m*Math.atan2(sin(monthSpin-pan-spin),cos(monthSpin-pan-spin)),lift=mix(max(-.335,min(1.37,rise+tilt)),1.202,m);
  const dist=mix(h/zoom,max(6.58/cam.aspect,9.5),m)/(2*Math.tan(cam.fov*PI/360));
 cam.position.copy(target).addScaledVector(V(sin(yaw)*cos(lift),sin(lift),cos(yaw)*cos(lift)),dist);
 cam.lookAt(target);cam.updateProjectionMatrix()
}
function draw(clock){
 const id=chapterAt(clock),raw=clock-chapters[id][0];
 const u=id===4&&raw>4.32?4.32+max(0,raw-4.78)*(6.72-4.32)/(6.72-4.78):raw;
 const t=id===1?min(4,max(0,u-.72)):id===4?min(7.19,3.98+.444*min(u,2.59)+.897*max(0,u-2.59)):id===7?min(15,7.78+u*.626):.16,life=id===1?u:id===4||id===7?t:clock;
 const drift=restingTime(id),ambience=clock+drift+.53*(id===7||id===4?idleClock:0);
 const turn=smooth(3.65,5.82,t)*(1-smooth(7.34,10.23,t))+.39*smooth(11.6,13.7,t);
 const joy=smooth(6.21,7.4,t);
 const beat=smooth(5.42,6.53,t)*(1-smooth(7.23,8.81,t))+smooth(11.49,13.34,t);
 const flex=id===1?.05+.91*curlEffort(u,drift):.05+.91*smooth(.22,1.81,t)*(1-smooth(2.2,3.56,t));
 placeScene(id,u,clock);settleLayers(u,id===7);
 if(id===7&&monthMix>0){cover.position.y+=10.2*smooth(0,.83,monthMix);if(monthMix>.82)cover.visible=false}
 const act=directAction(id,u);
 if(act)act.rest=drift;
 member.pose(life,beat,joy,turn+.16*joy,flex,id!==1&&id!==4&&id!==7,false,0,act);
 if(me.trainers[partner])coach.dress(me.trainers[partner]);else coach.root.visible=false;
 const trainer=id===4?trainerCue(u):null;if(trainer)trainer.rest=drift;
 coach.pose(life,beat,joy,turn+.2*joy,flex,false,false,0,trainer);
 if(id===2)syncMirror();

 halo.position.set(0,2.267,.866);halo.visible=beat>.86;halo.scale.setScalar(.01+.99*smooth(.87,1,beat)+.12*sin(life*6+drift*2));
 const k=smooth(6.435,8.721,u);halo.visible=halo.visible&&(id===4||id===7);if(id===4)halo.scale.multiplyScalar(1+.35*sin(PI*smooth(3.89,4.27,u)));
 if(monthMarks.visible)for(let j=0;j<dots.length;j++){const on=k>=j/dots.length;dots[j].visible=on;if(on)dots[j].scale.y=1+2*(1-smooth(0,.14,k-j/dots.length))}
 focusMonth(k);
 const spark=smooth(6.35,6.66,t)*(1-smooth(6.72,7.52,t));
 for(const p of dust){
  let a=p.a+ambience*.19;
  if(spark>0&&p.i<28){
    const f=smooth(6.35,7.5,t);
    p.sp.position.set(cos(a)*f*p.r*.53,2.022+sin(a)*f*1.07, .866+f*cos(a*3));p.sp.scale.setScalar(p.s*spark*.52)
  }else{
    p.sp.position.set(p.r*cos(a),p.y+.118*sin(2*a+ambience),p.r*sin(a));
    p.sp.scale.setScalar(p.s*(.59+.43*sin(ambience*2.6+p.i*2.14))*smooth(.45,3,clock)*(id===1&&u<2?.15:1))
  }
 }
}
function render(){
 if(resizeDirty)snapFit();
 let time=anim,opacity=1,p=0;
 if(motion){
  p=motion.p;
  if(p>=.5){
   const next=itinerary[motion.to];
   time=at(next)+.28*smooth(.5,1,p)
  }
  opacity=p<.5?1-smooth(0,.25,p):smooth(.72,.93,p)
 }
 const id=chapterAt(time);
 const cue=cueTime(time);
 draw(cue);setCam(cue);cam.updateMatrixWorld();
 frameStory(id,cue-at(id));
 palm.hidden=!(waiting&&!motion&&id===4);
 if(!palm.hidden){
  const point=coach.limbs.find(o=>o.side===-1).hand.localToWorld(V(0,.07,0)).project(cam);
  palm.style.left=(point.x+1)*W/2+'px';palm.style.top=(1-point.y)*H/2+'px';
  palm.style.transform='translate(-50%,-50%) scale('+(1+.085*sin(idleClock*3.8))+')'
 }
 washPassage(p);
 updateCopy(time,id,opacity);
 const roofView=smooth(6.32,7.1,cue-at(7))*(1-smooth(9.36,10.17,cue-at(7)));
 document.body.style.setProperty('--veil',id===7?1-smooth(.837,2.16,cue-at(7))+.827*roofView:1);
 const tint=$('#vault');tint.style.opacity=id===7?String(smooth(.47,1.92,cue-at(7))*(1-smooth(6.34,8.72,cue-at(7)))):'0';
 renderer.render(scene,cam);
 storageFlight(id,time);
 if(motion)drawBridge(motion.kind,motion.step===1?p:1-p,p)
}
function fingerGap(){const [a,b]=Array.from(touches.values());return Math.hypot(a.x-b.x,a.y-b.y)}
canvas.onpointerdown=e=>{
 if(entering||sheetDialog.open||motion)return;
 canvas.setPointerCapture(e.pointerId);
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,mode:'',at:performance.now()});
 dragV=0;watchHold(e);
 if(touches.size>=2){pinch=fingerGap();touches.forEach(o=>o.mode='pinch')}
};
canvas.onpointermove=e=>{
 const o=touches.get(e.pointerId);if(!o)return;
 const dx=e.clientX-o.x,dy=e.clientY-o.y,x=e.clientX-o.x0,y=e.clientY-o.y0;
 o.x=e.clientX;o.y=e.clientY;
 if(o.mode==='still')return;
 if(abs(x)+abs(y)>7)clearHold();
 if(selectedMonth>=0){
  o.mode='month';
  if(abs(dx)>0){
   o.dial=(o.dial??monthSpin)-dx*.009;
   selectMonth((Math.round(-o.dial*12/TAU-.5)%12+12)%12)
  }
  return
 }
 if(touches.size>1){
  if(anim===duration){const dist=fingerGap();zoom=min(2.12,max(.8,zoom*dist/max(1,pinch)));pinch=dist;awake=true}
  return
 }
 if(o.mode==='pinch')return;
 if(!o.mode&&Math.hypot(x,y)>8){
  if(abs(y)>abs(x)*1.16&&anim<duration){
   o.mode='swipe';o.dir=y<0?1:-1;
   if(!recall&&(!waiting||o.dir<0)&&!prefersQuiet&&!(current()===7&&o.dir===1))beginMove(o.dir,true)
  }else o.mode='spin'
 }
 if(o.mode==='swipe'&&motion?.held){
  motion.p=min(.84,max(0,-y*o.dir/max(134,H*.49)));awake=true
 }
 if(o.mode==='spin'&&anim===duration){
  spin-=dx*.008;tilt=min(.96,max(-.15,tilt+dy*.006));dragV=max(-.039,min(.039,-dx*.003));awake=true
 }
};
function release(e,cancel=false){
 const o=touches.get(e.pointerId);if(!o)return;
 touches.delete(e.pointerId);clearHold();if(o.mode==='still'||o.mode==='month')return;
 const x=o.x-o.x0,y=o.y-o.y0;
 if(motion?.held){
  motion.held=false;motion.returning=cancel||-y*o.dir<min(62,max(27,(performance.now()-o.at)*.213));if(!motion.returning)turnPage();awake=true;return
 }
 if(cancel||o.mode==='pinch')return;
 if(o.mode==='swipe'&&abs(y)>34){advance(o.dir);return}
 if(o.mode==='spin'&&abs(x)>44&&anim<duration){
  const i=current(),n=optionsFor(i).length;
  if(n&&unlocked(i,anim)){const selected=Array.from($('#choices').children).findIndex(b=>b.getAttribute('aria-pressed')==='true');selectVariant(i,(selected+n+(x<0?1:-1))%n)}
  return
 }
 if(!motion&&!o.mode&&anim===duration){inspectObject(o.x,o.y);return}
 if(!o.mode&&anim<duration&&!motion){
  const target=current()===2?parts3D.age:current()===3?parts3D.sled:null;
  if(target&&hits(target,o.x,o.y))rerun()
 }
}
canvas.onpointerup=e=>release(e);
canvas.onpointercancel=e=>release(e,true);
canvas.ondblclick=()=>{if(anim===duration){reset();awake=true}};
let wheelTime=-1500;
canvas.onwheel=e=>{
 if(entering||sheetDialog.open||e.ctrlKey)return;e.preventDefault();
 if(anim===duration){zoom=max(.8,min(2.12,zoom*Math.exp(-e.deltaY*.0013)));awake=true}
 else if(abs(e.deltaY)>12&&performance.now()-wheelTime>780){wheelTime=performance.now();advance(e.deltaY>0?1:-1)}
};
window.addEventListener('keydown',e=>{
 if(!stash.hidden){if(e.key==='Escape')peekSavings(false);return}
 if(selectedMonth>=0){if(e.key==='Escape')showMonths(false);return}
 if(sheetDialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(entering)return;
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();togglePause()}
 if(['ArrowDown','ArrowRight','PageDown'].includes(e.key))advance(1);
 if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key))advance(-1);
 if(e.key==='Home')startEntry();
});
document.addEventListener('visibilitychange',()=>{last=performance.now();awake=true});
window.onresize=()=>resizeDirty=awake=true;
function stepClock(dt){
 updateMonthView(dt);
 if(!motion&&variantTime<1){
  variantTime=min(1,variantTime+dt/.39);variantProgress=smooth(0,1,variantTime);awake=true
 }
 if(!motion&&!prefersQuiet&&!restPaused&&(waiting||anim>=end(current()))){
  const finale=waiting||anim===duration;
  const before=finale?idleClock:restTime;
  if(finale)idleClock+=dt;else restTime+=dt;
  if(Math.floor(before*24)!==Math.floor((before+dt)*24))awake=true
 }
 if(motion){
  if(motion.held)return;
  motion.p+=min(dt,.085)*(motion.returning?-3.3:1.58);
  if(motion.p<=0){auto=motion.prior;motion=null}
  else if(motion.p>=1){const to=motion.to;if(motion.step>0)credit(current());enterPart(to);anim=at(current())+.28;crossCues(0,.28)}
  awake=true;return
 }
 if(!touches.size&&abs(dragV)>.00021){spin+=dragV;dragV*=.874;awake=true}
 if(auto){
  const from=anim-at(current());
  anim=min(anim+dt,end(current()));
  if(current()===4&&!chain&&!prefersQuiet&&anim>=at(4)+2.59&&!met&&anim-dt<=at(4)+2.59){anim=at(4)+2.59;waiting=true;auto=false}
  crossCues(from,anim-at(current()));
  if(anim>=end(current())){auto=false;hold=0;if(current()===7)chain=false}
  awake=true
 }else if(chain&&anim>=end(current())&&current()!==7&&!touches.size){
  hold+=dt;if(hold>=1.08)beginMove(1)
 }
}
function loop(now){
 if(window.failed)return;requestAnimationFrame(loop);
 if(cleanHold||!stash.hidden||away||document.hidden||sheetDialog.open)return;
 if(entering){entryFrame(now);return}
 const dt=max(0,min(.25,(now-last)/1000));last=now;
 stepClock(dt);
 if(awake||resizeDirty){render();awake=false}
}
plinth.scale.set(1.015,1,1.015);monthMarks.scale.set(1,1,1);set.scale.set(.96,1,1);props.scale.set(.94,1,.92);
// Prepare the actual materials, geometry, shadow map and deposit overlay before entry.
function prepareOpening(){
 try{
  renderer.setScissor(0,0,3,3);renderer.setScissorTest(true);chars.add(member.root);
  for(const time of [0,.2,3.91,6.33]){
   draw(time);setCam(time);renderer.render(scene,cam);
   storageFlight(0,time,true)
  }
 }finally{
  renderer.setScissorTest(false);renderer.clear();notice.hidden=true;
  startEntry();last=performance.now()
 }
}
style(0);snapFit();prepareOpening();requestAnimationFrame(loop);
