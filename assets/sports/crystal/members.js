const looks=[
 ['节奏训练家','#7740dc','#dbc5ff','#302052','#b183ff','phones'],
 ['赛场挑战者','#107875','#7bffdb','#112940','#59ffe4','bib'],
 ['团课同路人','#e24f5b','#ffe39e','#562236','#ff9071','ribbon'],
 ['初次登场','#3974cc','#b4edff','#202a68','#7abaff','star'],
 ['力量进阶者','#c44723','#ffc163','#301e33','#ff9836','wraps'],
 ['城市探索家','#3762be','#b3fff3','#28234c','#5abaff','pin'],
 ['日常行动派','#b83781','#ffd0e5','#4e264d','#ffa7ee','watch'],
 ['年度常客','#243057','#fbd473','#161a43','#ffcb74','gold']
];
const roster=[['林遥','bun','#e85e86'],['陈森','crop','#26bdaa'],['周晴','bun','#faad42']];
const endings=['忙时练一会儿，闲时多一组。你找到了自己的节奏。','计时器停了，敢站上起点的勇气还在。','跟着大家多做的那一组，也成了你的力量。','从第一次走进训练馆，到开始期待下一次。','再多举起一点，是你给自己的回答。','换了城市，也没落下训练。','那些照常去练的日子，悄悄改变了你。','这一年，训练馆里总有一个熟悉的身影。'];
const query=new URLSearchParams(location.search);
function selectMember({id,name,hair,lessons,days,span,age,gain,waist,fat,weight,coaches,races,clock,groups,locations:places,station='',first,race='MOVE'}){
 const locations=places.map(([name,count])=>({name,count}));
 const firstDay=first?Math.round((Date.UTC(2026,first[0]-1,first[1])-Date.UTC(2026,0,1))/86400000):null;
 const firstLabel=first?first.join(' 月 ')+' 日':'';
 const trainers=coaches.map((count,j)=>{
  const [name,style,color]=roster[coaches.length===1?1:j];return {name,style,color,count}
 });
 const primary=trainers.findIndex(t=>t.style==='crop');
 if(primary>0)trainers.unshift(trainers.splice(primary,1)[0]);
 const stores=locations.reduce((n,c)=>n+c.count,0),cities=locations.length;
 const score=[days>=100?6:1,races*1.63,groups*.36,span<60?15:0,gain>=2.5?8:0,stores>=4?7:0,days/span*10,lessons>=175?12:0];
 const [title,ink,trim,pants,glow,gear]=looks[score.indexOf(Math.max(...score))];
 const locks=hair==='crop'?['#152336','#274061']:hair==='bun'?['#562331','#78383b']:['#421d39','#6d2c52'];
 return {locations,race,station,firstDay,firstLabel,trainers,ending:endings[score.indexOf(Math.max(...score))],id,name,hair,lessons,days,span,age,muscle:gain,waist,fat,weight,coaches,races,clock,groups,cities,stores,hasTest:gain!=null,title,ink,trim,pants,glow,gear,locks}
}
const chosen=Object.prototype.hasOwnProperty.call(records,query.get('member'))?records[query.get('member')]:Object.values(records)[0];
const me=selectMember(chosen);
const itinerary=[0,me.hasTest?1:null,me.age?2:null,me.races?3:null,me.coaches.length?4:null,me.locations.length>1?5:null,me.groups?6:null,7].filter(x=>x!==null);
const lead={bib:3,ribbon:6,pin:5,watch:4}[me.gear];
if(lead&&itinerary.includes(lead))itinerary.splice(1,0,itinerary.splice(itinerary.indexOf(lead),1)[0]);
const badgeStory={
 phones:'这一年，有 '+me.days+' 天，你把时间留给了自己。',
 bib:me.races+' 次站上起点，这一次，回到你的赛道。',
 ribbon:me.groups+' 场团课，和你一起动起来的人还记得吗？',
 star:'这一年的故事，从迈进训练馆的那天开始。',
 wraps:'从握住第一只哑铃，到稳稳举完最后一组。',
 pin:me.stores+' 家训练馆，拼出你这一年的足迹。',
 watch:'平常的日子里，你为自己留了 '+me.days+' 天。',
 gold:me.lessons+' 节课，训练馆里有你熟悉的位置。'
}[me.gear];
function trainingDates(){return chosen.dates.slice().sort((a,b)=>a-b)}
const prefersQuiet=matchMedia('(prefers-reduced-motion:reduce)').matches;
window.yearSummary=me.name+' · '+me.title+'\n'+me.lessons+' 节私教课 · '+me.days+' 个训练日\n'+me.ending;
const sporty=me.hair==='crop',outfit=mat(me.ink,.37,.15),binding=mat(me.trim,.29,.27);
document.documentElement.style.setProperty('--beam',me.glow);
document.documentElement.style.setProperty('--suit',me.ink);
document.title='把坚持铸成光 · '+me.name+'的我的年度报告';
