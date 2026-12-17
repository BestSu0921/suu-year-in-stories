function arrow(x,y,r,angle=0,color=white){
 place(x,y,angle,1,1,()=>{
  ctx.lineCap='round';ctx.lineJoin='round';
  line(-r,0,r,0,color,2.4);line(0,-r,r,0,color,2.4);line(0,r,r,0,color,2.4)
 })
}
function head(id,t,opt){
 const ink=id&&!(id===7&&opt.inside>.48)?graphite:white,contrast=ink===white?'#3324684a':'#ffffff78';
 const y=max(32,safeTop+21);
 if(!opt.print&&!opt.film){
  box(18,y-16,77,32,16,contrast);
  for(let j=-1;j<=1;j++)line(31,y+j*4,43,y+j*4,ink,1.5);
  txt('章节',63,y,13,ink,700);
  txt(id?chapterNames[id]:'运动 2026',106,y,12,ink,600,'left');
 }else if(id===0){
  txt('M O M E N T S   /   2026',22,y,11,white,800,'left');
 }else{
  txt('运动',21,y,15,ink,800,'left');
  txt('2026',59,y+.8,14,ink,800,'left');
  if(!opt.print){
   line(102,y-6,102,y+6,ink+'77');
   txt(chapterNames[id],114,y,12,ink,500,'left')
  }
 }
 if(opt.print)return;
 if(!id&&!opt.film)txt('示例数据',W-107,y,11.5,white,500,'right');
 if(opt.film){
  txt('示例数据',W-24,y,11.5,ink,500,'right');return
 }
 for(const x of [W-74,W-31])dot(x,y,17,contrast);
 const on=state.sound&&!state.paused;
 for(let i=-2;i<=2;i++){
  const h=on?3.2+3.8*abs(cos(t*3.27+i*1.8)):1.5;
  line(W-74+i*3.15,y-h,W-74+i*3.15,y+h,ink,1.75)
 }
 if(!on)line(W-81,y-7,W-67,y+7,ink,1.6);
 if((state.auto||state.index===route.length-1)&&!state.paused){
  for(let j of [-2.8,2.8])rect(W-32.1+j,y-6,2.2,12,ink)
 }else polygon([[W-35,y-6.7],[W-35,y+6.7],[W-24,y]],ink)
}
function entryChrome(t,printed=false){
 const y=H*.804,ax=319,r=min(38,H*.047);
 halo(ax,y,r*1.85,'#7a55ed67');
 dot(ax,y,r+2+4*sin(t*3),'#fff7');
 dot(ax,y,r,gradient(y-r,y+r,['#906dff','#462d98']));
 arrow(ax+sin(t*3.6)*2,y,15);
 txt(!printed&&state.auto?'连播中':'点击开启',ax,y+r+17,13,plum,500);
 if(printed){txt('统计周期  '+dateStr,X,H*.95,12,graphite,500);return}
 const by=H-26-min(safeBottom,22);
 rect(0,H*.908,W,H*.092,gradient(H*.908,H,['#fff0','#fffeff44','#ffedf3a1']));
 txt('统计周期  '+dateStr,X,by-19,10.5,plum,500);
 dot(72,by,6.45,agreed?violet:'#15163566');
 if(agreed){line(69,by,71.6,by+2.8,white,1.1);line(71.6,by+2.8,75.3,by-2,white,1.1)}
 txt('使用虚构训练记录体验报告',85,by+.3,12.5,graphite,500,'left')
}
function chrome(id,t,opt={}){
 if(opt.print){
  const label=graphite;
  txt('运动    2026    /    把坚持铸成光',24,37,14,label,700,'left');
  txt('示例数据',366,37,11,label,500,'right');
  txt('年度运动     ·     '+dateStr,X,H-31,12,id===7?white:graphite,600);return
 }
 head(id,t,opt);
 if(!opt.film&&state.auto){
  const mark=route.length-1,gap=3,w=(W-38-gap*(mark-1))/mark;
  for(let j=0;j<mark;j++){
   const x=19+j*(w+gap),y=max(57,safeTop+46),ink=id&&!(id===7&&opt.inside>.48)?graphite:white;
   rect(x,y,w,1.6,ink+'40');
   rect(x,y,w*(j<state.index?1:j===state.index?sat(t/timings[id]):0),1.6,ink)
  }
 }
 if(!id){entryChrome(t,opt.film);return}
 if(opt.film){
  if(id===9)txt('统计周期   '+dateStr,26,H*.954,12,plum,400,'left');
  return
 }
 const y=H-max(34,safeBottom+16),c=id===7?white:graphite;
 const last=route.at(-1)===id;
 if(id===9){
  box(23,y-19,102,38,22,'#ffffffa3');txt('重看一遍',74,y+1,14,graphite);
  box(138,y-19,229,38,22,plum);txt('保存运动年历',252,y+1,15,white,700)
 }else if(last){
  box(63,y-21,264,42,22,white);txt('结束查看',X,y+1,16,dark,700)
 }else{
  txt('示例数据',22,y-8,11,c,500,'left');
  txt('0'+min(id,8)+'   /   08',22,y+9,11,c,500,'left');
  const b=y-9+sin(t*3.5)*2;
  ctx.lineCap='round';line(X-9,b+4,X,b-4,c,2);line(X,b-4,X+9,b+4,c,2);
  txt(state.auto?'连播中':'上滑继续',X,y+11,11,c,400);
  box(287,y-17,83,34,19,gradient(0,0,['#554087','#3c2c69','#663464'],288,370));
  txt('分享动态',328,y+1,13,white,600)
 }
}
let hitmap='';
function targets(){
 const id=current(),count=itemCount(id),list=[],y=max(32,safeTop+21),b=H-max(34,safeBottom+16);
 const add=(key,tag,x,y,w,h)=>list.push({key,tag,x,y,w,h});
 if(state.month>=0){
  add('dismiss','关闭月份',328,H*.5-175,54,54);
 }else{
  add('chapters','打开章节目录',57,y,91,44);
  add('sound',state.sound?'关闭动作音效':'开启动作音效',316,y,42,43);
  add('auto',state.index===route.length-1?(state.paused?'恢复动画':'暂停动画'):state.auto?'暂停连播':'开启连播',359,y,42,43);
  if(!id){
   add('consent','使用虚构训练记录体验报告',X,H-26-min(safeBottom,22),307,36);
   add('next','开启我的运动报告',319,H*.816,105,H*.144)
  }else if(id===9){
   add('replay','重看一遍',74,b,110,44);
   add('share','保存运动年历',252,b,228,44);
   for(let j=0;j<12;j++)add('month'+j,(j+1)+' 月的训练记录',76+j%3*119,H*(.296+floor(j/3)*.135),112,H*.132);
  }else if(!me.lessons)add('end','结束查看',X,b,263,52);
  else{
   add('next',id===8?'查看运动年历':'下一页',X,b,115,59);
   add('share','分享动态',328,b,96,46);
   if(id===2)tileCenters(count).forEach(([x,y],j)=>add('i'+j,data.measures[j].label,x,H*y-6,122,min(112,H*.15)));
   if(id===5)for(let j=0;j<count;j++)add('i'+j,data.coaches[j][0]+'教练',X,coachY(j,count),332,H*.066);
   if(id===6&&count>1){
    add('prevItem','上一家馆',46,H*.41,92,H*.34);
    add('nextItem','下一家馆',344,H*.41,92,H*.34)
   }
   if(id===7){
    add('nextItem','浏览下一格',X,H*.432,370,H*.36);
    filmTitles.forEach((title,j)=>add('i'+j,title,filmCenter(j,count),H*.665,68,42))
   }
   if(id===8)for(let j=0;j<4;j++)add('i'+j,seasons[j][0],62+j*82,H*.84,81,54)
  }
 }
 const key=JSON.stringify([list,agreed]);
 if(key===hitmap)return;
 hitmap=key;
 const root=$('#touch');root.replaceChildren();
 list.forEach(({key,tag,x,y,w,h})=>{
  const el=document.createElement('button');el.type='button';el.dataset.action=key;
  el.setAttribute('aria-label',tag);
  if(key==='consent'){el.setAttribute('role','checkbox');el.setAttribute('aria-checked',String(agreed))}
  Object.assign(el.style,{left:x/W*100+'%',top:y/H*100+'%',width:w/W*100+'%',height:h/H*100+'%'});
  root.append(el)
 });
}
function describe(){
 const id=current(),sel=selected(id,state.time);
 let s=chapterNames[id];
 if(id===1&&me.lessons)s+='，'+me.name+'，今年上了 '+me.lessons+' 节私教课';
 if(id===2)s+='，'+data.measures.map(m=>m.label+m.signed+m.unit).join('，');
 if(id===3)s+='，'+me.age+' 岁';
 if(id===4)s+='，'+(me.race?.count?me.race.name+' '+me.race.time:me.conditioning+' 节');
 if(id===5)s+='，'+data.coaches.map(([n,c])=>n+c+' 次').join('，');
 if(id===6)s+='，'+me.venues.map(v=>v[0]+v[1]).join('，');
 if(id===7)s+='，'+filmTitles[sel]+'，'+(me.first||'体验综合训练')+(me.group?'，团课 '+me.group+' 场':'');
 if(id===8)s+='，'+seasons[sel][0]+data.stats[sel]+' 天';
 if(id===9)s+='，全年到馆 '+data.days.size+' 天';
 $('#desc').textContent=s;
}
