const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'),fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
GlobalFonts.registerFromPath('/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc','Noto Serif CJK SC')
GlobalFonts.registerFromPath('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc','Noto Sans CJK SC')
const A=require("path").resolve(__dirname,"..")+'/assets/',code=fs.readFileSync(A+'engine.js','utf-8');
const all=JSON.parse(fs.readFileSync(A+'directions.json','utf8')), samples=['fitness','travel','reading','music','work','cause','photography'];
const first=x=>x[0], log=[]
function canvas(w,h){
 const cv=createCanvas(w,h),ct=cv.getContext('2d'),fill=ct.fillText.bind(ct)
 // Approximate CSS variable font weights on the available static Noto faces.
 const fontDesc=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ct),'font')
 Object.defineProperty(ct,'font',{get(){return fontDesc.get.call(this)},set(value){fontDesc.set.call(this,value.replace(/^650 /,'700 ').replace(/^750 /,'800 '))}})
 ct.fillText=(...a)=>{if(cv.width===1080&&cv.height===1620)log.push(a[0]);return fill(...a)}
 return cv
}
function node(){
 const listeners={}
 return {style:{setProperty(){}},children:[],hidden:true,append(e){this.children.push(e)},get firstChild(){return this.children[0]},focus(){},setAttribute(){},replaceChildren(){this.children=[]},addEventListener(ev,fn){listeners[ev]=fn},removeEventListener(ev,fn){if(listeners[ev]===fn)delete listeners[ev]},emit(e,x){listeners[e](x)},setPointerCapture(){},closest(){return false},getBoundingClientRect(){return {top:0,left:0}}}
}
for(let theme of all.filter(k=>process.argv[2]?k.id===process.argv[2]:['form','trail','vault'].includes(k.id)))for(let [w,h,reduce] of (process.argv[3]?[process.argv[3]==='small'?[320,568,true]:[390,844,false]]:[[390,844,false],[320,568,true]])){
 const cfg=JSON.parse(fs.readFileSync(A+'samples/'+'company'+'.json','utf8'));cfg.theme=theme.id;
 const n=cfg.pages.length;
 console.log(cfg.theme,w,n);

 let now=0,frame,timer;
 const document=node();document.hidden=false;document.createElement=(name)=>name==='canvas'?canvas(1,1):node()
 const env={document,matchMedia:()=>({matches:reduce}),devicePixelRatio:1,requestAnimationFrame(fn){frame=fn;return 1},cancelAnimationFrame(){},ResizeObserver:class {observe(){} disconnect(){}},navigator:{},performance:{now:()=>now},setTimeout(fn){timer=fn},clearTimeout(){timer=null}}
 const advance=(n)=>{for(let i=0;i<n;i++){now+=175;frame(now)}}
 const root=node(),cv=canvas(w,h),elements={canvas:cv},picks=[node(),node()];
 root.clientWidth=w;root.clientHeight=h;root.querySelector=s=>elements[s]??=node();root.querySelectorAll=()=>picks
 const story=vm.runInNewContext(code+';yearEngine',env)(root,cfg),click=s=>elements[s].onclick();
 const capture=id=>assert(cv.toBuffer("image/png").length>500);
 click('.ys-skip');capture(0);
 for(let j=1;j<=n+1;j++){story.go(j);advance(2);if(j===2)capture('b');advance(12);capture(j);assert.equal(story.page,j)}
 picks[1].onclick();advance(4);
 for(let j=n;j>=0;j--){story.go(j);advance(6);assert.equal(story.page,j)}
 story.stop()
}
