'use strict';
const questions=[["THE GENRE","Если бы твой 2026 был фильмом...","В каком жанре его бы сняли?",1,[["Приключение","Не сиделось на месте"],["Романтическая комедия","Любовь и немного абсурда"],["Драма","Сценаристы перестарались"],["Триллер","До последнего неясно, чем закончится"],["Документальное кино","Как есть. Без прикрас"],["Независимое кино","Не все поняли, но мне понравилось"],["Фантастика","Такое вообще могло произойти?"],["Сериал","Слишком много сюжетных линий"]]],["PREVIOUSLY ON MY LIFE","Что вошло в сюжет этого года?","Выбери до 5 вариантов.",5,["Путешествия","Любовь","Карьерные перемены","Новые знакомства","Переезд","Личные проекты","Исполнение мечты","Финансовые достижения","Новые увлечения","Забота о себе","Обучение","Семейные события","Восстановление","Начало с чистого листа","Неожиданные перемены","Переосмысление жизни"]],["PLAYBACK SPEED","На какой скорости прошёл твой 2026?","",1,[["0.5×","Никуда не тороплюсь"],["0.75×","В своём темпе"],["1×","Вполне человеческий ритм"],["1.5×","Многое успелось"],["2×","Когда уже декабрь?"],["3×","Требуется повторный просмотр"]]],["SOUNDTRACK","Что чаще всего звучало внутри?","Выбери до 3 эмоций.",3,["Радость","Любовь","Азарт","Вдохновение","Спокойствие","Гордость","Любопытство","Надежда","Удивление","Усталость","Тревога","Ностальгия","Свобода","Растерянность","Благодарность"]],["TRANSFORMATION","Что изменилось в тебе больше всего?","Выбери до 2 вариантов.",2,["Отношение к себе","Отношения с людьми","Карьера и амбиции","Финансовое мышление","Восприятие мира","Отношение к здоровью","Привычки и образ жизни","Творчество и самовыражение","Внутренние приоритеты","Пока не знаю. Изменения ещё загружаются"]],["IN ONE LINE","Если коротко...","Выбери одну фразу или напиши свою.",1,["Всё идёт по плану. Просто план был другой","Не всё получилось, но многое случилось","Сценарий местами импровизационный","Бюджет не всегда соответствовал амбициям","Год, который многое расставил по местам","Слишком много событий для одного сезона","Наконец-то стало интересно","Тихий год с громкими внутренними переменами","Не спрашивайте, как, но получилось","Вообще-то мне понравилось"]],["CARRY ON","Ручная кладь. Только самое необходимое.","Что отправляется с тобой в 2027? Выбери до 3 вариантов.",3,["Амбиции, не согласованные с бюджетом","Вкус к жизни. Наконец-то появился","Способность отменять планы без объяснительной","Необоснованно высокие ожидания от следующего года","Умение выглядеть так, будто всё под контролем","Друзей, которым не нужно объяснять контекст","Желание жить красиво даже в обычную среду","Опыт, который я предпочла бы получить теоретически","Финансовую грамотность. Пока преимущественно теоретическую","Способность начать сначала без пресс-релиза","Здоровый эгоизм","Любопытство к жизни","Веру в собственные идеи","Всё, кроме некоторых переписок"]],["ARCHIVE","Без возможности восстановления.","Что не получит билет в 2027? Выбери до 3 вариантов.",3,["Бесплатные эмоциональные стажировки в чужих проблемах","Переговоры с собой о том, заслуживаю ли я отдых","Привычку жить в режиме предварительной версии","Ожидание, что кто-нибудь догадается","Людей с очень сложным пользовательским интерфейсом","Попытки монетизировать каждое хобби","Совещания, которые могли быть сообщением","Романтизацию хронической усталости","Внутренний отдел контроля качества","Планы, составленные для человека, которым я не являюсь","Необходимость объяснять свои решения","Синдром «ещё чуть-чуть, и начну жить»"]],["COMING IN 2027","Пожелания к следующему сезону.","Чего хочется больше? Выбери до 3 вариантов.",3,["Денег. Без сопутствующего личностного роста","Отпусков, после которых не нужен отпуск","Событий, ради которых стоит освободить память телефона","Красивых завтраков в рабочие дни","Успеха с адекватным количеством побочных эффектов","Путешествий, не привязанных к производственному календарю","Решений из желания, а не из необходимости","Людей, с которыми можно молчать","Времени, которое не нужно оптимизировать","Неожиданно удачных решений","Свободных денег и свободных вечеров","Поводов сказать: «Хорошо, что мы тогда решились»","Жизни, которую не хочется откладывать"]]];
const state={step:0,answers:questions.map(()=>[]),custom:''};const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll('.screen').forEach(s=>s.hidden=s.id!==id);window.scrollTo(0,0);}
function render(){const [label,title,desc,max,opts]=questions[state.step];const selected=state.answers[state.step];$('quiz').dataset.step=String(state.step+1);$('quiz').querySelector('.eyebrow').textContent=label;$('quiz').querySelector('h2').textContent=title;$('quiz').querySelector('h2+p').textContent=desc;$('quiz').querySelector('header span').textContent=String(state.step+1).padStart(2,'0')+' / 09';$('quiz').querySelector('.progress i').style.width=((state.step+1)/9*100)+'%';$('options').replaceChildren();$('status').textContent='';opts.forEach((item,i)=>{const [name,sub]=Array.isArray(item)?item:[item,''];const b=document.createElement('button');b.className='option';b.setAttribute('aria-pressed',String(selected.includes(i)));const strong=document.createElement('strong');strong.textContent=name;b.append(strong);if(sub){const small=document.createElement('small');small.textContent=sub;b.append(small);}b.onclick=()=>{if(max===1){state.answers[state.step]=[i];if(state.step===5)state.custom='';}else if(selected.includes(i)){selected.splice(selected.indexOf(i),1);}else if(selected.length<max){selected.push(i);}else{$('status').textContent='Можно выбрать не более '+max;return;}render();if(state.step===0)advance();};$('options').append(b);});if(state.step===5){const input=document.createElement('textarea');input.placeholder='Свой вариант (необязательно)';input.maxLength=160;input.value=state.custom;input.style.cssText='grid-column:1/-1;width:100%;padding:12px;font:inherit;background:transparent;border:1px solid #b9b0a7';input.oninput=()=>{state.custom=input.value;state.answers[5]=[];document.querySelectorAll('.option').forEach(b=>b.setAttribute('aria-pressed','false'));sync();};$('options').append(input);}sync();}
function sync(){$('next').disabled=!state.answers[state.step].length&&!(state.step===5&&state.custom.trim());}
function advance(){if(state.step<8){state.step++;render();window.scrollTo(0,0);}else{state.result=calculateRecap(state.answers);show('archive');renderArchive();}}
$('start').onclick=()=>{show('quiz');render();};$('back').onclick=()=>{if(state.step===0)show('home');else{state.step--;render();window.scrollTo(0,0);}};$('next').onclick=advance;
initArchive();$('photo-back').onclick=()=>{show('quiz');render();};$('photo-next').onclick=()=>{state.result=calculateRecap(state.answers);const phrase=state.custom.trim()||questions[5][4][state.answers[5][0]]||'';$('reveal-line').textContent='2026. '+phrase;$('era-name').textContent=state.result.past?.name||'';show('reveal');};$('reveal-next').onclick=()=>{renderResults();show('era-result');};

