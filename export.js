'use strict';
function wrapCanvas(ctx,text,width){const lines=[];let line='';for(const word of String(text).split(/\s+/)){const next=line?line+' '+word:word;if(ctx.measureText(next).width>width&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);return lines;}
function canvasText(ctx,text,x,y,width,size,color,font,leading=1.2){ctx.font=size+'px '+font;ctx.fillStyle=color;ctx.textBaseline='top';for(const line of wrapCanvas(ctx,text,width)){ctx.fillText(line,x,y,width);y+=size*leading;}return y;}
async function canvasPhoto(ctx,photo,x,y,w,h){if(!photo)return;const img=new Image();img.src=photo.url;await img.decode();const scale=Math.max(w/img.width,h/img.height)*(photo.zoom||1),sw=w/scale,sh=h/scale;ctx.drawImage(img,(img.width-sw)*photo.x/100,(img.height-sh)*photo.y/100,sw,sh,x,y,w,h);}
async function renderEraPNG(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;
 const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style],p=ERA_LIBRARY[state.result.past.id],photo=outputCover('era'),n=ERA_IDS.indexOf(state.result.past.id)+1;
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);
 const cinema=state.style==='cinema';
 if(cinema&&photo){await canvasPhoto(ctx,photo,0,0,1080,1920);ctx.fillStyle='#211b1dbb';ctx.fillRect(0,0,1080,1920);}
 const fg=cinema?'#f2eee5':s.foreground;
 canvasText(ctx,'BLOOM / RECAP',72,72,700,30,fg,'Arial');
 canvasText(ctx,'2026 / '+String(n).padStart(2,'0'),72,128,936,32,fg,'Arial');
 ctx.strokeStyle=s.accent;ctx.lineWidth=3;ctx.strokeRect(72,200,936,2);
 let y=260;
 if(!cinema&&photo){const boxes={editorial:[188,820,850],analog:[130,820,900],afterhours:[130,820,780],minimal:[72,700,470]};const [x,w,h]=boxes[state.style];await canvasPhoto(ctx,photo,x,y,w,h);y+=h+48;}
 else if(cinema){y=960;}
 else{ctx.save();ctx.globalAlpha=.16;ctx.fillStyle=s.accent;ctx.fillRect(72,260,936,420);ctx.restore();canvasText(ctx,String(n).padStart(2,'0'),100,290,880,290,fg,s.font,1);y=730;}
 canvasText(ctx,'YOUR 2026 ERA',72,y,936,28,fg,'Arial');y+=52;
 y=canvasText(ctx,state.result.past.name,72,y,936,84,cinema?s.accent:fg,s.font,1.02)+30;
 canvasText(ctx,p[0],72,y,936,42,fg,'Arial',1.25);
 ctx.strokeStyle=s.accent;ctx.beginPath();ctx.moveTo(72,1730);ctx.lineTo(1008,1730);ctx.stroke();
 canvasText(ctx,p[8],72,1760,936,36,fg,s.font,1.2);return c;
}
async function saveEraPNG(){const c=await renderEraPNG();const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2026-ERA.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}

async function renderPosterPNG(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;
 const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style],p=ERA_LIBRARY[state.result.past.id],photo=outputCover('poster');
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);
 if(photo){await canvasPhoto(ctx,photo,0,120,1080,1000);}
 else{ctx.save();ctx.globalAlpha=.16;ctx.fillStyle=s.accent;ctx.fillRect(0,120,1080,1000);ctx.restore();canvasText(ctx,'2026',72,430,936,220,s.foreground,s.font,1);}
 canvasText(ctx,'BLOOM / RECAP',72,42,936,30,s.foreground,'Arial');
 ctx.strokeStyle=s.accent;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(72,1152);ctx.lineTo(1008,1152);ctx.stroke();
 const phrase=state.custom.trim()||questions[5][4][state.answers[5][0]]||'';
 let y=canvasText(ctx,'2026.',72,1180,936,128,s.foreground,s.font,1)+12;
 function fit(value,size,min,space,font,leading){while(size>min){ctx.font=size+'px '+font;if(wrapCanvas(ctx,value,936).length*size*leading<=space)break;size-=2;}return size;}
 const titleSize=fit(p[6],60,38,190,s.font,1.1);
 y=canvasText(ctx,p[6],72,y,936,titleSize,s.foreground,s.font,1.1)+20;
 const phraseSize=fit(phrase,38,24,Math.max(80,1690-y), 'Arial',1.2);
 canvasText(ctx,phrase,72,y,936,phraseSize,s.foreground,'Arial',1.2);
 ctx.strokeStyle=s.accent;ctx.beginPath();ctx.moveTo(72,1710);ctx.lineTo(1008,1710);ctx.stroke();
 canvasText(ctx,questions[0][4][state.answers[0][0]][0]+' / '+state.result.past.name,72,1740,936,30,s.foreground,'Arial',1.2);
 canvasText(ctx,'COMING IN 2027 / '+state.result.future.name,72,1840,936,26,s.foreground,'Arial');return c;
}
async function savePosterPNG(){const c=await renderPosterPNG();const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2026-POSTER.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}

