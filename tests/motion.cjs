// Run with Playwright installed. Pass a file path to save a cut-by-cut contact sheet.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const dir=path.resolve(__dirname,'../assets')
const read=file=>fs.readFileSync(path.join(dir,file),'utf8')
const catalog=JSON.parse(read('directions.json'))
const samples='fitness travel reading music work cause photography company cinema-club summit night-train'.split(' ').map(n=>JSON.parse(read('samples/'+n+'.json')))
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined})
 try{
 for(const [width,height,reduce] of [[390,844,false],[320,568,true]]){
  const page=await browser.newPage({viewport:{width,height},offline:true,reducedMotion:reduce?'reduce':'no-preference'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const [markup]=read('shell.html').split('<script')
  await page.setContent(markup)
  await page.addScriptTag({content:read('engine.js')})
  const sheet=await page.evaluate(({catalog,samples,reduce,collect})=>{
   const sample=document.querySelector('main');sample.remove()
   const out=document.createElement('canvas'),w=88,h=174
   out.width=w*12;out.height=Math.ceil(catalog.length/4)*(h+20)
   const ctx=out.getContext('2d')
   ctx.fillStyle='#1b1b1b';ctx.fillRect(0,0,out.width,out.height)
   let time=0,frame
   performance.now=()=>time
   window.requestAnimationFrame=fn=>{frame=fn;return 1}
   function advance(ms){time+=ms;frame(time)}
   for(const [j,item] of catalog.entries()){
    const cfg={...samples[item.sample],theme:item.id}
    const check=(ok,what)=>{if(!ok)throw Error(item.id+' '+what)}
    const root=sample.cloneNode(true);document.body.append(root)
    const query=s=>root.querySelector(s),cv=query('canvas'),story=yearEngine(root,cfg)
    const x=j%4*3*w,y=Math.floor(j/4)*(h+20)
    ctx.fillStyle='white';ctx.font='13px sans-serif';ctx.fillText(item.name,x+4,y+15)
    const snap=i=>ctx.drawImage(cv,x+i*w,y+20,w-1,h)
    check(story.lengthSec===item.seconds,'clock mismatch')
    check(yearEngine(null,{...cfg,introSeconds:3.7}).lengthSec===3.7,'custom clock')
    if(item.id==='cinema'&&!reduce){
     const frameCanvas=document.createElement('canvas');frameCanvas.width=156;frameCanvas.height=304;
     for(let seconds of [2,4,6.4,item.seconds]){
      const film=yearEngine(null,{...cfg,introSeconds:seconds});
      for(let i=0;i<=72;i++)film.shot(frameCanvas,seconds*i/72)
     }
    }
    if(!reduce){
     advance(120);query('.ys-freeze').click()
     const initial=query('.ys-cinema em').textContent
     advance(440);check(query('.ys-cinema em').textContent===initial,'pause')
     query('.ys-freeze').click();advance(item.seconds*1000-180)
     check(!query('.ys-freeze').hidden,'early finish')
     advance(80)
    }
    check(query('.ys-freeze').hidden,'intro should be complete')
    query('.ys-skip').click();advance(40);check(!query('.ys-freeze').hidden,'replay')
    query('.ys-skip').click();check(query('.ys-freeze').hidden,'skip')
    query('.ys-cover button').click()
    advance(110);snap(0);advance(112);snap(1);advance(105);snap(2)
    check(story.page===1,'enter')
    for(let i=2;i<story.length;i++){story.go(i);advance(100);advance(116);check(story.page===i,'forward '+i)}
    const common={label:'足迹',heading:'留下回忆',text:'这一年',value:12,unit:'次'};
    const cases=[['achievement'],['metrics',[['时间',0,'小时'],['变化',-2.35,'米']]],['people',[['阿禾','一起出发']]],['map',[['宁波','出发'],['黄山','抵达']]],['moment'],['metric'],['photo'],['collection',['松涛']],['timeline',[['二月','相遇']]],['bars',[['完成',12]]],['months']];
    const extraBook={...cfg,pages:cases.map(([type,items])=>({...common,type,items,share:true,months:type==='months'?Array(12).fill(1):undefined}))};
    const testRoot=sample.cloneNode(true);document.body.append(testRoot);
    const saved=frame,more=yearEngine(testRoot,extraBook);
    for(let i=1;i<=cases.length;i++){
     more.go(i);advance(105);advance(120);
     if(reduce)check(more.pagePoster().height===1800,'page print '+cases[i-1][0])
    }
    more.stop();testRoot.remove();frame=saved;
    if(!reduce){
     const pen=CanvasRenderingContext2D.prototype,write=pen.fillText,labels=[]
     pen.fillText=function(s,...args){labels.push(String(s));return write.call(this,s,...args)}
     try{
      const hidden={type:'moment',label:'private-label',heading:'private-title',text:'private-text',share:false}
      const rows=Array.from({length:6},(_,i)=>({type:'metric',value:1234567.89,unit:'公里',label:'数据项'+i,heading:'里程',text:'足迹'}))
      const visible={...rows[0],summary:false,heading:'solo-title',label:'only-one'};
      const safe=yearEngine(null,{...cfg,pages:[hidden,visible,rows[1]]});
      check(!safe.pagePoster(1)&&!safe.pagePoster(-1)&&!safe.pagePoster(4),'protected chapter');
      check(!yearEngine(null,{...cfg,pagePosters:false}).pagePoster(0),'cover off');
      labels.length=0;
      const single=safe.pagePoster(2);
      check(single.width===1080&&single.height===1800,'single print size');
      check(labels.includes('solo-title')&&!labels.join('').includes('private-')&&!labels.includes('数据项1'),'single print isolation');
      const chosen=yearEngine(null,{...cfg,pages:[hidden,visible,rows[1],{...rows[2],hero:true},rows[3]]});
      for(const style of [0,1]){
       labels.length=0;chosen.poster(style)
       check(labels.indexOf('数据项2')>=0&&labels.indexOf('数据项2')<labels.indexOf('数据项1')&&!labels.includes('only-one'),'public hero first')
      }
      if(item.id==='cinema'){
       const intro=chosen;
       const shot=document.createElement('canvas');shot.width=156;shot.height=304;
       labels.length=0;intro.shot(shot,intro.lengthSec*.43);
       check(labels.includes('数据项2')&&!labels.includes('only-one')&&!labels.join('').includes('private-'),'ticket uses public hero')
      }
      labels.length=0;safe.poster(1);
      check(!labels.includes('only-one'),'summary selection');
      for(const count of [0,1,6]){
       const test=yearEngine(null,{...cfg,pages:[hidden,...rows.slice(0,count)]})
       for(const mode of [0,1]){
        labels.length=0
        const print=test.poster(mode)
        check(print.width===1080&&print.height===1620,'poster size')
        check(!labels.join('').includes('private-'),'poster privacy')
        check(labels.filter(s=>s==='1,234,567.89').length===count,'poster precision')
       }
      }
     }finally{pen.fillText=write}
    }
    for(let i=story.length-2;i>=0;i--){story.go(i);advance(115);check(story.page===i,'back '+i)}
    story.stop();root.remove()
   }
   return collect?out.toDataURL('image/jpeg',.94).split(',')[1]:null
  },{catalog,samples,reduce,collect:!!process.argv[2]&&!reduce})
  if(sheet)fs.writeFileSync(process.argv[2],Buffer.from(sheet,'base64'))
  assert.deepEqual(errors,[])
  console.log(width,height,reduce?'reduced':'normal',catalog.length,'passed')
  await page.close()
 }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
