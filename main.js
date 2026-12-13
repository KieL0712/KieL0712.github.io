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
 instagram:'<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6" stroke-width="2"/><circle cx="12" cy="12" r="4.4" stroke-width="2"/><circle cx="17.65" cy="6.4" r="1.25" fill="currentColor" stroke="none"/>',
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
const tabs=all('[data-en]'), categories={all:['Semua topik','All topics'],dashboard:['Dashboard','Dashboards'],web:['Aplikasi web','Web apps'],ramal:['Deret waktu','Time series'],teks:['Analisis teks','Text analysis'],wilayah:['Analisis wilayah','Spatial analysis'],ml:['Machine learning','Machine learning']};

const tones=['#ac6626','#596fbc','#797680','#176960','#913e38','#364f80','#75618e','#306790'];
const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const metric=p=>'<div class="metric"><strong>'+p.angka+'</strong>'+p.ket+'</div>';
const quick=()=>L('Ringkasan','Quick view'),full=()=>L('Baca studi kasus','Read case study');
const slideIndex=new Map();
function previewNav(p,i){
 const labels=i<2?[L('Dashboard','Dashboard'),L('Analisis','Analysis')]:[L('Temuan','Findings'),L('Perbandingan','Comparison')];
 return '<div class="framebar"><div class="frame-tabs">'+labels.map((l,k)=>'<button type="button" data-frame="'+k+'">'+l+'</button>').join('')+'</div><span class="frame-count" aria-live="polite"></span></div>'
}
function activeFrame(i){
 const p=data[lang].projects[i],n=slideIndex.get(i)||0;
 return {p,n,f:p.frames[n]};
}
function paintFrame(i,animate=false){
 const {p,n,f}=activeFrame(i);
 const node=$('#inner');
 const img=node.querySelector('img');
 img.src=f.img;img.alt=f.alt;
 if(animate&&!reduce.matches)img.animate([{opacity:.2},{opacity:1}],{duration:260});
 node.querySelector('.frame-count').textContent=(n+1)+' / '+p.frames.length;
 node.querySelectorAll('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.frame===n));
 node.querySelector('.metric').innerHTML='<strong>'+f.value+'</strong>'+f.note;
 node.querySelector('.frame-text').textContent=f.copy;
 node.querySelector('.frame-link').href=path(p)+f.hash;
 const file=node.querySelector('.frame-csv');
 file.hidden=!f.file;file.href=f.file||'';
}
function changeFrame(i,step){
 const {p,n}=activeFrame(i);
 slideIndex.set(i,(n+step+p.frames.length)%p.frames.length);paintFrame(i,true)
}
function openFrame(i){
 slideIndex.set(i,0);
 const {p}=activeFrame(i);
 detail.dataset.index=String(i);
 $('#inner').innerHTML=`<div class="info">
 <h2 id="dialogtitle">${p.judul}</h2>
 ${previewNav(p,i)}
 <img alt="">
 <div class="metric"></div><p class="frame-text" aria-live="polite"></p>
 <div class="frame-links"><a class="btn primary frame-link">${full()}</a><a class="frame-csv textlink" download>${L('Unduh CSV','Download CSV')}</a></div></div>`;
 detail.showModal();paintFrame(i);detail.scrollTop=0
}
document.addEventListener('keydown',e=>{
 if(!$('#detail').open||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();changeFrame(+$('#detail').dataset.index,e.key==='ArrowRight'?1:-1)
});

const stacks=()=>['Python · Streamlit · Leaflet','JavaScript · Google Drive API','SQL · DuckDB · Python',L('Analisis spasial','Spatial analysis')+' · pandas','NLP · Python · InSet',L('Deret waktu','Time series')+' · statsmodels',L('Statistika Bayesian','Bayesian statistics')+' · PyMC'];
const demos=['https://gempa-indonesia.streamlit.app/','https://kiel0712.github.io/Dashboard-Disperkim/'];
const focusIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
const nf=(v,n=0)=>v.toLocaleString(lang==='id'?'id-ID':'en-US',{maximumFractionDigits:n,minimumFractionDigits:n});
const shortDate=(d,yr=false)=>new Date(d+'T12:00:00').toLocaleDateString(lang==='id'?'id-ID':'en-GB',{day:'numeric',month:'short',...(yr?{year:'numeric'}:{})});
const projectOrder=[0,1,3,2,4,5];
const projectModes=()=>({
 2:[2021,2022,2023],3:[L('Wilayah','All land'),L('Permukiman','Settlements')],
 4:[L('Kata','Words'),L('Sentimen','Sentiment')],
 5:[1,5,20].map(n=>n+L(' hari',n===1?' day':' days')),
 6:[2022,2023,2024,2026]
});
const labTitles=()=>['','',L('Jumlah tender','Tender count'),L('Wilayah tanpa 4G','Areas without 4G'),L('9.480 komentar','9,480 comments'),'USD / IDR',L('Kalender penelitian','Study calendar')];
const animObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;
 e.target.classList.add('in-view');
 animObserver.unobserve(e.target);
 const num=e.target.querySelector('[data-count]');
 if(!num||reduce.matches||paused)return;
 const start=performance.now();
 function count(t){const f=Math.max(0,Math.min(1,(t-start)/750));num.textContent=Math.round(+num.dataset.count*(1-(1-f)**3));if(f<1)requestAnimationFrame(count)}
 requestAnimationFrame(count);
}),{threshold:.09});
const modes=[0,0,2,0,0,2,3];
let region=2;
function renderCards(){
 animObserver.disconnect();
 const list=projectOrder.filter(i=>filter==='all'||data[lang].projects[i].f.includes(filter));
 $('#category').textContent=L(...categories[filter]);
 const showBook=['all','dashboard','ml','web'].includes(filter);
 $('#count').textContent=String(list.length+Number(showBook)).padStart(2,'0');
 const renderOne=(i,n)=>{
  const p=data[lang].projects[i],title=p.judul,feature=i<2;
  const section=filter==='all'&&(i===0||i===3)?`<h3 class="work-group" id="${feature?'dashboards':'explore'}">${feature?L('Dashboard interaktif','Interactive dashboards'):L('Analisis data','Data analysis')}</h3>`:'';
  const action=`<button type="button" class="mini-open" data-project="${i}" aria-label="${quick()} · ${title}">${focusIcon}<span>${quick()}</span></button>`;
  let art;
  if(feature){
   art=`<button class="work-art" data-project="${i}" aria-label="${quick()} · ${title}">
    <span class="monitor"><span class="chrome" aria-hidden="true"><b></b><b></b><b></b></span>
    <span class="screen"><img loading="lazy" width="${i?1440:1600}" height="${i?994:901}" src="${p.frames[0].img}" alt="${p.frames[0].alt}">${i?'<span class="meter"></span>':'<span class="quake"></span><span class="quake two"></span><span class="quake three"></span>'}</span></span>
    <span class="enlarge">${focusIcon}</span>
   </button>`
  }else{
   art=`<div class="lab" role="group" aria-label="${title}">
    <div class="lab-head"><strong>${labTitles()[i]}</strong><div class="lab-switch">${projectModes()[i].map((label,k)=>`<button type="button" data-mode="${k}" aria-pressed="${modes[i]===k}">${label}</button>`).join('')}</div></div>
    <div class="viz"></div></div>`;
  }
  if(i===6)return `<article class="work-item thesis-story" data-card="6" style="--t:0ms">
   <div class="work-detail">
    <h3><a href="${path(p)}">${title}</a></h3>
    <p>${L('Pada 13 Juli 2026, siswa di Jawa Timur kembali masuk sekolah dan penyaluran Makan Bergizi Gratis (MBG) dilanjutkan. Dalam skripsi ini, saya meneliti apakah perubahan harga pangan saat itu berbeda dari pola awal tahun ajaran sebelum ada MBG.','When students in East Java returned to school on July 13, 2026, meals resumed under Indonesia’s Makan Bergizi Gratis (MBG) program. My thesis asks whether food prices followed the usual pattern for the start of a school year.')}</p>
    <p>${L('Saya membandingkan harga harian lima bahan pangan di 38 kabupaten dan kota sebelum, selama, dan sesudah libur sekolah. Sebagai pembanding, saya menggunakan data 2022, 2023, dan 2024.','I track daily prices for five food staples across 38 cities and regencies, comparing the 2026 school break with those in 2022, 2023 and 2024.')}</p>
    <div class="work-tech">${L('Regresi tersegmentasi Bayesian','Bayesian segmented regression')} · PyMC</div>
    <div class="work-actions"><a class="project-link" href="${path(p)}">${L('Lihat rancangan penelitian','Read the study design')}</a>${action}</div>
   </div><div class="thesis-figure">${art}<p>${L('Pilih tahun dan periode untuk melihat tanggal pengamatan. Penelitian masih berlangsung.','Select a year and a period to see the dates. My thesis is still in progress.')}</p></div>
  </article>`;
  const metric=i===0?`<span>${L("Diperbarui setiap ","")}<b data-count="5">5</b> ${L('menit','min between updates')}</span>`:i===1?`<span><b data-count="147">147</b> / 210 ${L('laporan · demo','reports · demo')}</span>`:'';
  return section+`<article data-card="${i}" class="work-item ${feature?'dashboard-work':''} ${filter==='all'&&(i===3||i===5)?'panorama':''}" style="--t:${n%2*65}ms">
   ${art}<div class="work-detail"><div class="work-tech">${metric}${stacks()[i]}</div>
   <h3><a href="${path(p)}">${title}</a></h3><p>${p.ringkas}</p>
   <div class="work-actions">${feature?`<a class="live-demo" href="${demos[i]}" rel="noopener" target="_blank">${icon('play')} ${i===0?L('Buka dashboard','Open dashboard'):L('Coba demo','Try demo')}</a>`:''}
   <a class="project-link" href="${path(p)}">${i===2?L('Baca studi','Read case study'):full()}</a>${[0,1,3,5].includes(i)?`<a class="project-link" href="${path(p)}#experiment">${({0:L('Lama pengamatan','Observation period'),1:L('Atur prioritas','Plan submissions'),3:L('Uji model','Test the model'),5:L('Uji kombinasi','Compare forecasts')})[i]}</a>`:''}${action}</div></div></article>`
 };
 const book=`<article class="book-feature">
 <div class="book-info"><div class="work-tech">GA4 · SQL · Python · scikit-learn</div>
 <h3><a href="storebook/?lang=${lang}">${L('Storebook · Perilaku belanja','Storebook · <span style="white-space:nowrap">E-commerce</span> analytics')}</a></h3>
 <p>${L('Pada 11–24 Januari 2021, pendapatan Google Merchandise Store hampir dua kali lipat dibandingkan dua pekan sebelumnya. Jumlah kunjungan hanya naik 11,5%. Apa yang berubah dalam proses belanja?','Google Merchandise Store revenue nearly doubled on January 11–24, 2021, compared with the previous two weeks. Visits rose just 11.5%. Where in the purchase journey did shoppers behave differently?')}</p>
 <div class="work-actions"><a class="live-demo" href="storebook/?lang=${lang}">${icon('play')} ${L('Buka analisis','Open analysis')}</a><a class="project-link" href="storebook/?lang=${lang}#path">${L('Telusuri alur pembelian','Explore the purchase journey')}</a></div></div>
 <a class="book-shot" href="storebook/?lang=${lang}#overview" aria-label="${L('Buka Dashboard Storebook','Open Storebook Dashboard')}">
  <span class="book-printer" aria-hidden="true">
   <span class="book-slip">
    <strong>Storebook</strong>
    <span class="slip-shop">Google Merchandise Store</span>
    <span class="slip-date">11–24 JAN 2021 &nbsp; / &nbsp; USD</span>
    <span class="slip-line slip-start"><span>${L('28 Des–10 Jan','28 Dec–10 Jan')}</span>${nf(19613)}</span>
    <span class="slip-caption">${L('Kontribusi tiap faktor','Contribution by factor')}</span>
    <span class="slip-line"><span>${L('Jumlah kunjungan','Visits')}</span>+${nf(3127)}</span>
    <span class="slip-line slip-focus"><span>${L('Masuk checkout','Checkout reach')}</span>+${nf(14626)}</span>
    <span class="slip-line"><span>${L('Checkout selesai','Checkout completion')}</span>+${nf(664)}</span>
    <span class="slip-line"><span>${L('Nilai per sesi*','Spend per session*')}</span>+${nf(929)}</span>
    <span class="slip-line slip-rise"><span>${L('Kenaikan','Increase')}</span>+${nf(19346)}</span>
    <span class="slip-line slip-total"><span>11–24 JAN</span>${nf(38959)}</span>
    <span class="slip-code"></span>
    <span class="slip-foot">* ${L('Per kunjungan dengan pesanan','Per visit with an order')}</span>
   </span>
  </span>
 </a></article>`;
 $('#cards').innerHTML=(showBook?book:'')+list.map(renderOne).join('');
 $('#thesis-body').innerHTML=renderOne(6,0);
 all('.work-item').forEach(article=>{
  const i=+article.dataset.card;
  animObserver.observe(article);
  if(i<2)return;
  const lab=article.querySelector('.lab'),viz=lab.querySelector('.viz');
  const draw=()=>[,,bidViz,mapViz,wordViz,fxViz,calendarViz][i](viz,modes[i]);
  lab.querySelectorAll('button[data-mode]').forEach(b=>b.onclick=()=>{
    modes[i]=+b.dataset.mode;
    lab.querySelectorAll('button[data-mode]').forEach(el=>el.setAttribute('aria-pressed',el===b));
    draw()
  });
  draw()
 });
}
function marks(v,show){
 v.querySelectorAll('[data-k]').forEach(b=>{
  b.onpointerenter=b.onfocus=b.onclick=()=>show(+b.dataset.k)
 })
}
function bidViz(v,m){
 const values=series.bids.slice(m*3,m*3+3),total=values.reduce((s,r)=>s+r[0],0);
 const names=L(['Barang','Jasa','Konstruksi'],['Goods','Services','Works']);
 const cell=k=>`<button class="cat c${k}" aria-label="${names[k]} · ${nf(values[k][0])}" data-k="${k}" style="flex:${values[k][0]}"><span>${names[k]}</span><b>${nf(values[k][0])}</b></button>`;
 v.innerHTML=`<div class="tree year-${m}">${cell(2)}<div style="flex:${total-values[2][0]}">${cell(1)}${cell(0)}</div></div><div class="readout" aria-live="polite"></div>`;
 const show=k=>{v.querySelector('.readout').textContent=names[k]+' · '+nf(values[k][1],1)+L('% dimenangkan pada ≥99% HPS','% won at ≥99% of estimate')};
 marks(v,show);show(2)
}
const tiles=[
 ['PA',15,3],['SS',3,3],['NTT',9,6],['KI',7,2],['KB',5,2],['MA',12,4],['KT',6,2],['NTB',8,6],['PB',14,2],['KU',7,1],['SB',1,2],['MU',12,2],['RI',2,1],['SU',1,1],['ST',10,2],['JI',6,5],['SG',10,4],['SN',9,4],['BE',2,3],['SA',11,1],['SR',9,3],['AC',0,0],['JT',5,5],['JA',2,2],['KS',6,3],['KR',3,1],['GO',10,1],['JB',4,5],['LA',3,4],['BB',4,3],['BT',3,5],['BA',7,5],['YO',5,6],['JK',4,4]
];
function mapViz(v,m){
 const rows=series.geo,rank=r=>r[m+1];
 v.innerHTML=`<div class="tilemap" role="group" aria-label="${L('Peta skematis 34 provinsi','Tile map of 34 provinces')}">${tiles.map(([label,x,y],k)=>{
 const r=rows[k];return `<button type="button" data-k="${k}" title="${r[0]}" aria-label="${r[0]}, #${rank(r)}" style="--x:${x};--y:${y};--shade:${Math.round(26+65*(34-rank(r))/33)}%;--lag:${x*24}ms">${label}</button>`
 }).join('')}</div>
 <div class="geo-key"><span>${L('Lebih sempit','Smaller area')}</span><i></i><span>${L('Lebih luas','Larger area')}</span></div><div class="province"><select aria-label="${L('Pilih provinsi','Select a province')}">${rows.map((r,k)=>[r[0],k]).sort((a,b)=>a[0].localeCompare(b[0])).map(([s,k])=>`<option value="${k}">${s}</option>`).join('')}</select>${icon('chevron')}</div>
 <div class="region-read" aria-live="polite"></div>`;
 const select=v.querySelector('select');
 const show=k=>{
 region=k;select.value=k;
 v.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===k));
 const r=rows[k],area=r[3+m];
 v.querySelector('.region-read').innerHTML=`<b>#${rank(r)}</b> <span>${L('dari','of')} 34</span> <strong>${nf(area,area>0&&area<.01?5:2)} km²</strong>`
 };
 select.onchange=()=>show(+select.value);marks(v,show);show(region)
}
function wordViz(v,m){
 const words=series.words;
 if(!m){
  const group=ids=>`<div>${ids.map(i=>`<button data-k="${i}" style="--size:${3.05+5.3*words[i][1]/words[0][1]}cqw;--j:${i%4}">${words[i][0]}</button>`).join('')}</div>`;
  v.innerHTML=`<div class="cloud">${group([11,4,9])}${group([7,0,2,10])}${group([6,1,3,14])}${group([13,5,12,8])}</div><div class="readout" aria-live="polite"></div>`;
  const show=k=>v.querySelector('.readout').textContent='“'+words[k][0]+'” · '+nf(words[k][1])+L(' dari 9.480 komentar',' of 9,480 comments');
  marks(v,show);show(0);return
 }
 const val=series.sentiment,labels=L(['Positif','Netral','Negatif'],['Positive','Neutral','Negative']);
 const total=val.reduce((a,b)=>a+b,0);
 v.innerHTML=`<div class="bsps-bars">${val.map((n,j)=>`<div style="color:${['#98e8cb','#99cfff','#ffb099'][j]}"><span>${labels[j]}</span><b>${nf(n)} · ${nf(100*n/total,1)}%</b><i style="--length:${100*n/total}%"></i></div>`).join('')}</div><div class="readout">${L('Sentimen setelah penyaringan','Sentiment after filtering')}</div>`
}
function calendarViz(v,m){
 const dates=series.calendar.slice(3*m,m*3+3);
 const names=L(['Sebelum','Libur','Sesudah'],['Before','Break','After']);
 v.innerHTML=`<div class="days">${[77,21,41].map((n,k)=>`<button data-k="${k}" class="days-${k}" aria-label="${names[k]}"><span>${'<i></i>'.repeat(n)}</span><b>${names[k]}</b></button>`).join('')}</div><div class="readout" aria-live="polite"></div>`;
 const show=k=>v.querySelector('.readout').textContent=dates[k].map(d=>shortDate(d)).join(' – ')+' · '+[77,21,41][k]+L(' hari',' days');
 marks(v,show);show(1)
}
function fxViz(v,m){
 const a=series.fx[[1,5,20][m]],n=a.length;
 const values=a.flatMap(r=>r.slice(1)),lo=Math.min(...values),hi=Math.max(...values);
 const Y=y=>Math.round((hi-y)*142/(hi-lo)+8);
 const line=k=>a.map((r,j)=>j+','+Y(r[k])).join(' ');
 v.innerHTML=`<div class="fx-head"></div><div class="plot-fx">
 <svg viewBox="0 0 749 160" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="area-fx" x2="0" y2="1"><stop stop-color="#42bafd" stop-opacity=".5"/><stop offset="1" stop-color="#42bafd" stop-opacity="0"/></linearGradient></defs>
 <path d="M0 160 L${line(1)} L749 160 Z" fill="url(#area-fx)"/>
 <polyline points="${line(1)}" stroke="#63dcff" stroke-width="1.8" fill="none"/>
 <polyline points="${line(2)}" stroke="#ffce71" stroke-width="1.4" fill="none"/>
 </svg><i></i><input aria-label="${L('Tanggal prediksi','Forecast date')}" type="range" min="0" max="749" step="1" value="749"></div>
 <div class="ends"><span>${shortDate(a[0][0],true)}</span><span>${shortDate(a[n-1][0],true)}</span></div>
 <div class="readout" aria-live="polite">Δ log RMSE · ${L('IK 95%','95% CI')} &nbsp; [${series.delta[m].slice(1).map(v=>nf(v,2)+'%').join(L(' hingga ', ', '))}]</div>`;
 const input=v.querySelector('input');
 function show(k){
  const [d,r,f]=a[k];input.value=k;
  const label=shortDate(d,true),actual=L('Aktual','Actual')+' '+nf(r);
  v.querySelector('.fx-head').innerHTML=`<b>${label}</b><span>${actual}</span><span>ARIMA ${nf(f)}</span>`;
  input.setAttribute('aria-valuetext',label+', '+actual+', ARIMA '+nf(f));
  v.querySelector('.plot-fx i').style.cssText='left:'+k*100/(n-1)+'%;--top:'+Y(r)/1.6+'%'
 }
 input.oninput=()=>show(+input.value);
 input.onpointermove=e=>{if(e.pointerType==='mouse'&&!e.buttons){const b=input.getBoundingClientRect();show(Math.min(n-1,Math.max(0,Math.round((e.clientX-b.left)*(n-1)/b.width))))}};
 show(n-1)
}
function jobs(){
 $('#jobs').innerHTML=data[lang].jobs.map((j,i)=>`<article class="internship"><div class="job-heading">
 <div><h3 class="org">${j.org}</h3><span class="role">${j.peran}</span></div><span class="period">${j.periode}</span></div>
 <div class="jobbody"><div>${j.poin.map(s=>'<p>'+s+'</p>').join('')}</div><div class="shots">
 ${j.photos.map((f,x)=>`<button data-image="${i*2+x}"><img loading="lazy" alt="${f.caption}" src="${f.src}"></button>`).join('')}</div></div></article>`).join('')
}
function motionLabel(){
 label($('#motion'),paused?L('Putar animasi','Play animation'):L('Jeda animasi','Pause animation'));
 $('#motion').innerHTML=icon(paused?'play':'pause');
}
function render(){
 document.documentElement.lang=lang;
 document.querySelector('meta[name="description"]').content=L('Portofolio Wisam Ahmada Tuqo Wahdana, mahasiswa Sains Data di Universitas Brawijaya, Malang. Jelajahi dashboard, analisis data, dan penelitian saya tentang harga pangan di Jawa Timur.','Wisam Ahmada Tuqo Wahdana studies data science at Universitas Brawijaya in Malang. Explore his dashboards, data analysis and research on food prices in East Java.');
 document.title='Wisam Ahmada Tuqo Wahdana • '+L('Sains Data','Data Science');
 tabs.forEach(el=>el.textContent=el.dataset[lang]);
 ['id','en'].forEach(k=>$('#'+k).setAttribute('aria-pressed',lang===k));
 $('#filter').innerHTML=Object.entries(categories).map(([k,v])=>'<option value="'+k+'">'+L(...v)+'</option>').join('');
 $('#filter').value=filter;
 label($('#filter'),L('Filter proyek','Filter projects'));label($('#grid'),L('Galeri','Gallery'));label($('#list'),L('Daftar','List'));
 label($('#copy'),L('Salin alamat email','Copy email address'));label($('#prev'),L('Sebelumnya','Previous'));label($('#next'),L('Berikutnya','Next'));
 all('.close').forEach(el=>label(el,L('Tutup','Close')));
 label($('.controls'),L('Pola animasi','Animation styles'));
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
 if(el?.matches('[data-frame]')){const i=+detail.dataset.index;slideIndex.set(i,+el.dataset.frame);paintFrame(i,true)}
 if(el?.matches('[data-project]'))openFrame(+el.dataset.project);
 if(el?.matches('[data-image]'))showPhoto(+el.dataset.image);
 if(el?.matches('.close'))el.closest('dialog').close();
 if(e.target.matches('dialog'))e.target.close()
});
if(location.hash==='#explore')window.addEventListener('load',()=>document.getElementById('explore')?.scrollIntoView({behavior:'instant'}),{once:true});
let timer;
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText('wisamahmada@gmail.com');$('#copy').innerHTML=icon('check');$('#status').textContent=L('Alamat email disalin','Email address copied')}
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
