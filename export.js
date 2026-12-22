'use strict';
function wrapCanvas(ctx,text,width){const lines=[];let line='';for(const word of String(text).split(/\s+/)){const next=line?line+' '+word:word;if(ctx.measureText(next).width>width&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);return lines;}
function canvasText(ctx,text,x,y,width,size,color,font,leading=1.2){ctx.font=size+'px '+font;ctx.fillStyle=color;ctx.textBaseline='top';for(const line of wrapCanvas(ctx,text,width)){ctx.fillText(line,x,y,width);y+=size*leading;}return y;}
async function canvasPhoto(ctx,photo,x,y,w,h){if(!photo)return;const img=new Image();img.src=photo.url;await img.decode();const scale=Math.max(w/img.width,h/img.height)*(photo.zoom||1),sw=w/scale,sh=h/scale;ctx.drawImage(img,(img.width-sw)*photo.x/100,(img.height-sh)*photo.y/100,sw,sh,x,y,w,h);}
async function renderEraPNG(){const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style],p=ERA_LIBRARY[state.result.past.id],photo=photoArchive.find(Boolean);ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);let y=180;
if(state.style==='cinema'){ctx.fillStyle='#211b1d';ctx.fillRect(0,0,1080,1920);await canvasPhoto(ctx,photo,0,0,1080,1920);const g=ctx.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#211b1d88');g.addColorStop(.35,'#211b1d22');g.addColorStop(.72,'#211b1df5');g.addColorStop(1,'#211b1d');ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920);y=1120;}
canvasText(ctx,'BLOOM / RECAP — 2026',72,72,936,32,s.foreground,'Arial');
if(state.style==='editorial'||state.style==='minimal'){y=canvasText(ctx,state.result.past.name,72,y,936,92,s.foreground,s.font,1.05)+40;if(photo){const w=state.style==='minimal'?700:820,h=state.style==='minimal'?470:850;await canvasPhoto(ctx,photo,state.style==='minimal'?72:188,y,w,h);y+=h+48;}}
else{if(state.style!=='cinema'&&photo){const h=state.style==='analog'?900:780;ctx.fillStyle=state.style==='analog'?'#f4e9d8':s.accent;ctx.fillRect(110,y,860,h+60);await canvasPhoto(ctx,photo,130,y+20,820,h);y+=h+100;}y=canvasText(ctx,state.result.past.name,72,y,936,92,state.style==='cinema'?s.accent:s.foreground,s.font,1.05)+36;}
canvasText(ctx,p[0],72,y,936,46,s.foreground,'Arial',1.3);ctx.strokeStyle=s.accent;ctx.beginPath();ctx.moveTo(72,1740);ctx.lineTo(1008,1740);ctx.stroke();canvasText(ctx,p[8],72,1770,936,36,s.foreground,'Arial',1.2);return c;}
async function saveEraPNG(){const c=await renderEraPNG();const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2026-ERA.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}

async function renderPosterPNG(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style],p=ERA_LIBRARY[state.result.past.id],photo=photoArchive.find(Boolean);
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);
 if(photo){await canvasPhoto(ctx,photo,0,0,1080,1000);const g=ctx.createLinearGradient(0,600,0,1000);g.addColorStop(0,'transparent');g.addColorStop(1,s.background);ctx.fillStyle=g;ctx.fillRect(0,600,1080,400);}
 else{ctx.fillStyle=s.accent;ctx.globalAlpha=.16;ctx.fillRect(72,180,936,680);ctx.globalAlpha=1;}
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,120);canvasText(ctx,'BLOOM / RECAP • A YEAR IN MY LIFE',72,48,936,30,s.foreground,'Arial');
 let y=canvasText(ctx,'2026.',72,1020,936,190,s.foreground,s.font,1)+20;
 y=canvasText(ctx,p[6],72,y,936,62,s.foreground,s.font,1.12)+30;
 const phrase=state.custom.trim()||questions[5][4][state.answers[5][0]]||'';
 y=canvasText(ctx,phrase,72,y,936,38,s.foreground,'Arial',1.25);
 ctx.strokeStyle=s.accent;ctx.beginPath();ctx.moveTo(72,1690);ctx.lineTo(1008,1690);ctx.stroke();
 canvasText(ctx,questions[0][4][state.answers[0][0]][0]+' / '+state.result.past.name,72,1720,936,34,s.foreground,'Arial',1.2);
 canvasText(ctx,'COMING IN 2027 / '+state.result.future.name,72,1830,936,26,s.foreground,'Arial');return c;
}
async function savePosterPNG(){const c=await renderPosterPNG();const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2026-POSTER.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}

async function renderCollagePNG(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style];
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);
 canvasText(ctx,'BLOOM / RECAP — 2026',48,48,984,28,s.foreground,'Arial');
 canvasText(ctx,'12 months. 12 frames.',48,104,984,66,s.foreground,s.font);
 const w=316,h=346,gap=18;
 for(let i=0;i<12;i++){
 const x=48+(i%3)*(w+gap),y=230+Math.floor(i/3)*390;
 canvasText(ctx,MONTHS[i],x,y,w,24,s.foreground,'Arial');
 ctx.fillStyle=s.accent;ctx.globalAlpha=.16;ctx.fillRect(x,y+34,w,h);ctx.globalAlpha=1;
 if(photoArchive[i])await canvasPhoto(ctx,photoArchive[i],x,y+34,w,h);
 else canvasText(ctx,EMPTY_MONTHS[i%EMPTY_MONTHS.length],x+20,y+150,w-40,25,s.foreground,s.font,1.3);
 }
 canvasText(ctx,'A YEAR IN MY LIFE / '+state.result.past.name,48,1840,984,26,s.foreground,'Arial');return c;
}
async function saveCollagePNG(){const c=await renderCollagePNG();const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2026-12-MONTHS.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}

async function renderNotePNG(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style],p=ERA_LIBRARY[state.result.future.id];
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);
 canvasText(ctx,'BLOOM / RECAP',80,80,920,30,s.foreground,'Arial');
 canvasText(ctx,'A note from 2027.',80,250,920,78,s.foreground,s.font,1.1);
 ctx.strokeStyle=s.accent;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(80,460);ctx.lineTo(1000,460);ctx.stroke();
 const message=document.getElementById('note-message').textContent;
 canvasText(ctx,message,80,590,920,68,s.foreground,s.font,1.25);
 canvasText(ctx,p[8],80,1450,920,44,s.foreground,'Arial',1.25);
 canvasText(ctx,'COMING IN 2027 / '+state.result.future.name,80,1760,920,32,s.foreground,'Arial');
 return c;
}
async function saveNotePNG(){const c=await renderNotePNG();const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2027-NOTE.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
