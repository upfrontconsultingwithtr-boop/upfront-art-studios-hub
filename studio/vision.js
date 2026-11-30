(() => {
 const panel=document.getElementById('vision');
 let mode=panel.dataset.collageMode==='scrapbook'?'scrapbook':'vision';
 const scrapbook=()=>mode==='scrapbook';
 const key=()=>scrapbook()?'luminaryScrapbookPages':'luminaryVisionBoards';
 const noun=()=>scrapbook()?'page':'board';
 const byId = id => document.getElementById(id);
 const picker = byId('vision-boards');
 const title = byId('vision-title');
 const palette = byId('vision-palette');
 const status = byId('vision-status');
 const sheet = byId('vision-sheet');
 const photos = byId('vision-image');
 const memoryDate=byId('scrapbook-date');
 const makeBoard=()=>({title:scrapbook()?'A day to remember':'My next chapter',palette:scrapbook()?'peach':'violet',cards:[]});
 const sessions=new Map();
 let boards,current,dragged=null;
 let history, titleEdit;
 const undo=byId('vision-undo');
 const redo=byId('vision-redo');
 function updateHistoryButtons(){
   undo.disabled=!history.past.length;
   redo.disabled=!history.future.length;
 }
 function snapshot(){
   return {boards:boards.map(item=>({...item,cards:[...item.cards]})),current};
 }
 function remember(){
   history.past.push(snapshot());
   if(history.past.length>25)history.past.shift();
   history.future.length=0;
   updateHistoryButtons();
 }
 function restore(from,to,action){
   if(!from.length)return;
   to.push(snapshot());
   ({boards,current}=from.pop());
   titleEdit=undefined;
   render();
   if(save())status.textContent=action+' · Saved on this device.';
   updateHistoryButtons();
 }
 undo.onclick=()=>restore(history.past,history.future,'Edit undone');
 redo.onclick=()=>restore(history.future,history.past,'Edit redone');
 panel.addEventListener('keydown',event=>{
   if(event.defaultPrevented || event.target.closest('input,textarea,select,[contenteditable]') ||
      !(event.metaKey||event.ctrlKey) || event.altKey)return;
   const value=event.key.toLowerCase();
   const button=value==='z' ? (event.shiftKey?redo:undo) : value==='y'&&!event.shiftKey ? redo : null;
   if(!button || button.disabled)return;
   const focused=document.activeElement;
   event.preventDefault();
   button.click();
   if(!document.contains(focused)) byId('vision-note').focus();
 });
 function loadBoards(){
   if(sessions.has(mode)){({boards,current,history}=sessions.get(mode));return;}
   boards=[];
   history={past:[],future:[]};
   try{
     const saved=JSON.parse(localStorage.getItem(key()));
     if(Array.isArray(saved))boards=saved.filter(item=>item&&typeof item.title==='string'&&Array.isArray(item.cards));
   }catch{status.textContent='Saved '+noun()+'s could not be opened.';}
   if(!boards.length)boards.push(makeBoard());
   current=0;
 }
 loadBoards();
 const board=()=>boards[current];
 const photoPieces=[["reading-nook",36051516,"A quiet reading corner"],["morning-pages",3819970,"Coffee and morning pages"],["trail",18122642,"Trail to a mountain lake"],["coastal-trip",28896139,"A colorful seaside getaway"],["training",31756484,"Training day"],["breakfast",38935545,"A bright breakfast bowl"],["creative-desk",40312886,"Make space for art"],["sunflowers",712098,"Sunflowers on the table"],["ceramics",37827254,"A working pottery studio"],["book-and-tea",36854135,"An afternoon with a book"]].map(([id,photo,label])=>({
   id,label,kind:'photo-clip',
   src:'clippings/'+photo+'.webp',
   credit:'https://www.pexels.com/photo/'+photo+'/'
 }));
 const library = [
   ...photoPieces,
   ...[
     ['sunrise','Golden Horizon','#472455','#fb866b','#ffd395','#3c2f65'],
     ['mountains','The Long View','#252359','#927bcb','#f5d9ac','#463878'],
     ['ocean','Open Water','#125166','#76c3b2','#fff0c6','#17465f'],
     ['moon','Moonlit Reset','#191736','#625596','#f3e5ff','#312d57'],
     ['garden','Room to Grow','#174d48','#82b693','#ffd3bb','#224d4e'],
     ['city','City of Possibility','#30184a','#c770a1','#ffdaa3','#38234d'],
     ['desert','A Slower Morning','#743c6a','#ef9b78','#ffe3a2','#9c5372'],
     ['stars','Unmapped Sky','#191944','#5653ab','#c9f4ff','#282654']
   ].map(([id,label,top,bottom,light,land])=>({id,label,top,bottom,light,land,kind:'clip'})),
   ...[
     ['spark','Make it shine','✦','#f8cd6b'],['heart','Lead with love','♥','#f5a6cb'],
     ['bloom','Bloom at your pace','✿','#f1b7e9'],['moon-sticker','Rest is productive','☾','#c5b4ff'],
     ['star','Dream bigger','★','#ffd57f'],['arrow','Keep moving','→','#88dfda'],
     ['check','Small wins count','✓','#b8e6a4'],['sun','More joy, please','☀','#ffc6a1']
   ].map(([id,label,symbol,bg])=>({id,label,symbol,bg,kind:'sticker'})),
   ...[
     'I can begin before I feel ready.',
     'Small steps are still forward.',
     'I give my creativity room to breathe.',
     'Rest supports the life I am building.',
     'I can change direction with care.',
     'My ideas deserve time and attention.',
     'I make space for work that matters to me.',
     'I can celebrate progress while I keep growing.',
     'I choose consistency over perfection.',
     'I have permission to make something just for joy.',
     'I am learning to trust my own taste.',
     'My next chapter can start with one choice.'
   ].map((label,index)=>({id:'affirmation-'+index,label,kind:'affirmation'}))
 ];
 const assets = new Map(library.map(item=>[item.id,item]));
 const clippingImages = new Map();
 function clippingImage(item) {
   if(clippingImages.has(item.id)) return clippingImages.get(item.id);
   const canvas=document.createElement('canvas');
   canvas.width=480;canvas.height=320;
   const art=canvas.getContext('2d');
   const sky=art.createLinearGradient(0,0,0,320);
   sky.addColorStop(0,item.top);sky.addColorStop(1,item.bottom);
   art.fillStyle=sky;art.fillRect(0,0,480,320);
   function circle(x,y,r,fill){art.fillStyle=fill;art.beginPath();art.arc(x,y,r,0,Math.PI*2);art.fill();}
   const index=library.indexOf(item);
   circle(110+(index*79)%250,96+(index*13)%45,38+(index*7)%32,item.light);
   art.globalAlpha=.48;
   for(let i=0;i<22;i++) circle((23+i*113+index*31)%480,(18+i*29)%151,1+i%3*.55,item.light);
   art.globalAlpha=1;
   function ridge(color,points){
     art.fillStyle=color;art.beginPath();art.moveTo(0,320);
     for(const point of points)art.lineTo(...point);
     art.lineTo(480,320);art.closePath();art.fill();
   }
   if(item.id==='city'){
     for(let i=0;i<11;i++){
       const height=58+(i*53)%135;
       art.fillStyle=item.land;art.fillRect(i*45,320-height,37,height);
       for(let y=335-height;y<305;y+=16){art.fillStyle=item.light;art.fillRect(i*45+10,y,4,6);}
     }
   }else if(item.id==='ocean'){
     art.fillStyle=item.land;art.fillRect(0,190,480,130);art.strokeStyle=item.light;art.globalAlpha=.42;
     for(let i=0;i<18;i++){art.beginPath();art.moveTo((i*61)%420,196+i*6);art.lineTo((i*61)%420+28+i*2,196+i*6);art.stroke();}
   }else{
     ridge(item.land,[[0,222],[75,169+index*3],[150,204],[245,145+(index*19)%50],[352,225],[480,179+index*3]]);
     art.globalAlpha=.5;
     ridge(item.top,[[0,267],[112,212],[222,267],[320,206],[420,251],[480,228]]);
     if(item.id==='garden'){
       art.globalAlpha=1;
       for(let i=0;i<11;i++){
         const x=18+i*46,y=246+(i*19)%48;
         art.strokeStyle=item.light;art.beginPath();art.moveTo(x,320);art.lineTo(x+11,y);art.stroke();
         circle(x+11,y,5+i%3,item.light);
       }
     }
   }
   art.globalAlpha=1;
   const url=canvas.toDataURL('image/jpeg',.88);
   clippingImages.set(item.id,url);
   return url;
 }
 const examples=[
   {title:'A softer season',palette:'peach',description:'Rest, rituals, and a little room to grow.',pieces:['reading-nook','affirmation-3','moon-sticker','sunflowers','affirmation-10','heart']},
   {title:'My creative era',palette:'violet',description:'Build the practice you want to come back to.',pieces:['creative-desk','spark','affirmation-2','morning-pages','affirmation-4','star']},
   {title:'Next horizon',palette:'teal',description:'A board for brave, steady change.',pieces:['coastal-trip','affirmation-1','arrow','trail','affirmation-8','check']}
 ];
 function cardFromPiece(id) {
   const item=assets.get(id);
   return {kind:item.kind,value:item.label,asset:id};
 }
 function cardContent(card) {
   const item=assets.get(card.asset);
   if(card.kind==='photo'||(card.kind==='clip'&&item?.kind==='clip')||(card.kind==='photo-clip'&&item?.kind==='photo-clip')){
     const img=document.createElement('img');
     if(card.kind==='clip')img.src=clippingImage(item);
     else if(card.kind==='photo-clip'){img.loading='lazy';img.src=item.src;}
     else if(/^data:image\/jpeg;base64,/.test(card.value))img.src=card.value;
     img.alt=item?.label||'Vision board photo';
     return img;
   }
   const text=document.createElement('p');
   if(card.kind==='sticker'&&item?.kind==='sticker'){
     const icon=document.createElement('span');icon.className='vision-sticker-mark';
     icon.textContent=item.symbol;icon.setAttribute('aria-hidden','true');
     text.style.setProperty('--sticker',item.bg);
     text.append(icon,card.value);
   }else{text.textContent=card.value;}
   return text;
 }
 function pdfBoard(source){
   return {...source,cards:source.cards.map(card=>{
     const item=assets.get(card.asset);
     if(card.kind==='clip'&&item?.kind==='clip')return {kind:'photo',value:clippingImage(item)};
     if(card.kind==='photo-clip'&&item?.kind==='photo-clip')return {kind:'photo',value:item.src};
     if(card.kind==='sticker'&&item?.kind==='sticker')return {...card,stickerColor:item.bg};
     return card;
   })};
 }
 function renderLibrary(category){
   document.querySelectorAll('[data-vision-category]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.visionCategory===category)));
   byId('vision-library').dataset.category=category;
   byId('vision-library').replaceChildren(...library.filter(item=>item.kind===category).map(item=>{
     const button=document.createElement('button');
     button.className='vision-piece';button.type='button';
     if(item.kind==='affirmation')button.textContent=item.label;
     else{
       button.append(cardContent(cardFromPiece(item.id)));
       if(item.kind==='clip'||item.kind==='photo-clip'){const label=document.createElement('strong');label.textContent=item.label;button.append(label);}
     }
     button.setAttribute('aria-label','Add '+item.label+' to board');
     button.onclick=()=>addCard(board(),cardFromPiece(item.id));
     return button;
   }));
 }
 const memoryExamples=[
   {title:'A weekend by the water',palette:'teal',description:'Save the small details from a favorite trip.',pieces:['coastal-trip','heart','morning-pages','trail','affirmation-1','spark']},
   {title:'The day I made time for art',palette:'peach',description:'A page for a favorite creative afternoon.',pieces:['creative-desk','sunflowers','spark','ceramics','affirmation-9','bloom']}
 ];
 function renderExamples(){
   byId('vision-example-grid').replaceChildren(...(scrapbook()?memoryExamples:examples).map(example=>{
     const preview=document.createElement('article');
     preview.className='vision-sheet vision-example';preview.dataset.palette=example.palette;
     const heading=document.createElement('h4');heading.textContent=example.title;
     const note=document.createElement('p');note.textContent=example.description;
     const cards=document.createElement('div');cards.className='vision-example-cards';
     for(const id of example.pieces){
       const card=cardFromPiece(id),tile=document.createElement('div');
       tile.className='vision-tile';tile.dataset.kind=card.kind;tile.append(cardContent(card));cards.append(tile);
     }
     const button=document.createElement('button');button.type='button';button.className='primary';button.textContent='Remix this '+noun();
     button.onclick=()=>{
       remember();
       boards.push({title:example.title+' · My remix',palette:example.palette,cards:example.pieces.map(cardFromPiece)});
       current=boards.length-1;render();save();title.focus();
     };
     preview.append(heading,note,cards,button);return preview;
   }));
 }

 function save() {
   try {
     localStorage.setItem(key(), JSON.stringify(boards));
     status.textContent = 'Saved on this device.';
     return true;
   } catch {
     status.textContent = 'Browser storage is full or unavailable. Print this board to keep a copy.';
   }
 }

 function updateHeading() {
   const name = board().title.trim() || 'Untitled '+noun();
   byId('vision-sheet-title').textContent = name;
   picker.options[current].textContent = name;
 }

 function render() {
   picker.replaceChildren(...boards.map((item, index) => new Option(item.title, index)));
   picker.value = current;
   title.value = board().title;
   palette.value = board().palette;
   sheet.dataset.palette = palette.value;
   updateHeading();
   memoryDate.value=board().date||'';
   renderDate();
   const cards = board().cards;
   byId('vision-empty').hidden = cards.length > 0;
   byId('vision-print').disabled = !cards.length;
   byId('vision-download').disabled = !cards.length;
   byId('vision-cards').replaceChildren(...cards.map((card, index) => {
     const tile = document.createElement('div');
     tile.className = 'vision-tile';
     tile.dataset.kind=card.kind;
     const content=cardContent(card);
     tile.draggable=true;
     tile.ondragstart=event=>{dragged={board:board(),index};event.dataTransfer.setData('text/plain','vision-card');};
     tile.ondragend=()=>{dragged=null;};
     tile.ondragover=event=>{if(dragged?.board===board())event.preventDefault();};
     tile.ondrop=event=>{
       if(dragged?.board!==board())return;
       event.preventDefault();
       const from=dragged.index;dragged=null;
       if(from===index)return;
       remember();
       const [piece]=cards.splice(from,1);
       cards.splice(index,0,piece);render();save();
     };
     const actions = document.createElement('div');
     actions.className = 'vision-card-actions';
     for (const [label, offset] of [['Earlier', -1], ['Later', 1], ['Remove', 0]]) {
       const button = document.createElement('button');
       button.type = 'button';
       button.textContent = label;
       button.setAttribute('aria-label', label === 'Remove' ? `Remove card ${index + 1}` : `Move card ${index + 1} ${label.toLowerCase()}`);
       const target = index + offset;
       button.disabled = target < 0 || target >= cards.length;
       button.onclick = () => {
         remember();
         const [removed] = cards.splice(index, 1);
         if (offset) cards.splice(target, 0, removed);
         render();
         save();
         const tiles = byId('vision-cards').children;
         const next = tiles[Math.min(target, tiles.length - 1)];
         (next?.querySelector('button:not(:disabled)') || byId('vision-note')).focus();
       };
       actions.append(button);
     }
     tile.append(content, actions);
     return tile;
   }));
 }

 function addCard(target, card) {
   if (!boards.includes(target)) return;
   if (target.cards.length >= 9) {
     status.textContent = 'This '+noun()+' is full. Remove a piece or start a new '+noun()+'.';
     return;
   }
   remember();
   target.cards.push(card);
   if (target === board()) render();
   save();
 }

 picker.onchange = () => {
   current = Number(picker.value);
   render();
 };
 byId('vision-new').onclick = () => {
   remember();
   boards.push(makeBoard());
   current = boards.length - 1;
   render();
   save();
   title.focus();
 };
 byId('vision-duplicate').onclick=()=>{
   remember();
   const source=board();
   const name=source.title.trim()||'Untitled '+noun();
   boards.push({...source,title:name.slice(0,73)+' (copy)',cards:[...source.cards]});
   current=boards.length-1;
   render();
   if(save())status.textContent=(scrapbook()?'Page':'Board')+' duplicated · Saved on this device.';
   title.focus();
 };
 title.onblur = () => {titleEdit=undefined;};
 title.oninput = () => {
   if(board().title===title.value)return;
   if(titleEdit!==board()){remember();titleEdit=board();}
   board().title = title.value;
   updateHeading();
   save();
 };
 palette.onchange = () => {
   remember();
   sheet.dataset.palette = board().palette = palette.value;
   save();
 };
 byId('vision-note-form').onsubmit = event => {
   event.preventDefault();
   const input = byId('vision-note');
   const value = input.value.trim();
   if (!value) return;
   const count = board().cards.length;
   addCard(board(), {kind: 'note', value});
   if (board().cards.length > count) input.value = '';
 };
 photos.onchange = async () => {
   const file = photos.files[0];
   photos.value = '';
   if (!file) return;
   const target = board(), targetMode=mode;
   const url = URL.createObjectURL(file);
   try {
     const image = new Image();
     image.src = url;
     await image.decode();
     const scale = Math.min(1, 720 / Math.max(image.naturalWidth, image.naturalHeight));
     const canvas = document.createElement('canvas');
     canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
     canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
     const ctx = canvas.getContext('2d');
     ctx.fillStyle = 'white';
     ctx.fillRect(0, 0, canvas.width, canvas.height);
     ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
     if(targetMode!==mode){status.textContent='Switch back to the original page to add that photo.';return;}
     addCard(target, {kind: 'photo', value: canvas.toDataURL('image/jpeg', .79)});
   } catch {
     status.textContent = 'This photo could not be opened. Try a JPEG or PNG.';
   } finally {
     URL.revokeObjectURL(url);
   }
 };
 byId('vision-delete').onclick = () => {
   if (!window.confirm('Delete this '+noun()+' and its pieces?')) return;
   remember();
   boards.splice(current, 1);
   if (!boards.length) boards.push(makeBoard());
   current = Math.min(current, boards.length - 1);
   render();
   save();
 };
 byId('vision-print').onclick = () => window.print();
 byId('vision-download').onclick = async () => {
   const button = byId('vision-download');
   button.disabled = true;
   try {
     await downloadVisionPdf(pdfBoard(board()));
     status.textContent = 'Your PDF is ready.';
   } catch {
     status.textContent = 'The PDF could not include a photo. Refresh the page or use Print to save the displayed page.';
   } finally {
     button.disabled = !board().cards.length;
   }
 };
 document.querySelectorAll('[data-vision-category]').forEach(button=>button.onclick=()=>renderLibrary(button.dataset.visionCategory));
 function renderDate(){
   const display=byId('vision-sheet-date'),date=board().date;
   const value=date&&/^\d{4}-\d{2}-\d{2}$/.test(date)?new Date(date+'T12:00:00'):null;
   display.hidden=!scrapbook()||!value||Number.isNaN(value.getTime());
   display.textContent=display.hidden?'':new Intl.DateTimeFormat(undefined,{dateStyle:'long'}).format(value);
 }
 memoryDate.onchange=()=>{remember();board().date=memoryDate.value;renderDate();save();};
 function renderMode(){
   byId('vision-heading').textContent=scrapbook()?'Scrapbook':'Vision Boards';
   byId('vision-intro-copy').textContent=scrapbook()?'Save photos, keepsakes, and little stories on pages of your own.':'Collect what inspires you. Clip it, collage it, and make it yours.';
   byId('vision-new').textContent='New '+noun();
   byId('vision-delete').textContent='Delete this '+noun();
   byId('vision-duplicate').textContent='Duplicate '+noun();
   byId('vision-picker-label').textContent='Saved '+noun()+'s';
   byId('scrapbook-date-label').hidden=!scrapbook();
   byId('vision-note-label').textContent=scrapbook()?'Caption or memory':'Goal, quote, or affirmation';
   byId('vision-examples-title').textContent=scrapbook()?'Finished scrapbook pages to remix':'Finished boards to remix';
   byId('vision-empty').textContent=scrapbook()?'Start with a photo, a clipping, or a few words about the moment.':'Pick your first clipping, add a personal photo, or write something you want to see every day.';
   status.textContent='';
   renderLibrary('photo-clip');renderExamples();render();updateHistoryButtons();
 }
 byId('vision-credits-list').replaceChildren(...photoPieces.map(item=>{
   const entry=document.createElement('li'),link=document.createElement('a');
   link.href=item.credit;link.target='_blank';link.rel='noopener noreferrer';
   link.textContent=item.label+' · Pexels';
   entry.append(link);return entry;
 }));
 panel.addEventListener('collagemodechange',()=>{
   const next=panel.dataset.collageMode==='scrapbook'?'scrapbook':'vision';
   if(next===mode)return;
   sessions.set(mode,{boards,current,history});
   mode=next;dragged=null;titleEdit=undefined;loadBoards();renderMode();
 });
 renderMode();
})();
