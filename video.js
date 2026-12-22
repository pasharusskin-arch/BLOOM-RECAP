'use strict';
const RECAP_DURATION=30;
async function prepareVideoFrames(){
 const images=await Promise.all(photoArchive.map(async (_,i)=>{const p=outputPhoto('video',i);if(!p)return null;const img=new Image();img.src=p.url;await img.decode();return {img,x:p.x,y:p.y,zoom:p.zoom||1};}));
 const s=RECAP_STYLES[state.style],past=state.result.past,future=state.result.future;
 const selected=q=>state.answers[q].map(i=>questions[q][4][i]).filter(Boolean).map(v=>Array.isArray(v)?v[0]:v);
 return {images,s,past,future,events:selected(1),emotions:selected(3),phrase:state.custom.trim()||selected(5)[0]||'',message:document.getElementById('note-message').textContent};
}
function drawRecapFrame(ctx,t,data){
 const {images,s,past,future,events,emotions,phrase,message}=data,W=1080,H=1920;
 t=Math.max(0,Math.min(29.999,t));ctx.save();ctx.fillStyle=s.background;ctx.fillRect(0,0,W,H);
 const layout=s.layout;
 const text=(value,y,size=72,color=s.foreground)=>canvasText(ctx,value,layout==='editorial'?110:80,y,layout==='editorial'?860:920,size,color,s.font,1.15);
 if(layout==='editorial'||layout==='minimal'){ctx.strokeStyle=s.accent;ctx.lineWidth=2;ctx.strokeRect(48,48,984,1824);}
 if(layout==='analog'){ctx.fillStyle='#513a2e0c';for(let y=0;y<H;y+=8)ctx.fillRect(0,y,W,1);}
 if(layout==='afterhours'){ctx.strokeStyle=s.accent;ctx.lineWidth=3;ctx.strokeRect(55,160,970,1550);}
 canvasText(ctx,'BLOOM / RECAP',80,80,920,30,s.foreground,'Arial');
 if(t<2){text('2026.',650,200);text('A year in my life.',930,64);}
 else if(t<14){const i=Math.min(11,Math.floor(t-2)),p=images[i];if(p){
 const boxes={cinema:[0,0,1080,1920],editorial:[190,250,810,1200],analog:[105,260,870,1160],afterhours:[150,330,850,850],minimal:[80,400,760,1000]};
 const [x,y,w,h]=boxes[layout]||boxes.editorial;
 if(layout==='analog'){ctx.fillStyle='#f4e9d8';ctx.fillRect(x-24,y-24,w+48,h+110);}
 if(layout==='afterhours'){ctx.fillStyle='#bfc3ca';ctx.fillRect(x-4,y-4,w+8,h+8);}
 const scale=Math.max(w/p.img.width,h/p.img.height)*p.zoom*(1+.045*((t-2)%1)),sw=w/scale,sh=h/scale;
 ctx.drawImage(p.img,(p.img.width-sw)*p.x/100,(p.img.height-sh)*p.y/100,sw,sh,x,y,w,h);
 if(layout==='cinema'){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#211b1d88');g.addColorStop(.55,'transparent');g.addColorStop(1,'#211b1df5');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);canvasText(ctx,'BLOOM / RECAP',80,80,920,30,'#f2eee5','Arial');}
 }else{text(EMPTY_MONTHS[i%EMPTY_MONTHS.length],740,76);}canvasText(ctx,String(i+1).padStart(2,'0')+' / 12',80,1500,920,32,layout==='cinema'?'#f2eee5':s.accent,'Arial');text(MONTHS[i],1580,70,layout==='cinema'?'#f2eee5':s.foreground);}
 else if(t<17){text('Previously on my life...',260,66);let y=460;for(const value of [...events,...emotions]){y=text(value,y,54)+28;}}
 else if(t<20){text('YOUR 2026 ERA',520,40);text(past.name,680,108,s.accent);ctx.fillStyle=s.accent;ctx.fillRect(80,1150,920*Math.min(1,(t-17)/1.2),4);}
 else if(t<23){text('Если коротко...',380,48);text(phrase,620,88);}
 else if(t<26){text('Coming in 2027...',520,64);text(future.name,740,100,s.accent);}
 else{text('A note from 2027.',300,60);text(message,540,76);}
 ctx.restore();
}

function drawAnimatedRecapFrame(ctx,t,data){
 const boundaries=[0,2,3,4,5,6,7,8,9,10,11,12,13,14,17,20,23,26,30];
 const start=boundaries.filter(b=>b<=t).pop()||0,end=boundaries.find(b=>b>t)||30;
 const duration=end-start,fade=Math.min(.16,duration*.10);
 drawRecapFrame(ctx,t,data);
 const opacity=(start>=2&&start<14)?0:0.65*(1-Math.max(0,Math.min(1,(t-start)/fade,(end-t)/fade)));
 ctx.save();ctx.globalAlpha=opacity;ctx.fillStyle=data.s.background;ctx.fillRect(0,0,1080,1920);ctx.restore();
}

async function recordRecapVideo(onProgress=()=>{}){
 if(typeof MediaRecorder==='undefined'||!HTMLCanvasElement.prototype.captureStream)throw Error('Этот браузер не поддерживает запись видео.');
 const data=await prepareVideoFrames(),canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
 const ctx=canvas.getContext('2d');drawRecapFrame(ctx,0,data);
 const types=['video/mp4;codecs=avc1.640028','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
 const stream=canvas.captureStream(30);let recorder;
 try{
 for(const mimeType of types){if(!MediaRecorder.isTypeSupported(mimeType))continue;try{recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:10000000});break;}catch(e){}}
 if(!recorder)throw Error('Нет поддерживаемого формата видео.');
 return await new Promise((resolve,reject)=>{
 const chunks=[];let frame=0,timer=0,settled=false;
 const cleanup=()=>{cancelAnimationFrame(frame);clearTimeout(timer);};
 const fail=e=>{if(settled)return;settled=true;cleanup();if(recorder.state!=='inactive')recorder.stop();reject(e);};
 recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
 recorder.onerror=e=>fail(e.error||Error('Ошибка записи видео.'));
 recorder.onstop=()=>{if(settled)return;settled=true;cleanup();const type=recorder.mimeType||chunks[0]?.type||'video/webm';const blob=new Blob(chunks,{type});if(!blob.size){reject(Error('Пустой видеофайл.'));return;}resolve({blob,extension:type.includes('mp4')?'mp4':'webm'});};
 try{recorder.start(1000);const start=performance.now();
 const tick=now=>{try{const t=(now-start)/1000;if(t>=RECAP_DURATION){drawAnimatedRecapFrame(ctx,29.999,data);onProgress(1);recorder.stop();return;}drawAnimatedRecapFrame(ctx,t,data);onProgress(t/RECAP_DURATION);frame=requestAnimationFrame(tick);}catch(e){fail(e);}};
 timer=setTimeout(()=>fail(Error('Запись прервана. Оставь вкладку открытой.')),45000);frame=requestAnimationFrame(tick);
 }catch(e){fail(e);}
 });
 }finally{stream.getTracks().forEach(track=>track.stop());}
}
