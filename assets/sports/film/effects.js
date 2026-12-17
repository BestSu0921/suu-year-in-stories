let audioCtx,effectBus;
const soundEvents=id=>events[id];
function resumeEffects(){
  if(state.sound&&audioCtx?.state==='suspended'&&!document.hidden)audioCtx.resume().catch(()=>{});
}
function audioOn(){
  if(!state.sound)return;
  try{
    if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)();effectBus=reportMix(audioCtx)}
    resumeEffects();
  }catch{state.sound=false}
}
function effect(name,level=.17){
  if(!effectBus||!state.sound||document.hidden||state.paused||state.month>=0||$('#share').open)return;
  effectBus.play(name,audioCtx.currentTime,level*2);
}
function silence(){effectBus?.hush()}
