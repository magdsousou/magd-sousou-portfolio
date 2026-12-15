(()=>{const $=s=>document.querySelector(s),header=$('#header'),dropdown=$('#portfolioDropdown'),portfolioButton=$('#portfolioButton'),menu=$('#menu'),mobile=$('#mobileNav'),theme=$('#themeToggle'),lang=$('#lang');
const onScroll=()=>header.classList.toggle('scrolled',window.scrollY>35);window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
portfolioButton.addEventListener('click',e=>{e.stopPropagation();const open=dropdown.classList.toggle('open');portfolioButton.setAttribute('aria-expanded',String(open))});document.addEventListener('click',e=>{if(!dropdown.contains(e.target)){dropdown.classList.remove('open');portfolioButton.setAttribute('aria-expanded','false')}});
menu.addEventListener('click',()=>mobile.classList.toggle('open'));mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));
const savedTheme=localStorage.getItem('magd-preview-theme');if(savedTheme==='dark')document.body.classList.add('dark');theme.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('magd-preview-theme',document.body.classList.contains('dark')?'dark':'light');theme.setAttribute('aria-label',document.body.classList.contains('dark')?'Switch to day mode':'Switch to night mode')});
// Rotate each discipline card through images from its own portfolio section.
const workSlides=[
  {selector:'.work-card.tall img',images:[
    '/fine-arts/solo-exhibition-1/٢٠٢٤_٠٦_١٤_١٠_٥١_IMG_4199.JPEG',
    '/fine-arts/solo-exhibition-1/٢٠٢٤_٠٦_١٤_١٠_٤٨_IMG_4188.JPEG',
    '/fine-arts/solo-exhibition-1/٢٠٢٤_٠٦_١٤_١٠_٥٠_IMG_4195.JPEG',
    '/fine-arts/studies-in-the-origin-of-memory/01.png',
    '/fine-arts/studies-in-the-origin-of-memory/06.png',
    '/fine-arts/studies-in-the-origin-of-memory/12.png'
  ]},
  {selector:'.work-card:not(.tall):not(.wide) img[href]',images:[]},
  {selector:'.work-card[href="/photography.html"] img',images:[
    '/photography/ig_magd_suso_photography_C8RV3HlMLLu_001_image.jpg',
    '/photography/ig_magd_suso_photography_C8XKi-DMJIQ_001_image.jpg',
    '/photography/ig_magd_suso_photography_C8byWoEMn47_001_image.jpg',
    '/photography/ig_magd_suso_photography_DAbY5trMr82_001_image.jpg',
    '/photography/wadi-alnassara/٢٠٢٦_٠٤_٣٠_٢١_٤٣_IMG_3969.JPG',
    '/photography/yara/01.jpg'
  ]},
  {selector:'.work-card[href="/graphic-design.html"] img',images:[
    '/graphic-design/penguin-family/01-logo/Logo_full_color.png',
    '/graphic-design/penguin-family/03-social-media-posts/Post-01/1.png',
    '/graphic-design/penguin-family/03-social-media-posts/Post-02/1.png',
    '/graphic-design/penguin-family/03-social-media-posts/Post-03/1.png',
    '/graphic-design/penguin-family/03-social-media-posts/Post-04/1.png',
    '/graphic-design/penguin-family/03-social-media-posts/Post-05/01.png'
  ]},
  {selector:'.work-card.wide img',images:[
    '/content/carousels/1/01.jpg',
    '/content/carousels/2/01.jpg',
    '/content/carousels/3/01.jpg',
    '/content/carousels/4/01.jpg',
    '/content/carousels/5/01.jpg',
    '/content/carousels/6/01.jpg',
    '/content/carousels/7/01.jpg'
  ]}
];
workSlides.forEach(group=>{
  const img=$(group.selector);
  if(!img||group.images.length<2)return;
  let index=0;
  window.setInterval(()=>{
    index=(index+1)%group.images.length;
    img.classList.add('is-changing');
    window.setTimeout(()=>{img.src=group.images[index];img.classList.remove('is-changing')},350);
  },4600);
});
const dict={
preview:['EXPERIMENTAL VERSION','نسخة تجريبية'],notmain:['SEPARATE FROM THE MAIN WEBSITE','منفصلة عن الموقع الأساسي'],portfolio:['PORTFOLIO','البورتفوليو'],fine:['Fine Arts','الفنون التشكيلية'],photo:['Photography','التصوير الفوتوغرافي'],design:['Graphic Design','التصميم الغرافيكي'],content:['Content Creation','صناعة المحتوى'],aboutNav:['ABOUT','من أنا'],projectsNav:['PROJECTS','المشاريع'],contactNav:['CONTACT','تواصل'],
kicker:['VISUAL ARTIST · PHOTOGRAPHER · DESIGNER','فنان تشكيلي · مصور فوتوغرافي · مصمم غرافيك'],firstName:['MAGD','مجد'],lastName:['SOUSOU.','سوسو.'],role:['Visual Designer & Content Creator','مصمم بصري وصانع محتوى'],heroDesc:['I move between visual art, photography, design, and creative initiatives — building thoughtful visual languages for stories, people, and places.','أتنقل بين الفنون البصرية والتصوير والتصميم والمبادرات الإبداعية، وأعمل على بناء لغات بصرية مدروسة للحكايات والأشخاص والأماكن.'],explore:['EXPLORE SELECTED WORK','استكشف أعمالاً مختارة'],location:['DAMASCUS, SYRIA','دمشق، سوريا'],heroFoot:['ARTISTIC EXPRESSION & MEANINGFUL COMMUNICATION','تعبير فني وتواصل هادف'],scroll:['SCROLL TO EXPLORE','مرّر لاكتشاف المزيد'],
introLabel:['01 / INTRODUCTION','01 / مقدمة'],introTitle:['A multidisciplinary<br>creative <i>practice.</i>','ممارسة إبداعية<br><i>متعددة التخصصات.</i>'],introText:['A multidisciplinary creative practice connecting visual expression with clear, purposeful communication.','ممارسة إبداعية متعددة التخصصات تربط التعبير البصري بالتواصل الواضح والهادف.'],introExtra:['Different tools, one curiosity: how images shape the way we understand the world.','أدوات مختلفة وفضول واحد: كيف تشكّل الصور طريقتنا في فهم العالم.'],
workLabel:['02 / SELECTED DISCIPLINES','02 / مجالات مختارة'],workTitle:['Ways of <i>seeing.</i>','طرائق <i>للرؤية.</i>'],workNote:['Different tools, one curiosity: how images shape the way we understand the world.','أدوات مختلفة وفضول واحد: كيف تشكّل الصور طريقتنا في فهم العالم.'],fineLabel:['01 — FINE ARTS','01 — الفنون التشكيلية'],fineDesc:['Explorations of sensory<br>and psychological<br>contradictions.','استكشاف التناقضات<br>الحسية والنفسية.'],photoLabel:['02 — PHOTOGRAPHY','02 — التصوير الفوتوغرافي'],photoDesc:['Observing light,<br>atmosphere, and the<br>poetry of everyday scenes.','مراقبة الضوء والأجواء<br>وشاعرية المشاهد اليومية.'],designLabel:['03 — GRAPHIC DESIGN & BRANDING','03 — التصميم الغرافيكي والهوية البصرية'],designDesc:['Visual identities and<br>design systems with a<br>distinct point of view.','هويات بصرية وأنظمة تصميم<br>برؤية مميزة.'],contentLabel:['04 — CONTENT CREATION','04 — صناعة المحتوى'],contentDesc:['Visual storytelling shaped around<br>voice, rhythm, and connection.','سرد بصري يتشكل حول<br>الصوت والإيقاع والتواصل.'],exploreMore:['EXPLORE ↗','استكشف ↗'],exploreMore2:['EXPLORE ↗','استكشف ↗'],exploreMore3:['EXPLORE ↗','استكشف ↗'],exploreMore4:['EXPLORE ↗','استكشف ↗'],workDisclaimer:['Selected work images from other disciplines will be added as the portfolio is curated.','ستضاف مختارات الأعمال من المجالات الأخرى مع تنظيم البورتفوليو.'],
statement:['“I am interested in the details that shape how we see and experience the world — and in the space between what is visible and what is felt.”','«أهتم بالتفاصيل التي تشكّل رؤيتنا للعالم وتجربتنا له، وبالمسافة بين ما هو مرئي وما نشعر به.»'],statementSign:['M. SOUSOU / ARTIST STATEMENT','م. سوسو / بيان فني'],
aboutLabel:['03 / ABOUT','03 / من أنا'],aboutTitle:['A little<br><i>context.</i>','بعض<br><i>التفاصيل.</i>'],aboutSide:['DAMASCUS, SYRIA<br>WORKING ACROSS DISCIPLINES','دمشق، سوريا<br>أعمل عبر تخصصات متعددة'],aboutCaption:['ABOUT ME<br>AND MY APPROACH','عني<br>وعن منهجي'],aboutText:['I’m Magd Sousou, a Syrian visual artist, photographer, visual designer, and creative project founder. My work moves across different visual disciplines, exploring the relationship between images, ideas, and human experiences. With a background in fine arts and professional experience in photography, graphic design, and content creation, I approach each project as an opportunity to communicate ideas through a thoughtful visual language. Alongside my creative practice, I founded Penguin Family, an art-focused creative community where I lead a team, develop initiatives, and oversee creative projects that bring people together through art and collaboration. I’m interested in the details that shape how we see and experience the world, and in creating work that balances artistic expression with clarity, purpose, and meaningful communication.','أنا مجد سوسو، فنان تشكيلي ومصور فوتوغرافي ومصمم بصري ومؤسس مشاريع إبداعية سوري. يمتد عملي عبر تخصصات بصرية مختلفة، مستكشفاً العلاقة بين الصور والأفكار والتجارب الإنسانية. انطلاقاً من خلفيتي في الفنون الجميلة وخبرتي المهنية في التصوير والتصميم الغرافيكي وصناعة المحتوى، أتعامل مع كل مشروع بوصفه فرصة للتواصل عبر لغة بصرية مدروسة. وإلى جانب ممارستي الإبداعية، أسست Penguin Family، وهو مجتمع إبداعي يهتم بالفن، أقود فيه فريقاً وأطور مبادرات وأشرف على مشاريع تجمع الناس من خلال الفن والتعاون. أهتم بالتفاصيل التي تشكّل رؤيتنا للعالم وتجربتنا له، وبإنجاز أعمال توازن بين التعبير الفني والوضوح والهدف والتواصل ذي المعنى.'],approach:['I see visual creation as a process of exploration. Whether working on an artwork, a photograph, a visual identity, or a creative initiative, I aim to build a distinct direction that connects concept, aesthetics, and communication.','أرى الإبداع البصري عملية استكشاف. سواء أعمل على عمل فني أو صورة فوتوغرافية أو هوية بصرية أو مبادرة إبداعية، أسعى إلى بناء توجه مميز يربط الفكرة بالجماليات والتواصل.'],educationLabel:['EDUCATION','التعليم'],education:['BA Fine Arts, Painting — Damascus University, 2023<br>Diploma in Educational Qualification — Syrian Virtual University<br>MA studies, Strategies of Institutions & NGOs — Damascus University','إجازة في الفنون الجميلة، قسم الرسم والتصوير — جامعة دمشق، 2023<br>دبلوم التأهيل التربوي — الجامعة الافتراضية السورية<br>دراسات ماجستير استراتيجيات المؤسسات والمنظمات غير الحكومية — جامعة دمشق'],experienceLabel:['SELECTED EXPERIENCE','خبرات مختارة'],experience:['Founder & Team Director — Penguin Family<br>Art Education Teacher — Mashael Al-Sham Private School<br>Visual Arts Instructor — Shaghaf Art Studio<br>Arts Instructor — Dar Siraj for Culture','مؤسس ومدير الفريق — Penguin Family<br>مدرس تربية فنية — مدرسة مشاعل الشام الخاصة<br>مدرب فنون بصرية — مرسم شغف<br>مدرب فنون — دار سراج للثقافة'],
projectsLabel:['04 / BEYOND THE FRAME','04 / ما وراء الصورة'],projectsTitle:['Creative <i>projects.</i>','مشاريع <i>إبداعية.</i>'],projectsNote:['Building spaces where art becomes an experience shared with others.','بناء مساحات يصبح فيها الفن تجربة نتشاركها مع الآخرين.'],projectTag:['FOUNDED 2026 · COMMUNITY & CULTURE','تأسس عام 2026 · مجتمع وثقافة'],projectDesc:['An art-focused creative community bringing people together through workshops, events, and collaborative initiatives. Founded and directed by Magd Sousou.','مجتمع إبداعي يهتم بالفن ويجمع الناس من خلال ورش العمل والفعاليات والمبادرات التعاونية. أسسه ويديره مجد سوسو.'],visit:['Visit website ↗','زيارة الموقع ↗'],volunteers:['VOLUNTEERS','متطوعاً'],events:['EVENTS & WORKSHOPS','فعالية وورشة عمل'],
contactLabel:['05 / GET IN TOUCH','05 / تواصل'],contactTitle:['Have an idea?<br><i>Let’s talk.</i>','لديك فكرة؟<br><i>لنتحدث.</i>'],contactText:['For creative collaborations, visual projects, and thoughtful conversations.','للتعاونات الإبداعية والمشاريع البصرية والحوارات الملهمة.'],backTop:['BACK TO TOP ↑','العودة للأعلى ↑'],mainSite:['MAIN WEBSITE ↗','الموقع الأساسي ↗']};
let ar=localStorage.getItem('magd-home-language')==='ar';const apply=()=>{document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(dict[key])el.innerHTML=dict[key][ar?1:0]});document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';document.body.classList.toggle('arabic',ar);lang.textContent=ar?'EN ↗':'عربي ↗';};lang.addEventListener('click',()=>{ar=!ar;localStorage.setItem('magd-home-language',ar?'ar':'en');apply()});apply();})();