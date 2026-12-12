(()=>{
 const {terms,rows}=JSON.parse(document.getElementById('study-values').textContent);
 const id=document.documentElement.lang==='id', L=(a,b)=>id?a:b;
 const pc=(n,total)=> (n*100/total).toLocaleString(id?'id-ID':'en-US',{maximumFractionDigits:1,minimumFractionDigits:1})+'%';
 const el=document.createElement('section');
 el.className='case-shell'; el.id='language';
 document.querySelector('#overview').after(el);
 const names=L(['Positif','Netral','Negatif'],['Positive','Neutral','Negative']);
 const colors=['#64dfbe','#87bfff','#ff947b'];
 const reasons=L(['Topik lain','Sapaan atau respons umum','Orang atau video','Pertanyaan','Permintaan bantuan','Keterangan faktual','Sikap tidak jelas'],['Other topics','Greetings or reactions','People or videos','Questions','Requests for help','Factual remarks','Unclear stance']);
 const title=L('Kata yang sering muncul','The words people use');
 el.innerHTML=`<div class="case-width">
   <p class="case-kind">${L('Bahasa dalam 510 komentar','Language in 510 comments')}</p>
   <h2>${title}</h2>
   <div class="lexGrid">
    <div>
     <div class="case-switch" id="lexNav"><button data-tokens="1">${L('Kata','Words')}</button><button data-tokens="2">${L('Frasa','Phrases')}</button><button data-view="rank">${L('Peringkat','Ranking')}</button></div>
     <div id="cloud" lang="id"></div>
     <div id="rank" hidden></div>
    </div>
    <div class="lexDesc">
      <div id="selectedWord" aria-live="polite"></div>
      <p>${L('Pilih kata untuk melihat berapa komentar yang memuatnya. Kata “semoga” bisa menyertai doa umum maupun dukungan terhadap program. Frekuensi saja belum menentukan sentimen.','Select a term to see its reach. “Semoga” expresses a wish, which may be a general blessing or support for the programme. Frequency alone cannot tell the difference.')}</p>
      <p class="lexFine">${L('Kosakata pilihan, minimal lima komentar. Huruf diseragamkan ke huruf kecil. Tiap kata atau pasangan kata berurutan dihitung satu kali per komentar. Variasi ejaan dipisahkan.','Selected terms in at least five comments. Lowercase words and adjacent word pairs count once per comment. Spelling variants remain separate.')}</p>
      <div class="case-data"><a download href="evidence/terms.csv">${L('Unduh frekuensi','Download frequencies')} ↓</a></div>
    </div>
   </div>
   <div class="lexGrid contextGrid">
    <div>
     <p class="case-kind">${L('Sampel berstrata','Stratified sample')}</p>
     <h2>${L('Bagaimana label berubah?','How labels shift')}</h2>
     <div class="case-switch" id="scope"><button>${L('Semua · 510','All · 510')}</button><button>${L('Tanpa kasus ambigu · 440','Exclude uncertain · 440')}</button></div>
     <div id="sensitivity" aria-live="polite"></div>
     <p>${L('Ada 70 label kontekstual yang meragukan, termasuk 7 dari 10 label negatif. Jumlah kritik sangat sensitif terhadap keputusan pada kasus ini.','Of 70 uncertain classifications, seven fall among the ten negative contextual labels. The count of critical comments depends heavily on these decisions.')}</p>
    </div>
    <div>
     <p class="case-kind">${L('Lapis 2 · Semua kasus','Layer 2 · All cases')}</p>
     <h2>${L('Mengapa 363 netral?','Why 363 neutral labels?')}</h2>
     <div class="reasonList">${[126,76,69,50,21,14,7].map((n,i)=>`<div><span>${reasons[i]}</span><b>${n}</b><i style="width:${100*n/126}%"></i></div>`).join('')}</div>
     <p>${L('Permohonan renovasi belum tentu mengkritik BSPS. Keluhan tentang KPR juga bisa mengarah ke bank. Pisahkan relevansi topik sebelum menafsirkan opini tentang program.','A request for repairs may express need alone. A complaint about mortgage costs may target a bank. Separate relevance from sentiment before estimating views on BSPS.')}</p>
    </div>
   </div>
   <div class="layerBreak"><p class="case-kind">${L('Lapis 1 · 9.480 komentar berlabel','Layer 1 · 9,480 labelled comments')}</p>
    <h2>${L('Pola di seluruh data model','Patterns in the full model output')}</h2>
    <p>${L('Grafik berikut memakai hasil klasifikasi otomatis, termasuk komentar di luar topik. Sampel 510 komentar tidak menggantikan label untuk seluruh data.','The following charts use automated labels and include off-topic discussions. The 510 sampled comments do not replace labels for the full dataset.')}</p></div>
 </div>`;
 const $=s=>el.querySelector(s),buttons=[...el.querySelectorAll('#lexNav button')];
 let size=1,rank=false;
 function pick(t){
  el.querySelectorAll('[data-term]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.term===t.term));
  $('#selectedWord').innerHTML=`<strong lang="id">${t.term}</strong><span>${t.comments} / 510 ${L('komentar','comments')} · ${pc(t.comments,510)}</span><div class="freq"><div style="width:${t.pct}%"></div></div>`
 }
 function render(){
  const list=terms.filter(t=>t.tokens===size);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===2?rank:i+1===size));
  buttons[2].textContent=rank?L('Awan kata','Word cloud'):L('Peringkat','Ranking');
  $('#cloud').hidden=rank;$('#rank').hidden=!rank;
  const max=list[0].comments,typ=t=>Math.sqrt(t.comments/max);
  const items=list.slice(0,30).sort((a,b)=>Math.abs(list.indexOf(b)%2-list.indexOf(a)%2)?list.indexOf(b)%2-list.indexOf(a)%2:list.indexOf(a)%2?b.comments-a.comments:a.comments-b.comments);
  $('#cloud').innerHTML=items.map((t,i)=>`<button type="button" data-term="${t.term}" title="${t.comments}" style="--sz:${typ(t)};color:${i%4===0?'#7ddfc4':i%4===1?'#9ac8f5':i%4===2?'#efefef':'#ffd27b'}">${t.term}</button>`).join('');
  $('#rank').innerHTML=list.map(t=>`<button type="button" data-term="${t.term}"><span lang="id">${t.term}</span><i style="width:${100*t.comments/max}%"></i><b>${t.comments}</b></button>`).join('');
  el.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>pick(list.find(t=>t.term===b.dataset.term)));
  pick(list[0])
 }
 buttons.forEach((b,i)=>b.onclick=()=>{if(i===2)rank=!rank;else size=i+1;render()});
 const scope=[...el.querySelectorAll('#scope button')];
 function sensitivity(k){
  scope.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  const sample=k?440:510;
  const groups=k?[[137-34,363-29,10-7]]:[rows.map(r=>r.positif+r.netral+r.negatif),[137,363,10]];
  $('#sensitivity').innerHTML=groups.map((a,j)=>`<div class="layer"><b>${L('Lapis','Layer')} ${k?2:j+1} · ${sample}</b><div class="stack" aria-hidden="true">${a.map((n,i)=>`<span style="width:${n*100/sample}%;background:${colors[i]}"></span>`).join('')}</div>${a.map((n,i)=>`<div class="layerPair"><span style="color:${colors[i]}">${names[i]}</span><span>${n} · ${pc(n,sample)}</span></div>`).join('')}</div>`).join('')
 }
 scope.forEach((b,i)=>b.onclick=()=>sensitivity(i));sensitivity(0);render()
})();
