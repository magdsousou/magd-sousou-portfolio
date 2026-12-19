(()=>{const items=[
{id:1,file:"ig_magd_suso_DUBeLecjDKW_001_video.mp4",likes:"127,320",comments:"817",saves:"30,539",shares:"102,824",views:"2,634,025"},
{id:2,file:"ig_magd_suso_DNYpkyIsLCR_001_video.mp4",likes:"51,775",comments:"889",saves:"5,325",shares:"23,561",views:"768,880"},
{id:3,file:"ig_magd_suso_C6t-trMs9Hw_001_video.mp4",likes:"77,549",comments:"1,160",saves:"12,620",shares:"171",views:"1,391,684"},
{id:4,file:"ig_magd_suso_DObf2a0CGiv_001_video.mp4",likes:"24,965",comments:"133",saves:"4,067",shares:"6,533",views:"630,554"},
{id:5,file:"ig_magd_suso_DOjUnZ3CPhi_001_video.mp4",likes:"16,615",comments:"215",saves:"3,683",shares:"10,934",views:"414,017"},
{id:6,file:"ig_magd_suso_DOEP7t5iC-4_001_video.mp4",likes:"21,353",comments:"147",saves:"3,462",shares:"27,068",views:"568,380"},
{id:7,file:"ig_magd_suso_DN3Y8MqUMbq_001_video.mp4",likes:"31,233",comments:"167",saves:"7,930",shares:"9,980",views:"547,524"}];
const root=document.getElementById("allReels");document.getElementById("reelCount").textContent=String(items.length).padStart(2,"0")+" WORKS";
root.innerHTML=items.map((x,i)=>'<a class="reel-card'+(i===0?' featured':'')+'" href="/reel.html?id='+x.id+'"><div class="reel-card-media"><video src="/content/reels/'+x.id+'/'+x.file+'" muted loop playsinline preload="metadata"></video><span class="reel-play">▶</span><span class="reel-open">OPEN REEL ↗</span></div><div class="reel-card-title"><span>REEL / '+String(x.id).padStart(2,"0")+'</span><strong>Personal visual storytelling</strong></div><div class="reel-card-stats"><span>♡ <b>'+x.likes+'</b></span><span>◯ <b>'+x.comments+'</b></span><span>▣ <b>'+x.saves+'</b></span><span>↗ <b>'+x.shares+'</b></span><span class="reel-views">◉ <b>'+x.views+'</b> views</span></div><span class="reel-instagram">VIEW REEL DETAILS ↗</span></a>').join("");
const videos=[...root.querySelectorAll("video")];if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.play().catch(()=>{});else e.target.pause()}),{rootMargin:"180px 0px",threshold:.15});videos.forEach(v=>io.observe(v))}else videos.slice(0,2).forEach(v=>v.play().catch(()=>{}));
})();