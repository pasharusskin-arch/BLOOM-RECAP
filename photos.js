'use strict';
const MONTHS=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const EMPTY_MONTHS=['Месяц вне кадра.','Архив засекречен.','Не до фотографий.','Этот месяц остался между мной и мной.','События происходили. Доказательств нет.'];
const photoArchive=Array.from({length:12},()=>null);
async function preparePhoto(file){
 if(!file.type.startsWith('image/'))throw Error('Выбери изображение');
 const url=URL.createObjectURL(file);
 try{
 const img=new Image();img.src=url;await img.decode();
 const scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
 const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.88));
 if(!blob)throw Error('Не удалось обработать фото');
 return {url:URL.createObjectURL(blob),x:50,y:50,zoom:1};
 }finally{URL.revokeObjectURL(url);}
}
async function setMonthPhoto(index,file){
 const photo=await preparePhoto(file);
 if(photoArchive[index])URL.revokeObjectURL(photoArchive[index].url);
 photoArchive[index]=photo;
}
function removeMonthPhoto(index){if(photoArchive[index])URL.revokeObjectURL(photoArchive[index].url);photoArchive[index]=null;}
async function addMonthlyPhotos(files){
 const errors=[];let cursor=0;
 for(const file of files){while(cursor<12&&photoArchive[cursor])cursor++;if(cursor===12)break;try{await setMonthPhoto(cursor,file);cursor++;}catch(e){errors.push(file.name+': '+e.message);}}
 return errors;
}

function renderArchive(){
 const grid=document.getElementById('month-grid');grid.replaceChildren();
 MONTHS.forEach((month,i)=>{
 const cell=document.createElement('article');cell.className='month-cell';
 const label=document.createElement('h3');label.textContent=month;cell.append(label);
 const preview=document.createElement('button');preview.className='month-preview';preview.setAttribute('aria-label',month+': выбрать или заменить фото');
 const input=document.createElement('input');input.type='file';input.accept='image/*';input.hidden=true;
 const photo=photoArchive[i];
 if(photo){const img=document.createElement('img');img.src=photo.url;img.alt=month;applyPhotoCrop(img,photo);preview.append(img);}
 else{preview.textContent=EMPTY_MONTHS[i%EMPTY_MONTHS.length];}
 preview.onclick=()=>input.click();input.onchange=async()=>{if(!input.files.length)return;try{await setMonthPhoto(i,input.files[0]);renderArchive();}catch(e){document.getElementById('photo-status').textContent=e.message;}};
 cell.append(preview,input);
 if(photo){preview.onclick=()=>openCropEditor(i,renderArchive);const edit=document.createElement('button');edit.type='button';edit.textContent='Кадрировать';edit.style.cssText='width:100%;padding:8px 0;border:0;background:none;color:inherit;font-size:12px';edit.onclick=()=>openCropEditor(i,renderArchive);const replace=edit.cloneNode();replace.textContent='Заменить';replace.onclick=()=>input.click();const remove=edit.cloneNode();remove.textContent='Удалить';remove.onclick=()=>{removeMonthPhoto(i);renderArchive();};cell.append(edit,replace,remove);}
 grid.append(cell);
 });
}
function initArchive(){const input=document.getElementById('bulk-photos');input.onchange=async()=>{input.disabled=true;try{const errors=await addMonthlyPhotos(input.files);renderArchive();document.getElementById('photo-status').textContent=errors.join('; ');}finally{input.value='';input.disabled=false;}};renderArchive();}

