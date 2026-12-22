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
 return {url:URL.createObjectURL(blob),x:50,y:50};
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
 if(photo){const img=document.createElement('img');img.src=photo.url;img.alt=month;img.style.objectPosition=photo.x+'% '+photo.y+'%';preview.append(img);}
 else{preview.textContent=EMPTY_MONTHS[i%EMPTY_MONTHS.length];}
 preview.onclick=()=>input.click();input.onchange=async()=>{if(!input.files.length)return;try{await setMonthPhoto(i,input.files[0]);renderArchive();}catch(e){document.getElementById('photo-status').textContent=e.message;}};
 cell.append(preview,input);
 if(photo){const controls=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Кадрировать';controls.append(summary);
 for(const [axis,title] of [['x','По горизонтали'],['y','По вертикали']]){const l=document.createElement('label');l.textContent=title;const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=100;slider.value=photo[axis];slider.oninput=()=>{photo[axis]=Number(slider.value);preview.firstChild.style.objectPosition=photo.x+'% '+photo.y+'%';};l.append(slider);controls.append(l);}
 const remove=document.createElement('button');remove.textContent='Удалить';remove.onclick=()=>{removeMonthPhoto(i);renderArchive();};controls.append(remove);cell.append(controls);}
 grid.append(cell);
 });
}
function initArchive(){const input=document.getElementById('bulk-photos');input.onchange=async()=>{input.disabled=true;try{const errors=await addMonthlyPhotos(input.files);renderArchive();document.getElementById('photo-status').textContent=errors.join('; ');}finally{input.value='';input.disabled=false;}};renderArchive();}
