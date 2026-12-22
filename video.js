'use strict';
const RECAP_DURATION=30;
async function prepareVideoFrames(){
 const images=await Promise.all(photoArchive.map(async p=>{if(!p)return null;const img=new Image();img.src=p.url;await img.decode();return {img,x:p.x,y:p.y};}));
 const s=RECAP_STYLES[state.style],past=state.result.past,future=state.result.future;
 const selected=q=>state.answers[q].map(i=>questions[q][4][i]).filter(Boolean).map(v=>Array.isArray(v)?v[0]:v);
 return {images,s,past,future,events:selected(1),emotions:selected(3),phrase:state.custom.trim()||selected(5)[0]||'',message:document.getElementById('note-message').textContent};
}
function drawRecapFrame(ctx,t,data){
 const {images,s,past,future,events,emotions,phrase,message}=data,W=1080,H=1920;
 t=Math.max(0,Math.min(29.999,t));ctx.save();ctx.fillStyle=s.background;ctx.fillRect(0,0,W,H);
 const text=(value,y,size=72,color=s.foreground)=>canvasText(ctx,value,80,y,920,size,color,s.font,1.15);
 canvasText(ctx,'BLOOM / RECAP',80,80,920,30,s.foreground,'Arial');
 if(t<2){text('2026.',650,200);text('A year in my life.',930,64);}
 else if(t<14){const i=Math.floor(t-2),p=images[i];if(p){const scale=Math.max(920/p.img.width,1280/p.img.height)*(1+.045*((t-2)%1)),sw=920/scale,sh=1280/scale;ctx.drawImage(p.img,(p.img.width-sw)*p.x/100,(p.img.height-sh)*p.y/100,sw,sh,80,220,920,1280);}else{text(EMPTY_MONTHS[i%EMPTY_MONTHS.length],740,76);}text(MONTHS[i],1580,70);}
 else if(t<17){text('Previously on my life...',260,66);let y=460;for(const value of [...events,...emotions]){y=text(value,y,54)+28;}}
 else if(t<20){text('YOUR 2026 ERA',520,40);text(past.name,680,108,s.accent);}
 else if(t<23){text('Если коротко...',380,48);text(phrase,620,88);}
 else if(t<26){text('Coming in 2027...',520,64);text(future.name,740,100,s.accent);}
 else{text('A note from 2027.',300,60);text(message,540,76);}
 ctx.restore();
}

function drawAnimatedRecapFrame(ctx,t,data){
 const boundaries=[0,2,3,4,5,6,7,8,9,10,11,12,13,14,17,20,23,26,30];
 const start=boundaries.filter(b=>b<=t).pop()||0,end=boundaries.find(b=>b>t)||30;
 const duration=end-start,fade=Math.min(.22,duration*.18);
 drawRecapFrame(ctx,t,data);
 const opacity=1-Math.max(0,Math.min(1,(t-start)/fade,(end-t)/fade));
 ctx.save();ctx.globalAlpha=opacity;ctx.fillStyle=data.s.background;ctx.fillRect(0,0,1080,1920);ctx.restore();
}
