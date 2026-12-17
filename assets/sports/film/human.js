// All motions share a 100-unit height and a fixed ground anchor.
const poseByName=Object.fromEntries(poses.map(o=>[o.Name,o]));
function puppet(name,x,y,height,phase,once=false){
 const a=poseByName[name],k=once?min(a.N-1,max(0,round(phase*a.N))):mod(round(phase*a.N),a.N);
 const z=height/(100*a.Scale);
 ctx.drawImage(img[name],(k%a.Cols)*a.W,floor(k/a.Cols)*a.H,a.W,a.H,x-a.X*z,y-a.Y*z,a.W*z,a.H*z)
}
function runner(x,y,sz,t,style='run',col=white,glow=true){
 if(style==='soar')return flight(x,y-sz*.5,sz,t,.15);
 if(glow){
  halo(x,y-sz*.5,sz*.43,'#ffefbb63',sz*.66);
  halo(x-2,y,sz*.48,'#241c5270',sz*.046)
 }
 const push=style==='push';
 if(push&&t>=3.5){puppet('brake',x,y,sz,(t-3.5)/.8,true);return}
 puppet(style,x,y,sz,push?(t-.59)/.9:(t-.15)*1.5)
}
function flight(x,y,size,t,angle=-.1){
 const a=t*1.41;
 place(x+cos(a)*2,y+sin(a)*3,angle+.066*sin(a*.84),1,1,()=>{
  for(let i=0;i<12;i++){
   const u=fract(t*.42+i/12);
   opacity(.69*(1-u),()=>dot(size*(-.14-u*.27)+sin(i)*8,size*(.23+u*.77),rnd(i)*1.2+.22,i%3?'#ffefd4':'#fff'))
  }
  halo(0,0,size*.58,'#ffddb694',size*.67);
  puppet('soar',0,size*.54,size,t*.63)
 })
}
function sled(x,y,t,s,active){
 place(x,y,0,s,s,()=>{
  const black='#321526',hot='#802e2c';
  ctx.lineCap='round';
  for(let i=0;i<2;i++){
   const u=59+7*i;
   line(u,0,u,-84,black,4);line(u,-83,u,-77,hot,3);line(u,-3,u+88,-3,black,6);
   line(u+87,-3,u+93,-10,black,5);line(u+78,-3,u+78,-83,black,4)
  }
  for(let j=0;j<5;j++){box(73,-11-j*7,51,6.8,2,j===4?'#662427':black);line(78,-11-j*7,121,-11-j*7,'#ec803f',.65)}
  line(99,-34,99,-62,black,5);runner(0,0,100,t,'push',black,false);
  if(active)for(let k=0;k<14;k++){
   const u=fract(t*1.33+k*.071);opacity(.6*(1-u),()=>dot(-19-u*80,-sin(u*PI)*rnd(k)*15,1+rnd(k+2),'#ffeaab'))
  }
 })
}
