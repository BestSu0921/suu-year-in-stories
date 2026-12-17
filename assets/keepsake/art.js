const TAU = Math.PI*2;
const editions = {
  reading: ['年度阅读志','把夜晚折进书里','NIGHT LIBRARY','#e9e0c8','#163d40','#ffbf58','#07495a','#092238'],
  travel: ['年度旅行志','沿海岸，慢慢走','COASTAL EXPRESS','#fae8ce','#80331f','#ffdc79','#ed7045','#173d50'],
  listening: ['年度听歌志','把黄昏放进耳机','EVENING RADIO','#e4dff0','#3b2959','#ffca94','#ae6597','#26224c']
};
const canvas = (w,h) => Object.assign(document.createElement('canvas'),{width:w,height:h});
const days = rows => new Set(rows.map(e=>e.date)).size;
const monthOf = e => Number(e.date.slice(5,7));
function surface(data, rows, back, focus=0) {
  const [name,,english,paper,ink,gold,sky,night]=editions[data.kind];
  const out=canvas(800,1024), c=out.getContext('2d');
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  function text(s,x,y,font,col,width=700) {
    c.textAlign='center'; c.font=font; c.fillStyle=col;c.fillText(s,x,y,width);
  }
  function circle(x,y,r,col) {
    c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();
  }
  function path(d,col,stroke=0) {
    if(stroke){c.strokeStyle=col;c.lineWidth=stroke;c.stroke(new Path2D(d))}
    else {c.fillStyle=col;c.fill(new Path2D(d))}
  }
  const gradient=c.createLinearGradient(0,0,0,990);
  gradient.addColorStop(0,night);gradient.addColorStop(.51,sky);gradient.addColorStop(.78,gold);
  gradient.addColorStop(1,night);
  rect(0,0,800,1024,gradient);
  let seed=32+data.year;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<230;i++)circle(rnd()*800,rnd()*555,rnd()*2+.2,'#fff5dca0');
  const ivory='#fff0c7', active=new Set(rows.map(monthOf));
  if(!back){
    text(english,400,94,'600 24px Georgia',ivory);
    text(String(data.year),400,256,'italic 192px Georgia',ivory);
    circle(400,526,186,gold);
    if(data.kind==='listening'){
      for(let i=0;i<48;i++)circle(400,526,180-i*2.65,i%2?night:'#493553');
      circle(400,526,56,gold);circle(400,526,9,night);
      path('M520 360L630 304L650 326L551 455L537 449L622 328Z',ivory);
    } else if(data.kind==='reading'){
      circle(443,491,145,night);
      for(let i=0;i<30;i++)circle(375+rnd()*128,410+rnd()*138,1+rnd()*2,ivory);
      for(let i=0;i<5;i++){
        const x=280+i*60,y=377+Math.cos(i)*51;
        path('M'+x+' '+(y-19)+'l4 15 12 4-12 4-4 15-4-15-12-4 12-4Z',ivory);
      }
    }
    for(let j=0;j<4;j++){
      c.beginPath();c.moveTo(0,1024);
      for(let x=-10;x<820;x+=6){
        const y=569+j*65+Math.sin(x*.011+j*1.83)*66+Math.sin(x*.024+j)*17+rnd()*6;
        c.lineTo(x,y);
      }
      c.lineTo(800,1024);c.fillStyle=[sky,night,sky,night][j];c.fill();
    }
    if(data.kind==='travel'){
      rect(0,663,800,12,night);
      for(let x=10;x<800;x+=91){rect(x,625,88,36,ivory);rect(x+4,631,78,16,night);
        for(let a=14;a<75;a+=15)rect(x+a,629,4,20,ivory)}
      for(let i=0;i<6;i++)rect(50+i*140,675,18,170,night);
      path('M0 794Q200 817 400 774T800 778V1024H0Z',night);
    }else if(data.kind==='reading'){
      path('M76 653 Q228 606 400 709 Q552 610 724 653 L752 811 Q605 768 400 839 Q201 768 48 811Z',gold);
      for(let i=6;i>=0;i--){
        c.save();c.translate(0,i*6);
        path('M400 710 Q270 588 105 630 L68 750 Q250 720 400 804 Q539 718 732 750 L695 630 Q530 588 400 710Z',i%2?night:ivory);
        c.restore();
      }
      path('M400 710L400 804 M99 731Q257 704 378 783 M701 731Q543 705 422 783',sky,3);
      path('M580 739L617 733L626 866L602 849L585 873Z','#ec6544');
    }else{
      for(let i=0;i<90;i++){
        const h=15+Math.sin(i*.32)**2*(30+rnd()*96);
        rect(45+i*8,760-h/2,4,h,ivory);
      }
    }
  }else{
    rect(0,0,800,1024,night+'cb');
    text(name+'   /   '+data.year,400,136,'36px serif',ivory);
    text(String(days(rows)),400,372,'italic 216px Georgia',gold);
    text('有记录的日子',400,440,'32px serif',ivory);
    for(let i=1;i<=12;i++){
      const count=days(rows.filter(r=>monthOf(r)===i));
      const x=162+(i-1)%4*160,y=550+Math.floor((i-1)/4)*123;
      text(i+' 月',x,y,'24px sans-serif',ivory);
      text(count?String(count):'—',x,y+58,'italic 48px Georgia',count?gold:'#ffffff70');
    }
  }
  rect(0,887,800,137,night);
  for(let i=1;i<=12;i++){
    const x=92+(i-1)*56;
    rect(x-14,912,28,6,active.has(i)?gold:'#ffffff42');
    if(focus===i)circle(x,933,5,ivory);
  }
  text(back?'每月记录天数   /   空白月份未收录':name+'     ·     '+days(rows)+' 天',400,976,'30px serif',ivory);
  for(let i=0;i<48000;i++)rect(rnd()*800,rnd()*1024,2,2,rnd()>.5?'#ffffff0c':'#0000000c');
  const edge=c.createLinearGradient(0,0,55,0);
  ['#0008','#fff3','#0004','#0000'].forEach((v,i)=>edge.addColorStop(i/3,v));
  rect(0,0,56,1024,edge);c.strokeStyle='#ffebaf9c';c.lineWidth=2;c.strokeRect(33,30,737,964);
  return out;
}

