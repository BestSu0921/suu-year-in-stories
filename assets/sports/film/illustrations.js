// Every illustration is rendered locally. The glass props share the stage coordinates.
function illustrations(){
 const output={};
 function plate(name,w,h,draw){
  const b=makeBuffer(w*2,h*2);paintOn(b,2,draw);output[name]=b;return b;
 }
 const fills={'1-1':['#e7e0ff','#c6acff','#9266f4'],'2-1':['#fff9fc','#c7eaff','#ffd9f3'],
 '2-26':['#eff2ff00','#74bcf5'],'5-1':['#fff2df','#fed5ec','#ffabd3'],'5-4':['#ffc5bf00','#fff8fa66'],
 '6-1':['#ffedf3','#ffbcd1','#ffe4ec'],'7-1':['#fff4e9','#f8d6e8','#ff98ca']};
 for(const [key,colors] of Object.entries(fills))plate(key,390,844,()=>{
  rect(0,0,390,844,gradient(0,844,colors));
  for(let i=0;i<9;i++){
   ctx.save();ctx.rotate(-.31);box(-360,110*i,810,79,40,gradient(110*i,110*i+79,['#fff0','#fff3','#fff0']));ctx.restore();
  }
 });
 function orb(x,y,r,a='#fff',b='#f19cff',z='#9234d9'){
  const g=ctx.createRadialGradient(x-r*.36,y-r*.53,0,x,y,r);
  [a,b,z,b,'#ffffffd9'].forEach((v,j)=>g.addColorStop([0,.4,.77,.94,1][j],v));
  dot(x,y,r,g);dot(x-r*.34,y-r*.59,r*.153,'#fff9',r*.054);
  halo(x+r*.31,y+r*.49,r*.52,'#fff9',r*.21)
 }
 function bell(x,y,w,rotation){
  place(x,y,rotation,w/140,w/140,()=>{
   box(-64,-7,128,14,6,gradient(-7,7,['#463675','#fff','#726099']));
   for(const s of [-1,1])for(let j=0;j<2;j++){
    const a=33+j*17,h=76-j*20;
    box(s*a-9,-h/2,19,h,6,gradient(-h/2,h/2,['#fff7ba','#ff805a','#b72559','#ffb078']));
   }
  });
 }
 plate('1-67',190,145,()=>{box(13,34,164,98,27,gradient(34,132,['#fffaff','#b29afb','#5031ba']));box(24,42,142,68,18,'#fef5fdcc');bell(95,68,113,-.22)});
 plate('1-68',90,90,()=>orb(45,45,40));
 plate('1-78',90,90,()=>orb(45,45,43,'white','#ffe29f','#fa643d'));
 plate('1-111',100,100,()=>sparkle(50,50,47,'#fff8ae'));
 plate('1-127',160,130,()=>bell(80,65,133,-.6));
 plate('5-6',270,270,()=>{orb(135,135,126,'#fffd','#ffacdb99','#fa347998');dot(135,135,98,'#fff4')});
 plate('7-46',340,184,()=>{
  for(let i=0;i<3;i++){
   const x=10+i*106,h=i%2?26:0;
   polygon([[x,16+h],[x+106,42-h],[x+106,172-h],[x,146+h]],gradient(0,180,['#fff','#ded9ff','#9673da']));
   for(let j=0;j<6;j++)line(x+8,36+h+19*j,x+98,60-h+19*j,'#ffffff99',3);
  }
  for(let i=0;i<32;i++)dot(62+i*7,92+20*sin(i*.23),2,'#a04690')
 });
 plate('7-47',55,74,()=>{polygon([[6,35],[49,35],[27,72]],'#c71461');orb(27,27,26,'white','#ff5c94','#cd175f');dot(27,27,8,white)});
 plate('8-5',375,574,()=>{
  orb(188,299,130,'#fff6c1','#ffa12f','#f45814');
  place(188,299,-.39,1,1,()=>{
   ctx.strokeStyle='#fff0a8';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(0,0,186,44,0,0,PI);ctx.stroke();
   txt('MOVE',0,-16,54,white,900,'center','Arial');
  })
 });
 plate('equipment',720,720,()=>{
  for(let i=0;i<4;i++){
   const x=i%2*360,y=floor(i/2)*360;
   rect(x,y,360,360,gradient(y,y+360,[['#9887ff','#3f3179'],['#ffac88','#8c2448'],['#6ccfc9','#254960'],['#ffe4ab','#bd6288']][i]));
   halo(x+126,y+100,177,'#ffffff8f');dot(x+187,y+279,118,'#190e343e',14);
   if(!i)bell(x+180,y+180,261,-.53);
   if(i===1){orb(x+180,y+180,109,'#fff','#f78379','#862542');dot(x+180,y+180,29,'#762941');txt('10 KG',x+180,y+113,21,white,800)}
   if(i===2){for(let j=0;j<4;j++)line(x+44,y+110+j*35,x+318,y+211+j*35,'#fff9',5);txt('FINISH',x+181,y+125,56,white,900)}
   if(i===3){box(x+129,y+97,102,182,24,'#ffa779');box(x+141,y+68,78,43,12,'#413955');txt('26',x+180,y+168,54,white,900)}
  }
 });
 function room(w,h,j){
  const hue=['#fd7459','#6e61ce','#3aa298'][j],cx=w*.5,cy=h*.54;
  rect(0,0,w,h,gradient(0,h,['#25224a','#eee9fb','#eaaf91']));
  polygon([[0,0],[w,0],[w*.65,h*.41],[w*.35,h*.41]],'#303047');
  polygon([[0,h],[w,h],[w*.65,h*.62],[w*.35,h*.62]],gradient(h*.62,h,['#bdb3be','#53465e']));
  for(let i=-4;i<=4;i++){
   const x=cx+i*w*.17;
   line(cx,cy,x,h,'#fff7',2);
   line(x,0,cx+i*w*.045,h*.41,'#fffbd7',i%2?8:2)
  }
  for(let k=0;k<7;k++){
   const a=k*k/40;
   line(0,h*(.64+a*.4),w,h*(.64+a*.4),'#ffffff68',2);
   const x=pow(k/7,.65)*.32*w;
   for(const u of [x,w-x])line(u,x/w*h*1.15,u,h*.83-x/w*h*.52,'#292445',w*.016);
  }
  rect(w*.32,h*.36,w*.36,h*.3,hue);
  txt('STUDIO   0'+(j+1),cx,h*.424,w*.031,white,800);
  rect(w*.395,h*.46,w*.21,h*.2,'#211d39');
  for(let k=0;k<2;k++){
   const x=w*(.1+k*.8);
   rect(x-w*.087,h*.57,w*.174,h*.24,'#27263a');
   for(let i=0;i<3;i++)bell(x,h*(.59+i*.076),w*.16,0)
  }
  halo(w*.67,h*.41,w*.38,'#fff2cda6');
 }
 for(let j=0;j<3;j++){
  const pic=plate('venue'+(j+1),600,400,()=>room(600,400,j));output['film'+j]=pic;
 }
 plate('film0',600,400,()=>{
  rect(0,0,600,400,gradient(0,400,['#ffeacc','#f78952']));
  for(let x=0;x<600;x+=12)rect(x,0,4,400,'#ffeda044');
  box(62,38,476,362,36,'#3a344d');box(77,53,446,347,30,'#ffb975');
  txt('M O V E',300,122,53,'#362240',900);
  rect(148,172,304,228,'#fffbe6');rect(156,180,288,220,'#32233b');
  ctx.drawImage(output.venue1,161,186,278,214);
 });
 plate('inside',504,896,()=>room(504,896,1));
 plate('coachDemo',720,240,()=>{
  for(let i=0;i<3;i++)place(i*240,0,0,1,1,()=>{
   const shirt=['#c44467','#277d81','#7045ad'][i],hair=['#462333','#23253d','#673730'][i];
   rect(0,0,240,240,gradient(0,240,['#ffedde',['#fc94bc','#a6e5ea','#ccb5fa'][i]]));
   if(i===0)dot(157,38,31,hair);
   if(i===2)dot(120,137,79,hair,103);
   dot(120,105,70,hair,79);
   dot(120,248,103,shirt,69);box(96,135,48,68,18,'#db8665');
   for(const x of [61,179])dot(x,121,12,'#ffb38b',17);
   dot(120,116,59,gradient(54,182,['#ffb182','#ffddbb']),66);
   dot(104,65,55,hair,28);dot(159,76,29,hair,24);
   if(i===1)box(53,71,133,18,7,'#6ccbd3');
   for(const x of [95,145]){
    line(x-9,106,x+8,104,hair,4);dot(x,119,5,hair,7);dot(x-1,116,1.8,white);
    dot(x,138,10,'#fe8e8055',5)
   }
   ctx.beginPath();ctx.arc(120,139,15,.45,PI-.45);ctx.strokeStyle='#9e473c';ctx.lineWidth=3;ctx.stroke();
   line(92,185,120,215,'#fff8',4);line(120,215,148,185,'#fff8',4);
  });
 });
 return output;
}
