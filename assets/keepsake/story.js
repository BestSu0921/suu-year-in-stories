const $=selector=>document.querySelector(selector);
const cfg=JSON.parse($('#input').textContent), rows=cfg.records;
const [name,title,english,paper,ink,gold,sky,night]=editions[cfg.kind];
document.body.style.setProperty('--paper',paper);
document.body.style.setProperty('--ink',ink);
document.title=title+' · '+cfg.year;
$('#brand').textContent=cfg.year+' / '+name+(cfg.example?' · 示例':'')+(cfg.public?' · 公开版':'');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const model=createModel(surface(cfg,rows,false),surface(cfg,rows,true));
const strip=canvas(1000,960), c=strip.getContext('2d');
strip.id='scene';strip.setAttribute('aria-hidden','true');
$('#stage').append(strip);
const groups=Array.from({length:12},(_,i)=>rows.filter(e=>monthOf(e)===i+1));
const active=groups.map((g,i)=>g.length?i:-1).filter(i=>i>=0);
const count=days(rows), canShare=rows.some(r=>r.share);
let at=0, pick=0, angle=-.37, tilt=.13, autoplay=false, elapsed=0, previous=0;
let frame=0, gesture=null, turn=null;
const last=active.length+1;
const onMonth=()=>at>0&&at<last;
const buttons=groups.map((group,i)=>{
  const btn=document.createElement('button'), n=days(group), bar=document.createElement('i');
  bar.style.height=(n?5+Math.ceil(24*n/Math.max(...groups.map(days))):2)+'px';
  btn.append(bar,String(i+1));btn.disabled=!n;
  btn.setAttribute('aria-label',(i+1)+' 月 · '+(n?n+' 天':'未收录'));
  btn.onclick=()=>go(active.indexOf(i)+1);
  $('nav').append(btn);return btn;
});
function panorama(month,progress){
  // Layer velocities share a single clock. Full-screen scenery is clipped to the stage.
  const season=Math.floor(month/3), x=progress*190;
  const color=['#94c89e','#65bec7','#ecaa61','#9eb5ca'][season];
  const g=c.createLinearGradient(0,0,0,960);g.addColorStop(0,night);g.addColorStop(.6,color);g.addColorStop(1,paper);
  c.fillStyle=g;c.fillRect(0,0,1000,960);
  c.beginPath();c.fillStyle=gold;c.arc(690-x*.28,305,141,0,TAU);c.fill();
  if(cfg.kind==='reading'){
    c.beginPath();c.fillStyle=night;c.arc(737-x*.28,269,126,0,TAU);c.fill();
    for(let i=1;i<=56;i++){
      c.fillStyle='#fff6da';c.fillRect((i*373)%970,40+i*79%219,3+(i%3),3+(i%3));
    }
  }
  for(let layer=0;layer<4;layer++){
    c.beginPath();c.moveTo(0,960);
    for(let i=0;i<=1000;i+=4){
      const t=i+x*(layer+.5);
      c.lineTo(i,452+layer*97+95*Math.sin(t*.007+layer*8)+26*Math.sin(t*.014+layer));
    }
    c.lineTo(1000,960);c.fillStyle=[color,sky,ink,night][layer];c.fill();
  }
  const focus=active[at-1], row=groups[focus][pick];
  c.textAlign='left';c.fillStyle='#fff8df';c.font='italic 125px Georgia';
  c.fillText(row.date.slice(-2),65,193);
  c.font='30px Georgia';c.fillText('DAY   /   '+row.date.slice(5,7),70,242);
  if(cfg.kind==='reading')openBook(c,progress);
  else if(cfg.kind==='listening')recordPlayer(c,progress);
  else crossing(c,progress,x);
  const total=new Date(Date.UTC(cfg.year,month+1,0)).getUTCDate();
  for(let day=1;day<=total;day++){
    const hit=groups[focus].some(e=>Number(e.date.slice(-2))===day);
    const selected=Number(row.date.slice(-2))===day;
    c.beginPath();c.arc(50+(day-1)*900/(total-1),885,hit?10:3,0,TAU);c.fillStyle=hit?gold:paper;c.fill();
    if(selected){
      c.beginPath();c.arc(50+(day-1)*900/(total-1),885,15,0,TAU);
      c.lineWidth=2;c.strokeStyle=gold;c.stroke();
    }
  }
}
function crossing(c,progress,x){
  c.save();
  c.fillStyle=night;c.fillRect(0,666,1000,13);
  for(let i=0;i<10;i++)c.fillRect(i*160-(x*3%160),676,18,284);
  const offset=-450+progress*760;
  for(let i=0;i<5;i++){
    let px=offset+i*151;
    c.fillStyle='#fff1cf';c.fillRect(px,605,147,58);
    c.fillStyle=night;c.fillRect(px+6,613,135,25);
    for(let k=0;k<6;k++){c.fillStyle=k%2?gold:paper;c.fillRect(px+12+k*21,616,14,18)}
    c.fillStyle='#d55635';c.fillRect(px,642,147,7);
  }
  c.restore();
  const cut=1-Math.min(1,progress*5, (1-progress)*5);
  if(cut>0){
    c.fillStyle='#111b26';
    for(const y of [0,960-54*cut]){
      c.fillRect(0,y,1000,54*cut);
      c.fillStyle=paper;
      for(let k=-1;k<19;k++)c.fillRect(k*60-x%60,y+12*cut,36,28*cut);
      c.fillStyle='#111b26';
    }
  }
}
function paint(){
  if(onMonth()){
    panorama(active[at-1],reduced.matches ? .56 : Math.min(elapsed/5200,1));
  }else model(angle,tilt,1);
}
function update(){
  const mid=onMonth(), end=at===last, m=active[at-1], row=mid&&groups[m][pick];
  $('#view').hidden=mid;strip.hidden=!mid;
  $('#view').style.display=mid?'none':'block';
  strip.style.display=mid?'block':'none';
  strip.style.objectFit='contain';
  $('#kicker').textContent=mid?row.date.replaceAll('-','  /  '):english;
  $('h1').textContent=mid?(m+1)+' 月 · '+days(groups[m])+' 天':end?'这一年，收好了':title;
  $('#summary').textContent=mid?row.label:count?rows.length+' 条记录，散落在 '+count+' 个日子里':'这里还没有记录，留给下一次。';
  $('#hint').textContent=mid?(groups[m].length>1?'点读下一条   '+(pick+1)+' / '+groups[m].length:'查看下一个章节'):
    ($('#view').dataset.renderer==='webgl'?'左右拖动 · ':'')+(Math.cos(angle)<0?'点此看封面':'点此看背面月历');
  $('#prev').disabled=!at;$('#prev').textContent=end?'重看':'上一页';
  $('#next').textContent=end?(canShare?'保存公开海报':'回到封面'):mid?(at===last-1?'收藏这一年 →':'下一章 →'):'打开这一年 →';
  $('#progress').textContent=String(at+1).padStart(2,'0')+' / '+String(last+1).padStart(2,'0');
  $('#play').textContent=autoplay?'暂停':end?'重播':'连播';
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(mid&&m===i)));
  paint();
}
function schedule(){
  if(!frame&&!document.hidden&&(autoplay||turn))frame=requestAnimationFrame(tick);
}
function tick(now){
  frame=0;
  const delta=previous?Math.min(120,now-previous):0;previous=now;
  if(turn){
    turn.t=Math.min(1,turn.t+delta/650);
    angle=turn.from+(turn.to-turn.from)*(.5-.5*Math.cos(turn.t*Math.PI));
    if(turn.t===1){turn=null;update()}
  }
  if(autoplay){
    elapsed+=delta;
    if(elapsed>=(at?5200:3100)){go(at+1,true);return}
    if(!reduced.matches&&!at&&!turn)angle=-.5+elapsed/6200;
  }
  paint();schedule();
}
function halt(){
  autoplay=false;turn=null;previous=0;cancelAnimationFrame(frame);frame=0;
}
function go(index,play=false){
  halt();at=Math.max(0,Math.min(last,index));pick=0;elapsed=0;
  autoplay=play&&at<last;
  angle=at===last?Math.PI+.24:-.37;tilt=.13;
  if(!reduced.matches&&at===last&&$('#view').dataset.renderer==='webgl')turn={from:.2,to:angle,t:0};
  if(onMonth()&&!play)elapsed=2900;
  update();schedule();
}
function inspect(){
  halt();
  if(onMonth()){
    const group=groups[active[at-1]];
    if(group.length===1){go(at+1);return}
    pick=(pick+1)%group.length;
  }else{
    const to=Math.cos(angle)<0?-.25:Math.PI+.25;
    if(reduced.matches||$('#view').dataset.renderer==='flat')angle=to;
    else turn={from:angle,to,t:0};
  }
  update();schedule();
}
$('#hint').onclick=inspect;
$('#play').onclick=()=>{
  if(at===last){go(0,true);return}
  if(autoplay)halt();
  else{autoplay=true;previous=0;schedule()}
  update();
};
$('#prev').onclick=()=>go(at===last?0:at-1);
$('#next').onclick=()=>{
  if(at!==last){go(at+1);return}
  if(!canShare){go(0);return}
  halt();update();
  $('dialog img').src=$('dialog a').href=poster(cfg).toDataURL();
  $('dialog').showModal();
};
$('#close').onclick=()=>$('dialog').close();
const stage=$('#stage');
stage.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  halt();update();stage.setPointerCapture(e.pointerId);
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,a:angle};
};
stage.onpointermove=e=>{
  if(!gesture||e.pointerId!==gesture.id||onMonth()||$('#view').dataset.renderer==='flat')return;
  const x=e.clientX-gesture.x;
  if(Math.abs(x)>Math.abs(e.clientY-gesture.y)){angle=gesture.a+x/82;paint()}
};
stage.onpointercancel=()=>{if(gesture)angle=gesture.a;gesture=null;update()};
stage.onpointerup=e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;
  if(Math.abs(dy)>44&&Math.abs(dy)>Math.abs(dx))go(at-Math.sign(dy));
  else if(Math.hypot(dx,dy)<9)inspect();
  else if(onMonth()&&Math.abs(dx)>36)go(at-Math.sign(dx));
  else update();
};
document.addEventListener('keydown',e=>{
  if($('dialog').open)return;
  if(e.key==='ArrowRight')go(at+1);
  if(e.key==='ArrowLeft')go(at-1);
});
document.addEventListener('visibilitychange',()=>{
  previous=0;
  if(document.hidden){cancelAnimationFrame(frame);frame=0}else schedule();
});
window.addEventListener('resize',paint);
reduced.addEventListener?.('change',()=>{if(reduced.matches&&turn){angle=turn.to;turn=null}update()});
update();
