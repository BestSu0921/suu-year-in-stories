// Dates and keepsakes use the same training days as the calendar.
const dateStream=$('#dateStream'),exposure=$('#exposure'),frameEdges=$('#captureFrame');
const datePins=Array.from({length:min(6,valid.length)},(_,j)=>{
 const k=Math.round(j*(valid.length-1)/max(1,min(6,valid.length)-1)),day=valid[k];
 const m=starts.findIndex(x=>x>day)-1,tag=document.createElement('span');
 tag.textContent=String(m+1).padStart(2,'0')+' / '+String(day-starts[m]+1).padStart(2,'0');
 dateStream.append(tag);return {tag,k}
});
const dayBeads=group(world),dayFoil=basic('#ffcf64',{toneMapped:false});
const markers=valid.map((day,j)=>{
 const p=group(dayBeads);p.rotation.y=dots[j].parent.rotation.y;
 const glint=plane(p,0,.019,2.344,.22,.31,basic('#fbd262',{map:fuzzy,transparent:true,depthWrite:false}));glint.rotation.x=-PI/2;
 return {p,glint,month:starts.findIndex(v=>v>day)-1}
});
dayBeads.visible=false;
const focusArc=group(dayBeads);
for(const [r,color] of [[2.51,'#ff9961'],[2.49,'#fff4a4']]){
 const arc=ring(focusArc,0,.042,0,r,.027,basic(color),'y',TAU/12);
 arc.rotation.z=-PI/2-PI/12;
}
for(const s of [-1,1])ball(focusArc,2.51*sin(s*PI/12),.04,2.51*cos(s*PI/12),.064,.064,.064,gold);
// One glowing trail per attendance day, travelling between the opening dial and the engraved rim.
const datePath=new T.BufferGeometry(),trails=new T.BufferAttribute(new Float32Array(valid.length*5*3),3);
datePath.setAttribute('position',trails);
const filament=new T.Points(datePath,new T.PointsMaterial({map:fuzzy,color:'#ffdc8e',size:.073,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
filament.frustumCulled=false;
function trailDays(t,back){
 const appear=back?5.58:.04,span=back?3.5:2.26;
 filament.visible=!prefersQuiet&&t>appear&&t<appear+span;
 if(!filament.visible)return;
 const parent=back?world:lobby;
 if(filament.parent!==parent)parent.add(filament);
 const progress=(t-appear)/span;
 filament.material.opacity=sin(PI*progress)**.61;
 filament.material.size=back?.148:.071;
 for(let i=0;i<valid.length;i++){
  const turn=dots[i].parent.rotation.y,offset=i/max(1,valid.length-1);
  for(let j=0;j<5;j++){
   const k=smooth(.54*offset,.54*offset+.415,progress-.01*j);
   const a=turn+(back?1-k:k)*3.64;
   const r=back?2.345+(1-k)*2.16:2.11-1.61*k;
   const y=back?.063+(1-k)*(2.33+sin(i*8))*1.019:.026+1.46*(1-k)+k*(.217+2.17*offset)+.5*sin(i*3)*(1-k);
   trails.setXYZ(i*5+j,r*sin(a),y,r*cos(a))
  }
 }
 trails.needsUpdate=true
}
function datesInFlight(t,back=false){
 trailDays(t,back);
 const show=!prefersQuiet&&(back?t>5.97&&t<9.47:t<2.19);
 dateStream.hidden=!show;if(!show)return;
 dateStream.classList.toggle('return',back);
 const size=min(W,H*.55);
 datePins.forEach(({tag,k},j)=>{
  const s=j%2?1:-1,f=back?smooth(6.02+j*.33,7.36+j*.37,t):smooth(.23+j*.108,1.43+j*.133,t);
  const dest=back?dots[k].getWorldPosition(V()).project(cam):null;
  const x=mix(s*size*.369,back?dest.x*W*.5:0,f)+s*.045*size*sin(f*PI);
  const y=mix((Math.floor(j/2)-1)*size*.305,back?-dest.y*H*.5:size*(.263-j*.089),f)-.069*size*sin(f*PI);
  tag.style.opacity=back?sin(PI*f)**.61:smooth(.06,.47,t)*(1-smooth(.24,.87,f));
  tag.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+(1-.69*f*f)+')'
 })
}
const chapterGem=['#a083ff','#865bff','#27bfc2','#ff8043','#f0529a','#508dff','#ed92ff'];
const ringsEarned=deposits.map((id,i)=>ring(bodyMount,0,landing(i),0,2.516,.068,basic(chapterGem[id])));
const tapBank=$('#bankTap'),stash=$('#stash');
function lightSavings(id,n,x,y,ready){
 for(let j=0;j<ringsEarned.length;j++)ringsEarned[j].visible=j<n;
 const tone=chapterGem[deposits[max(0,n-1)]];
 jarGlow.material.color.set(tone);glaze.color.set(tone);spill.material.color.set(chapterGem[id]);
 tapBank.hidden=!ready||motion||entering;
 if(!tapBank.hidden){
  tapBank.style.left=(.5+x/(2*cam.aspect))*W+'px';tapBank.style.top=(.5-y*.5)*H+'px';
  tapBank.setAttribute('aria-label','查看储蓄罐，已存入 '+n+' 片')
 }
}
function peekSavings(on){
 stash.hidden=!on;
 if(on){
  $('#total').textContent='已存入 '+earned.size+' / '+deposits.length+' 片';
  $('#coins').replaceChildren(...deposits.map(id=>{
   const tag=document.createElement('span');tag.style.setProperty('--tone',chapterGem[id]);
   if(!earned.has(id))tag.className='pending';
   tag.append(document.createElement('i'),plateNames[id]);return tag
  }));
  $('#shut').focus()
 }else{last=performance.now();tapBank.focus()}
}
tapBank.onclick=()=>peekSavings(true);$('#shut').onclick=()=>peekSavings(false);
stash.onclick=e=>{if(e.target===stash)peekSavings(false)};
const monthRail=$('#monthRail'),walkMonths=$('#walkMonths'),monthSlider=$('#monthSlider');
let selectedMonth=-1,monthMix=0,monthSpin=0;
const activeMonths=dateLists.map((d,i)=>d.length?i:-1).filter(i=>i>=0);
function selectMonth(m){
 selectedMonth=m;monthSlider.value=m+1;
 const label=(m+1)+' 月 · '+dateLists[m].length+' 个训练日';
 $('#monthCount').textContent=(m+1)+' 月训练日';monthSlider.setAttribute('aria-valuetext',label);
 $('#monthLine').textContent=dateLists[m].length?dateLists[m].map(n=>String(n).padStart(2,'0')).join('  '):'这个月没有训练记录';
 monthSlider.style.setProperty('--played',(m/11*100)+'%');
 const to=-(m+.5)*TAU/12;
 if(prefersQuiet)monthSpin=to;
 dragV=0;awake=true
}
function showMonths(on,instant=false){
 if(on){monthSpin=spin;selectMonth(activeMonths[0]??0)}else selectedMonth=-1;
 monthRail.hidden=!on;walkMonths.hidden=on;$('#hint').hidden=on;$('#lastActions').hidden=on;
 if(instant)monthMix=0;
 awake=true
}
walkMonths.onclick=()=>showMonths(true);
monthSlider.oninput=()=>selectMonth(+monthSlider.value-1);
$('#closeMonth').onclick=()=>showMonths(false);
function updateMonthView(dt){
 if(selectedMonth<0&&!monthMix)return;
 monthMix=prefersQuiet?(selectedMonth>=0?1:0):sat(monthMix+dt*(selectedMonth>=0?2:-2));
 if(selectedMonth>=0){
  const gap=-(selectedMonth+.5)*TAU/12-monthSpin;
  monthSpin+=Math.atan2(sin(gap),cos(gap))*(prefersQuiet?1:1-Math.exp(-9*dt))
 }
 awake=true
}
function focusMonth(k){
 dayBeads.visible=monthMarks.visible&&(k>0&&k<1||selectedMonth>=0);
 focusArc.visible=selectedMonth>=0;focusArc.rotation.y=-(selectedMonth+.5)*TAU/12;
 if(!monthMarks.visible)return;
 for(const [j,dot] of dots.entries()){
  const mark=markers[j],chosen=selectedMonth===mark.month,arrive=k-j/dots.length;
  dot.material=chosen?dayFoil:accent;
  dot.scale.x=chosen?2.04:1;dot.scale.z=chosen?1.68:1;
  mark.p.visible=chosen||arrive>=0&&arrive<.087;
  if(mark.p.visible)mark.glint.material.opacity=chosen?.57:1-smooth(0,.087,arrive)
 }
}
let cleanTimer,cleanHold=false;
function clearHold(){
 clearTimeout(cleanTimer);
 if(cleanHold){cleanHold=false;document.body.classList.remove('clean');last=performance.now();awake=true}
}
function watchHold(e){
 clearHold();if(touches.size!==1)return;
 const pid=e.pointerId;
 cleanTimer=setTimeout(()=>{
  const o=touches.get(pid);
  if(!o||o.mode||motion||sheetDialog.open||entering)return;
  o.mode='still';cleanHold=true;document.body.classList.add('clean')
 },460)
}
canvas.oncontextmenu=e=>e.preventDefault();
window.addEventListener('blur',clearHold);
const visitKey='year:crystal:2026:'+me.id,resume=$('#resume');
let resumeAt=0;
function remember(i){
 try{if(i>0)sessionStorage.setItem(visitKey,String(i));else sessionStorage.removeItem(visitKey)}catch{}
}
function checkResume(){
 let n=0;try{n=Number(sessionStorage.getItem(visitKey))}catch{}
 resume.hidden=!(itinerary[n]&&n>0);
 document.body.classList.toggle('resuming',!resume.hidden);
 if(!resume.hidden){
  resume.textContent=n===itinerary.length-1?'回到收藏':'继续第 '+(n+1)+' 幕';
  resume.onclick=()=>{if(arrived&&!leaving){resumeAt=n;beginReport()}}
 }
}
function frameStory(id,u){
 const active=id===4&&!motion&&!prefersQuiet;
 const snap=active?smooth(3.76,4.07,u)*(1-smooth(4.68,5.13,u)):0;
 frameEdges.style.opacity=snap;
 exposure.style.opacity=active?.81*sin(PI*smooth(4.01,4.26,u))**2:0;
 datesInFlight(id===7&&!motion?u:0,true);
 tapBank.hidden=true
}
