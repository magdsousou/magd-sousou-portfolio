import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const canvas=document.querySelector('#scene');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer,scene,camera,core,wire,particles,frame=0;
try{
 renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
 scene=new THREE.Scene();
 camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(0,0,8);
 scene.add(new THREE.AmbientLight(0xffffff,1.5));
 const key=new THREE.PointLight(0xd9ee69,35,20);key.position.set(3,3,4);scene.add(key);
 const fill=new THREE.PointLight(0x92baf0,28,20);fill.position.set(-4,-2,2);scene.add(fill);
 const group=new THREE.Group();scene.add(group);
 const geo=new THREE.IcosahedronGeometry(1.42,5);
 const mat=new THREE.MeshPhysicalMaterial({color:0x9eb9a3,metalness:.42,roughness:.22,clearcoat:1,clearcoatRoughness:.12,flatShading:false});
 core=new THREE.Mesh(geo,mat);group.add(core);
 wire=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.48,2)),new THREE.LineBasicMaterial({color:0xd9ee69,transparent:true,opacity:.24}));group.add(wire);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05,.009,8,180),new THREE.MeshBasicMaterial({color:0x92baf0,transparent:true,opacity:.8}));ring.rotation.set(1.05,.3,.2);group.add(ring);
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(1.85,.006,8,180),new THREE.MeshBasicMaterial({color:0xd9ee69,transparent:true,opacity:.55}));ring2.rotation.set(.3,1.1,.8);group.add(ring2);
 const count=900,positions=new Float32Array(count*3);for(let i=0;i<count;i++){const r=2.2+Math.random()*2.6,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);positions[i*3]=r*Math.sin(b)*Math.cos(a);positions[i*3+1]=r*Math.sin(b)*Math.sin(a);positions[i*3+2]=r*Math.cos(b)}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(positions,3));particles=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd9e8d3,size:.014,transparent:true,opacity:.62}));scene.add(particles);
 const resize=()=>{const box=canvas.getBoundingClientRect();renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height;camera.updateProjectionMatrix()};new ResizeObserver(resize).observe(canvas);resize();
 let tx=0,ty=0;window.addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*.55;ty=(e.clientY/innerHeight-.5)*.4},{passive:true});
 const animate=()=>{if(!reduced)frame+=.003;group.rotation.y+=(tx-group.rotation.y)*.025;group.rotation.x+=(-ty-group.rotation.x)*.025;core.rotation.y+=reduced?0:.0018;wire.rotation.y-=reduced?0:.0012;particles.rotation.y+=reduced?0:.00012;particles.rotation.x+=reduced?0:.00006;renderer.render(scene,camera);if(!reduced)requestAnimationFrame(animate)};animate();
}catch(e){canvas.style.display='none';document.querySelector('.scene-wrap').classList.add('scene-fallback')}
const langBtn=document.querySelector('#lang');let language=localStorage.getItem('portfolioLanguage')||'en';function setLang(v){language=v;document.documentElement.lang=v;document.documentElement.dir=v==='ar'?'rtl':'ltr';document.querySelectorAll('[data-en]').forEach(el=>{el.innerHTML=el.dataset[v]});langBtn.textContent=v==='en'?'عربي ↗':'English ↗';localStorage.setItem('portfolioLanguage',v)}langBtn.addEventListener('click',()=>setLang(language==='en'?'ar':'en'));setLang(language);
