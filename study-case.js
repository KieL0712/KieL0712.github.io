(()=>{
 const raw=JSON.parse(document.getElementById('study-values').textContent);
 const {id,rows,study,pages,names,repo,root,tools}=raw;
 const $=s=>document.querySelector(s);
 const ind=new URLSearchParams(location.search).get('lang')==='id';
 const L=(id,en)=>ind?id:en;
 const T=s=>s.split('|')[ind?1:0]||s.split('|')[0];
 const link=p=>root+p+'?lang='+(ind?'id':'en');
 const href='https://github.com/KieL0712/'+repo;
 const dataLink=root+'evidence/'+id+'.csv';
 const source=id===0?'mailto:wisamahmada@gmail.com':href;
 const other={1:['#audit',L('Baca hasil audit','See the audit')],2:['https://kiel0712.github.io/Dashboard-Disperkim/',L('Coba demo','Try demo')],3:[root+'dashboard-gempa/',L('Buka dashboard','Open dashboard (in Indonesian)')],4:[href+'/blob/main/reports/LAPORAN.md',L('Baca laporan','Read report')],6:['#instansi',L('Bandingkan instansi','Compare agencies')]};
 const options=names.map((s,k)=>'<option value="'+link(pages[k])+'" '+(k===id?'selected':'')+'>'+T(s)+'</option>').join('')+
   '<option value="'+root+'storebook/?lang='+(ind?'id':'en')+'">Storebook</option>';
 document.documentElement.lang=ind?'id':'en';
 document.body.classList.add('has-study');
 const trail=[
 ["Match school calendars|Cocokkan kalender", "Select 139 days|Pilih 139 hari", "Align the breaks|Samakan awal libur", "Check full weeks|Cek pekan penuh"],
 ["Collect comments|Kumpulkan komentar", "Keep relevant replies|Saring komentar", "Classify sentiment|Tentukan sentimen", "Audit the labels|Audit labelnya"],
 ["Open the demo|Buka arsip demo", "Group by division|Pisahkan per bidang", "Check each target|Cek target laporan", "Count what’s missing|Hitung kekurangannya"],
 ["Combine catalogs|Gabungkan katalog", "Select events|Pilih gempa", "Estimate energy|Hitung energi", "Map nearby events|Petakan gempa sekitar"],
 ["Get ECB rates|Ambil kurs ECB", "Forecast each date|Buat prediksi", "Compare errors|Bandingkan galat", "Resample in blocks|Ambil sampel per blok"],
 ["Read village records|Baca data desa", "Map 4G gaps|Hitung luas tanpa 4G", "Rank the provinces|Urutkan provinsi", "Focus on housing|Batasi ke permukiman"],
 ["Group by year|Pisahkan per tahun", "Compare bids to HPS|Bandingkan dengan HPS", "Use the 2021 mix|Pakai komposisi 2021", "Measure the gap|Hitung selisihnya"]
 ][id];
 const check=[
 'Each period begins on a Monday. I leave out the last six days when I compare full weeks.|Setiap periode dimulai pada hari Senin. Untuk membandingkan pekan penuh, saya menyisihkan enam hari terakhir.',
 'I excluded 4,888 of the original 14,368 comments before classification. The filters removed off-topic posts, language mismatches, spam, duplicates, symbol-only replies and quiz answers. All charts and word counts use the remaining 9,480 comments.|Sebelum memberi label, saya menyisihkan 4.888 dari 14.368 komentar. Di antaranya ada komentar di luar topik, komentar yang tidak memenuhi kriteria bahasa, spam, duplikat, jawaban kuis, dan komentar yang hanya berisi simbol. Seluruh grafik dan hitungan kata menggunakan 9.480 komentar yang tersisa.',
 'When you open the demo, 147 of the 210 required reports are on file. That leaves 63 still due.|Pada awal simulasi, kelima bidang sudah menyerahkan 147 dari 210 laporan wajib. Masih ada 63 laporan yang belum masuk.',
 'Magnitude 5 is the reference for energy. Increasing magnitude by one unit multiplies the energy estimate by about 31.6.|Magnitudo 5 menjadi acuan energi. Jika magnitudo naik satu tingkat, perkiraan energinya menjadi sekitar 31,6 kali lipat.',
 'All four models use the same 750 forecast dates. I also checked how the interval changes with blocks of 20, 40 and 60 forecast dates.|Keempat model memakai 750 tanggal prediksi yang sama. Saya juga memeriksa perubahan interval untuk blok berisi 20, 40, dan 60 tanggal prediksi.',
 'Some village codes share the same prefix. I counted 81,827 records and 81,768 distinct prefixes.|Beberapa kode desa punya awalan yang sama. Dari 81.827 catatan, saya menemukan 81.768 awalan kode yang berbeda.',
 'With the 2021 mix of goods, services and construction, the 2023 share comes to 33.1%.|Dengan porsi barang, jasa, dan konstruksi seperti pada 2021, persentase kontrak yang mendekati HPS pada 2023 menjadi 33,1%.'
 ][id];
 const trailHTML=`<div class="study-trail"><h2>${L('Langkah analisis','How I approached it')}</h2><ol>${trail.map(s=>`<li>${T(s)}</li>`).join('')}</ol><p><strong>${L('Catatan','Note')}</strong> ${T(check)}</p></div>`;
 const nav=$('#topbar'), first=$('#overview');
 nav.innerHTML=`<div class="case-width"><a class="home-button" href="${root||'./'}?lang=${ind?'id':'en'}#atas">${L('Beranda','Home')}</a><a class="case-home" aria-label="${id===0?L('Skripsi','Thesis'):L('Semua proyek','All projects')}" href="${link('index.html')}${id===0?'#skripsi':'#proyek'}"><img src="${root}mark.svg?v=2" alt="WA"><span>${id===0?L('Skripsi','Thesis'):L('Semua proyek','All projects')}</span></a><div class="case-row"><label>${L('Proyek','Projects')}<select aria-label="${L('Pilih proyek','Choose project')}">${options}</select></label><a class="${ind?'':'active'}" href="?lang=en">EN</a><a class="${ind?'active':''}" href="?lang=id">ID</a></div></div>`;
 nav.querySelector('select').onchange=e=>{location.href=e.target.value};
 import('./project-picker.js').catch(() => { /* Keep the native select available offline. */ });
 first.innerHTML=`<div class="case-width"><div class="case-overview"><div><p class="case-kind">${T(study.topic)}</p><h1>${T(study.title)}</h1><p class="case-summary">${T(study.summary)}</p>
 <div class="case-links">${other[id]?'<a href="'+other[id][0]+'">'+other[id][1]+'</a>':''}<a href="${source}">${id===0?L('Hubungi saya','Get in touch'):L('Lihat kode','View code')}</a>${id!==0&&!other[id]?'<a href="'+href+'/blob/main/insights/report.py">'+L('Skrip analisis','Analysis script')+'</a>':''}</div></div>
 <figure class="case-visual"><h2 id="chart-title">${T(study.chart)}</h2><div class="case-switch">${study.modes.length===1?'':study.modes.map((m,i)=>'<button type="button" data-mode="'+i+'">'+T(m)+'</button>').join('')}</div><div id="plot"></div><figcaption aria-live="polite" id="finding"></figcaption><div class="case-data"><button aria-expanded="false" aria-controls="records" id="showrows">${L('Lihat tabel','View table')}</button><a download id="csv" href="${dataLink}">${L('Unduh CSV','Download CSV')}</a></div></figure></div>
 <div id="records" hidden tabindex="0"></div>
 ${trailHTML}<div class="case-method"><div><h2>${id===1?L('Pelabelan sentimen','Sentiment classification'):L('Metode','Method')}</h2><p>${T(study.method)}</p><p class="case-source">${T(study.source)} · ${tools}</p></div><div><h2>${L('Batasan','Limitations')}</h2><p>${T(study.limit)}</p></div></div></div>`;
 const plot=$('#plot'),panel=$('#records'),btn=$('#showrows');
 // A study can give each chart mode its own rows and file through "views".
 const views=(raw.views||[]).map(v=>({rows:v.rows,file:root+'evidence/'+v.file,chart:v.chart}));
 const view=()=>views[mode]||{rows,file:dataLink,chart:study.chart};
 let mode=0;
 function update(){
   plot.innerHTML=drawChart(id,view().rows,mode,ind,plot.clientWidth<490);
   $('#chart-title').textContent=T(view().chart);
   plot.firstElementChild.setAttribute('aria-label',T(view().chart)+' · '+T(study.notes[mode]));
   $('#finding').textContent=T(study.notes[mode]);
   first.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===mode));
 }
 first.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=Number(b.dataset.mode);update();fillTable()});
 const terms={
 "model_label": [
  "Label model",
  "Model label"
 ],
 "reviewed": [
  "Diperiksa ulang",
  "Reviewed"
 ],
 "stance_positive": [
  "Mendukung BSPS",
  "Supports BSPS"
 ],
 "stance_none": [
  "Sikap tidak jelas",
  "No clear stance"
 ],
 "stance_negative": [
  "Mengkritik BSPS",
  "Critical of BSPS"
 ],
 "sentiment": [
  "Sentimen",
  "Sentiment"
 ],
 "comments": [
  "Komentar",
  "Comments"
 ],
 "pct": [
  "Persentase (%)",
  "Share (%)"
 ],
 "year": [
  "Tahun",
  "Year"
 ],
 "positive": [
  "Positif",
  "Positive"
 ],
 "neutral": [
  "Netral",
  "Neutral"
 ],
 "negative": [
  "Negatif",
  "Negative"
 ],
 "division": [
  "Bidang",
  "Division"
 ],
 "target": [
  "Target",
  "Required"
 ],
 "fulfilled": [
  "Sudah masuk",
  "Submitted"
 ],
 "gap": [
  "Belum masuk",
  "Outstanding"
 ],
 "completion_pct": [
  "Capaian (%)",
  "Completion (%)"
 ],
 "missing_lk": [
  "LK tersisa",
  "Outstanding LK"
 ],
 "missing_pi": [
  "PI tersisa",
  "Outstanding PI"
 ],
 "missing_pk": [
  "PK tersisa",
  "Outstanding PK"
 ],
 "share_of_backlog_pct": [
  "Persentase dari seluruh kekurangan (%)",
  "Share of backlog (%)"
 ],
 "magnitude": [
  "Magnitudo",
  "Magnitude"
 ],
 "energy_vs_M5": [
  "Energi relatif terhadap M5 (×)",
  "Energy relative to M5 (×)"
 ],
 "radius_km": [
  "Radius (km)",
  "Radius (km)"
 ],
 "area_km2": [
  "Luas (km²)",
  "Area (km²)"
 ],
 "relative_area_M5": [
  "Luas relatif terhadap M5 (×)",
  "Area relative to M5 (×)"
 ],
 "days": [
  "Hari",
  "Days"
 ],
 "origins": [
  "Tanggal prediksi",
  "Forecast dates"
 ],
 "block": [
  "Panjang blok",
  "Block length"
 ],
 "rmse_delta_pct": [
  "Selisih RMSE (%)",
  "RMSE change (%)"
 ],
 "low_pct": [
  "Batas bawah (%)",
  "Lower bound (%)"
 ],
 "high_pct": [
  "Batas atas (%)",
  "Upper bound (%)"
 ],
 "win_pct": [
  "Lebih akurat (%)",
  "Better than benchmark (%)"
 ],
 "wins": [
  "Jumlah prediksi lebih akurat",
  "Forecasts beating benchmark"
 ],
 "tenders": [
  "Jumlah tender",
  "Tenders"
 ],
 "observed_pct": [
  "Aktual (%)",
  "Observed (%)"
 ],
 "fixed_mix_pct": [
  "Komposisi 2021 (%)",
  "2021 mix (%)"
 ],
 "difference_pp": [
  "Selisih (poin persentase)",
  "Difference (pp)"
 ],
 "category": [
  "Kategori",
  "Category"
 ],
 "goods": [
  "Barang",
  "Goods"
 ],
 "services": [
  "Jasa",
  "Services"
 ],
 "construction": [
  "Konstruksi",
  "Construction"
 ],
 "works": [
  "Konstruksi",
  "Construction"
 ],
 "share_2021_pct": [
  "Porsi tender 2021 (%)",
  "2021 tender share (%)"
 ],
 "near_2021_pct": [
  "Mendekati HPS 2021 (%)",
  "Near estimate in 2021 (%)"
 ],
 "near_2023_pct": [
  "Mendekati HPS 2023 (%)",
  "Near estimate in 2023 (%)"
 ],
 "change_pp": [
  "Perubahan (poin persentase)",
  "Change (pp)"
 ],
 "fixed_contribution_pp": [
  "Kontribusi (poin persentase)",
  "Contribution (pp)"
 ],
 "province": [
  "Provinsi",
  "Province"
 ],
 "records": [
  "Jumlah catatan",
  "Records"
 ],
 "mean_coverage": [
  "Rata-rata cakupan (%)",
  "Mean coverage (%)"
 ],
 "total_km2": [
  "Luas wilayah (km²)",
  "Land area (km²)"
 ],
 "gap_km2": [
  "Wilayah tanpa 4G (km²)",
  "Land without 4G (km²)"
 ],
 "settlement_km2": [
  "Permukiman (km²)",
  "Residential area (km²)"
 ],
 "settlement_gap_km2": [
  "Permukiman tanpa 4G (km²)",
  "Residential area without 4G (km²)"
 ],
 "coverage_pct": [
  "Cakupan berdasarkan luas (%)",
  "Area covered (%)"
 ],
 "land_rank": [
  "Peringkat wilayah",
  "Land rank"
 ],
 "settlement_rank": [
  "Peringkat permukiman",
  "Residential area rank"
 ],
 "positions_gained": [
  "Perubahan peringkat",
  "Places gained"
 ],
 "land_gap_km2": [
  "Wilayah tanpa 4G (km²)",
  "Land without 4G (km²)"
 ],
 "phase": [
  "Periode",
  "Period"
 ],
 "before": [
  "Sebelum libur",
  "Before the break"
 ],
 "break": [
  "Libur sekolah",
  "School break"
 ],
 "after": [
  "Setelah libur",
  "After the break"
 ],
 "first_day": [
  "Tanggal awal",
  "Start date"
 ],
 "last_day": [
  "Tanggal akhir",
  "End date"
 ],
 "complete_weeks": [
  "Pekan penuh",
  "Full weeks"
 ],
 "balanced_days": [
  "Hari dalam pekan penuh",
  "Days in full weeks"
 ],
 "days_outside_weeks": [
  "Hari tersisa",
  "Remaining days"
 ],
 "periods": [
  "Jumlah periode",
  "Periods"
 ],
 "retained_pct": [
  "Hari yang disertakan (%)",
  "Days retained (%)"
 ],
 "first_day_2026": [
  "Tanggal awal 2026",
  "Start date in 2026"
 ],
 "last_balanced_day_2026": [
  "Akhir pekan penuh terakhir (2026)",
  "Last day of full weeks (2026)"
 ],
 "mon": [
  "Sen",
  "Mon"
 ],
 "tue": [
  "Sel",
  "Tue"
 ],
 "wed": [
  "Rab",
  "Wed"
 ],
 "thu": [
  "Kam",
  "Thu"
 ],
 "fri": [
  "Jum",
  "Fri"
 ],
 "sat": [
  "Sab",
  "Sat"
 ],
 "sun": [
  "Min",
  "Sun"
 ]
};
 function columnLabel(key){return terms[key]?L(...terms[key]):key.charAt(0).toUpperCase()+key.slice(1)}
 function cellText(value){
   if(terms[value])return L(...terms[value]);
   if(/^\d{4}-\d{2}-\d{2}$/.test(value))return new Date(value+'T12:00:00Z').toLocaleDateString(L('id-ID','en-GB'),{timeZone:'UTC',year:'numeric',month:'short',day:'numeric'});
   return value;
 }
 function fillTable(){
   const set=view().rows,keys=Object.keys(set[0]);
   const table=document.createElement('table');
   const head=table.createTHead().insertRow();
   keys.forEach(k=>{const th=document.createElement('th');th.scope='col';th.textContent=columnLabel(k);head.append(th)});
   const tbody=table.createTBody();
   set.forEach(r=>{const tr=tbody.insertRow();keys.forEach(k=>{tr.insertCell().textContent=typeof r[k]==='number'?r[k].toLocaleString(ind?'id-ID':'en-US',{maximumFractionDigits:5,useGrouping:k!=='year'}):cellText(r[k])})});
   panel.replaceChildren(table);
   $('#csv').href=view().file;
 }
 fillTable();
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',!panel.hidden);btn.textContent=panel.hidden?L('Lihat tabel','View table'):L('Sembunyikan tabel','Hide table');if(!panel.hidden)panel.scrollIntoView({block:'nearest'})};
 const order=[3,2,5,6,1,4],next=order[(order.indexOf(id)+1)%order.length];
 $('#study-footer').innerHTML=`<div class="case-width case-tail"><a href="${link('index.html')}${id===0?'#skripsi':'#proyek'}">${id===0?L('Skripsi','Thesis'):L('Semua proyek','All projects')}</a><a href="${id===0?link('index.html')+'#proyek':link(pages[next])}">${id===0?L('Lihat proyek','See projects'):L('Berikutnya','Next')+' · '+T(names[next])}</a></div>`;