function openBook(c,t){
  c.save();c.translate(500,541);
  function leaf(span,lift,depth,col,lines){
    c.save();c.translate(0,depth);
    c.beginPath();c.moveTo(0,0);
    c.bezierCurveTo(span*.3,-89-lift*.7,span*.78,-55-lift,span*.88,-49-lift);
    c.lineTo(span,182-lift);
    c.bezierCurveTo(span*.71,160-lift,span*.28,163-lift*.7,0,230);
    c.fillStyle=col;c.fill();
    if(lines){
      c.strokeStyle='#60432d4d';c.lineWidth=3;
      for(let i=0;i<8;i++){
        const h=i*20;
        c.beginPath();c.moveTo(span*.11,h+16-lift*.22);
        c.quadraticCurveTo(span*.42,h-46-lift*.84,span*(.76+i*.013),h-16-lift);
        c.stroke();
      }
    }
    c.restore();
  }
  for(const side of [-1,1]){
    for(let n=6;n>=0;n--)leaf(side*(380+n*3),0,n*5,n%2?night:'#ffedc5',n===0);
  }
  c.fillStyle='#e45b37';c.fill(new Path2D('M166 172L211 167L223 296L201 277L178 304Z'));
  const theta=Math.PI*(.5-.5*Math.cos(t*Math.PI));
  leaf(379*Math.cos(theta),213*Math.sin(theta),0,'#fff8dc',true);
  c.restore();
}
function recordPlayer(c,t){
  c.save();c.translate(492,525);c.rotate(t*TAU*1.8);
  const disk=c.createConicGradient ? c.createConicGradient(0,0,0) : c.createLinearGradient(-290,0,290,0);
  ['#121323','#665177','#151323','#171121','#5b4a72','#121323'].forEach((v,i)=>disk.addColorStop(i/5,v));
  function ring(radius,col,fill=false){
    c.beginPath();c.arc(0,0,radius,0,TAU);
    if(fill){c.fillStyle=col;c.fill()}else{c.lineWidth=2;c.strokeStyle=col;c.stroke()}
  }
  ring(289,disk,true);
  for(let j=118;j<287;j+=5)ring(j,'#f3cfd332');
  ring(105,gold,true);ring(96,night);ring(17,night,true);
  c.fillStyle=night;c.textAlign='center';c.font='italic 34px Georgia';c.fillText(cfg.year,0,-37);
  c.restore();
  c.strokeStyle=paper;c.lineWidth=16;c.beginPath();c.moveTo(844,320);
  c.lineTo(815,505);c.lineTo(695-59*t,602);c.stroke();
  c.fillStyle=gold;c.fillRect(665-59*t,582,54,36);
}

function poster(data){
  // Build a new face from the opt-in subset. Never sample the private viewport.
  const rows=data.records.filter(e=>e.share), [,title,,paper,ink]=editions[data.kind];
  if(!rows.length)return null;
  const out=canvas(1080,1620),c=out.getContext('2d');
  c.fillStyle=paper;c.fillRect(0,0,1080,1620);
  c.textAlign='center';c.fillStyle=ink;c.font='bold 72px serif';c.fillText(title,540,151,952);
  c.shadowColor='#0004';c.shadowBlur=36;c.shadowOffsetY=25;
  c.drawImage(surface(data,rows,false),140,230);c.shadowColor='transparent';
  c.font='50px serif';c.fillText('公开记录里的 '+days(rows)+' 天',540,1402);
  c.font='30px sans-serif';c.fillText((data.example?'虚构示例   ·   ':'')+data.year+'   /   '+rows.length+' 条记录',540,1502);
  return out;
}
