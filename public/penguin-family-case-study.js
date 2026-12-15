(()=>{const root=document.querySelector('.pf-case');if(!root)return;
const sets=[
{label:'POST 01',slides:[1,2,3,4,5,6].map(n=>'/graphic-design/penguin-family/03-social-media-posts/Post-01/'+n+'.png')},
{label:'POST 02',slides:[1,2,3,4,5].map(n=>'/graphic-design/penguin-family/03-social-media-posts/Post-02/'+n+'.png')},
{label:'POST 03',slides:[1,2,3,4].map(n=>'/graphic-design/penguin-family/03-social-media-posts/Post-03/'+n+'.png')},
{label:'POST 04',slides:[1,2].map(n=>'/graphic-design/penguin-family/03-social-media-posts/Post-04/'+n+'.png')},
{label:'POST 05',slides:['01'].map(n=>'/graphic-design/penguin-family/03-social-media-posts/Post-05/'+n+'.png')}
];
let post=0,slide=0;const image=document.getElementById('pfPostImage'),imageIndex=document.getElementById('pfImageIndex'),postCount=document.getElementById('pfPostCount'),slideCount=document.getElementById('pfSlideCount'),phoneSlide=document.getElementById('pfPhoneSlide'),dots=document.getElementById('pfInstaDots'),pickers=[...document.querySelectorAll('[data-post]')];
const render=()=>{const set=sets[post],total=set.slides.length;image.src=set.slides[slide];image.alt='Penguin Family social media post, slide '+(slide+1)+' of '+total;imageIndex.textContent=(slide+1)+'/'+total;postCount.textContent=set.label+' / '+String(total).padStart(2,'0');slideCount.textContent=String(slide+1).padStart(2,'0')+' — '+String(total).padStart(2,'0');phoneSlide.textContent=String(slide+1).padStart(2,'0')+' / '+String(total).padStart(2,'0');pickers.forEach((b,i)=>{b.classList.toggle('is-active',i===post);b.setAttribute('aria-pressed',String(i===post))});dots.innerHTML='';set.slides.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.className=i===slide?'is-active':'';b.setAttribute('aria-label','Go to slide '+(i+1));b.addEventListener('click',()=>{slide=i;render()});dots.appendChild(b)})};
pickers.forEach(b=>b.addEventListener('click',()=>{post=Number(b.dataset.post);slide=0;render()}));
document.getElementById('pfPrev').addEventListener('click',()=>{slide=(slide-1+sets[post].slides.length)%sets[post].slides.length;render()});
document.getElementById('pfNext').addEventListener('click',()=>{slide=(slide+1)%sets[post].slides.length;render()});
document.querySelectorAll('.pf-swatch').forEach(b=>b.addEventListener('click',async()=>{const c=b.dataset.color;try{await navigator.clipboard.writeText(c);const small=b.querySelector('small');const old=small.textContent;small.textContent='COPIED ✓';setTimeout(()=>small.textContent=old,1300)}catch(e){const small=b.querySelector('small');small.textContent=c}}));
document.addEventListener('keydown',e=>{if(!document.querySelector('.pf-social:hover'))return;if(e.key==='ArrowRight'){document.getElementById('pfNext').click()}if(e.key==='ArrowLeft'){document.getElementById('pfPrev').click()}});
render();
})();