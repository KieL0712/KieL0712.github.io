(()=>{
 const {terms,rows,more}=JSON.parse(document.getElementById('study-values').textContent);
 const id=document.documentElement.lang==='id', L=(a,b)=>id?a:b;
 const pc=(n,total)=> (n*100/total).toLocaleString(id?'id-ID':'en-US',{maximumFractionDigits:1,minimumFractionDigits:1})+'%';
 const el=document.createElement('section');
 el.className='case-shell'; el.id='language';

 const total=rows.reduce((n,r)=>n+r.comments,0),fmt=n=>n.toLocaleString(id?'id-ID':'en-US');
 const yearBox=document.createElement('section');
 yearBox.className='case-shell';yearBox.id='full-model';
 document.querySelector('#overview').after(yearBox);
 yearBox.innerHTML=`<div class="case-width full-grid">
 <div><p class="case-kind">${L('Sentimen per tahun','Sentiment by year')}</p>
 <h2>${L('Bagaimana sentimen berubah?', 'How did sentiment change?')}</h2>
 <p>${L('Pada 2023, hampir dua dari tiga komentar berlabel positif. Setahun kemudian, lebih dari separuh komentar berlabel negatif.', 'In 2023, nearly two in three comments were positive. A year later, more than half were negative.')}</p>
 <p>${L('Pilih tahun untuk melihat jumlah dan persentase tiap sentimen. Data 2026 mencakup komentar hingga 7 Juni.', 'Select a year to compare the three labels. The 2026 data runs through June 7.')}</p></div>
 <div><div class="case-switch" id="year-choice">${[L('Semua','All'),...more.rows.map(r=>r.year)].map(y=>`<button type="button">${y}</button>`).join('')}</div>
 <div aria-live="polite" id="year-data"></div><div class="case-data"><a href="evidence/d1.csv" download>${L('Unduh data tahunan','Download annual counts')}</a><a href="#detail-study">${L('Bandingkan tahun','Compare years')}</a></div></div></div>`;
 const yrBtns=[...yearBox.querySelectorAll('button')];
 function year(k){
  yrBtns.forEach((b,i)=>b.setAttribute('aria-pressed',k===i));
  const data=k?[more.rows[k-1]]:more.rows;
  const v=['positive','neutral','negative'].map(key=>data.reduce((n,r)=>n+r[key],0));
  const n=v.reduce((t,i)=>t+i,0), palette=['var(--positive)','var(--series-b)','var(--negative)'];
  const names=L(['Positif','Netral','Negatif'],['Positive','Neutral','Negative']);
  yearBox.querySelector('#year-data').innerHTML=`<b>${fmt(n)} ${L('komentar','comments')}</b><div class="stack" aria-hidden="true">${v.map((j,i)=>`<span style="background:${palette[i]};width:${j/n*100}%"></span>`).join('')}</div>${v.map((j,i)=>`<div class="layerPair"><span style="color:${palette[i]}">${names[i]}</span><span>${fmt(j)} · ${pc(j,n)}</span></div>`).join('')}`
 }
 yrBtns.forEach((btn,i)=>btn.onclick=()=>year(i));year(0);
 yearBox.after(el);
 const title=L('Kata yang sering muncul','Which words come up most often?');
 el.innerHTML=`<div class="case-width">
   <p class="case-kind">${L('Bahasa dalam 9.480 komentar','Language in 9,480 comments')}</p>
   <h2>${title}</h2>
   <div class="lexGrid">
    <div>
     <div class="case-switch" id="lexNav"><button data-tokens="1">${L('Kata','Words')}</button><button data-tokens="2">${L('Frasa','Phrases')}</button><button data-view="rank">${L('Peringkat','Ranking')}</button></div>
     <div id="cloud" lang="id"></div>
     <div id="rank" hidden></div>
    </div>
    <div class="lexDesc">
      <div id="selectedWord" aria-live="polite"></div>
      <p>${L('Pilih kata atau frasa untuk melihat berapa banyak komentar yang memuatnya. Satu komentar bisa memuat beberapa kata yang berbeda.','Select a word or phrase to see how many comments contain it. A comment can contribute to several counts.')}</p>
      <p class="lexFine">${L('Daftar ini memuat kata dan frasa pilihan yang muncul dalam sedikitnya lima komentar. Saya menghitung setiap kata atau pasangan kata yang berurutan satu kali per komentar, tanpa membedakan huruf besar dan kecil. Tautan dan nama akun yang ditandai tidak ikut dihitung.','The list includes selected terms found in at least five comments. I counted each word or consecutive word pair once per comment, ignoring capitalization, links and account mentions.')}</p>
      <div class="case-data"><a download href="evidence/terms.csv">${L('Unduh data frekuensi','Download frequencies')} ↓</a></div>
    </div>
   </div>
 </div>`;
 const $=s=>el.querySelector(s),buttons=[...el.querySelectorAll('#lexNav button')];
 let size=1,rank=false;
 function pick(t){
  el.querySelectorAll('[data-term]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.term===t.term));
  $('#selectedWord').innerHTML=`<strong lang="id">${t.term}</strong><span>${fmt(t.comments)} / ${fmt(total)} ${L('komentar','comments')} · ${pc(t.comments,total)}</span><div class="freq"><div style="width:${t.pct}%"></div></div>`
 }
 function render(){
  const list=terms.filter(t=>t.tokens===size);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===2?rank:i+1===size));
  buttons[2].textContent=rank?L('Awan kata','Word cloud'):L('Peringkat','Ranking');
  $('#cloud').hidden=rank;$('#rank').hidden=!rank;
  const max=list[0].comments,typ=t=>Math.sqrt(t.comments/max);
  const items=list.slice(0,30).sort((a,b)=>Math.abs(list.indexOf(b)%2-list.indexOf(a)%2)?list.indexOf(b)%2-list.indexOf(a)%2:list.indexOf(a)%2?b.comments-a.comments:a.comments-b.comments);
  $('#cloud').innerHTML=items.map((t,i)=>`<button type="button" data-term="${t.term}" title="${t.comments}" style="--sz:${typ(t)};color:${i%4===0?'var(--positive)':i%4===1?'var(--series-b)':i%4===2?'var(--ink)':'var(--accent)'}">${t.term}</button>`).join('');
  $('#rank').innerHTML=list.map(t=>`<button type="button" data-term="${t.term}"><span lang="id">${t.term}</span><i style="width:${100*t.comments/max}%"></i><b>${fmt(t.comments)}</b></button>`).join('');
  el.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>pick(list.find(t=>t.term===b.dataset.term)));
  pick(list[0])
 }
 buttons.forEach((b,i)=>b.onclick=()=>{if(i===2)rank=!rank;else size=i+1;render()});
 render();
 if(['#language','#full-model'].includes(location.hash))window.addEventListener('load',()=>document.querySelector(location.hash)?.scrollIntoView({behavior:'instant'}),{once:true});
})();
