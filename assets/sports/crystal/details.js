// Rounded, tapered digits following the grip instead of a spherical fist.
function finger(g,points,r,skin){
 const path=new T.CatmullRomCurve3(points.map(p=>V(...p)));
 const n=16,geo=new T.TubeGeometry(path,n,r,12,false),pos=geo.attributes.position;
 for(let i=0;i<=n;i++){
  const u=i/n,c=path.getPointAt(u),k=1.08-.23*u+.035*sin(PI*3*u);
  for(let j=0;j<=12;j++){
   const ix=i*13+j,v=V().fromBufferAttribute(pos,ix).sub(c).multiplyScalar(k).add(c);
   pos.setXYZ(ix,v.x,v.y,v.z)
  }
 }
 geo.computeVertexNormals();obj(g,geo,skin);
 for(const [p,k] of [[points[0],1.08],[points[points.length-1],.85]])ball(g,...p,r*k,r*k,r*k,skin)
}
function grip(g,skin){
 const dumb=weight(g,1.21,discs);
 // Forearm extends along +Z. The palm rests under the bar and the thumb closes from the lateral side.
 ball(g,0,-.044,-.049,.106,.068,.069,skin);
 ball(g,0,-.018,-.095,.083,.07,.064,skin);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.05,u=[0,.002,.005,.012][i];
  finger(g,[[x,-.062,-.038],[x,-.073,.012],[x,-.049,.06],[x,-.006,.077],[x,.043,.063],[x+.004,.069,.024+u],[x+.003,.069,-.016+u]],i===3?.024:.027,skin)
 }
 ball(g,-.073,-.009,-.065,.047,.064,.049,skin);
 finger(g,[[-.071,-.032,-.068],[-.104,.013,-.057],[-.103,.066,-.02],[-.076,.089,.014],[-.037,.09,.036]],.032,skin);
 for(const s of [-1,1]){
  cyl(g,s*.138,0,0,.055,.018,trim,'x');
  ring(g,s*.338,0,0,.034,.004,gold,'x')
 }
 return dumb
}
let boardMap,boardKey='';
function updateBoard(person){
 const key=person.name+person.count;
 if(key===boardKey)return;
 boardKey=key;
 const ctx=boardMap.image.getContext('2d');
 ctx.resetTransform();ctx.clearRect(0,0,512,512);ctx.textAlign='center';
 ctx.fillStyle='#fff';ctx.font='bold 115px sans-serif';ctx.fillText(person.name,256,175,500);
 ctx.fillStyle='#ffe5a0';ctx.font='bold 143px sans-serif';ctx.fillText(person.count+' 次',256,387);
 boardMap.needsUpdate=true
}
function logbook(g,skin){
 const b=group(g,.074,-.076,.031);b.rotation.y=.37;b.rotation.z=.12;
 box(b,0,0,0,.296,.393,.052,coal,.022);
 box(b,0,.171,.03,.133,.046,.015,chrome,.007);
 box(b,0,.177,.037,.065,.012,.005,rubber,.002);
 boardMap=painted(512,512,()=>{});
 plane(b,0,-.02,.029,.255,.254,basic('white',{map:boardMap,transparent:true,depthWrite:false}));
 ball(b,-.091,.09,-.079,.092,.092,.065,skin);
 for(let i=0;i<4;i++){
  const y=.017+i*.044;
  finger(b,[[-.1,y,-.073],[-.154,y,-.042],[-.168,y,0],[-.151,y+.001,.039],[-.127,y+.005,.046]],.023,skin)
 }
 finger(b,[[-.058,.143,-.065],[-.023,.204,-.034],[-.015,.211,.024],[-.041,.157,.061],[-.069,.114,.058]],.031,skin);
}
// Cross sections of the sole and upper, heel to toe.
function lastShape(g,rows,power,color){
 const xyz=[],uv=[],idx=[],n=32,f=x=>Math.sign(x)*pow(abs(x),power);
 rows.forEach(([z,w,b,t],i)=>{
  for(let j=0;j<n;j++){
   let a=TAU*j/n;
   xyz.push(w*f(cos(a)),(b+t+(t-b)*f(sin(a)))*.5,z);uv.push(j/n,i/(rows.length-1));
   if(i){
    const k=(i-1)*n+j,l=(i-1)*n+(j+1)%n;
    idx.push(k,l,k+n,l,l+n,k+n)
   }
  }
 });
 const last=(rows.length-1)*n;
 for(let j=1;j<n-1;j++)idx.push(0,j+1,j,last,last+j,last+j+1);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(idx);geo.computeVertexNormals();obj(g,geo,color)
}
function sneaker(g,c,left,display=false){
 const edge=left?trim:rubber,light=left?pad:gold;
 const sole=[[-.192,.046,.055,.1],[-.18,.106,.035,.114],[-.14,.148,.028,.116],[-.08,.16,.028,.11],[.016,.153,.042,.103],[.085,.158,.033,.099],[.155,.169,.028,.101],[.229,.166,.028,.11],[.27,.159,.03,.118],[.295,.149,.035,.126],[.314,.131,.04,.131],[.33,.105,.047,.135],[.342,.078,.051,.136],[.349,.05,.054,.135],[.353,.022,.055,.134],[.354,.003,.055,.134]];
 lastShape(g,sole,.46,ice);
 lastShape(g,sole.map(([z,w,b,t])=>[z*.997,w*.985,b-.011,b+.019]),.46,c);
 for(const [z,w] of [[-.13,.214],[-.086,.237],[-.042,.226],[.115,.245],[.16,.275],[.205,.271],[.25,.245],[.288,.181]]){
  for(let k of [-1,1]){
   const tread=box(g,k*w*.254,z>.27?.026:.018,z,w*.47,.017,.028,edge,.007);
   tread.rotation.y=.21*k
  }
 }
 lastShape(g,[[-.178,.038,.099,.187],[-.164,.099,.081,.223],[-.123,.138,.075,.247],[-.05,.15,.076,.258],[.02,.147,.077,.261],[.087,.145,.077,.253],[.144,.156,.081,.23],[.19,.159,.08,.213],[.208,.156,.08,.2],[.215,.14,.08,.189]],.72,c);
 lastShape(g,[[.19,.144,.077,.2],[.202,.16,.078,.211],[.223,.161,.079,.209],[.253,.154,.08,.204],[.277,.146,.081,.197],[.301,.13,.087,.188],[.32,.108,.092,.176],[.334,.076,.104,.161],[.341,.044,.116,.149],[.343,.015,.124,.138]],.73,ice);
 // Sock ribs, padded collar and heel loop
 if(display){
  cyl(g,0,.259,-.009,.11,.007,rubber);ring(g,0,.265,-.009,.101,.009,edge)
 }else{
  cyl(g,0,.297,0,.11,.136,ice);
  for(let i=0;i<24;i++)cyl(g,.11*cos(TAU*i/24),.311,.11*sin(TAU*i/24),.0035,.091,ice);
  for(let y of [.322,.348])cyl(g,0,y,0,.116,y>.33?.018:.009,c);
 }
 ring(g,0,.253,-.009,.119,.022,light).scale.y=1.06;
 curve(g,[[0,.155,-.166],[0,.24,-.195],[0,.279,-.186],[0,.25,-.138]],.016,edge);
 for(let k of [-1,1]){
  curve(g,[[k*.134,.14,-.135],[k*.151,.118,-.067],[k*.148,.119,.034],[k*.159,.126,.13],[k*.163,.139,.202]],.008,light);
  curve(g,[[k*.15,.193,-.038],[k*.152,.144,.008],[k*.148,.177,.046],[k*.15,.146,.081],[k*.151,.195,.118]],.011,ice);
  curve(g,[[k*.072,.198,.206],[k*.127,.182,.206],[k*.159,.147,.208],[k*.159,.099,.211]],.005,light);
 }
 const tongue=box(g,0,.239,.139,.155,.066,.183,edge,.03);tongue.rotation.x=.45;
 const tag=box(g,0,.301,.097,.079,.013,.041,light,.006);tag.rotation.x=.45;
 for(let k of [-1,1]){
  curve(g,[[k*.07,.247,.084],[k*.077,.269,.102],[k*.094,.233,.166],[k*.098,.208,.205],[k*.096,.184,.22]],.02,c);
  for(let j=0;j<3;j++){
   const y=.273-j*.022,z=.119+j*.038,x=.08+.009*j;
   ring(g,k*x,y,z,.013,.004,chrome).rotation.x=-1.11;
   curve(g,[[k*x,y-.012,z],[k*x,y+.009,z],[0,y+.016+k*.006,z+.014],[-k*x,y-.009,z+.029],[-k*x,y-.046,z+.032]],.009,ice)
  }
 }
 for(let i=-2;i<=2;i++){
  const v=ball(g,i*.032,.201-.0015*i*i,.267-.003*i*i,.006,.003,.006,light);v.rotation.x=.32
 }
}
