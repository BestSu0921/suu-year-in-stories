function monthGrid(i,x,y,pitch,rad,scale=1,fraction=1){
 const {start,count,skip}=months[i],mark=data.festivals;
 for(let j=0;j<count;j++){
  const k=skip+j,cx=x+k%7*pitch,cy=y+floor(k/7)*pitch,b=day(i+1,j+1),on=data.days.has(b)&&j/count<=fraction;
  const holiday=on&&mark.find(f=>f.i===b),color=holiday?'#f34186':on?scale>1?'#f6f4ff':'#6350e5':b>day(12,25)?'#696aa821':'#64678c61';
  if(holiday)halo(cx,cy,pitch*.88,'#ffae59a3');
  if(scale>1){
   if(on)dot(cx,cy,rad,color);
   txt(String(j+1),cx,cy+1,13,on?'#17142b':'#cdccde',on?700:400)
  }else if(holiday)sparkle(cx,cy,rad*1.78,'#eb2975');
  else dot(cx,cy,on?rad:rad*.65,color)
 }
}
function calendar(t,selected=-1,sharing=false){
 satin(t,'1-1','#fff5ff','#ffafd666');
 rect(0,0,W,H,gradient(0,H,['#fffcff59','#fffaffd1','#ffeffbce','#ffdaef77']));
 const white=graphite,gold=violet;
 const top=H*.246,cell=H*.135,pitch=min(11,cell*.1);
 rise(t,0,()=>{
  txt('2026  /  我的运动年历',24,H*.113,19,plum,700,'left');
  rich([['这一年，到馆 ',plum],[String(data.days.size),violet,44,700,'Digits'],[' 天',plum]],23,H*.174,26,'left');
  if(!sharing)txt('点月份看详情',364,H*.114,12,graphite,400,'right')
 });
 const chosen=selected!==-1;
 for(let i=0;i<12;i++){
  const a=out((t-i*.056-.60)/1.03),x=27+i%3*119,y=top+floor(i/3)*cell;
  if(a<.02)continue;
  const angle=(i-2)*PI/6;
  opacity(a,()=>place(x+8,y,-.42*(1-a),1,1,()=>{
   dot(0,0,7,'#ffffffa3');
   dot(0,0,5.3,['#92a7e4','#a5bb58','#66bce3','#e49a4a'][i<2||i===11?0:1+floor((i-2)/3)]);
   line(0,0,4*cos(angle),4*sin(angle),white,1.22)
  }));
  opacity(smooth(.4,.95,a),()=>{
   txt(i+1+' 月',x+28,y,15,white,700,'left');txt(data.monthCount[i]?data.monthCount[i]+'天':'',x+95,y,11,'#5b5478',400,'right');
   monthGrid(i,x+6,y+24,pitch,3.55,1,t>=2.33?1:-1);
  })
 }
 if(t<2.33)arrive(t,top,cell,pitch);
 const label=data.festivals[0];
 rise(t,1.25,()=>{
  if(label){
   sparkle(32,H*.804,8,'#ff3a72');
   txt(label.m+' 月 '+label.d+' 日，'+label.label+'也来练了。',48,H*.804,15,gold,600,'left')
  }else txt('每个亮点，都是你来过的日子。',25,H*.804,15,gold,600,'left');
  txt('每一步，都留下一点光。',25,H*.862,20,white,700,'left');
  txt('明年，馆里见。',25,H*.895,14,plum,500,'left');
  halo(320,H*.85,60,'#a592dd80');halo(320,H*.898,34,'#8262b658',4);
  puppet('wave',320,H*.898,min(88,H*.101),(t-1.81)/1.73)
 });
 if(chosen)detailSheet(selected)
}
function arrive(t,top,cell,pitch){
 for(let s=0;s<4;s++)footprints[s].forEach((d,i,dates)=>{
  const j=months.findIndex(m=>d>=m.start&&d<m.start+m.count),m=months[j],k=m.skip+d-m.start;
  const p=smooth(.25,1.45,t-.053*j-.17*rnd(d+37));
  const index=seasonDates[s].indexOf(d);
  const x0=279+index%12*7.3,y0=H*.748+(floor(index/12)-3.5)*7.33;
  const x=33+j%3*119+k%7*pitch,y=top+floor(j/3)*cell+24+floor(k/7)*pitch;
  const cx=lerp(x0,x,p)+(50+s*26)*sin(p*PI)*cos(d*1.64);
  const cy=lerp(y0,y,p)-sin(p*PI)*(33+74*rnd(7*d+3));
  const special=data.festivals.find(f=>f.i===d);
  if(special&&p>.87){halo(cx,cy,pitch*.88,'#ffae59a3');sparkle(cx,cy,6.3,'#eb2975')}
  else dot(cx,cy,2+p*1.55,p>.68?'#6350e5':'#b17ada')
 })
}
function detailSheet(j){
 rect(0,0,W,H,'#070813de');
 const y=H*.5-211;
 box(23,y,344,422,22,'#232322');
 txt((j+1)+' 月',48,y+41,28,white,700,'left');
 txt(data.monthCount[j]+' 个训练日',47,y+79,15,gold,600,'left');
 txt('×',328,y+36,29,'#e9e4ff',400);
 '一二三四五六日'.split('').forEach((v,i)=>txt(v,63+i*44,y+119,13,'#bbbace',500));
 monthGrid(j,63,y+158,44,16,2);
 const fest=data.festivals.filter(f=>f.m===j+1);
 txt(fest.length?fest.map(f=>f.d+' 日 · '+f.label).join('   '):'白色圆点是到馆训练日',X,y+391,14,fest.length?gold:'#cac1e9',500)
}
