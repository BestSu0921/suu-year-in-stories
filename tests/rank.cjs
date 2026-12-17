const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
let mode=fs.readFileSync(require("path").resolve(__dirname,"..")+'/assets/studio.html','utf8').split('const picked=')[1].replace(/^/,'const picked=').split('function thumbInto')[0];
let all=JSON.parse(fs.readFileSync(require("path").resolve(__dirname,"..")+'/assets/directions.json','utf8'));
const run=(drafts,opts={})=>vm.runInNewContext("let options=opts,catalog=all,codes=catalog.map(x=>x.id),sources=catalog.map(x=>x.sample),qs=()=>null;"+mode+`
sel=0;
rank();
let base=shortlist.map(k=>codes[k]),found=new Set(),picks=[];
for(let i=0;i<Math.ceil(all.length/3);i++){groupNo=i;rank();assert.equal(new Set(shortlist).size,3);if(i!==0)assert(!shortlist.some(k=>picks.includes(k)));picks=shortlist;picks.forEach(k=>found.add(k))}
assert.equal(found.size,all.length);
for(let m of ['帮我定','简洁','温暖','动感','电影','好玩','科技'])for(let x of ['自动识别','数字对比','日期足迹','照片影像','故事文字','偏好清单']){
 mood=m;material=x;groupNo=0;rank();assert.equal(shortlist.length,3);if(!opts.picks)assert.equal(new Set(shortlist.map(j=>catalog[j].family)).size,3);
}
base.join(' ')
`,{location:{search:''},URLSearchParams,opts,all,drafts,assert});
for(let f of ['fitness','reading','travel','work','cause','music','photography','company']){
 let d=JSON.parse(fs.readFileSync(require("path").resolve(__dirname,"..")+'/assets/samples/'+f+'.json','utf-8'));console.log(f,run([d]))
}
let shop=[{title:['社区','书店'],brand:'社区书店',pages:[{type:'metric',label:'图书',heading:'图书 3800 本'},{type:'metric',label:'夜读',heading:'夜读 17 场'}]}];
let x=run(shop);console.log('shop',x);assert(x.includes('bloom'));
assert.equal(run(shop,{picks:['reel','trail','vault']}),'reel trail vault')
const memory={title:['散场','以后'],brand:'河岸放映室',pages:[{type:'moment',label:'四月',heading:'风先来了',text:'银幕鼓成了帆。'}]};
assert.equal(run([memory]).split(' ')[0],'bloom');
assert.equal(run([{...memory,photo:'local.jpg'}]).split(' ')[0],'reel');
assert(!run([memory]).split(' ').includes('diorama'));
assert(run([{...memory,title:['会员','账单'],pages:[{type:'metric',label:'积分',heading:'积分'}]}]).startsWith('vault'))
assert(run([{...memory,title:['数字','存档'],pages:[{type:'photo',label:'照片',heading:'旅行'}]}]).startsWith('memory'))
