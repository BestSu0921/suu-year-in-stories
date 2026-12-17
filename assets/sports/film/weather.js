// Background plates run independently of the foreground controls. Export seeks by frame.
const weatherClips=new Map();
const weatherPalette=[
 ['#b9e954','#eeffad','#163715','#477414'],
 ['#82d8f9','#d9faff','#052e54','#006ba1'],
 ['#ffc75c','#fff2be','#53240a','#9a3f09'],
 ['#d0dcff','#f9f6ff','#202650','#54539b']
];
function plateVideo(j){
 if(weatherClips.has(j))return weatherClips.get(j);
 const v=document.createElement('video');
 v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload='auto';v.loop=true;
 v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
 const bytes=atob(loops[j].split(',')[1]),array=new Uint8Array(bytes.length);
 for(let i=0;i<array.length;i++)array[i]=bytes.charCodeAt(i);
 v.src=URL.createObjectURL(new Blob([array],{type:'video/mp4'}));v.load();
 weatherClips.set(j,v);return v
}
function parkWeather(keep=-1){
 for(const [j,v]of weatherClips)if(j!==keep&&!v.paused)v.pause()
}
function weatherSource(j,opt){
 if(opt.print||(!opt.film&&reduced))return img['plate'+j];
 const v=plateVideo(j);
 if(!opt.film){
  parkWeather(j);
  if(v.paused&&!state.paused&&!document.hidden&&!v.error&&!v.declined&&!$('#share').open){
   v.play().catch(err=>{if(err.name!=='AbortError')v.declined=true})
  }
 }
 return v.readyState>=2?v:img['plate'+j]
}
function mediaEvent(v,event){
 return new Promise((ok,fail)=>{
  let timer;
  const cleanup=()=>{v.removeEventListener(event,done);v.removeEventListener('error',err);clearTimeout(timer)};
  const err=()=>{cleanup();fail(new Error('weather '+event+' failed'))};
  const done=()=>{cleanup();ok()};
  v.addEventListener(event,done);v.addEventListener('error',err);timer=setTimeout(err,8000)
 })
}
async function renderAt(sec){
 const i=route.indexOf(8),t=sec-beats[i];
 if(i>=0&&t>=0&&t<=timings[8]+.8){
  const j=min(3,floor(t/seasonSeconds)),v=plateVideo(j);
  if(v.readyState<2)await mediaEvent(v,'loadeddata');
  const target=min(t,timings[8])-j*seasonSeconds;
  if(abs(v.currentTime-target)>.001){const done=mediaEvent(v,'seeked');v.currentTime=target;await done}
 }
 frameAt(sec)
}
function overWeather(j,t,u){

 if(j===1){
  for(let k=0;k<51;k++){
   const a=t*(2.3+rnd(k)*3.8)+k*5,x=214+(rnd(11*k)-.5)*241+24*cos(t*1.81+k),y=H*(.055+.467*rnd(k*31))+5*sin(a);
   const r=pow(.5+.5*cos(a),7)*(5+rnd(k)*11);
   if(r>.8){halo(x,y,r*1.75,'#ffffff9a');sparkle(x,y,r)}
  }
  for(let l=0;l<4;l++){
   const p=fract(u*.72+l*.25);
   opacity(.82*(1-p),()=>{ctx.strokeStyle='white';ctx.lineWidth=1.5-p;ctx.beginPath();ctx.ellipse(99,H*.365,124*p,56*p,-.19,0,TWO);ctx.stroke()})
  }
 }
 for(let i=0;i<[38,14,37,142][j];i++){
  const w=rnd(i*23),d=w*w,v=fract(rnd(133+i)+t*(.08+d*.21));
  const x=mod(446*rnd(257+i)+sin(5*v+i)*32+(j===3?-147:169)*v,444)-26;
  const y=(j===0?1-v:v)*H*.728-21;
  const r=.35+pow(d,1.2)*(j===3?4:3);
  opacity(.23+.72*abs(cos(t*2.1+i)),()=>{
   if(j===2&&i%4===1){
    place(x,y,t*2.43+i,1,cos(t*3+i),()=>{dot(0,0,4.2+d*3.6,'#e9690a',2.6);line(-4,0,4,0,'#ffe485',.8)})
   }else if(j===0&&i%3===0)place(x,y,t*2+i,1,1,()=>dot(0,0,3+r,'#fff9f5',1.1+r*.32));
   else if(w>.90){halo(x,y,2.48*r,'#ffffffb8');dot(x,y,r,'#ffffff57')}
   else dot(x,y,r,white)
  })
 }
}
function seasonPage(t,j,opt){
 const [name,nums]=seasons[j],[ground,mistColor,c,accent]=weatherPalette[j];
 const u=max(0,t-j*seasonSeconds),manual=state.pick!==null&&!opt.film;
 const a=opt.print||(!opt.film&&reduced)?2:manual?max(0,t-state.pickedAt):j===0?max(0,u-.56):u;
 const paper=weatherSource(j,opt);
 const z=1.07+.035*sin(u*1.22)+.13*(1-out(a/.99));
 const sw=W*z,sh=H*.699*z;
 rect(0,0,W,H,ground);
 ctx.drawImage(paper,(W-sw)*.5+sin(u*1.25)*11,(H*.699-sh)*.56,sw,sh);
 overWeather(j,t,u);
 rect(0,0,W,H,gradient(0,H,[[0,mistColor+'98'],[.13,mistColor+'00'],[.395,ground+'00'],[.528,ground+'8e'],[.635,ground+'f1'],[.676,ground],[1,mistColor]]));
 halo(309,H*.78,171,'#ffffff4c');
 const fest=data.festivals.find(f=>nums.includes(f.m)),n=data.stats[j];
 rise(a,.04,()=>txt(name,24,H*.592,46,c,900,'left'),.51);
 rise(a,.16,()=>{
  if(n)rich([['你有 ',c],[String(n),accent,35,700,'Digits'],[' 天到馆训练',c]],27,H*.665,21,'left');
  else txt('把下一次见面，留给新的一季。',27,H*.67,18,c,600,'left')
 },.56);
 rise(a,.38,()=>{
  txt(nums.map(m=>m+' 月').join('   ·   '),28,H*.725,14,c,500,'left');
  if(n)txt(fest?fest.label+'那天，你也来练了。':'每一次进馆，年历上都亮起一天。',28,H*.781,16,c,600,'left',sans,245)
 },.53);
 const spots=seasonDates[j];
 spots.forEach((d,i)=>{
  const y=H*.748+(floor(i/12)-3.5)*7.33,x=279+(i%12)*7.3;
  const k=out((a-.42-i*.005)/.34),on=data.days.has(d);
  dot(x,y+6*(1-k),k*(on?2.35:1.05),on?c:c+'48')
 });
 opacity(smooth(.12,.48,a),()=>{
 for(let k=0;k<4;k++){
  const x=28+k*82;
  rect(x,H*.85,73,2,c+'24');
  if(j===k||!manual&&j>k)rect(x,H*.85,73*(j===k&&!manual&&!opt.print?min(1,u/seasonSeconds):1),2,c);
  txt(seasons[k][0][0],x,H*.825,12,k===j?c:c+'a8',k===j?800:500,'left')
 }
 });
 if(a<.44&&(j>0||manual)){
  const last=manual?state.previous:j-1,old=weatherClips.get(last);
  const f=smooth(0,.44,a);
  opacity(1-f,()=>{
   rect(0,0,W,H,weatherPalette[last][0]);
   const w=W*(1.08+.18*f),h=H*.699*w/W;
   ctx.drawImage(old?.readyState>=2?old:img['plate'+last],(W-w)/2,(H*.699-h)*.54,w,h);
   rect(0,H*.33,W,H*.48,gradient(H*.33,H*.72,[weatherPalette[last][0]+'00',weatherPalette[last][0]]))
  });
  opacity(.6*sin(PI*f),()=>halo(-108+606*f,H*.35,200,mistColor,H*.98))
 }

}