function renderResults(){
 const {past,future}=state.result;
 const p=ERA_LIBRARY[past.id],n=ERA_LIBRARY[future.id];
 $('result-name').textContent=past.name;$('result-description').textContent=p[0];$('story-title').textContent=p[6];
 const genre=questions[0][4][state.answers[0][0]][0];
 const fields=[['Жанр',genre],['Сюжет',p[1]],['Суперспособность',p[2]],['Побочный эффект',p[3]],['Открытие',p[4]],['Зона роста',p[5]],['Следующая эпоха',future.name],['Девиз',p[8]]];
 $('story-details').replaceChildren();for(const [label,value] of fields){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;const item=document.createElement('div');item.className='detail-item';item.append(dt,dd);$('story-details').append(item);}
 const wishes=state.answers[8];const direct=wishes.some(i=>ERA_MAP[8][i][0]===ERA_IDS.indexOf(future.id));const secondary=wishes.some(i=>ERA_MAP[8][i][1]===ERA_IDS.indexOf(future.id));
 $('note-message').textContent=n[7][direct?0:secondary?1:2];$('note-motto').textContent=n[8];$('next-era').textContent=future.name;
}
$('details-next').onclick=()=>show('details');$('details-back').onclick=()=>show('era-result');$('note-next').onclick=()=>show('note');$('note-back').onclick=()=>show('details');
$('note-save').onclick=()=>{const text=[$('note-message').textContent,$('note-motto').textContent,$('next-era').textContent].join('\n\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='BLOOM-RECAP-2027.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('note-status').textContent='Послание подготовлено к сохранению.';};

state.style='cinema';
state.coverIndex=null;
function coverPhoto(){return photoArchive[state.coverIndex]||photoArchive.find(Boolean);}

function renderPreview(){
 const preset=RECAP_STYLES[state.style],p=ERA_LIBRARY[state.result.past.id],card=$('recap-preview');
 card.dataset.layout=preset.layout;card.style.setProperty('--card-bg',preset.background);card.style.setProperty('--card-fg',preset.foreground);card.style.setProperty('--card-accent',preset.accent);card.style.setProperty('--card-font',preset.font);
 $('preview-era').textContent=state.result.past.name;$('preview-description').textContent=p[0];$('preview-motto').textContent=p[8];
 $('preview-photo').replaceChildren();const photo=coverPhoto();if(photo){const img=document.createElement('img');img.src=photo.url;img.alt='';applyPhotoCrop(img,photo);$('preview-photo').append(img);}
 let picker=$('cover-picker');if(!picker){picker=document.createElement('section');picker.id='cover-picker';$('recap-preview').before(picker);}
 picker.replaceChildren();const available=photoArchive.map((p,i)=>p?i:null).filter(i=>i!==null);picker.hidden=!available.length;
 if(available.length){if(!available.includes(state.coverIndex))state.coverIndex=available[0];const title=document.createElement('p');title.textContent='Фото для обложки';picker.append(title);const row=document.createElement('div');row.className='cover-thumbnails';for(const i of available){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',MONTHS[i]);b.setAttribute('aria-pressed',String(i===state.coverIndex));const img=document.createElement('img');img.src=photoArchive[i].url;img.alt='';const label=document.createElement('span');label.textContent=MONTHS[i];b.append(img,label);b.onclick=()=>{state.coverIndex=i;renderPreview();renderInlineCrops();};row.append(b);}picker.append(row);}
 $('style-options').replaceChildren();for(const [id,s] of Object.entries(RECAP_STYLES)){const b=document.createElement('button');b.className='option style-choice';const mini=document.createElement('span');mini.className='style-mini';mini.dataset.style=id;mini.style.setProperty('--mini-bg',s.background);mini.style.setProperty('--mini-fg',s.foreground);mini.style.setProperty('--mini-accent',s.accent);mini.style.fontFamily=s.font;const pic=document.createElement('span');pic.className='style-mini-photo';if(photo){const img=document.createElement('img');img.src=photo.url;img.alt='';applyPhotoCrop(img,photo);pic.append(img);}const year=document.createElement('span');year.className='style-mini-year';year.textContent='2026';mini.append(pic,year);const label=document.createElement('span');label.textContent=s.name;b.append(mini,label);b.setAttribute('aria-pressed',String(id===state.style));b.onclick=()=>{state.style=id;renderPreview();renderInlineCrops();};$('style-options').append(b);}
}
$('preview-next').onclick=()=>{renderPreview();show('preview');renderInlineCrops();};$('preview-back').onclick=()=>show('note');

$('save-era').onclick=async()=>{const b=$('save-era'),status=$('export-status');b.disabled=true;status.textContent='Подготавливаем изображение…';try{await saveEraPNG();status.textContent='Карточка подготовлена к сохранению.';}catch(e){status.textContent='Не удалось сохранить карточку. Попробуй ещё раз.';console.error(e);}finally{b.disabled=false;}};

$('save-poster').style.marginTop='12px';
$('save-poster').onclick=async()=>{const b=$('save-poster'),status=$('export-status');b.disabled=true;status.textContent='Подготавливаем кинопостер…';try{await savePosterPNG();status.textContent='Кинопостер подготовлен к сохранению.';}catch(e){status.textContent='Не удалось сохранить кинопостер. Попробуй ещё раз.';console.error(e);}finally{b.disabled=false;}};

$('save-collage').style.marginTop='12px';
$('save-collage').onclick=async()=>{const b=$('save-collage'),status=$('export-status');b.disabled=true;status.textContent='Подготавливаем коллаж…';try{await saveCollagePNG();status.textContent='Коллаж подготовлен к сохранению.';}catch(e){status.textContent='Не удалось сохранить коллаж. Попробуй ещё раз.';console.error(e);}finally{b.disabled=false;}};

$('save-note-png').style.marginTop='12px';
async function exportNoteFrom(button,status){button.disabled=true;status.textContent='Подготавливаем послание…';try{await saveNotePNG();status.textContent='Послание подготовлено к сохранению.';}catch(e){status.textContent='Не удалось сохранить послание. Попробуй ещё раз.';console.error(e);}finally{button.disabled=false;}}
$('save-note-png').onclick=()=>exportNoteFrom($('save-note-png'),$('export-status'));
$('note-save').onclick=()=>exportNoteFrom($('note-save'),$('note-status'));

let recapVideoURL=null;
$('generate-video').onclick=async()=>{
 const b=$('generate-video'),p=$('video-progress'),v=$('video-preview'),link=$('video-download'),status=$('video-status');
 b.disabled=true;p.hidden=false;p.value=0;status.textContent='Создаём ролик. Оставь экран открытым примерно на 30 секунд.';
 v.pause();v.removeAttribute('src');v.load();v.hidden=true;link.hidden=true;
 if(recapVideoURL){URL.revokeObjectURL(recapVideoURL);recapVideoURL=null;}
 try{const result=await recordRecapVideo(value=>{p.value=value;});recapVideoURL=URL.createObjectURL(result.blob);v.src=recapVideoURL;v.hidden=false;link.href=recapVideoURL;link.download='BLOOM-RECAP-2026.'+result.extension;link.hidden=false;status.textContent='Ролик готов. Формат: '+result.extension.toUpperCase()+'.';}
 catch(e){status.textContent=e.message||'Не удалось создать видео.';console.error(e);}
 finally{b.disabled=false;p.hidden=true;}
};

/* Preview actual export canvas, rather than a separate approximation. */
const outputRenderers={era:renderEraPNG,poster:renderPosterPNG,collage:renderCollagePNG,note:renderNotePNG};
const outputLabels={era:'Карточка эпохи',poster:'Кинопостер',collage:'12 месяцев',note:'Послание из 2027'};
function openOutputPreview(format,save){
 const dialog=document.createElement('dialog');dialog.className='output-dialog';
 const title=document.createElement('h3');title.textContent=outputLabels[format];
 const stage=document.createElement('div');stage.className='output-stage';
 const status=document.createElement('p');status.setAttribute('role','status');
 const close=document.createElement('button');close.textContent='Назад';close.onclick=()=>dialog.close();
 const download=document.createElement('button');download.textContent='Сохранить';download.disabled=true;
 const edits=document.createElement('div');edits.className='output-edits';
 const eraRatios={cinema:1080/1920,editorial:820/850,analog:820/900,afterhours:820/780,minimal:700/470};
 const indices=format==='collage'?photoArchive.map((p,i)=>p?i:null).filter(i=>i!==null):format==='note'?[]:[photoArchive[state.coverIndex]?state.coverIndex:photoArchive.findIndex(Boolean)].filter(i=>i>=0);
 const ratio=format==='collage'?316/346:format==='poster'?1080/1000:eraRatios[state.style];
 for(const i of (format==='collage'?[]:indices)){const b=document.createElement('button');b.type='button';b.textContent=format==='collage'?MONTHS[i]:'Кадрировать обложку';b.onclick=()=>editOutputPhoto(format,i,ratio,refresh);edits.append(b);}
 dialog.append(title,stage,edits,status,close,download);
 dialog.onclose=()=>dialog.remove();document.body.append(dialog);dialog.showModal();
 async function refresh(){download.disabled=true;status.textContent='Подготавливаем предпросмотр…';try{const canvas=await outputRenderers[format]();stage.replaceChildren(canvas);status.textContent='';download.disabled=false;}catch(e){status.textContent='Не удалось подготовить изображение.';console.error(e);}}
 download.onclick=async()=>{download.disabled=true;try{await save();status.textContent='Файл подготовлен к сохранению.';}catch(e){status.textContent='Не удалось сохранить файл.';}finally{download.disabled=false;}};
 if(format==='collage')stage.onclick=e=>{const canvas=stage.querySelector('canvas');if(!canvas||e.target!==canvas)return;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1080/r.width,y=(e.clientY-r.top)*1920/r.height;const col=Math.floor((x-48)/334),row=Math.floor((y-264)/390);if(col<0||col>2||row<0||row>3)return;const i=row*3+col;if(x-48-col*334>=316||y-264-row*390>=346||!photoArchive[i])return;editOutputPhoto('collage',i,316/346,refresh);};
 refresh();
}
for(const [id,format,save] of [['save-era','era',saveEraPNG],['save-poster','poster',savePosterPNG],['save-collage','collage',saveCollagePNG],['save-note-png','note',saveNotePNG],['note-save','note',saveNotePNG]])$(id).onclick=()=>openOutputPreview(format,save);

/* Video crop controls, with a frame rendered by the actual video engine. */
const videoCropButton=document.createElement('button');
videoCropButton.type='button';videoCropButton.id='video-crop-button';videoCropButton.textContent='Настроить кадры видео';
$('generate-video').before(videoCropButton);
videoCropButton.onclick=()=>{
 const dialog=document.createElement('dialog');dialog.className='output-dialog';
 const title=document.createElement('h3');title.textContent='Кадры видеоролика';
 const stage=document.createElement('div');stage.className='output-stage';
 const edits=document.createElement('div');edits.className='output-edits';
 const status=document.createElement('p');status.setAttribute('role','status');
 const close=document.createElement('button');close.textContent='Готово';close.onclick=()=>dialog.close();
 const ratios={cinema:1080/1920,editorial:810/1200,analog:870/1160,afterhours:1,minimal:760/1000};
 let active=photoArchive.findIndex(Boolean),revision=0;
 async function refresh(){const version=++revision;status.textContent='Подготавливаем кадр…';try{const data=await prepareVideoFrames();if(version!==revision||!dialog.open)return;const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;drawRecapFrame(canvas.getContext('2d'),active<0?2.5:2.5+active,data);stage.replaceChildren(canvas);status.textContent='';}catch(e){status.textContent='Не удалось показать кадр.';}}
 for(let i=0;i<12;i++){const b=document.createElement('button');b.textContent=MONTHS[i];b.disabled=!photoArchive[i];b.onclick=()=>{active=i;refresh();editOutputPhoto('video',i,ratios[state.style],refresh);};edits.append(b);}
 dialog.append(title,stage,edits,status,close);dialog.onclose=()=>{revision++;dialog.remove();};document.body.append(dialog);dialog.showModal();refresh();
};

let inlineFormat='video';
function renderInlineCrops(){
 let box=$('inline-crops');if(!box){box=document.createElement('section');box.id='inline-crops';$('recap-preview').after(box);}
 box.replaceChildren();box.hidden=!photoArchive.some(Boolean);if(box.hidden)return;
 const title=document.createElement('h3');title.textContent='Кадрирование фотографий';
 const select=document.createElement('select');select.setAttribute('aria-label','Формат кадрирования');
 for(const [id,label] of [['video','Видеоролик'],['collage','Коллаж'],['era','Карточка эпохи'],['poster','Кинопостер']]){const o=document.createElement('option');o.value=id;o.textContent=label;select.append(o);}
 select.value=inlineFormat;select.onchange=()=>{inlineFormat=select.value;renderInlineCrops();};
 const grid=document.createElement('div');grid.className='crop-grid';
 const ratios={video:{cinema:1080/1920,editorial:810/1200,analog:870/1160,afterhours:1,minimal:760/1000},era:{cinema:1080/1920,editorial:820/850,analog:820/900,afterhours:820/780,minimal:700/470}};
 const format=inlineFormat,ratio=format==='collage'?316/346:format==='poster'?1080/1000:ratios[format][state.style];
 const indices=format==='era'||format==='poster'?[state.coverIndex??photoArchive.findIndex(Boolean)]:photoArchive.map((p,i)=>p?i:-1).filter(i=>i>=0);
 for(const i of indices){if(!photoArchive[i])continue;const b=document.createElement('button');b.type='button';const img=document.createElement('img');const p=outputPhoto(format,i);img.src=p.url;img.alt='';img.style.aspectRatio=String(ratio);applyPhotoCrop(img,p);b.append(img,document.createTextNode(MONTHS[i]));b.onclick=()=>editOutputPhoto(format,i,ratio,()=>{renderInlineCrops();});grid.append(b);}
 box.append(title,select,grid);
}
$('generate-video').parentNode.prepend($('generate-video'));