const plus=raw.more;
const extra=document.createElement('section');
extra.id="detail-study";
extra.className="case-shell";
extra.innerHTML=`<div class="case-width">
<div class="inside-study">
<div><p class="case-kind">${L("Analisis lanjutan","A closer look")}</p>
<h2>${T(plus.title)}</h2><p>${T(plus.summary)}</p>
<p class="more-note">${T(plus.method)}</p></div>
<figure><img width="560" height="310" src="${root}evidence/d${id}-${ind?'id':'en'}.svg" alt="${T(plus.alt)}">
<div class="case-data"><button type="button" id="more-open" aria-controls="more-table" aria-expanded="false">${L('Lihat tabel','View table')}</button>
<a download href="${root}evidence/d${id}.csv">${L('Unduh CSV','Download CSV')}</a>
${id===0?'':id===1?'<a href="evidence/corpus.py" download>'+L('Skrip Python','Python script')+'</a>':'<a href="'+href+'/blob/main/insights/detail.py">'+L('Kode Python','Python code')+' ↗</a>'}</div>
</figure></div>
<div id="more-table" hidden tabindex="0"></div></div>`;
first.after(extra);
const morePanel=extra.querySelector('#more-table'),moreBtn=extra.querySelector('#more-open');
moreBtn.onclick=()=>{
 if(!morePanel.firstChild){
  const moreGrid=document.createElement('table');
  const header=moreGrid.createTHead().insertRow(),body=moreGrid.createTBody();
  Object.keys(plus.rows[0]).forEach(key=>{const th=document.createElement('th');th.scope='col';th.textContent=columnLabel(key);header.append(th)});
  plus.rows.forEach(r=>{
    const row=body.insertRow();
    Object.values(r).forEach(value=>{row.insertCell().textContent=typeof value==='number'?value.toLocaleString(ind?'id-ID':'en-US',{maximumFractionDigits:5}):cellText(value)})
  });
  morePanel.append(moreGrid);
 }
 morePanel.hidden=!morePanel.hidden;moreBtn.setAttribute('aria-expanded',!morePanel.hidden);
 moreBtn.textContent=morePanel.hidden?L('Lihat tabel','View table'):L('Sembunyikan tabel','Hide table');
 if(!morePanel.hidden)morePanel.scrollIntoView({block:'nearest'})
};
if(location.hash==='#detail-study')window.addEventListener('load',()=>requestAnimationFrame(()=>extra.scrollIntoView({block:'start',behavior:'instant'})),{once:true});

 update();new ResizeObserver(update).observe(plot);
})();