async function renderCollagePNG(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style],mode=state.style;
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);
 canvasText(ctx,'BLOOM / RECAP',48,42,700,25,s.foreground,'Arial');
 ctx.textAlign='right';ctx.font='bold 54px Arial';ctx.fillStyle=s.accent;ctx.fillText('2026',1032,90);ctx.textAlign='left';
 canvasText(ctx,'12 months. 12 frames.',48,108,984,66,s.foreground,s.font);
 ctx.fillStyle=s.accent;ctx.fillRect(48,198,984,2);
 const w=316,h=346,gap=18;
 for(let i=0;i<12;i++){
 const x=48+(i%3)*(w+gap),y=230+Math.floor(i/3)*390;
 const num=String(i+1).padStart(2,'0');
 ctx.font='bold 21px Arial';ctx.fillStyle=s.accent;ctx.fillText(num,x,y+23);
 canvasText(ctx,MONTHS[i],x+42,y,w-42,24,s.foreground,mode==='editorial'?s.font:'Arial');
 ctx.fillStyle=s.accent;ctx.globalAlpha=.16;ctx.fillRect(x,y+34,w,h);ctx.globalAlpha=1;
 if(photoArchive[i])await canvasPhoto(ctx,outputPhoto('collage',i),x,y+34,w,h);
 else {ctx.fillStyle=s.accent;ctx.globalAlpha=.35;ctx.fillRect(x+20,y+65,38,2);ctx.globalAlpha=1;canvasText(ctx,EMPTY_MONTHS[i%EMPTY_MONTHS.length],x+20,y+150,w-40,25,s.foreground,s.font,1.3);}
 if(mode==='analog'||mode==='afterhours'){ctx.strokeStyle=mode==='analog'?s.foreground:s.accent;ctx.lineWidth=mode==='analog'?6:2;ctx.strokeRect(x+3,y+37,w-6,h-6);}
 if(mode==='cinema'){ctx.fillStyle=s.background;for(let j=0;j<5;j++)ctx.fillRect(x+8+j*61,y+37,20,5);}
 if(mode==='editorial'){ctx.fillStyle=s.foreground;ctx.fillRect(x,y+29,w,1);}
 }
 ctx.fillStyle=s.accent;ctx.fillRect(48,1810,984,2);
 canvasText(ctx,'A YEAR IN MY LIFE / '+state.result.past.name,48,1840,984,26,s.foreground,'Arial');return c;
}
async function saveCollagePNG(){const c=await renderCollagePNG();const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2026-12-MONTHS.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}

async function renderNotePNG(){
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d'),s=RECAP_STYLES[state.style],p=ERA_LIBRARY[state.result.future.id];
 ctx.fillStyle=s.background;ctx.fillRect(0,0,1080,1920);
 canvasText(ctx,'BLOOM / RECAP',80,80,920,28,s.foreground,'Arial');
 ctx.fillStyle=s.accent;ctx.fillRect(80,145,920,2);
 canvasText(ctx,'A note from',80,205,920,76,s.foreground,s.font,1.1);
 canvasText(ctx,'2027.',80,310,920,156,s.accent,s.font,1.05);
 ctx.fillStyle=s.accent;ctx.fillRect(80,510,72,5);
 const message=document.getElementById('note-message').textContent;
 let size=68;ctx.font=size+'px '+s.font;
 while(wrapCanvas(ctx,message,920).length*size*1.25>650&&size>38){size-=2;ctx.font=size+'px '+s.font;}
 const end=canvasText(ctx,message,80,590,920,size,s.foreground,s.font,1.25);
 const mottoY=Math.max(1110,end+100);
 ctx.fillStyle=s.accent;ctx.fillRect(80,mottoY-45,920,2);
 canvasText(ctx,p[8],80,mottoY,920,44,s.foreground,s.font,1.25);
 ctx.fillStyle=s.accent;ctx.globalAlpha=.13;ctx.fillRect(80,1550,920,220);ctx.globalAlpha=1;
 canvasText(ctx,'COMING IN 2027',112,1580,856,26,s.foreground,'Arial');
 canvasText(ctx,state.result.future.name,112,1640,856,48,s.foreground,s.font,1.1);
 canvasText(ctx,'BLOOM RECAP / A YEAR IN MY LIFE',80,1840,920,24,s.foreground,'Arial');
 return c;
}
async function saveNotePNG(){const c=await renderNotePNG();const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)throw Error('PNG export failed');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2027-NOTE.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
