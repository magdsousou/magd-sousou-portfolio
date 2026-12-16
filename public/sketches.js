const sketches=Array.from({length:16},(_,i)=>({id:i+1,src:'/fine-arts/studies-in-the-origin-of-memory/'+String(i+1).padStart(2,'0')+'.png'}));
const statement={
 ar:[
 'وُلدت هذه المجموعة في فترة زمنية قصيرة ومكثفة، وكأنها كانت مساحة سريعة لتفريغ ما يعتمل في الداخل ومحاولة فهمه بصرياً قبل أن يهدأ أو يبتعد. من خلال هذه الدراسات، حاولت أن أنقل تجربة إنسانية صادقة، تتجاوز الشكل نفسه لتصل إلى ما هو أبعد؛ إلى الكائن الذي يواجه الثقل والعزلة، ويحمل توقه نحو الصعود والاتساع وسط حركة متغيرة باستمرار. كل دراسة في هذه المجموعة كانت محاولة لاستكشاف هذه الحالات العميقة، سواء كانت لحظات انحناء وثقل، أو توقاً وتطلعاً، أو محاولة لإيجاد توازن وهدوء في قلب العاصفة.',
 'كانت هذه الدراسات محاولة لاستخدام الفن كوسيلة لفهم الذات وفهم حركة الوجود بشكل أعمق. كانت محاولة لتذكيرنا بأن الصراع والبحث المستمر هما جزء أصيل من قدرتنا على التحول والنمو، وأن ما يبدو في البداية شظايا أو توتراً يمكن أن يتحول على الورق إلى وعي جديد، وإلى مساحة أرحب للحياة والمعنى.'
 ],
 en:[
 'This collection emerged over a brief and intense period, as though it were a space for quickly releasing what was stirring within and trying to understand it visually before it could settle or drift away. Through these studies, I sought to convey an honest human experience that moves beyond form itself toward something deeper: the being who confronts heaviness and isolation, while carrying a longing to rise and expand amid a constantly shifting movement. Each study was an attempt to explore these profound states—moments of bending and weight, of yearning and aspiration, or of seeking balance and stillness at the heart of the storm.',
 'These studies were an attempt to use art as a means of understanding the self and the movement of existence more deeply. They were also a reminder that struggle and continuous searching are essential to our capacity for transformation and growth; that what first appears as fragments or tension can become, on paper, a new awareness and a wider space for life and meaning.'
 ]
};
let active=0;
const grid=document.getElementById('sketchGrid');
const lightbox=document.getElementById('sketchLightbox');
const image=document.getElementById('lightboxImage');
const caption=document.getElementById('lightboxCaption');
const language=()=>document.documentElement.lang==='ar'?'ar':'en';
function renderStatement(){
 const lang=language();
 const target=document.getElementById('sketchStatement');
 if(target)target.innerHTML=statement[lang].map(p=>'<p>'+p+'</p>').join('');
}
function renderGrid(){
 const lang=language();
 if(!grid)return;
 grid.innerHTML=sketches.map((s,i)=>{
  const number=String(i+1).padStart(2,'0');
  const label=lang==='ar'?'دراسة فنية ':'Visual study ';
  return '<a class="sketch-tile" data-index="'+i+'" href="/artwork.html?collection=sketches&id='+number+'" aria-label="'+(lang==='ar'?'عرض تفاصيل الدراسة ':'View study details ')+(i+1)+'"><span class="sketch-image"><img src="'+s.src+'" alt="'+label+(i+1)+'" loading="lazy"><i aria-hidden="true">↗</i></span><span class="sketch-caption"><span>'+number+'</span><span>'+(lang==='ar'?'دراسة':'STUDY')+'</span></span></a>';
 }).join('');
 const count=document.getElementById('sketchCount');
 if(count)count.textContent=String(sketches.length);
}
function openImage(i){
 active=(i+sketches.length)%sketches.length;
 const lang=language();
 image.src=sketches[active].src;
 image.alt=(lang==='ar'?'دراسة فنية ':'Visual study ')+(active+1);
 caption.textContent=String(active+1).padStart(2,'0')+' / '+String(sketches.length).padStart(2,'0');
 lightbox.classList.add('is-open');
 lightbox.setAttribute('aria-hidden','false');
 document.body.style.overflow='hidden';
}
function closeImage(){
 lightbox.classList.remove('is-open');
 lightbox.setAttribute('aria-hidden','true');
 document.body.style.overflow='';
}
if(grid&&lightbox&&image&&caption){
 renderStatement();
 renderGrid();
 grid.addEventListener('click',e=>{
  const tile=e.target.closest('.sketch-tile');
  if(!tile)return;
  e.preventDefault();
  openImage(Number(tile.dataset.index)||0);
 });
 document.getElementById('sketchClose')?.addEventListener('click',closeImage);
 document.getElementById('sketchPrev')?.addEventListener('click',()=>openImage(active-1));
 document.getElementById('sketchNext')?.addEventListener('click',()=>openImage(active+1));
 lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeImage()});
 document.addEventListener('keydown',e=>{
  if(!lightbox.classList.contains('is-open'))return;
  if(e.key==='Escape')closeImage();
  if(e.key==='ArrowLeft')openImage(active+1);
  if(e.key==='ArrowRight')openImage(active-1);
 });
 let touchStartX=0;
 lightbox.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].clientX},{passive:true});
 lightbox.addEventListener('touchend',e=>{
  const delta=e.changedTouches[0].clientX-touchStartX;
  if(Math.abs(delta)>55)openImage(active+(delta<0?1:-1));
 },{passive:true});
 const langButton=document.getElementById('lang');
 if(langButton)langButton.addEventListener('click',()=>queueMicrotask(()=>{renderStatement();renderGrid()}));
}
