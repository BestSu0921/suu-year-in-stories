function reportCues(id,count){
 const events=[
  [[.46,'step'],[3.08,'reveal']],
  [[.052,'grip'],[.34,'lift',.81],[2.03,'lift',.9,.978],[3.79,'lift',1.02,.907]],
  [[.16,'scan'],[1.36,'returnScan'],[2.64,'bubble']],
  [[.47,'skid'],[3.225,'finish'],[4.04,'complete']],
  [[4.04,'clap']],
  [[2.18,'orbit',.69],[3.04,'pin'],[3.43,'pin',.94,1.08]],
  [[.52,'orbit'],[2.53,'film',.72]],
  [[.19,'launch',.86],[1.22,'orbit'],[6.54,'lock'],[11.69,'glass']]
 ][id];
 if(id===3){
  // Match the nine contacts of the sled's eased travel instead of a fixed beat.
  for(let j=0;j<9;j++){
   const p=(j+.5)/9,progress=.5-sin(Math.asin(1-2*p)/3);
   const hit=.39+5.41*progress;
   events.push([hit,'push',(.66+.34*sin(PI*p))*(hit>3.94?.19:1),.91+.18*sin(PI*p)+(j%2)*.042])
  }
 }
 if(id===7){
  for(let j=0;j<count;j++)events.push([4.127+j*min(.83,1.698/max(1,count-1)),'plate',.88+.08*(j%2),1+.037*(j%2)]);
  for(const cue of events)cue[0]*=8.8/12.8
 }
 return events.sort((a,b)=>a[0]-b[0])
}
const soundSwitch=$('#soundSwitch'),AudioEngine=window.AudioContext||window.webkitAudioContext;
let audioCtx,mixer,muted=false,pausedSound=false,away=false,sceneCues=[];
soundSwitch.hidden=!AudioEngine;
function syncSound(){
 if(!audioCtx)return;
 const silent=muted||pausedSound||away||document.hidden||window.failed;
 if(silent){
  if(audioCtx.state==='running')audioCtx.suspend().catch(()=>{})
 }else if(audioCtx.state!=='running')audioCtx.resume().catch(()=>{})
}
function enableEffects(checkOnly=false){
 if(!AudioEngine||muted||away||document.hidden||window.failed)return;
 try{
  if(!audioCtx)audioCtx=new AudioEngine();
  // A locked context must not queue the opening behind the first gesture.
  if(checkOnly&&audioCtx.state!=='running')return;
  if(!mixer){
   mixer=reportMix(audioCtx);
   if(entering&&!prefersQuiet&&elapsed<1.35)mixer.play('form',audioCtx.currentTime,.92,1+elapsed*.58)
  }
  syncSound()
 }catch{soundSwitch.hidden=true;audioCtx?.close().catch(()=>{});audioCtx=mixer=null}
}
function effect(name,level=1,speed=1){
 if(!mixer||audioCtx.state!=='running'||muted||pausedSound||away||document.hidden||window.failed)return;
 mixer.play(name,audioCtx.currentTime,level,speed)
}
function pauseSound(value){
 if(pausedSound===value)return;
 pausedSound=value;syncSound()
}
function cueChapter(id){
 sceneCues=reportCues(id,deposits.length);
 pauseSound(false)
}
function crossCues(from,to){
 for(const [t,name,level,speed] of sceneCues)if(from<t&&t<=to)effect(name,level,speed)
}
function turnPage(){
 pauseSound(false);
 if(!prefersQuiet){mixer?.hush();effect('glide')}
}
soundSwitch.onclick=()=>{
 muted=!muted;
 soundSwitch.setAttribute('aria-pressed',String(!muted));
 soundSwitch.setAttribute('aria-label',muted?'开启动作音效':'关闭动作音效');
 if(muted){mixer?.hush();syncSound()}else enableEffects()
};
function unlockReport(e){
 if(e.target.closest?.('#soundSwitch')||muted)return;
 if(!mixer||audioCtx.state!=='running')enableEffects()
}
for(const type of ['pointerdown','pointerup','keydown'])window.addEventListener(type,unlockReport,true);
document.addEventListener('visibilitychange',syncSound);
window.addEventListener('pagehide',e=>{
 away=true;syncSound();
 if(!e.persisted&&audioCtx)audioCtx.close().catch(()=>{})
});
window.addEventListener('pageshow',()=>{away=false;last=performance.now();syncSound()});
window.addEventListener('error',syncSound);
canvas.addEventListener('webglcontextlost',syncSound);
