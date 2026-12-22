'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icons={left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 search:'M17 17l5 5M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 cap:'M1 9l11-5 11 5-11 5L1 9zm4 2v6q7 5 14 0v-6m4-2v7',
 cup:'M6 3h12v5q0 8-6 8T6 8V3zm12 2h4v2q0 5-5 5M6 5H2v2q0 5 5 5m5 4v5m-5 0h10',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',

 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 list:'M4 5h16M4 12h16M4 19h16',file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5',
 mail:'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3zm-2 2 9 7 9-7',
 menu:'M2 8h20M2 16h20',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',

 rotate:'<circle cx="12" cy="12" r="8"/><path d="M4 9c-6 4-1 6 8 6s14-2 8-6m-3 4 3 1.2-1 3"/>',
target:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
 play:'<path fill="currentColor" d="M6 4l13 8-13 8z"/>',
 filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0z',
 external:'M6 18L18 6M7 6h11v11',chevron:'M6 9l6 6 6-6',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M5 19 19 5',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4q0-2-2-2H5Q2 2 2 5v8q0 2 2 2h1"/>',
 instagram:'<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6" stroke-width="2"/><circle cx="12" cy="12" r="4.4" stroke-width="2"/><circle cx="17.65" cy="6.4" r="1.25" fill="currentColor" stroke="none"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M3 8h4v13H3zm2-6a2.25 2.25 0 110 4.5A2.25 2.25 0 015 2zm5 6h3.7v1.8h.1a4 4 0 013.8-2.1C21 7.7 22 10 22 14v7h-4v-7c0-2-.4-3-2-3s-2.1 1.3-2.1 3v7H10z"/>',
 github:'M9 21v-3c-4 1-4-2-6-2m12 5v-3.4c0-1-.3-1.7-.8-2.1 3.4-.4 6.8-1.6 6.8-7A5.3 5.3 0 0 0 19.5 5c.1-.5.5-2-.2-3.5 0 0-1.3-.4-4.1 1.5a14 14 0 0 0-6.4 0C6 1.1 4.7 1.5 4.7 1.5 4 3 4.4 4.5 4.5 5A5.3 5.3 0 0 0 3 8.5c0 5.4 3.4 6.6 6.8 7-.5.4-.8 1.1-.8 2.1',
 check:'M4 12l5 5L20 6'
};
function icon(k){const d=icons[k];return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">'+(d.startsWith('<')?d:'<path d="'+d+'"/>')+'</svg>'}
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
$('#related-work').replaceWith($('#learning'));
const params=new URL(location.href).searchParams;
const headshot=$('.headshot');
const fallbackAvatar=()=>{
 if(headshot.hidden)return;
 headshot.hidden=true;
 const initials=document.createElement('span');
 initials.className='initials';initials.textContent='WA';
 initials.setAttribute('aria-hidden','true');headshot.after(initials);
};
headshot.addEventListener('error',fallbackAvatar,{once:true});
if(headshot.complete&&!headshot.naturalWidth)fallbackAvatar();
let lang=params.get('lang')==='id'?'id':'en',filter='all';
const L=(id,en)=>lang==='id'?id:en;
const label=(el,name)=>el.setAttribute('aria-label',name);
const base='./';
const path=p=>base+p.href+'?lang='+lang;
const tabs=all('[data-en]'), categories={all:['Semua topik','All topics'],dashboard:['Dashboard','Dashboards'],web:['Aplikasi web','Web apps'],ramal:['Deret waktu','Time series'],teks:['Analisis teks','Text analysis'],wilayah:['Analisis spasial','Spatial analysis'],ml:['Machine learning','Machine learning']};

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
 <a class="home-button" href="#atas">${L('Beranda','Home')}</a>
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
const query=$('#query');
query.value=(params.get('q')||'').slice(0,60);
const normalizeQuery=v=>v.toLowerCase().replace(/[.,·/()–—-]+/g,' ').trim();
const searchIndex=projectOrder.map(i=>{
 const item=k=>data[k].projects[i];
 const fields=p=>[p.judul,p.ringkas,p.kat,...p.tags];
 return normalizeQuery([...fields(item('id')),...fields(item('en')),stacks()[i],['','Node.js','', '4G Python', '', 'Python'][i]].join(' '));
});
const bookIndex=normalizeQuery('Storebook Google Merchandise Store GA4 SQL Python BigQuery Looker Studio dashboard checkout funnel e-commerce ecommerce traffic penjualan kunjungan analisis web pendapatan revenue sales orders pesanan machine learning logistic regression regresi logistik');
const projectModes=()=>({
 2:[2021,2022,2023],
 4:[L('Kata','Words'),L('Sentimen','Sentiment')],
 5:[1,5,20].map(n=>n+L(' hari',n===1?' day':' days')),
 6:[2022,2023,2024,2026]
});
const labTitles=()=>['','',L('Jumlah tender','Tender count'),'',L('9.480 komentar','9,480 comments'),'USD / IDR',L('Kalender penelitian','Study calendar')];
const animObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;
 e.target.classList.add('in-view');
 animObserver.unobserve(e.target);
}),{threshold:.09});
const modes=[0,0,2,0,0,2,3];
let mapReady;
function prepareMap(el){
 if(!el||customElements.get('coverage-map'))return;
 const loadScript=src=>new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)
 });
 const mount=()=>{
   mapReady??=loadScript('coverage-geo.js?v=1').then(()=>loadScript('coverage.js?v=2'));
   mapReady.catch(()=>{
     el.textContent=L('Peta belum termuat. Buka studi 4G untuk melihat peringkat.','Map unavailable. Open the 4G study to see the rankings.')
   })
 };
 if(!('IntersectionObserver' in window)){mount();return}
 const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();mount()}
 },{rootMargin:'600px'});
 observer.observe(el)
}
function saveView(){
 const url=new URL(location.href);
 if(filter!=='all')url.searchParams.set('topic',filter);else url.searchParams.delete('topic');
 if(query.value.trim())url.searchParams.set('q',query.value.trim());else url.searchParams.delete('q');
 if($('#cards').classList.contains('rows'))url.searchParams.set('view','list');else url.searchParams.delete('view');
 history.replaceState(null,'',url)
}
function renderCards(){
 animObserver.disconnect();
 const terms=normalizeQuery(query.value).split(/\s+/).filter(Boolean);
 const matches=body=>terms.every(term=>body.includes(term));
 const results=projectOrder.filter((i,n)=>matches(searchIndex[n]));
 const topicMatches=(i,topic)=>topic==='all'||data[lang].projects[i].f.includes(topic);
 const includesBook=matches(bookIndex);
 const bookIn=topic=>includesBook&&['all','dashboard','ml','web'].includes(topic);
 const list=results.filter(i=>topicMatches(i,filter));
 for(const opt of $('#filter').options){
   opt.dataset.count=results.filter(i=>topicMatches(i,opt.value)).length+Number(bookIn(opt.value));
 }
 $('#filter').dispatchEvent(new Event('choicesupdated'));
 $('#clear-query').hidden=!query.value;
 $('#category').textContent=L(...categories[filter]);
 const showBook=bookIn(filter);
 $('#count').textContent=String(list.length+Number(showBook)).padStart(2,'0');
 const renderOne=(i,n)=>{
  const p=data[lang].projects[i],title=p.judul,feature=i<2;
  const section=!terms.length&&filter==='all'&&(i===0||i===3)?`<h3 class="work-group" id="${feature?'dashboards':'explore'}">${feature?L('Dashboard interaktif','Interactive dashboards'):L('Analisis data','Data analysis')}</h3>`:'';
  const action=`<button type="button" class="mini-open" data-project="${i}" aria-label="${quick()} · ${title}">${focusIcon}<span>${quick()}</span></button>`;
  let art;
  if(feature){
   art=`<button class="work-art" data-project="${i}" aria-label="${quick()} · ${title}">
    <span class="monitor"><span class="chrome" aria-hidden="true"><b></b><b></b><b></b></span>
    <span class="screen"><img loading="lazy" width="${i?1440:1600}" height="${i?994:901}" src="${p.frames[0].img}" alt="${p.frames[0].alt}">${i?'<span class="meter"></span>':'<span class="quake"></span><span class="quake two"></span><span class="quake three"></span>'}</span></span>
    <span class="enlarge">${focusIcon}</span>
   </button>`
  }else if(i===3){
   art='<coverage-map id="4g"><span class="loading-map" role="status">'+L('Memuat peta 4G…','Loading the 4G map…')+'</span></coverage-map>';
  }else{
   art=`<div class="lab" role="group" aria-label="${title}">
    <div class="lab-head"><strong>${labTitles()[i]}</strong><div class="lab-switch">${projectModes()[i].map((label,k)=>`<button type="button" data-mode="${k}" aria-pressed="${modes[i]===k}">${label}</button>`).join('')}</div></div>
    <div class="viz"></div></div>`;
  }
  if(i===6)return `<article class="work-item thesis-story" data-card="6" style="--t:0ms">
   <div class="work-detail">
    <h3><a href="${path(p)}">${title}</a></h3>
    <p>${L('Pada 13 Juli 2026, siswa di Jawa Timur kembali masuk sekolah. Hari itu juga, program Makan Bergizi Gratis (MBG) kembali berjalan. Saya ingin tahu apakah harga pangan bergerak seperti biasanya saat tahun ajaran dimulai.','East Java’s schools reopened on July 13, 2026, the day free school meals resumed under Indonesia’s Makan Bergizi Gratis (MBG) program. Did food prices follow their usual back-to-school pattern?')}</p>
    <p>${L('Untuk skripsi ini, saya menelusuri harga harian lima bahan pangan di 38 kabupaten dan kota. Saya membandingkan pola harga di sekitar libur sekolah 2026 dengan pola pada 2022, 2023, dan 2024.','For my thesis, I’m tracking daily prices for five staples across 38 cities and regencies. I compare the weeks before, during and after the 2026 break with the same stages of the school year in 2022, 2023 and 2024.')}</p>
    <div class="work-tech">${L('Regresi tersegmentasi Bayesian','Bayesian segmented regression')} · PyMC</div>
    <div class="work-actions"><a class="project-link" href="${path(p)}">${L('Lihat rancangan penelitian','See how I’m testing it')}</a>${action}</div>
   </div><div class="thesis-figure">${art}<p>${L('Pilih tahun, lalu pilih bagian kalender untuk melihat tanggalnya. Penelitian ini masih berlangsung.','Select a year and a section of the calendar to see the dates. The study is ongoing.')}</p></div>
  </article>`;
  const metric=i===0?`<span>${L("Diperbarui tiap ","Updates every ")}<b data-count="5">5</b> ${L('menit','minutes')}</span>`:i===1?`<span><b data-count="147">147</b> / 210 ${L('laporan · demo','reports · demo')}</span>`:'';
  return section+`<article data-card="${i}" class="work-item ${feature?'dashboard-work':''} ${i===3?'coverage-work':filter==='all'&&i===5?'panorama':''}" style="--t:${n%2*65}ms">
   ${art}<div class="work-detail"><div class="work-tech">${metric}${stacks()[i]}</div>
   <h3><a href="${path(p)}">${title}</a></h3><p>${p.ringkas}</p>
   <div class="work-actions">${feature?`<a class="live-demo" href="${demos[i]}" rel="noopener" target="_blank">${icon('play')} ${i===0?L('Buka dashboard','Open dashboard'):L('Coba demo','Try demo')}</a>`:''}
   <a class="project-link" href="${path(p)}">${full()}</a>${[0,1,3,5].includes(i)?`<a class="project-link" href="${path(p)}#experiment">${({0:L('Coba ubah magnitudo','Change the magnitude'),1:L('Pilih prioritas','Prioritize reports'),3:L('Uji model','Test the model'),5:L('Bandingkan prediksi','Compare forecasts')})[i]}</a>`:''}${action}</div></div></article>`
 };
 const book=`<article class="book-feature">
 <div class="book-info">
 <div class="store-name"><img src="mark.svg?v=2" alt="" width="32" height="21">Storebook <span>Google Merchandise Store</span></div>
 <h3><a href="storebook/?lang=${lang}">${L('Pendapatan naik 98,6%, kunjungan naik 11,5%. Apa yang berubah?','Revenue nearly doubled. Visits grew just 11.5%.')}</a></h3>
 <p>${L('Dari setiap 10.000 kunjungan, 206 berlanjut ke checkout. Dua pekan sebelumnya, angkanya 122. Menurut perhitungan saya, perubahan ini menjelaskan sekitar <strong>75,6% dari kenaikan pendapatan</strong>.','Shoppers reached checkout on 2.06% of visits, up from 1.22%. I estimate that change accounted for <strong>75.6% of the $19,346 increase</strong> in revenue.')}</p>
 <div class="work-tech">GA4 · SQL · Python · Looker Studio</div>
 <div class="work-actions"><a class="live-demo" href="storebook/?lang=${lang}">${icon('play')} ${L('Buka dashboard','Open dashboard')}</a><a class="project-link" href="storebook/?lang=${lang}#path">${L('Alur pembelian','Purchase funnel')}</a></div></div>
 <div class="store-stage">
 <div class="store-tabs"><button aria-pressed="true" type="button">${L('Tren harian','Daily trends')}</button><button aria-pressed="false" type="button">${L('Rincian kenaikan pendapatan','Revenue breakdown')}</button></div>
 <store-trend></store-trend>
 <div class="book-shot" hidden>
  <span class="book-printer">
   <span class="book-slip">
    <strong>Storebook</strong>
    <span class="slip-shop">Google Merchandise Store</span>
    <span class="slip-date">11–24 JAN 2021 &nbsp; / &nbsp; USD</span>
    <span class="slip-line slip-start"><span>${L('28 Des–10 Jan','28 Dec–10 Jan')}</span>${nf(19613)}</span>
    <span class="slip-caption">${L('Kontribusi tiap faktor','Contribution by factor')}</span>
    <span class="slip-line"><span>${L('Jumlah kunjungan','Visits')}</span>+${nf(3127)}</span>
    <span class="slip-line slip-focus"><span>${L('Masuk checkout','Checkout starts')}</span>+${nf(14626)}</span>
    <span class="slip-line"><span>${L('Checkout selesai','Checkout completion')}</span>+${nf(664)}</span>
    <span class="slip-line"><span>${L('Nilai belanja*','Avg. spend*')}</span>+${nf(929)}</span>
    <span class="slip-line slip-rise"><span>${L('Kenaikan','Increase')}</span>+${nf(19346)}</span>
    <span class="slip-line slip-total"><span>11–24 JAN</span>${nf(38959)}</span>
    <span class="slip-code"></span>
    <span class="slip-foot">* ${L('Per kunjungan dengan pesanan','Per visit with an order')}</span>
   </span>
  </span>
 </div></div></article>`;
 $('#cards').innerHTML=(showBook?book:'')+list.map(renderOne).join('');
 if(!list.length&&!showBook){
   $('#cards').innerHTML='<div class="empty-projects" role="status"><p>'+L('Tidak ada proyek yang cocok. Coba kata kunci atau topik lain.','No matches. Try a different keyword or topic.')+'</p><button type="button" class="textlink">'+L('Tampilkan semua proyek','Show all projects')+'</button></div>';
   $('.empty-projects button').onclick=()=>{query.value='';filter=$('#filter').value='all';renderCards();saveView();query.focus()}
 }
 prepareMap($('#cards coverage-map'));
 const bookTabs=all('.store-tabs button');
 bookTabs.forEach((b,k)=>b.onclick=()=>{
   bookTabs.forEach(button=>button.setAttribute('aria-pressed',button===b));
   $('store-trend').hidden=k===1;
   $('.book-shot').hidden=k===0
 });
 $('#thesis-body').innerHTML=renderOne(6,0);
 all('.work-item').forEach(article=>{
  const i=+article.dataset.card;
  animObserver.observe(article);
  if(i<2||i===3)return;
  const lab=article.querySelector('.lab'),viz=lab.querySelector('.viz');
  const draw=()=>[,,bidViz,,wordViz,fxViz,calendarViz][i](viz,modes[i]);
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
 const names=L(['Barang','Jasa','Konstruksi'],['Goods','Services','Construction']);
 const cell=k=>`<button class="cat c${k}" aria-label="${names[k]} · ${nf(values[k][0])}" data-k="${k}" style="flex:${values[k][0]}"><span>${names[k]}</span><b>${nf(values[k][0])}</b></button>`;
 v.innerHTML=`<div class="tree year-${m}">${cell(2)}<div style="flex:${total-values[2][0]}">${cell(1)}${cell(0)}</div></div><div class="readout" aria-live="polite"></div>`;
 const show=k=>{v.querySelector('.readout').textContent=names[k]+' · '+nf(values[k][1],1)+L('% bernilai ≥99% HPS','% at ≥99% of the estimate')};
 marks(v,show);show(2)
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
 v.innerHTML=`<div class="bsps-bars">${val.map((n,j)=>`<div style="color:${['var(--positive)','var(--series-b)','var(--negative)'][j]}"><span>${labels[j]}</span><b>${nf(n)} · ${nf(100*n/total,1)}%</b><i style="--length:${100*n/total}%"></i></div>`).join('')}</div><div class="readout">${L('Sentimen setelah penyaringan','Sentiment after filtering')}</div>`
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
 <defs><linearGradient id="area-fx" x2="0" y2="1"><stop stop-color="var(--accent)" stop-opacity=".5"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
 <path d="M0 160 L${line(1)} L749 160 Z" fill="url(#area-fx)"/>
 <polyline points="${line(1)}" stroke="var(--series-b)" stroke-width="1.8" fill="none"/>
 <polyline points="${line(2)}" stroke="var(--series-c)" stroke-width="1.65" stroke-dasharray="5 2" fill="none"/>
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
let openJob = null;
function jobs() {
 const list = $('#jobs');
 list.innerHTML = data[lang].jobs.map((job,i) => `
   <article class="internship">
    <h3><button type="button" id="job-${i}" class="job-heading" aria-expanded="${i===openJob}" aria-controls="job-detail-${i}">
      <span class="org">${job.org}</span>
      <span class="role">${job.peran}</span>
      <span class="period">${job.periode}</span>
      <span class="job-toggle" aria-hidden="true">${icon('plus')}</span>
    </button></h3>
    <div class="jobbody" id="job-detail-${i}" aria-labelledby="job-${i}" ${i===openJob?'':'hidden'}>
      <div>${job.poin.map(s=>'<p>'+s+'</p>').join('')}${i===1?`<a class="job-link textlink" href="${path(data[lang].projects[1])}">${L('Buka dashboard Disperkim','See the Disperkim dashboard')}</a>`:''}</div>
      <div class="shots">${job.photos.map((photo,k)=>`<button type="button" data-image="${k}"><img loading="lazy" alt="${photo.caption}" src="${photo.src}" width="${!k&&i!==1?1080:1920}" height="${!k&&i!==1?1920:i===2?1440:1080}"></button>`).join('')}</div>
    </div>
   </article>`).join('');
 const buttons = [...list.querySelectorAll('.job-heading')];
 buttons.forEach((button,i) => {
   button.onclick = () => {
     openJob = openJob===i ? null : i;
     buttons.forEach((item,k) => {
       item.setAttribute('aria-expanded',k===openJob);
       document.getElementById(item.getAttribute('aria-controls')).hidden = k!==openJob;
     });
     const header = document.querySelector('header.at-opening');
     if (button.getBoundingClientRect().top < header.offsetHeight) button.scrollIntoView({block:'start',behavior:'instant'});
   };
 });
}
function introText(){
 const p=$('#intro'),line=p.dataset[lang],subject=L('mahasiswa Sains Data','data science student');
 const start=line.indexOf(subject);
 if(start>=0){
  const strong=document.createElement('strong');
  strong.textContent=subject;
  p.replaceChildren(line.slice(0,start),strong,line.slice(start+subject.length));
 }
 label($('#world'),L('Lokasi saya di Malang, Indonesia. Geser atau gunakan tombol arah. Tekan Home untuk kembali ke Malang.','My location is Malang, Indonesia. Drag or use the arrow keys. Press Home to return to Malang.'));
 const reset=$('#recenter');
 reset.title=L('Kembali ke Malang','Recenter on Malang');
 label(reset,reset.title);
 label($('#west'),L('Putar ke barat','Rotate west'));
 label($('#east'),L('Putar ke timur','Rotate east'));
 label($('.contact-top'),L('Hubungi saya','Get in touch'));

}
function render(){
 document.documentElement.lang=lang;
 document.querySelector('meta[name="description"]').content=L('Portofolio Wisam Ahmada Tuqo Wahdana, mahasiswa Sains Data Universitas Brawijaya. Proyek saya mencakup peta jangkauan 4G, dashboard penjualan, dan riset harga pangan di Jawa Timur.','Wisam Ahmada Tuqo Wahdana’s data science portfolio includes a 4G coverage map, a retail sales dashboard and research on food prices in East Java.');
 document.title='Wisam Ahmada Tuqo Wahdana • '+L('Sains Data','Data Science');
 tabs.forEach(el=>el.textContent=el.dataset[lang]);
 ['id','en'].forEach(k=>$('#'+k).setAttribute('aria-pressed',lang===k));
 $('#filter').innerHTML=Object.entries(categories).map(([k,v])=>'<option value="'+k+'">'+L(...v)+'</option>').join('');
 $('#filter').value=filter;
 query.placeholder=L('Cari proyek atau teknologi','Search projects or tools');
 label(query,query.placeholder);
 label($('#clear-query'),L('Hapus pencarian','Clear search'));
 label($('#filter'),L('Filter proyek','Filter projects'));label($('#grid'),L('Galeri','Gallery'));label($('#list'),L('Daftar','List'));
 label($('#copy'),L('Salin alamat email','Copy email address'));label($('#prev'),L('Sebelumnya','Previous'));label($('#next'),L('Berikutnya','Next'));
 all('.close').forEach(el=>label(el,L('Tutup','Close')));
 introText();renderCards();jobs();
}
if(Object.hasOwn(categories,params.get('topic')))filter=params.get('topic');
const initialList=params.get('view')==='list';
$('#cards').classList.toggle('rows',initialList);
$('#list').setAttribute('aria-pressed',initialList);
$('#grid').setAttribute('aria-pressed',!initialList);
render();
['id','en'].forEach(k=>$('#'+k).onclick=()=>{
 if(k===lang)return;
 const map=document.getElementById('4g');
 const atMap=map&&map.getBoundingClientRect().top<innerHeight/2&&map.getBoundingClientRect().bottom>innerHeight/2;
 const anchor=highlightedSection();
 lang=k;const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
 render();(atMap?document.getElementById('4g'):anchor)?.scrollIntoView({behavior:'instant'});
});
let searchTimer;
$('#filter').onchange=e=>{clearTimeout(searchTimer);filter=e.target.value;renderCards();saveView()};
$('#clear-query').onclick=()=>{
 clearTimeout(searchTimer);
 query.value='';query.focus({preventScroll:true});renderCards();saveView();
};
query.oninput=()=>{
 $('#clear-query').hidden=!query.value;
 clearTimeout(searchTimer);
 searchTimer=setTimeout(()=>{renderCards();saveView()},130)
};
document.addEventListener('keydown',e=>{
 if(e.key!=='/'||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,select,textarea,dialog')||document.querySelector('dialog[open]'))return;
 e.preventDefault();query.focus({preventScroll:true});query.select();$('#proyek').scrollIntoView()
});
['grid','list'].forEach(k=>$('#'+k).onclick=()=>{
 $('#cards').classList.toggle('rows',k==='list');
 saveView();
 ['grid','list'].forEach(v=>$('#'+v).setAttribute('aria-pressed',k===v));
});
const detail=$('#detail'),gallery=$('#gallery');
let current=0;
function showPhoto(n){
 if(openJob===null)return;
 const photos=data[lang].jobs[openJob].photos;
 current=(n+photos.length)%photos.length;const p=photos[current];
 $('#photo').src=p.src;$('#photo').alt=p.caption;$('#caption').textContent=p.caption;
 if(!gallery.open)gallery.showModal()
}
$('#prev').onclick=()=>showPhoto(current-1);$('#next').onclick=()=>showPhoto(current+1);
// The CV language is an explicit choice, independent of the page language.
const cvPicker=$('.cv-picker');
const cvButton=cvPicker.querySelector('summary');
const cvLinks=all('.cv-options a');
function positionCV(){
 if(!cvPicker.open)return;
 const rect=cvButton.getBoundingClientRect();
 const needed=$('.cv-options').offsetHeight+12;
 cvPicker.classList.toggle('above',innerHeight-rect.bottom<needed&&rect.top>needed+$('#nav').offsetHeight);
}
cvPicker.addEventListener('toggle',positionCV);
window.addEventListener('resize',positionCV);
function closeCV(){
 cvPicker.open=false;
 cvButton.focus({preventScroll:true});
}
// Let the browser follow the PDF link before dismissing the picker.
cvPicker.addEventListener('click',e=>{
 if(e.target.closest('a'))setTimeout(closeCV,0);
});
cvPicker.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&cvPicker.open){e.preventDefault();closeCV();return}
 if(!['ArrowDown','ArrowUp'].includes(e.key))return;
 e.preventDefault();
 cvPicker.open=true;
 positionCV();
 const index=cvLinks.indexOf(e.target);
 const next=e.key==='ArrowDown'?index+1:(index<=0?cvLinks.length-1:index-1);
 cvLinks[next%cvLinks.length].focus();
});
function dismissCV(e){
 if(cvPicker.open&&!cvPicker.contains(e.target))cvPicker.open=false;
}
document.addEventListener('pointerdown',dismissCV);
// Safari can focus the page body on pointer-down inside a link.
document.addEventListener('focusin',e=>{
 if(e.target!==document.body)dismissCV(e);
});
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
 if(el?.matches('#detail .home-button')){detail.close();$('#atas').focus({preventScroll:true})}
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
const menuLinks=all('nav a, .contact-top');
const siteSections=all('main section.wrap.block, #kontak');
function highlightedSection(){
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)return $('#kontak');
 let current=null;
 for(const section of siteSections)if(section.getBoundingClientRect().top<=innerHeight*.33)current=section;
 return current;
}
function track(){
 const current=highlightedSection();
 const id=({skills:'profil',engineering:'proyek'})[current?.id]??current?.id;
 for(const a of menuLinks){
  const active=a.hash==='#'+id;
  if(active===a.classList.contains('current'))continue;
  a.classList.toggle('current',active);
  if(active)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 }
}
addEventListener('scroll',track,{passive:true});
addEventListener('resize',track,{passive:true});
track();
