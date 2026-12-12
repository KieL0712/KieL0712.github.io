'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icons={left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 cap:'M1 9l11-5 11 5-11 5L1 9zm4 2v6q7 5 14 0v-6m4-2v7',
 cup:'M6 3h12v5q0 8-6 8T6 8V3zm12 2h4v2q0 5-5 5M6 5H2v2q0 5 5 5m5 4v5m-5 0h10',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',

 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 list:'M4 5h16M4 12h16M4 19h16',file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5',
 mail:'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3zm-2 2 9 7 9-7',
 menu:'M2 8h20M2 16h20',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 peaks:'M2 18 9 5l7 13H2zm11-6 3-5 6 11h-6',
 wave:'M2 8q5-5 10 0t10 0M2 14q5-5 10 0t10 0',
 signal:'M2 12h4l3-8 5 16 3-8h5',
 pause:'<path stroke-width="3.5" d="M8 5v14m8-14v14"/>',play:'<path fill="currentColor" d="M6 4l13 8-13 8z"/>',
 filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0z',
 chevron:'M6 9l6 6 6-6',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M5 19 19 5',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4q0-2-2-2H5Q2 2 2 5v8q0 2 2 2h1"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M3 8h4v13H3zm2-6a2.25 2.25 0 110 4.5A2.25 2.25 0 015 2zm5 6h3.7v1.8h.1a4 4 0 013.8-2.1C21 7.7 22 10 22 14v7h-4v-7c0-2-.4-3-2-3s-2.1 1.3-2.1 3v7H10z"/>',
 github:'M9 21v-3c-4 1-4-2-6-2m12 5v-3.4c0-1-.3-1.7-.8-2.1 3.4-.4 6.8-1.6 6.8-7A5.3 5.3 0 0 0 19.5 5c.1-.5.5-2-.2-3.5 0 0-1.3-.4-4.1 1.5a14 14 0 0 0-6.4 0C6 1.1 4.7 1.5 4.7 1.5 4 3 4.4 4.5 4.5 5A5.3 5.3 0 0 0 3 8.5c0 5.4 3.4 6.6 6.8 7-.5.4-.8 1.1-.8 2.1',
 check:'M4 12l5 5L20 6'
};
function icon(k){const d=icons[k];return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">'+(d.startsWith('<')?d:'<path d="'+d+'"/>')+'</svg>'}
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let lang=new URL(location.href).searchParams.get('lang')==='id'?'id':'en',filter='all',mode=0,paused=reduce.matches;
const L=(id,en)=>lang==='id'?id:en;
const label=(el,name)=>el.setAttribute('aria-label',name);
const base='./';
const path=p=>base+p.href+'?lang='+lang;
const tabs=all('[data-en]'), categories={all:['Semua bidang','All topics'],dashboard:['Dashboard','Dashboard'],web:['Aplikasi web','Web apps'],ramal:['Deret waktu','Time series'],teks:['Analisis teks','Text analysis'],wilayah:['Analisis wilayah','Spatial analysis'],ml:['Machine learning','Machine learning']};

const tones=['#ac6626','#596fbc','#797680','#176960','#913e38','#364f80','#75618e','#306790'];
const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const metric=p=>'<div class="metric"><strong>'+p.angka+'</strong>'+p.ket+'</div>';
const quick=()=>L('Lihat ringkasan','Quick view'),full=()=>L('Buka studi kasus','View case study');
const slideIndex=new Map();
function previewNav(p,i,inside=false){
 return `<div class="framebar"><span aria-live="polite" class="frame-caption"></span>
  <div class="frame-arrows"><button type="button" data-step="-1" data-index="${i}" aria-label="${L('Visual sebelumnya','Previous visual')} · ${p.judul}">${icon('left')}</button>
  <span class="frame-count"></span><button type="button" data-step="1" data-index="${i}" aria-label="${L('Visual berikutnya','Next visual')} · ${p.judul}">${icon('right')}</button></div></div>`
}
function activeFrame(i){
 const p=data[lang].projects[i],n=slideIndex.get(i)||0;
 return {p,n,f:p.frames[n]};
}
function paintFrame(i,animate=false){
 const {p,n,f}=activeFrame(i);
 const card=document.querySelector('[data-card="'+i+'"]');
 const nodes=[card];
 if(detailActive(i))nodes.push($('#inner'));
 nodes.filter(Boolean).forEach(node=>{
    const img=node.querySelector('img'),count=node.querySelector('.frame-count');
    img.alt=f.alt;img.src=f.img;
    if(animate&&!reduce.matches)img.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0px)'}],{duration:260});
    count.textContent=(n+1)+' / '+p.frames.length;
    node.querySelector('.frame-caption').textContent=f.label;
    if(node===card){
      card.querySelector('.metric').innerHTML='<strong>'+f.value+'</strong>'+f.note;
      card.querySelector('.cover').setAttribute('aria-label',quick()+' · '+p.judul+' · '+f.label)
    }else{
      node.querySelector('.metric').innerHTML='<strong>'+f.value+'</strong>'+f.note;
      node.querySelector('.frame-text').textContent=f.copy;
      node.querySelector('.frame-link').href=path(p)+f.hash;
      const file=node.querySelector('.frame-csv');
      file.hidden=!f.file;file.href=f.file||'';
    }
 })
}
function detailActive(i){
 return $('#detail').open&&$('#detail').dataset.index===String(i)
}
function changeFrame(i,step){
 const {p,n}=activeFrame(i);
 slideIndex.set(i,(n+step+p.frames.length)%p.frames.length);paintFrame(i,true)
}
function openFrame(i){
 const {p}=activeFrame(i);
 detail.dataset.index=String(i);
 $('#inner').innerHTML=`<div class="info">
 <h2 id="dialogtitle">${p.judul}</h2>
 ${previewNav(p,i,true)}
 <img alt="">
 <div class="metric"></div><p class="frame-text" aria-live="polite"></p>
 <div class="frame-links"><a class="btn primary frame-link">${full()}</a><a class="frame-csv textlink" download>${L('Unduh CSV','Download CSV')}</a></div></div>`;
 detail.showModal();paintFrame(i);detail.scrollTop=0
}
document.addEventListener('keydown',e=>{
 if(!$('#detail').open||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();changeFrame(+$('#detail').dataset.index,e.key==='ArrowRight'?1:-1)
});

function renderCards(){
 let n=0;
 $('#category').textContent=L(...categories[filter]);
 $('#cards').innerHTML=data[lang].projects.map((p,i)=>{
  if(filter!=='all'&&!p.f.includes(filter))return '';
  const href='href="'+path(p)+'"';
  return `<article data-card="${i}" class="card" style="--tone:${tones[i]};animation-delay:${(n++%2)*65}ms">
   <button class="cover" data-project="${i}" aria-label="${quick()} · ${p.judul}"><img loading="lazy" src="${p.img}" alt="${p.alt}"><span>${quick()}</span></button>
   ${previewNav(p,i)}
   <div><h3><a ${href}>${p.judul}</a></h3>${metric(p)}${tags(p)}
   <div class="cardfoot"><a class="textlink" ${href}>${full()}</a><button class="quick" data-project="${i}">${icon('plus')}${quick()}</button></div></div></article>`
 }).join('');
 all('[data-card]').forEach(card=>paintFrame(+card.dataset.card));
 $('#count').textContent=String(n).padStart(2,'0');
}
function jobs(){
 $('#jobs').innerHTML=data[lang].jobs.map((j,i)=>`<article class="internship"><div class="job-heading">
 <div><h3 class="org">${j.org}</h3><span class="role">${j.peran}</span></div><span class="period">${j.periode}</span></div>
 <div class="jobbody"><div>${j.poin.map(s=>'<p>'+s+'</p>').join('')}</div><div class="shots">
 ${j.photos.map((f,x)=>`<button data-image="${i*2+x}"><img loading="lazy" alt="${f.caption}" src="${f.src}"></button>`).join('')}</div></div></article>`).join('')
}
function motionLabel(){
 label($('#motion'),paused?L('Putar animasi','Play motion'):L('Jeda animasi','Pause motion'));
 $('#motion').innerHTML=icon(paused?'play':'pause');
}
function render(){
 document.documentElement.lang=lang;
 document.title='Wisam Ahmada Tuqo Wahdana • '+L('Sains Data','Data Science');
 tabs.forEach(el=>el.textContent=el.dataset[lang]);
 ['id','en'].forEach(k=>$('#'+k).setAttribute('aria-pressed',lang===k));
 $('#filter').innerHTML=Object.entries(categories).map(([k,v])=>'<option value="'+k+'">'+L(...v)+'</option>').join('');
 $('#filter').value=filter;
 label($('#filter'),L('Filter proyek','Filter projects'));label($('#grid'),L('Galeri','Gallery'));label($('#list'),L('Daftar','List'));
 label($('#copy'),L('Salin email','Copy email'));label($('#prev'),L('Sebelumnya','Previous'));label($('#next'),L('Berikutnya','Next'));
 all('.close').forEach(el=>label(el,L('Tutup','Close')));
 label($('.controls'),L('Pola animasi','Motion patterns'));
 all('.mode').forEach((el,i)=>label(el,L(['Lanskap','Gelombang','Sinyal'][i],['Terrain','Wave','Signal'][i])));
 motionLabel();renderCards();jobs();
}
render();
['id','en'].forEach(k=>$('#'+k).onclick=()=>{
 if(k===lang)return;
 const anchor=all('nav a').find(a=>a.classList.contains('current'));
 lang=k;const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
 render();if(anchor&&anchor.hash!=='#atas')$(anchor.hash).scrollIntoView({behavior:'instant'});
});
$('#filter').onchange=e=>{filter=e.target.value;renderCards()};
['grid','list'].forEach(k=>$('#'+k).onclick=()=>{
 $('#cards').classList.toggle('rows',k==='list');
 ['grid','list'].forEach(v=>$('#'+v).setAttribute('aria-pressed',k===v));
});
const detail=$('#detail'),gallery=$('#gallery');
let current=0;
function showPhoto(n){
 const photos=data[lang].jobs.flatMap(j=>j.photos);
 current=(n+photos.length)%photos.length;const p=photos[current];
 $('#photo').src=p.src;$('#photo').alt=p.caption;$('#caption').textContent=p.caption;
 if(!gallery.open)gallery.showModal()
}
$('#prev').onclick=()=>showPhoto(current-1);$('#next').onclick=()=>showPhoto(current+1);
function menu(open){
 $('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);
 $('#menu').innerHTML=icon(open?'close':'menu')
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}
 if(gallery.open&&['ArrowLeft','ArrowRight'].includes(e.key))showPhoto(current+(e.key==='ArrowLeft'?-1:1))
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(el===$('#menu')){menu(!$('#nav').classList.contains('open'));return}
 if($('#nav').classList.contains('open'))menu(false);
 if(el?.matches('[data-step]'))changeFrame(+el.dataset.index,+el.dataset.step);
 if(el?.matches('[data-project]'))openFrame(+el.dataset.project);
 if(el?.matches('[data-image]'))showPhoto(+el.dataset.image);
 if(el?.matches('.close'))el.closest('dialog').close();
 if(e.target.matches('dialog'))e.target.close()
});
let timer;
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText('wisamahmada@gmail.com');$('#copy').innerHTML=icon('check');$('#status').textContent=L('Email disalin','Email copied')}
 catch{const range=document.createRange();range.selectNodeContents($('.email a'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);$('#status').textContent=L('Tekan Ctrl+C atau ⌘C untuk menyalin','Press Ctrl+C or ⌘C to copy')}
 clearTimeout(timer);timer=setTimeout(()=>{$('#copy').innerHTML=icon('copy');$('#status').textContent=''},2800)
};
const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'});
function tick(){$('time').textContent=clock.format(new Date())+' WIB'}
tick();setInterval(tick,10000);
const links=all('nav a');
function track(){
 let here=links[0];for(const a of links)if($(a.hash).getBoundingClientRect().top<innerHeight*.33)here=a;
 if(innerHeight+scrollY>document.documentElement.scrollHeight-4)here=links.at(-1);
 for(const a of links){a.classList.toggle('current',a===here);if(a===here)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
addEventListener('scroll',track,{passive:true});track();
const canvas=$('canvas'),ctx=canvas.getContext('2d'),paint=makeField(ctx);
let w,h,t=0,last=0,raf=0,x=0,y=0,tx=0,ty=0,visible=true;
function draw(){paint(w,h,t,mode,x,y,w<600)}
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;const ratio=Math.min(devicePixelRatio||1,1.75);
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw()
}
function frame(now){
 raf=0;
 if(paused||!visible||document.hidden)return;
 if(now-last>=32){t+=Math.min(70,now-last)*.00048;last=now;x+=(tx-x)*.085;y+=(ty-y)*.085;draw()}
 raf=requestAnimationFrame(frame)
}
function sync(){
 if(raf)cancelAnimationFrame(raf);
 raf=0;if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(frame)
}
new ResizeObserver(resize).observe(canvas);resize();
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(canvas);
document.addEventListener('visibilitychange',sync);
$('.hero').addEventListener('pointermove',e=>{
 if(paused||e.pointerType==='touch')return;
 const b=canvas.getBoundingClientRect();tx=Math.max(-1,Math.min(1,2*(e.clientX-b.left)/w-1));ty=2*(e.clientY-b.top)/h-1
});
$('.hero').onpointerleave=()=>{tx=ty=0};
$('#motion').onclick=()=>{paused=!paused;motionLabel();sync()};
reduce.addEventListener('change',()=>{paused=reduce.matches;motionLabel();sync()});
all('.mode').forEach((el,i)=>el.onclick=()=>{
 mode=i;all('.mode').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 draw();if(!reduce.matches&&!paused)canvas.animate([{opacity:.38},{opacity:1}],{duration:330,easing:'ease-out'})
});
sync();
