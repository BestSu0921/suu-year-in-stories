const params=new URLSearchParams(location.search);
const fmt=n=>String(n).padStart(2,'0');
const DAY=86400000, origin=Date.UTC(2026,0,1), day=(m,d)=>Math.round((Date.UTC(2026,m-1,d)-origin)/DAY);
const months=Array.from({length:12},(_,i)=>({start:day(i+1,1),count:day(i+2,1)-day(i+1,1),skip:(new Date(Date.UTC(2026,i,1)).getUTCDay()+6)%7}));
const holidays=[[2,14,'情人节'],[8,19,'七夕'],[9,25,'中秋节'],[5,1,'劳动节'],[5,2,'劳动节'],[5,3,'劳动节'],[1,1,'元旦'],[10,1,'国庆节'],[10,2,'国庆节'],[10,3,'国庆节'],[6,19,'端午节']].map(([m,d,label])=>({i:day(m,d),label,m,d}));
const seasons=[['春天',[3,4,5]],['夏天',[6,7,8]],['秋天',[9,10,11]],['冬天',[1,2,12]]];
const me=Object.hasOwn(records,params.get('member'))?records[params.get('member')]:Object.values(records)[0];
function report(m){
 if(!m.lessons)return {route:[0,1]};
 const perMonth=m.online>=93&&m.lessons<=m.online?Math.ceil(m.lessons*30/m.online):null;
 const note=perMonth==null?'运动可以做很久很久，往后的日子，我们慢慢练。':perMonth<8?'新的一年，给运动多留一点位置吧。':perMonth>16?'也别忘了，休息是训练的一部分。':'你已经把健身过成了日常。';
 const measures=['骨骼肌','体脂率','体重','腰围'].flatMap((label,k)=>{
  const a=m.tests.map(t=>t[k]).filter(v=>v>0);
  if(!a.length)return [];
  const one=a.length===1, value=one?a[0]:(k===0?Math.max(...a):Math.min(...a))-a[0];
  return [{label,one,signed:(value>0&&!one?'+':value<0?'−':'')+Math.abs(+value.toFixed(1)),unit:['kg',one?'%':'个百分点','kg','cm'][k],badge:['肌肉存款，成功入账','体脂率的变化','体重的变化','腰围的变化'][k]}]
 });
 const coaches=m.coaches.filter(c=>c[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3);
 const cities=Array.from(new Set(m.venues.map(v=>v[0])));
 const travel=cities.some(c=>c!==m.home)?2:m.venues.length>1?1:0;
 const days=new Set(m.dates.filter(i=>i>=0&&i<=day(12,25)));
 const monthCount=months.map(({start,count})=>[...days].filter(i=>i>=start&&i<start+count).length);
 const festivals=holidays.filter(f=>days.has(f.i));
 const stats=seasons.map(([,nums])=>nums.reduce((n,i)=>n+monthCount[i-1],0));
 const route=[0,1];
 if(measures.length)route.push(2);
 if(m.age>0&&['younger','same','older'].includes(m.band))route.push(3);
 if(m.race?.count||m.conditioning)route.push(4);
 if(coaches.length)route.push(5);
 if(m.home&&m.venues.length)route.push(6);
 route.push(7,8,9);
 return {route,perMonth,note,measures,coaches,cities,travel,days,monthCount,festivals,stats}
}
const data=report(me),route=data.route;
const seasonDates=seasons.map(([,nums])=>months.flatMap((m,i)=>nums.includes(i+1)?Array.from({length:m.count},(_,k)=>m.start+k):[]));
const footprints=seasonDates.map(dates=>dates.filter(d=>data.days?.has(d)));
const seasonSeconds=3;
const timings=[6,6,6,5,6,6,5,10,seasonSeconds*4,6];
const chapterNames=['运动 2026 年度报告','年度训练账单','体测变化','身体年龄','体能挑战','年度训练搭子','训练地图','MOVE','训练四季','运动年历'];
const beats=route.map((id,i)=>route.slice(0,i).reduce((v,k)=>v+timings[k],0));
const lengthSeconds=beats.at(-1)+timings[route.at(-1)];
const dateStr='2026.01.01 — 12.25';
