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
