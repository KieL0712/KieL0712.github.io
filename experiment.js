(() => {
  const [name, keys, values] = JSON.parse(document.getElementById('experiment-data').textContent)
  const rows = values.map(row => Object.fromEntries(keys.map((key, i) => [key, row[i]])))
  const id = document.documentElement.lang === 'id'
  const t = (indo, en) => id ? indo : en
  const fmt = (n, d=0) => n.toLocaleString(t('id-ID','en-US'), {minimumFractionDigits:d, maximumFractionDigits:d})
  const signed = (n,d=0) => (n>0?'+':'')+fmt(n,d)
  const pct = (n,d=1) => fmt(n,d)+'%'
  const config = {
    validation: [
      t('Uji model','Test the model'), t('Validasi lintas provinsi','Cross-province validation'),
      t('Desa mana yang perlu diperiksa dulu?', 'Which villages should we check first?'),
      t('Di 14.209 dari 81.827 catatan desa, sinyal 4G menjangkau kurang dari 90% wilayah. Bisakah model mengenali desa seperti ini hanya dari luas wilayah dan permukimannya?',
        'Of the 81,827 village records, 14,209 show 4G coverage below 90%. How many could a model identify from the size of each village and its residential area alone?'),
      t('Saya membagi 34 provinsi menjadi lima kelompok. Secara bergiliran, saya melatih model gradient boosting pada empat kelompok dan mengujinya pada kelompok yang tersisa. Model memakai luas wilayah, luas permukiman, dan rasio keduanya. Saya membulatkan kuota tiap provinsi ke atas. Angka untuk pilihan acak adalah nilai harapan. Hasil ini membantu menyaring data desa. Pemilihan lokasi menara masih perlu kajian lain.',
        'I split 34 provinces into five groups. Each group took a turn as the test set while I trained a gradient boosting model on the other four. It uses land area, settlement area and their ratio. Each province’s quota rounds up. Random selection shows the expected count. This test measures how well the model screens archived records. Tower placement would require more information.')
    ],
    scenarios: [
      t('Atur prioritas','Plan submissions'), t('Simulasi arsip demo','Demo archive simulation'),
      t('Bidang mana yang perlu dibantu dulu?', 'Which division needs help first?'),
      t('Masih ada 63 dari 210 laporan yang belum masuk. Kalau tim bisa menyelesaikan 15 laporan lagi, bidang mana yang didahulukan? Yang paling jauh dari target secara persentase atau yang paling banyak kekurangan laporan?',
        'The demo archive has 147 of 210 required reports. If staff can finish 15 more, should they start with the lowest completion rate or the largest backlog?'),
      t('Setiap kali satu laporan masuk, simulasi menghitung ulang urutan prioritas. Jika hasilnya sama, nama bidang diurutkan sesuai abjad. Agar semua bidang mencapai 80% dari target, tim perlu menyelesaikan setidaknya 31 laporan sesuai kebutuhan tiap bidang. Arsip asli tetap sama.',
        'Each report fills one outstanding requirement. Priorities update after every report, with ties broken alphabetically. Getting every division to 80% requires at least 31 more reports in the right places. This simulation leaves the archive unchanged.')
    ],
    windows: [
      t('Uji durasi','Explore time limits'),t('Cakupan waktu katalog','Time span of the catalog'),
      t('Berapa lama gempa susulan bisa diamati?', 'How much follow-up time do we have?'),
      t('Setelah gempa bermagnitudo 7,0, rentang pencarian gempa susulan mencapai sekitar 918 hari. Katalog di dashboard hanya mencakup 365 hari terakhir. Geser magnitudo untuk melihat berapa lama kejadian bisa dipantau.',
        'For an M7.0 earthquake, the dashboard searches for nearby events over roughly 918 days. Its catalog goes back just 365 days. Change the magnitude to see when the search starts to outgrow the catalog.'),
      t('Radius dan durasi mengikuti rumus Gardner–Knopoff di dashboard. Simulasi menganggap data tersedia tanpa jeda sampai tanggal terakhir katalog. Persentase hanya mengukur waktu yang tercakup. Jumlah dan peluang gempa susulan tidak dapat disimpulkan dari angka ini.',
        'The search radius and duration use the dashboard’s Gardner–Knopoff formula. This illustration assumes continuous data up to the catalog cutoff. The percentage measures elapsed time alone. It cannot tell us how many aftershocks occurred or how likely they are.')
    ],
    adaptive: [
      t('Uji kombinasi','Compare forecasts'),t('Pengujian historis','Historical backtest'),
      t('Apakah menggabungkan prediksi membantu?', 'Does averaging forecasts help?'),
      t('Saya mulai dengan rata-rata lima prediksi kurs. Lalu saya memberi bobot lebih besar pada model yang lebih akurat dalam 63 atau 126 prediksi terakhir. Sebagai acuan, saya memakai kurs hari ini untuk memperkirakan kurs mendatang.',
        'I averaged five exchange rate forecasts, then tried giving more weight to models with smaller errors over the last 63 or 126 forecasts. The benchmark carries today’s rate forward.'),
      t('Untuk tiap jangka waktu, saya memilih dari 750 tanggal yang tersedia. Saya hanya memakai tanggal ketika hasil dari setidaknya 126 prediksi sebelumnya sudah diketahui. Semua model diuji pada tanggal yang sama. Bobotnya berbanding terbalik dengan rata-rata kuadrat galat log. Untuk menghitung interval 95%, saya memakai bootstrap blok melingkar berpasangan dengan 2.000 pengulangan.',
        'From 750 dates per horizon I kept only those with 126 outcomes already known before the forecast. Every model uses the same test dates within a horizon. Adaptive weights use inverse mean squared log error. The 95% intervals use 2,000 paired circular block bootstrap samples.')
    ]
  }
  const [action, kicker, title, intro, method] = config[name]
  // On the earthquake page the live dashboard stays the first action.
  document.querySelector('#overview .case-links').insertAdjacentHTML(name==='windows'?'beforeend':'afterbegin','<a href="#experiment">'+action+'</a>')
  const section = document.createElement('section')
  section.id='experiment'
  section.className='case-shell'
  section.setAttribute('aria-labelledby','exp-title')
  section.innerHTML=`<div class="case-width exp-layout"><div class="exp-text"><p class="case-kind">${kicker}</p>
    <h2 id="exp-title">${title}</h2><p class="case-summary">${intro}</p>
    <details><summary>${t('Cara menghitung','How it works')}</summary><p>${method}</p></details>
    <div class="exp-download">${['py','csv'].map(ext=>`<a download href="evidence/lab/${name}.${ext}">↓ ${ext==='py'?t('Skrip Python','Python script'):t('Hasil CSV','Results CSV')}</a>`).join('')}</div></div>
    <div class="exp-board"><div class="exp-controls"></div><div class="exp-output" aria-live="polite" aria-atomic="true"></div></div></div>`
  document.getElementById('overview').after(section)
  const controls = section.querySelector('.exp-controls')
  const output = section.querySelector('.exp-output')
  const state = {}
  function choices(key, label, options, initial, format=String) {
    state[key]=initial
    controls.insertAdjacentHTML('beforeend',`<div><span>${label}</span><div class="case-switch" role="group" aria-label="${label}">${options.map(v=>`<button type="button" aria-pressed="${v===initial}">${format(v)}</button>`).join('')}</div></div>`)
    const items=controls.lastElementChild.querySelectorAll('button')
    items.forEach((button,i)=>button.onclick=()=>{
      state[key]=options[i]
      items.forEach(b=>b.setAttribute('aria-pressed',b===button))
      update()
    })
  }
  function slider(key,label,min,max,initial,format) {
    state[key]=initial
    controls.insertAdjacentHTML('beforeend',`<label class="exp-slider">${label}<strong>${format(initial)}</strong>
      <input type="range" min="${min}" max="${max}" value="${initial}" aria-label="${label}" aria-valuetext="${format(initial)}"></label>`)
    const input=controls.lastElementChild.querySelector('input')
    input.oninput=()=>{
      state[key]=Number(input.value)
      input.previousElementSibling.textContent=format(state[key])
      input.setAttribute('aria-valuetext',format(state[key]))
      update()
    }
  }
  const metric=(value,caption)=>`<div class="exp-metric"><strong>${value}</strong><span>${caption}</span></div>`
  const note=text=>`<p class="exp-note">${text}</p>`
  const bar=(label,detail,width,extra=0,color='')=>`<div class="exp-bar"><span>${label}</span><b>${detail}</b><div aria-hidden="true"><i class="${color}" style="width:${width}%"></i><i class="added" style="width:${extra}%"></i></div></div>`
  function validation() {
    const provinces=[...new Set(rows.map(r=>r.province))]
    controls.insertAdjacentHTML('beforeend',`<label>${t('Wilayah','Region')}<select><option value="">${t('Semua provinsi','All provinces')}</option>${provinces.map(p=>'<option>'+p+'</option>').join('')}</select></label>`)
    controls.querySelector('select').onchange=e=>{state.province=e.target.value;update()}
    choices('budget',t('Persentase yang diperiksa per provinsi','Share checked per province'),[5,10,20,30],10,n=>n+'%')
    return ()=>{
      const data=rows.filter(r=>r.budget_pct===state.budget && (!state.province||state.province===r.province))
      const sum=k=>data.reduce((a,r)=>a+r[k],0)
      const checked=sum('checked'), model=sum('model'), low=sum('low'), diff=model-sum('area')
      const wins=data.filter(r=>r.model>r.area).length, ties=data.filter(r=>r.model===r.area).length
      const caption=t(`selisih temuan antara model dan urutan desa terluas setelah memeriksa ${fmt(checked)} catatan`,`difference in low-coverage records found by the model versus checking the largest villages first (${fmt(checked)} records reviewed)`)
      const methods=[['model',t('Model tanpa data sinyal','Model without signal data'),'added'],['area',t('Wilayah terluas dulu','Largest area first'),''],['expected_random',t('Acak (perkiraan)','Random (expected)'),'muted']]
      output.innerHTML=metric(signed(diff),caption)+
        `<p class="exp-axis">${t('Catatan terpilih dengan cakupan di bawah 90%','Selected records with coverage below 90%')}</p>`+
        methods.map(([k,label,c])=>bar(label,fmt(sum(k),k==='expected_random'?1:0)+' · '+pct(100*sum(k)/checked),100*sum(k)/checked,0,c)).join('')+
        note(low?t(`Model menemukan <b>${fmt(model)} dari ${fmt(low)}</b> catatan desa dengan cakupan 4G di bawah 90% (${pct(100*model/low)}).`,`The model found <b>${fmt(model)} of ${fmt(low)}</b> low-coverage records (${pct(100*model/low)}).`):t('Tidak ada catatan dengan cakupan di bawah 90% di provinsi ini.','No records here have coverage below 90%.'))+
        (state.province?'':note(t(`Dibandingkan dengan urutan desa terluas, model menemukan lebih banyak kasus di ${wins} provinsi, sama banyak di ${ties}, dan lebih sedikit di ${data.length-wins-ties}.`,`Against area ranking, the model did better in ${wins} provinces, tied in ${ties} and did worse in ${data.length-wins-ties}.`)))
    }
  }
  function scenarios() {
    slider('count',t('Laporan tambahan','Additional reports'),0,63,15,n=>'+'+n)
    choices('policy',t('Dahulukan','Prioritize'),['lowest_share','largest_gap'],'lowest_share',
      p=>p==='lowest_share'?t('Persentase terendah','Lowest rate'):t('Sisa laporan terbanyak','Largest backlog'))
    return ()=>{
      const data=rows.filter(r=>r.additional===state.count)
      const chosen=data.filter(r=>r.policy===state.policy)
      const floor=group=>pct(Math.min(...group.map(r=>r.pct)))
      const other=floor(data.filter(r=>r.policy!==state.policy))
      output.innerHTML=metric(floor(chosen),t(`merupakan persentase terendah di antara kelima bidang. Dengan strategi lain, angka terendahnya ${other}.`,`lowest division completion rate. The other strategy gives ${other}.`))+
        chosen.map(r=>bar(r.division==='UPT PALD'?r.division:r.division.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()),`<em>+${r.assigned}</em> · ${r.after}/${r.target} · ${pct(r.pct)}`,100*r.before/r.target,100*r.assigned/r.target)).join('')+
        note(t(`<b>${147+state.count}/210</b> laporan masuk, ${63-state.count} tersisa. Biru menunjukkan tambahan pada setiap bidang.`,`<b>${147+state.count}/210</b> reports filed, ${63-state.count} outstanding. Blue shows new reports in each division.`))
    }
  }
  function windows() {
    slider('mag',t('Magnitudo','Magnitude'),40,92,70,n=>'M'+fmt(n/10,1))
    choices('age',t('Hari sejak gempa utama','Days since the main shock'),[1,7,30,90,180,365],365)
    return ()=>{
      const sample=rows.filter(r=>r.age_days===state.age)
      const r=sample.find(r=>r.magnitude===state.mag/10)
      output.innerHTML=metric(pct(r.time_pct),t(`waktu teramati dalam radius ${fmt(r.radius_km,1)} km`,`of the search period observed within ${fmt(r.radius_km,1)} km`))+
        `<div class="exp-window"><div style="width:${r.time_pct}%"></div></div>
        <div class="exp-ends"><span>${t('Teramati','Observed')}<b>${fmt(r.covered_days,1)} ${t('hari','days')}</b></span><span>${t('Tersisa','Remaining')}<b>${fmt(r.remaining_days,1)} ${t('hari','days')}</b></span></div>`+
        note(t(`Rentang pencarian M${fmt(r.magnitude,1)} adalah <b>${fmt(r.window_days,1)} hari</b>. Mulai M5,8 pada skala ini, durasinya melebihi 365 hari.`,`The M${fmt(r.magnitude,1)} search spans <b>${fmt(r.window_days,1)} days</b>. Starting at M5.8 on this scale, the window exceeds 365 days.`))+
        `<p class="exp-axis">${t('Perbandingan untuk gempa yang terjadi pada hari yang sama','Coverage for earthquakes on the same date')}</p>`+
        [5,6,7,8].map(m=>{const v=sample.find(row=>row.magnitude===m);return bar('M'+fmt(m,1),pct(v.time_pct),v.time_pct,0,m===r.magnitude?'added':'')}).join('')+
        note(t('Persentase ini menunjukkan berapa lama gempa bisa diamati. Peluang terjadinya gempa susulan tidak bisa disimpulkan dari angka ini.','Time coverage does not indicate aftershock probability.'))
    }
  }
  function adaptive() {
    choices('days',t('Jangka waktu prediksi (hari bursa)','Forecast horizon (trading days)'),[1,5,20],20)
    choices('block',t('Panjang blok','Block length'),[20,40,60],20)
    const label = m=>({
      'Equal blend':t('Bobot sama','Equal blend'),
      'Adaptive 63':t('Adaptif 63','Adaptive 63'),
      'Adaptive 126':t('Adaptif 126','Adaptive 126'),
      'ETS (Holt teredam)':'ETS',
    })[m]||m
    return ()=>{
      const data=rows.filter(r=>r.days===state.days&&r.block===state.block&&r.model!=='Random walk')
        .sort((a,b)=>a.log_rmse_delta_pct-b.log_rmse_delta_pct)
      const best=data[0]
      const min=Math.floor(Math.min(...data.map(r=>r.lo))),max=Math.ceil(Math.max(...data.map(r=>r.hi)))
      const pos=x=>100*(x-min)/(max-min)
      const interval=r=>signed(r.lo,2)+'% '+t('s.d.','to')+' '+signed(r.hi,2)+'%'
      output.innerHTML=metric(pct(best.log_rmse_delta_pct,2),t(`${label(best.model)} mencatat galat log terendah pada ${best.n} tanggal uji.`,`${label(best.model)} had the lowest log RMSE across ${best.n} test dates.`))+
        `<p class="exp-axis">${t('Perubahan RMSE log terhadap random walk','Log RMSE change vs. random walk')}</p>
        <div class="exp-forest" style="--zero:${pos(0)}%">
          <div class="exp-scale"><span></span><div><span>${min}%</span><span>0</span><span>+${max}%</span></div></div>
          ${data.map(r=>`<div class="exp-row" title="${interval(r)}"><span>${label(r.model)}</span>
          <div aria-hidden="true"><i style="left:${pos(r.lo)}%;width:${pos(r.hi)-pos(r.lo)}%"></i><b style="left:${pos(r.log_rmse_delta_pct)}%"></b></div>
          <strong>${signed(r.log_rmse_delta_pct,2)}%</strong></div>`).join('')}
        </div>`+
        note(t('Nilai di sebelah kiri nol menandakan galat yang lebih kecil. Garis menunjukkan interval 95%.','Left of zero means a smaller error. Lines show 95% intervals.'))+
        note(t(`Interval ${label(best.model)} <b>${interval(best)}</b> mencakup nol. Keunggulannya atas random walk masih belum pasti.`,
          `The ${label(best.model)} interval of <b>${interval(best)}</b> includes zero. Its advantage over the random walk remains uncertain.`))
    }
  }
  const update=({validation,scenarios,windows,adaptive})[name]()
  update()
  window.addEventListener('load',()=>{
    if(location.hash==='#experiment') requestAnimationFrame(()=>section.scrollIntoView({behavior:'instant'}))
  },{once:true})
})()
