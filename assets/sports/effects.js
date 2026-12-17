// Short friction and contact noises. No score or external recording.
function reportMix(ctx){
  const voices=new Set(), cache=new Map();
  function play(name,start,level=1,speed=1){
    const wind=/breeze|rain|snow|orbit|glide|slide|lift|leaf|push|launch|scan|water|form/i.test(name);
    const duration=wind?.38:/step|grip|tap|switch/.test(name)?.075:.16;
    if(!cache.has(name)){
      const buffer=ctx.createBuffer(1,Math.ceil(duration*ctx.sampleRate),ctx.sampleRate);
      const samples=buffer.getChannelData(0);
      let low=0;
      for(let i=0;i<samples.length;i++){
        const x=i/samples.length,r=Math.random()*2-1;
        low=low*.88+r*.12;
        const envelope=wind?Math.sin(Math.PI*x)**2:Math.pow(1-x,5);
        samples[i]=(wind?low:low+(name==='clap'?.48:.14)*r)*envelope;
      }
      cache.set(name,buffer);
    }
    const src=ctx.createBufferSource(),gain=ctx.createGain();
    gain.gain.value=.68*level;src.buffer=cache.get(name);src.playbackRate.value=speed;
    src.connect(gain);gain.connect(ctx.destination);voices.add(src);
    src.onended=()=>voices.delete(src);src.start(start);
  }
  function hush(){for(const src of voices)src.stop();voices.clear()}
  return {play,hush};
}
