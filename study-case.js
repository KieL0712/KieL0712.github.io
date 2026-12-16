(()=>{
 const raw=JSON.parse(document.getElementById('study-values').textContent);
 const {id,rows,study,pages,names,repo,root,tools}=raw;
 const $=s=>document.querySelector(s);
 const ind=new URLSearchParams(location.search).get('lang')==='id';
 const L=(id,en)=>ind?id:en;
 const T=s=>s.split('|')[ind?1:0]||s.split('|')[0];
 const link=p=>root+p+(ind?'?lang=id':'');
 const href='https://github.com/KieL0712/'+repo;
 const dataLink=root+'evidence/'+id+'.csv';
 const source=id===0?'mailto:wisamahmada@gmail.com':id===1?'evidence/corpus.py':href;
 const other={1:['#full-model',L('Pilih tahun','Explore by year')],2:['https://kiel0712.github.io/Dashboard-Disperkim/',L('Coba demo','Try demo')],3:['https://gempa-indonesia.streamlit.app/',L('Buka dashboard','Open dashboard')],4:[href+'/blob/main/reports/LAPORAN.md',L('Baca laporan','Read report')],6:['#instansi',L('Bandingkan instansi','Compare agencies')]};
 const options=names.map((s,k)=>'<option value="'+link(pages[k])+'" '+(k===id?'selected':'')+'>'+T(s)+'</option>').join('')+
   '<option value="'+root+'storebook/?lang='+(ind?'id':'en')+'">Storebook</option>';
 document.documentElement.lang=ind?'id':'en';
 document.body.classList.add('has-study');
 const trail=[
 ['School calendars|Kalender sekolah','139 days per year|139 hari per tahun','Align school breaks|Sejajarkan tanggal libur','Compare full weeks|Bandingkan pekan utuh'],
 ['Filter comments|Saring komentar','9,480 comments|9.480 komentar','Classify sentiment|Kelompokkan sentimen','Compare years|Bandingkan tiap tahun'],
 ['Demo archive|Arsip demo','Group by division|Kelompokkan per bidang','Apply report quotas|Periksa target laporan','Count missing reports|Hitung sisa laporan'],
 ['BMKG and USGS|BMKG dan USGS','Filter earthquakes|Saring kejadian','Estimate energy|Perkirakan energi','Map nearby events|Petakan gempa terdekat'],
 ['ECB exchange rates|Kurs ECB','Rolling forecasts|Prediksi bergulir','Compare log errors|Bandingkan galat log','Block bootstrap|Bootstrap blok'],
 ['Village records|Data desa','Estimate uncovered area|Hitung luas tanpa sinyal','Rank 34 provinces|Urutkan 34 provinsi','Rank settlements|Urutkan permukiman'],
 ['Group tenders by year|Kelompokkan per tahun','Compare bids with estimates|Bandingkan harga dengan HPS','Apply 2021 weights|Terapkan bobot 2021','Compare the two results|Bandingkan kedua hasil']
 ][id];
 const check=[
 'Each window starts on a Monday. Restricting the comparison to full weeks drops six days from the final phase.|Setiap periode dimulai hari Senin. Jika hanya pekan utuh yang dihitung, enam hari terakhir tidak disertakan.',
 'I excluded 4,888 of the original 14,368 comments before classification. The filters removed off-topic posts, language mismatches, spam, duplicates, symbol-only replies and quiz answers. All charts and word counts use the remaining 9,480 comments.|Sebelum memberi label, saya menyisihkan 4.888 dari 14.368 komentar. Di antaranya ada komentar di luar topik, komentar yang tidak memenuhi kriteria bahasa, spam, duplikat, jawaban kuis, dan komentar yang hanya berisi simbol. Seluruh grafik dan hitungan kata menggunakan 9.480 komentar yang tersisa.',
 'The demo starts with 147 of 210 reports on file. That leaves 63 to collect.|Pada awal simulasi, kelima bidang sudah menyerahkan 147 dari 210 laporan wajib. Masih ada 63 laporan yang belum masuk.',
 'Magnitude 5 is the reference for energy. Increasing magnitude by one unit multiplies the energy estimate by about 31.6.|Magnitudo 5 menjadi acuan energi. Setiap kenaikan satu tingkat magnitudo membuat perkiraan energi menjadi sekitar 31,6 kali lipat.',
 'All four models use the same 750 forecast dates. I also checked how the interval changes with blocks of 20, 40 and 60 forecast dates.|Keempat model memakai 750 tanggal prediksi yang sama. Saya juga memeriksa perubahan interval untuk blok berisi 20, 40, dan 60 tanggal prediksi.',
 'The 81,827 records contain 81,768 distinct code prefixes. I report the record count separately from unique codes.|Sebanyak 81.827 baris memuat 81.768 awalan kode berbeda. Jumlah baris dan kode unik dilaporkan terpisah.',
 'With the 2021 mix of goods, services and construction, the 2023 share comes to 33.1%.|Jika komposisi barang, jasa, dan konstruksi tetap seperti pada 2021, angka tahun 2023 menjadi 33,1%.'
 ][id];
 const trailHTML=`<div class="study-trail"><h2>${L('Langkah analisis','How I approached it')}</h2><ol>${trail.map(s=>`<li>${T(s)}</li>`).join('')}</ol><p><strong>${L('Catatan','A closer look')}</strong> ${T(check)}</p></div>`;
 const nav=$('#topbar'), first=$('#overview');
 nav.innerHTML=`<div class="case-width"><a class="home-button" href="${root||'./'}?lang=${ind?'id':'en'}#atas">${L('Beranda','Home')}</a><a class="case-home" aria-label="${id===0?L('Skripsi','Thesis'):L('Semua proyek','All projects')}" href="${link('index.html')}${id===0?'#skripsi':'#proyek'}"><img src="${root}mark.svg?v=2" alt="WA"><span>${id===0?L('Skripsi','Thesis'):L('Semua proyek','All projects')}</span></a><div class="case-row"><label>${L('Proyek','Projects')}<select aria-label="${L('Pilih proyek','Choose project')}">${options}</select></label><a class="${ind?'':'active'}" href="?lang=en">EN</a><a class="${ind?'active':''}" href="?lang=id">ID</a></div></div>`;
 nav.querySelector('select').onchange=e=>{location.href=e.target.value};
 import('./project-picker.js').catch(() => { /* Keep the native select available offline. */ });
 first.innerHTML=`<div class="case-width"><div class="case-overview"><div><p class="case-kind">${T(study.topic)}</p><h1>${T(study.title)}</h1><p class="case-summary">${T(study.summary)}</p>
 <div class="case-links">${id===1?'<a href="#language">'+L('Awan kata','Word cloud')+'</a>':''}${other[id]?'<a href="'+other[id][0]+'">'+other[id][1]+'</a>':''}<a href="${source}" ${id===1?"download":""}>${id===0?L('Hubungi saya','Get in touch'):id===1?L('Unduh skrip','Download script'):L('Lihat kode','View code')}</a>${id!==0&&!other[id]?'<a href="'+href+'/blob/main/insights/report.py">'+L('Skrip analisis','Analysis script')+'</a>':''}</div></div>
 <figure class="case-visual"><h2>${T(study.chart)}</h2><div class="case-switch">${study.modes.length===1?'':study.modes.map((m,i)=>'<button type="button" data-mode="'+i+'">'+T(m)+'</button>').join('')}</div><div id="plot"></div><figcaption aria-live="polite" id="finding"></figcaption><div class="case-data"><button aria-expanded="false" aria-controls="records" id="showrows">${L('Lihat tabel','View table')}</button><a download href="${dataLink}">${L('Unduh CSV','Download CSV')}</a></div></figure></div>
 <div id="records" hidden tabindex="0"></div>
 ${trailHTML}<div class="case-method"><div><h2>${id===1?L('Pelabelan sentimen','Sentiment classification'):L('Metode','Method')}</h2><p>${T(study.method)}</p><p class="case-source">${T(study.source)} · ${tools}</p></div><div><h2>${id===1?L('Membaca hasil','Interpreting the counts'):L('Batasan','Limitations')}</h2><p>${T(study.limit)}</p></div></div></div>`;
 const plot=$('#plot'),panel=$('#records'),btn=$('#showrows');
 let mode=0;
 function update(){
   plot.innerHTML=drawChart(id,rows,mode,ind,plot.clientWidth<490);
   plot.firstElementChild.setAttribute('aria-label',T(study.chart)+' · '+T(study.notes[mode]));
   $('#finding').textContent=T(study.notes[mode]);
   first.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===mode));
 }
 first.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=Number(b.dataset.mode);update()});
 const terms={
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
 const keys=Object.keys(rows[0]);
 const table=document.createElement('table');
 const head=table.createTHead().insertRow();
 keys.forEach(k=>{const th=document.createElement('th');th.scope='col';th.textContent=columnLabel(k);head.append(th)});
 const tbody=table.createTBody();
 rows.forEach(r=>{const tr=tbody.insertRow();keys.forEach(k=>{tr.insertCell().textContent=typeof r[k]==='number'?r[k].toLocaleString(ind?'id-ID':'en-US',{maximumFractionDigits:5,useGrouping:k!=='year'}):cellText(r[k])})});
 panel.append(table);
 btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',!panel.hidden);btn.textContent=panel.hidden?L('Lihat tabel','View table'):L('Sembunyikan tabel','Hide table');if(!panel.hidden)panel.scrollIntoView({block:'nearest'})};
 const order=[3,2,5,6,1,4],next=order[(order.indexOf(id)+1)%order.length];
 $('#study-footer').innerHTML=`<div class="case-width case-tail"><a href="${link('index.html')}${id===0?'#skripsi':'#proyek'}">${id===0?L('Skripsi','Thesis'):L('Semua proyek','All projects')}</a><a href="${id===0?link('index.html')+'#proyek':link(pages[next])}">${id===0?L('Lihat proyek','See projects'):L('Berikutnya','Next')+' · '+T(names[next])}</a></div>`;
const plus=raw.more;
const extra=document.createElement('section');
extra.id="detail-study";
extra.className="case-shell";
extra.innerHTML=`<div class="case-width">
<div class="inside-study">
<div><p class="case-kind">${L("Analisis lanjutan","Further analysis")}</p>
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
