// Only the public summary and attendance days enter these exports.
let shareType=0,images=[],publicBlob=null;
let portrait,revision=0;
const sheetDialog=$('#preview'),photo=$('#print'),download=$('#saveFile'),send=$('#sendFile');
const shotNames=['年度手办','训练年历','击掌合影','完赛纪念','我的视角'];
const privatePrint=$('#omitNumbers');
function memoryPrint(type,hide){
 const pair=type===2,race=type===3,memberView=type===4;
 const output=document.createElement('canvas');output.width=1080;output.height=1620;
 const c=output.getContext('2d'),ratio=renderer.getPixelRatio();
 const sky=c.createLinearGradient(0,0,950,1550);
 const shades=pair?['#592055','#f68062','#ffbb67','#782845']:race?['#1c103a','#6a1d55','#fa7247','#281239']:['#1b0e39','#633dbe','#eba9db','#341364'];
 shades.forEach((v,i)=>sky.addColorStop(i/3,v));c.fillStyle=sky;c.fillRect(0,0,1080,1620);
 const text=(s,x,y,size,fill='#fff',align='left',width=949)=>{
  c.textAlign=align;c.font='900 '+size+'px Arial,"Microsoft YaHei",sans-serif';c.fillStyle=fill;c.fillText(s,x,y,width)
 };
 const hidden=[];
 function conceal(o){if(o.visible){o.visible=false;hidden.push(o)}}
 const savedIdle=idleClock,progress=variantProgress;
 try{
  idleClock=0;variantProgress=1;
  const time=pair?at(4)+4.4:race?at(3)+2.03:cueTime(duration);
  draw(time);
  // Share the pose without the name on the clipboard, the health readout, or venue details.
  coach.root.traverse(o=>{if(o.material?.map===boardMap)conceal(o)});
  for(const {id,slot} of objects)if(id===2)conceal(slot);
  if(hide)conceal(monthMarks);
  cam.aspect=1;cam.layers.set(0);cam.fov=33;
  if(memberView){
   cam.aspect=W/H;setCam(time);
   cam.fov=2*Math.atan(Math.tan(33*PI/360)*min(1,cam.aspect)*1.105)*180/PI;cam.aspect=1;
   conceal(table);conceal(stageShadow);conceal(contactShade)
  }else if(pair){
   cam.position.set(-.26,1.92,7.07);cam.lookAt(0,1.46,.68)
  }else{
   const z=sledZ(2.03);cam.position.set(6.37,1.56,z+1.32);cam.lookAt(0,1.39,z-.86)
  }
  cam.updateProjectionMatrix();
  renderer.setPixelRatio(1);renderer.setSize(1260,1260,false);renderer.render(scene,cam);
  c.save();c.translate(540,803);c.rotate(memberView?0:pair?-.041:.031);
  c.shadowColor='#21073477';c.shadowBlur=51;c.shadowOffsetY=27;c.fillStyle='#fff9f4';c.fillRect(-488,-496,976,1024);
  c.shadowColor='transparent';
  const haze=c.createLinearGradient(0,-467,0,467);haze.addColorStop(0,shades[2]);haze.addColorStop(1,pair?'#ffeddd':'#efe4ff');
  c.fillStyle=haze;c.fillRect(-466,-474,932,932);c.drawImage(canvas,-466,-474,932,932);
  text(pair?'MOMENTS   /   TRAINING PARTNERS':race?'MOVE   /   FINISH':'MOMENTS   /   MY COLLECTION',-452,505,24,'#552557');
  text('2026',450,505,28,'#552557','right');c.restore()
 }finally{
  for(const o of hidden)o.visible=true;
  idleClock=savedIdle;variantProgress=progress;renderer.setPixelRatio(ratio);snapFit();render()
 }
 c.drawImage(editionMark.image,59,53,349,45);text('我的年度报告   /   2026',1016,88,29,'#fff','right');
 text(pair?'这一掌，送给我们':race?'冲过终点的我':'我的迷你训练馆',540,238,86,'#fff','center');
 const result=pair?'一起练了 '+partners[partner][1]+' 次':race?'完赛  '+me.clock:me.title;
 const quiet=pair?'谢谢你，陪我练到最后一组':race?'这一次，我做到了':'我的年度收藏';
 text(hide?quiet:result,540,1453,hide?57:80,'#fff','center');
 text(pair?'有人陪着，最后一组也能再来一个。':race?'从站上起点，到越过终点。':'你来过的每一天，都在这里。',540,1523,33,'#fff7ed','center');
 text('年度运动   ·   示例数据',540,1594,22,'#fff4ec','center');
 return output
}
function endingPortrait(hide=false){
 const snap=document.createElement('canvas');snap.width=1240;snap.height=1130;
 const r=renderer.getPixelRatio(),old=[spin,tilt,zoom],pin=objects.find(o=>o.id===5)?.slot,pinX=pin?.position.x;
 try{
  renderer.setPixelRatio(1);renderer.setSize(snap.width,snap.height,false);cam.aspect=snap.width/snap.height;
  spin=0;tilt=0;zoom=1;draw(cueTime(duration));
  cam.fov=33;cam.position.set(-.91,3.73,11.24);cam.lookAt(0,1.751,.12);cam.updateProjectionMatrix();
  // Public portrait permits only the member, generic props and anonymous keepsakes.
  coach.root.visible=halo.visible=false;
  member.root.position.set(0,0,.38);
  member.pose(7.15,0,1,0,.6,false,false,0,{
   body(root,body,head){root.rotation.y=-.1;body.rotation.z=-.07;head.rotation.z=.09},
   step(){},
   reach(o,A,B,C){
    armIK(o,A,B,C,V(.84,.993,.28),1,V(.77,-.6,-.17),handBasis(V(.19,1,0),V(-1,.19,.17)));
    o.fingers.morphTargetInfluences[0]=0
   }
  });
  for(const {id,slot} of objects)slot.visible=[0,3,5,6].includes(id);
  if(pin)pin.position.x=-.744;
  for(const d of dust)d.sp.visible=false;
  if(hide)monthMarks.visible=false;
  table.visible=false;stageShadow.visible=false;contactShade.visible=false;renderer.render(scene,cam);
  const ctx=snap.getContext('2d');ctx.drawImage(canvas,0,0);
 }finally{
  if(pin)pin.position.x=pinX;
  for(const d of dust)d.sp.visible=true;
  contactShade.visible=true;[spin,tilt,zoom]=old;renderer.setPixelRatio(r);snapFit();render()
 }
 return snap
}
// Render the member's props and earned plates together, without touching the live rig.
function collectibleSheet(){
 const stage=new T.Scene(),lens=new T.OrthographicCamera(0,4,3,0,.1,20);
 lens.position.z=8;stage.environment=scene.environment;stage.environmentIntensity=.87;
 const light=new T.DirectionalLight('#fff0dc',2.65);light.position.set(-3,5,4);
 stage.add(light,new T.HemisphereLight('#fff6ff','#b98af1',1.88));
 const top=[itinerary.includes(1)?'lift':'coin',itinerary.includes(5)?'city':'jar',itinerary.includes(3)?'race':'coin',itinerary.includes(6)?'planet':'trophy'];
 function mount(src,k,ax,ay,az){
  const g=src.clone(true);g.visible=true;g.position.set(0,0,0);g.rotation.set(ax,ay,az);g.scale.setScalar(1);
  if(src===cover)g.traverse(o=>o.visible=true);
  if(src===parts3D.sled)for(const m of [...g.children])if(m.material?.transparent)m.removeFromParent();
  const bounds=new T.Box3().setFromObject(g,true),size=bounds.getSize(V()),center=bounds.getCenter(V());
  const scale=.962/max(size.x,size.y);
  g.scale.setScalar(scale);g.position.set(k%4+.5,2.5-Math.floor(k/4),0).addScaledVector(center,-scale);stage.add(g)
 }
 top.forEach((item,i)=>{
  if(item==='lift')mount(weight(new T.Group(),1),i,.145,-.522,.384);
  if(item==='race')mount(parts3D.sled,i,.352,-.578,.084);
  if(item==='city')mount(pinModel,i,.245,-.41,-.23);
  if(item==='planet')mount(parts3D.system,i,.075,-.12,.105);
  if(item==='jar')mount(cover,i,.28,-.372,-.142);
  if(item==='coin')mount(pieces[0],i,.09,-.54,.16);
  if(item==='trophy')mount(trophy,i,.216,-.344,.055)
 });
 pieces.forEach((piece,j)=>mount(piece,4+j,-.06,.163,.018));
 const layer=document.createElement('canvas');layer.width=1280;layer.height=960;
 const ratio=renderer.getPixelRatio();
 try{
  renderer.setPixelRatio(1);renderer.setSize(1280,960,false);renderer.render(stage,lens);
  layer.getContext('2d').drawImage(canvas,0,0)
 }finally{renderer.setPixelRatio(ratio);snapFit();render()}
 return layer
}
function makePrint(calendar,snap,hide=false){
 const quarters=[0,1,2,3].filter(q=>dateLists.slice(q*3,q*3+3).some(m=>m.length));
 const f=document.createElement('canvas');f.width=1080;f.height=calendar?1240+quarters.length*650:1620;
 const c=f.getContext('2d'),ink='#25183f';
 const grad=(x,y,X,Y,...colors)=>{
  const g=c.createLinearGradient(x,y,X,Y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 };
 function roundedPath(x,y,w,h,r){
  c.beginPath();
  if(c.roundRect){c.roundRect(x,y,w,h,r);return}
  const radius=Math.min(r,w/2,h/2);
  c.moveTo(x+radius,y);
  c.arcTo(x+w,y,x+w,y+h,radius);
  c.arcTo(x+w,y+h,x,y+h,radius);
  c.arcTo(x,y+h,x,y,radius);
  c.arcTo(x,y,x+w,y,radius);
  c.closePath()
 }
 const rect=(x,y,w,h,r,color)=>{c.fillStyle=color;roundedPath(x,y,w,h,r);c.fill()};
 const write=(v,x,y,size,bold=700,color=ink,align='left',limit=960)=>{
  c.fillStyle=color;c.textAlign=align;c.font=bold+' '+size+'px Arial,"Microsoft YaHei",sans-serif';c.fillText(v,x,y,limit)
 };
 function glow(x,y,w,h,color){
  c.save();c.translate(x,y);c.scale(w,h);
  const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 function brand(){
  c.drawImage(editionMark.image,60,45,372,48);write('2026  我的年度报告',1016,81,30,700,'#fff','right')
 }
 function shadow(blur,y,color,draw){c.save();c.shadowColor=color;c.shadowBlur=blur;c.shadowOffsetY=y;draw();c.restore()}
 const orbit=(x,y,w,h,angle,color,thick=1.5)=>{
  c.strokeStyle=color;c.lineWidth=thick;c.beginPath();c.ellipse(x,y,w,h,angle,0,TAU);c.stroke()
 };
 const star=(x,y,r)=>{
  glow(x,y,r*1.67,r*1.67,'#ffd28b9e');c.save();c.translate(x,y);c.scale(r,r*1.28);
  c.fillStyle='#fff6cc';c.fill(new Path2D('M0 -1Q.06 -.06 1 0Q.06 .06 0 1Q-.06 .06 -1 0Q-.06 -.06 0 -1'));c.restore()
 };
 if(calendar){
  const tiles=collectibleSheet(),bottom=690+quarters.length*650;
  const token=(i,x,y,w)=>c.drawImage(tiles,i%4*320,Math.floor(i/4)*320,320,320,x-w/2,y-w/2,w,w);
  rect(0,0,1080,f.height,0,grad(0,0,0,f.height,'#42208b','#d0aafa','#ffc7ec','#a890fa','#382073'));
  rect(0,bottom-55,1080,605,0,grad(0,bottom-55,0,bottom+550,'#25064000','#3e16614f','#291445ad'));
  glow(60,415,807,700,'#ed367eb5');glow(951,342,669,786,'#ffb9de');
  for(let i=0;i<4;i++)orbit(795,433,747,178+12*i,-.51,'#fff5ff48',2);
  glow(768,531,289,82,'#63237197');brand();
  c.drawImage(snap,477,106,609,555);
  for(const a of [[515,257,18],[939,160,14],[956,569,21],[569,464,11],[478,398,10]])star(...a);
  write('健身年历',59,263,105,1000,'#fff');
  write('2026   /   '+me.title,65,331,39,700,'#fff0cd');
  for(const [x,n,t] of [[161,me.days,'训练日 · 天'],[394,me.lessons,'私教课 · 节']]){
   write(n,x,492,99,950,'white','center');write(t,x,551,32,650,'#fff5ff','center')
  }
  rect(276,419,2,134,1,'#fff3ff70');
  for(let j=0;j<3;j++)rect(74+32*j,611,24,24,6,['#fff','#ffffff4d','#fff'][j]);
  write('一格亮起，训练一天',186,634,31,600,'#fff');
  const palette=[
   ['#6f36d3','#af60ff','#e7dbff','#f0edf8'],
   ['#087d82','#11c1b1','#b9f4eb','#e7f2f2'],
   ['#d44835','#ff925b','#ffddc6','#f6eee9'],
   ['#a62a86','#f758a1','#ffd8f2','#f5ecf5']
  ];
  quarters.forEach((q,row)=>{
   const y=703+row*650,[tone,pop,light,off]=palette[q];
   const days=dateLists.slice(3*q,3*q+3).reduce((n,month)=>n+month.length,0);
   shadow(34,20,'#3a176435',()=>rect(47,y+10,986,607,44,'#efe6fc'));
   rect(36,y,1008,604,46,grad(0,y,0,y+352,light,'#fff','#fff'));
   c.save();roundedPath(36,y,1008,604,46);c.clip();
   for(let k=0;k<3;k++)orbit(931,y+68,382,62+k*14,-.26,'#ffffffc9',2.4);
   glow(800,y+27,291,161,'#ffffffbb');c.restore();
   c.save();c.translate(87,y+141);c.transform(1,0,-.15,1,0,0);
   write('Q'+(q+1),0,0,119,1000,grad(0,-87,0,24,tone,pop));c.restore();
   write('第'+'一二三四'[q]+'季度',304,y+87,35,700,tone);
   write(days+' 个训练日',302,y+153,54,900,ink);
   const size=(q===0&&itinerary.includes(1)||q===3&&itinerary.includes(6))?247:181;
   glow(849,y+182,133,22,tone+'40');
   shadow(15,9,tone+'35',()=>token(q,844,y+104,size));
   star(697,y+102,21);star(974,y+46,17);star(945,y+149,11);
   const active=grad(185,0,874,0,tone,pop);
   for(let n=0;n<3;n++){
    const m=q*3+n,top=y+226+128*n;
    write((m+1)+'月',84,top+51,34,800,ink,'left',85);
    for(let d=1;d<=starts[m+1]-starts[m];d++){
     const x=193+(d-1)%16*43,v=top+Math.floor((d-1)/16)*43;
     const hit=dateLists[m].includes(d);
     rect(x,v,35,35,8,hit?active:off);
     if(hit)rect(x+5,v+3,25,4,2,'#ffffff4f')
    }
    write(dateLists[m].length+' 天',992,top+51,29,700,tone,'right')
   }
  });
  glow(540,bottom+215,704,288,'#bda0ff61');
  write('这一年，攒下的力量',540,bottom+96,61,900,'white','center');
  const step=min(169,904/deposits.length);
  deposits.forEach((_,j)=>{
   const x=540+step*(j-(deposits.length-1)/2);
   shadow(13,11,'#2f0e698c',()=>token(j+4,x,bottom+218,step*.96))
  });
  write(me.ending,540,bottom+363,34,600,'#fff4eb','center',936);
  rect(65,bottom+419,950,1,0,'#ddd2ff77');
  c.drawImage(editionMark.image,64,bottom+459,297,38);
  write('年度运动   ·   示例数据',1012,bottom+490,26,600,'#ece1ff','right')
 }else{
  rect(0,0,1080,1620,0,grad(0,0,0,1620,'#180f35','#43217b','#8e5cda','#38226c','#160e33'));
  glow(109,423,619,850,'#9864ff91');glow(1044,455,681,717,'#ff9ab390');
  glow(550,669,770,552,'#f8cbff');glow(519,980,748,178,'#faadff9d');
  brand();
  const foil=grad(0,-214,0,18,'#fffdf8','#fff7f5','#f1d8ff','#c8a6fc','#9970eb');
  c.save();c.translate(517,345);c.transform(1,0,-.174,1,0,0);c.scale(1.408,1);
  shadow(26,10,'#32094d61',()=>write('2026',0,0,301,1000,foil,'center',662));
  c.restore();
  for(let j=0;j<3;j++)orbit(539,680,850,239+j*15,-.428,'#fff0ff55');
  glow(542,1057,529,121,'#200637f2');
  orbit(540,1040,492,121,0,'#e8b9ff84',2);orbit(540,1040,539,147,0,'#f6c5ff42');
  for(let j=1;j<=132;j++){
   const x=540+541*sin(j*75.131),y=128+951*((j*.61803)%1),r=1+j%3*.48;
   c.fillStyle='#fce3ffa8';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
  }
  for(const p of [[83,521,23],[983,348,33],[157,387,11],[953,728,18],[84,866,16],[885,524,10]])star(...p);
  c.drawImage(snap,55,264,970,884);
  const cream=grad(0,1187,0,1290,'#ffffff','#fff6ec','#ffdaae');
  for(const s of [-1,1]){
   const x=540+s*315;star(x,1252,16);rect(x+(s<0?-153:27),1251,126,2,1,grad(x,0,x+s*153,0,'#ffdeac','#ffeac300'))
  }
  write(me.title,540,1290,100,950,cream,'center',876);
  if(hide){
   write('每一次坚持，都有了模样。',540,1419,44,700,'white','center')
  }else{
  for(const [x,n,t] of [[334,me.lessons,'节私教课'],[746,me.days,'个训练日']]){
   write(n,x,1424,96,900,'#fff','center');write(t,x,1471,30,600,'#e0cffc','center')
  }
  rect(539,1364,2,102,1,'#dcd5fc66');
  }
  rect(66,1526,948,1,0,'#e4c9ff55');
  write('把坚持铸成光',66,1581,29,700,'#ffe4b7');
  write('年度运动   ·   示例数据',1014,1580,24,550,'#c9b8e6','right')
 }
 return f
}
function printTab(index){
 const calendar=index===1,hide=!calendar&&privatePrint.checked;
 const key=index+'-'+hide+(index===2?'-'+partner:'');
 shareType=index;const stamp=++revision,fresh=!images[key];
 $('#privacy').hidden=calendar;
 sheetDialog.classList.toggle('calendar',calendar);
 $('#paperScroll').scrollTop=0;
 $('#shareNote').textContent=calendar?'上下滑动查看年历，长按或保存图片':index===4?'按当前角度取景 · 已隐去姓名与体测信息':'长按或保存图片后分享';
 if(!images[key]){
  if(index>=2)images[key]=memoryPrint(index,hide);
  else{
   portrait??=endingPortrait();
   images[key]=makePrint(calendar,hide?endingPortrait(true):portrait,hide)
  }
 }
 const print=images[key];
 if(/MicroMessenger/i.test(navigator.userAgent)){
  $('#shareNote').className='wechat';$('#shareNote').textContent=calendar?'上下滑动查看年历，长按图片保存':'长按上方图片保存到相册'
 }
 const data=print.toDataURL('image/png');photo.src=data;download.href=data;
 const onReady=()=>requestAnimationFrame(()=>{
  if(stamp===revision&&sheetDialog.open)effect(fresh?'snapshot':'tap',fresh?1:.66)
 });
 if(photo.decode)photo.decode().then(onReady,()=>{});else onReady();
 download.download='运动2026-'+shotNames[index]+'.png';
 photo.alt='我的'+shotNames[index];
 all('[data-save]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
 publicBlob=null;send.hidden=true;
 if(navigator.share&&navigator.canShare)print.toBlob(blob=>{
  if(stamp!==revision||index!==shareType||!blob)return;
  const file=new File([blob],download.download,{type:'image/png'});
  if(navigator.canShare({files:[file]})){publicBlob=file;send.hidden=false}
 })
}
const nativePreview=typeof sheetDialog.showModal==='function'&&typeof sheetDialog.close==='function';
const previewShade=$('#previewShade');
let previewOpener;
function closePreview(){
 if(nativePreview){sheetDialog.close();return}
 sheetDialog.open=false;
 sheetDialog.removeAttribute('open');
 previewShade.hidden=true;
 sheetDialog.dispatchEvent(new Event('close'));
 previewOpener?.focus()
}
if(!nativePreview){
 sheetDialog.classList.add('inlinePreview');
 sheetDialog.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();closePreview()}
  if(event.key!=='Tab')return;
  const first=sheetDialog.querySelector('[data-save]:not([hidden])');
  if(event.shiftKey&&event.target===first){event.preventDefault();download.focus()}
  if(!event.shiftKey&&event.target===download){event.preventDefault();first.focus()}
 })
}
function showSouvenir(i){
 const direct=current()===4&&anim===end(4)&&i===2;
 if((anim!==duration&&!direct)||motion||entering)return;
 dragV=0;
 all('[data-save]').forEach((b,j)=>b.hidden=direct?j!==2:j===2?!itinerary.includes(4):j===3&&!itinerary.includes(3));
 delete images['4-true'];delete images['4-false'];
 printTab(i);
 if(nativePreview){sheetDialog.showModal();return}
 previewOpener=document.activeElement;
 previewShade.hidden=false;
 sheetDialog.open=true;
 sheetDialog.setAttribute('open','');
 $('#exitPrint').focus()
}
send.onclick=async()=>{
 if(!publicBlob)return;
 try{await navigator.share({files:[publicBlob]})}catch(e){if(e.name!=='AbortError')$('#shareNote').textContent='可保存图片后分享'}
};
privatePrint.onchange=()=>printTab(shareType);
all('[data-save]').forEach((b,i)=>b.onclick=()=>{if(i!==shareType)printTab(i)});
$('#exitPrint').onclick=closePreview;
sheetDialog.addEventListener('close',()=>{revision++;last=performance.now();awake=true});
