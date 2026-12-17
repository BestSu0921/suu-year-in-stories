const violet='#503ac9',berry='#cb1168',plum='#352651',graphite='#2c284e',orchid='#6350e5',cocoa='#652c21';
function ornament(key,x,y,w,angle=0,alpha=1){
 const image=img[key],height=w*image.height/image.width;
 opacity(alpha,()=>place(x,y,angle,1,1,()=>ctx.drawImage(image,-w/2,-height/2,w,height)))
}
function satin(t,key,base,accent){
 rect(0,0,W,H,base);
 ctx.drawImage(img[key],0,0,W,H);
 halo(83+sin(t*.7)*48,H*.73,304,accent,270);
 halo(307+sin(t*.6)*56,H*.34,227,'#fff9',304);
 dust(t,41,'#ffffff',H*.06,H*.93);
 for(let i=0;i<5;i++)sparkle(24+338*rnd(i*17),H*(.14+.68*rnd(i*29+9))+sin(t+i)*13,2+8*pow(.5+.5*sin(t*2+i),4),'#ffffff')
}
function prism(x,y,w,h,r,color='#fff7'){
 box(x,y,w,h,r,gradient(y,y+h,[color,'#ffffff45','#ffffff99'],x,x+w*.46));
 ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
 ctx.strokeStyle=gradient(y,y+h,['#fff','#ffffff47','#fff','#ffffff78'],x,x+w);
 ctx.lineWidth=1.25;ctx.stroke()
}
function litFlight(x,y,size,t,angle=-.12){
 halo(x,y,size*.67,'#7867d882',size*.7);flight(x,y,size,t,angle)
}