function applyPhotoCrop(img,p){img.style.objectPosition=p.x+'% '+p.y+'%';img.style.transformOrigin=p.x+'% '+p.y+'%';img.style.transform='scale('+(p.zoom||1)+')';}
function openCropEditor(index,onSave,ratio=316/346,target=photoArchive[index]){
 if(!target)return;const draft={...target};const dialog=document.createElement('dialog');dialog.style.cssText='width:min(94vw,440px);max-height:90dvh;padding:18px;border:1px solid #211b1d;background:#f2eee5;color:#211b1d';
 const title=document.createElement('h3');title.textContent=MONTHS[index]+' — кадрирование';
 const frame=document.createElement('div');frame.style.cssText='width:100%;max-height:50dvh;aspect-ratio:'+ratio+';overflow:hidden;touch-action:none;position:relative;background:#211b1d';
 const img=new Image();img.src=draft.url;img.style.cssText='width:100%;height:100%;object-fit:cover;display:block;pointer-events:none';frame.append(img);
 const hint=document.createElement('p');hint.textContent='Двигай фото пальцем или меняй масштаб двумя пальцами.';
 const sliders={};const refresh=()=>{applyPhotoCrop(img,draft);for(const k of Object.keys(sliders))sliders[k].value=draft[k]??1;};
 dialog.append(title,frame,hint);
 for(const [k,label,min,max,step] of [['x','Горизонталь',0,100,1],['y','Вертикаль',0,100,1],['zoom','Масштаб',1,3,.01]]){const l=document.createElement('label');l.style.cssText='display:block;margin:8px 0;font-size:13px';l.textContent=label;const s=document.createElement('input');s.type='range';s.min=min;s.max=max;s.step=step;s.style.cssText='display:block;width:100%;accent-color:#651e35';s.oninput=()=>{draft[k]=Number(s.value);refresh();};sliders[k]=s;l.append(s);dialog.append(l);}
 const points=new Map(),clamp=(n,a,b)=>Math.max(a,Math.min(b,n));let previous=null;
 const gesture=()=>{const p=[...points.values()];return p.length>1?{x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}:p[0];};
 frame.onpointerdown=e=>{frame.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY});previous=gesture();};
 frame.onpointermove=e=>{if(!points.has(e.pointerId))return;points.set(e.pointerId,{x:e.clientX,y:e.clientY});const g=gesture();if(previous){if(g.d&&previous.d)draft.zoom=clamp((draft.zoom||1)*g.d/previous.d,1,3);const w=frame.clientWidth,h=frame.clientHeight,scale=Math.max(w/img.naturalWidth,h/img.naturalHeight)*(draft.zoom||1);draft.x=clamp(draft.x-(g.x-previous.x)*100/Math.max(1,img.naturalWidth*scale-w),0,100);draft.y=clamp(draft.y-(g.y-previous.y)*100/Math.max(1,img.naturalHeight*scale-h),0,100);refresh();}previous=g;};
 frame.onpointerup=frame.onpointercancel=e=>{points.delete(e.pointerId);previous=gesture();};
 for(const [label,action] of [['Сбросить',()=>{Object.assign(draft,{x:50,y:50,zoom:1});refresh();}],['Отмена',()=>dialog.close()],['Готово',()=>{Object.assign(target,draft);dialog.close();onSave();}]]){const b=document.createElement('button');b.textContent=label;b.style.cssText='padding:10px;margin:4px;border:1px solid #211b1d;background:#d7e49b;color:#211b1d';b.onclick=action;dialog.append(b);}
 dialog.onclose=()=>dialog.remove();document.body.append(dialog);refresh();dialog.showModal();
}

/* Independent crop settings for each output, style and month. */
const outputCrops=new Map();
function outputPhoto(format,index,style=state.style){
 const original=photoArchive[index];if(!original)return null;
 const key=JSON.stringify([format,style,index]);
 let crop=outputCrops.get(key);
 if(!crop||crop.url!==original.url){crop={...original};outputCrops.set(key,crop);}
 return crop;
}
function outputCover(format){
 const index=photoArchive[state.coverIndex]?state.coverIndex:photoArchive.findIndex(Boolean);
 return index<0?null:outputPhoto(format,index);
}
function editOutputPhoto(format,index,ratio,onSave){
 const crop=outputPhoto(format,index);
 if(crop)openCropEditor(index,onSave,ratio,crop);
}
