'use strict';
// Bare URLs open in English, like the rest of the portfolio. Indonesian carries ?lang=id.
const indo = new URLSearchParams(location.search).get('lang') === 'id';
const en = !indo;
const word = (indonesian, english) => en ? english : indonesian;
const locale = word('id-ID','en-US');
const f = (v, n=0) => v.toLocaleString(locale,{minimumFractionDigits:n,maximumFractionDigits:n});
const pct=(v,n=2)=>f(v,n)+'%';
const get=id=>document.getElementById(id);
const month=(s, short=false)=>new Intl.DateTimeFormat(locale,{month:short?'short':'long',timeZone:'UTC'}).format(new Date(s+'-01T00:00:00Z'));
const signed=(v,n=1)=>(v>0?'+':v<0?'−':'')+f(Math.abs(v),n);
if(indo){
  document.documentElement.lang='id';
  document.title='Keterlambatan kiriman dari Jakarta | Wisam Ahmada';
  const desc='Dari 6.242 kiriman First Logistics asal Jakarta pada 2023, sebanyak 1.225 terlambat. Lihat perbandingan antarbulan dan laporan pelanggan di WhatsApp dan Instagram.';
  document.querySelector('meta[name="description"]').content=desc;
  document.querySelector('meta[property="og:description"]').content=desc;
  document.querySelector('meta[property="og:title"]').content=document.title;
  document.querySelectorAll('[data-id]').forEach(el=>el.textContent=el.dataset.id);
  document.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',el.dataset.label));
  document.querySelector('.pill[aria-current=page]').setAttribute('href','?lang=id');
  // Keep Indonesian when moving to the other portfolio pages.
  document.querySelectorAll('a[href^="../"]').forEach(a=>{const u=a.getAttribute('href');if(/\.html$|\/$/.test(u))a.setAttribute('href',u+'?lang=id');});
}
document.querySelectorAll('.language-nav a').forEach(a=>{
  if(a.dataset.language===document.documentElement.lang)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
});
const labels={terlambat:word('Paket terlambat','Delayed parcel'),rusak:word('Paket rusak','Damaged parcel'),salah_alamat:word('Salah alamat','Wrong address'),pelacakan:word('Pelacakan resi','Tracking issue'),hilang:word('Paket hilang','Lost parcel'),informasi:word('Kecepatan informasi','Information response time'),sikap:word('Sikap petugas','Staff conduct')};
function render(data){
  const a=data.annual, rows=data.months;
  let metric='rate',active=4;
  get('v1').textContent=f(a.orders);get('v2').textContent=f(a.late);get('v3').textContent=pct(a.weighted_rate);
  function draw(){
    const host=get('chart'),w=Math.max(230,host.clientWidth),h=host.clientHeight,L=36,R=w-6,B=h-25,T=10;
    const rate=metric==='rate',max=rate?40:250,step=(R-L)/rows.length;
    const y=v=>B-(B-T)*v/max, value=r=>rate?r.rate:r.late;
    const origin='viewBox="0 0 '+w+' '+h+'"';
    let svg='<svg '+origin+' role="group" aria-label="'+word('Kinerja pengiriman bulanan','Monthly shipment performance')+'">';
    for(let t=0;t<=max;t+=rate?10:50){
      svg+='<path d="M'+L+' '+y(t)+'H'+R+'" stroke="#232B36"/><text x="'+(L-4)+'" y="'+(y(t)+4)+'" text-anchor="end" fill="#A6B0BD" font-size="11">'+t+(rate?'%':'')+'</text>';
    }
    rows.forEach((r,i)=>{
      const x=L+(i+.5)*step,color=i===active?'#FFC53D':i===10?'#5B8ED0':'#6E7A8A';
      const title=month(r.month)+', '+(rate?pct(r.rate):f(r.late));
      svg+='<g data-i="'+i+'" role="button" tabindex="0" aria-label="'+title+'" aria-pressed="'+(i===active)+'" style="cursor:pointer"><title>'+title+'</title><rect x="'+(x-step*.46)+'" y="'+T+'" width="'+(step*.92)+'" height="'+(B-T)+'" fill="transparent"/><rect x="'+(x-step*.31)+'" y="'+y(value(r))+'" width="'+(step*.62)+'" height="'+(B-y(value(r)))+'" rx="2" fill="'+color+'"/></g>';
      if(w>460||i%2===0)svg+='<text x="'+x+'" y="'+(h-6)+'" fill="#A6B0BD" font-size="11" text-anchor="middle">'+month(r.month,true)+'</text>';
    });
    if(rate)svg+='<path pointer-events="none" d="M'+L+' '+y(a.weighted_rate)+'H'+R+'" stroke="#E9EDF2" stroke-dasharray="4 3"/>';
    host.innerHTML=svg+'</svg>';
    const r=rows[active];
    get('chart-note').textContent=month(r.month)+' · '+f(r.late)+word(' terlambat dari ',' late out of ')+f(r.orders)+' ('+pct(r.rate)+'). '+(rate?word('Garis putus-putus = tingkat tahunan.','Dashed line = annual late rate.'):'');
    get('rate').setAttribute('aria-pressed',rate);get('count').setAttribute('aria-pressed',!rate);
  }
  function selectBar(e){
    if(e.type==='keydown'&&![' ','Enter'].includes(e.key))return;
    const g=e.target.closest('[data-i]');if(!g)return;
    e.preventDefault();active=Number(g.dataset.i);draw();
    if(e.type==='keydown')get('chart').querySelector('[data-i="'+active+'"]').focus();
  }
  get('chart').onclick=selectBar;get('chart').onkeydown=selectBar;
  for(const m of ['rate','count'])get(m).onclick=()=>{metric=m;draw();};
  for(const r of rows)for(const id of ['from','to'])get(id).add(new Option(month(r.month),r.month));
  get('from').value='2023-04';get('to').value='2023-05';
  function compare(){
    const b=rows.find(r=>r.month===get('from').value),c=rows.find(r=>r.month===get('to').value);
    const list=[[word('Volume','Shipments'),f(b.orders),f(c.orders)],[word('Terlambat','Late'),f(b.late),f(c.late)],[word('Tingkat terlambat','Late rate'),pct(b.rate),pct(c.rate)]];
    get('compare').innerHTML='<table><thead><tr><th>'+word('Ukuran','Metric')+'</th><th>'+month(b.month,true)+'</th><th>'+month(c.month,true)+'</th></tr></thead><tbody>'+list.map(v=>'<tr>'+v.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
    const volume=(c.orders-b.orders)*(b.rate+c.rate)/200,risk=(c.rate-b.rate)*(c.orders+b.orders)/200;
    const parts=[[word('Pengaruh volume','Volume contribution'),volume],[word('Pengaruh tingkat terlambat','Rate contribution'),risk],[word('Perubahan bersih','Net change'),c.late-b.late]];
    const max=Math.max(1,...parts.map(p=>Math.abs(p[1])));
    get('components').innerHTML=parts.map(([label,v])=>{const width=Math.abs(v)/max*48;return '<div class="component"><div><span>'+label+'</span><b>'+signed(v)+' '+word('resi','parcels')+'</b></div><div class="diverge"><i style="left:'+(v<0?50-width:50)+'%;width:'+width+'%;background:'+(v<0?'var(--blue)':'var(--gold)')+'"></i></div></div>';}).join('');
  }
  get('from').onchange=compare;get('to').onchange=compare;
  function complaints(){
    const channel=get('channel').value;
    const series=data.complaints.map(r=>({name:labels[r.category],old:channel==='all'?r.y2022:r[channel+'_2022'],now:channel==='all'?r.y2023:r[channel+'_2023']})).sort((a,b)=>b.now-a.now);
    const max=Math.max(...series.flatMap(r=>[r.old,r.now]));
    get('complaints').innerHTML='<div class="compgrid">'+series.map(r=>'<div><div class="complabel"><span>'+r.name+'</span><small>Δ '+signed(r.now-r.old,0)+'</small></div>'+[r.old,r.now].map((v,i)=>'<div class="compbar"><span class="rail"><i style="width:'+100*v/max+'%;background:'+(i?'var(--gold)':'var(--blue)')+'"></i></span><strong><span class="sr">'+(2022+i)+' </span>'+f(v)+'</strong></div>').join('')+'</div>').join('')+'</div>';
    const totals=series.reduce(([a,b],r)=>[a+r.old,b+r.now],[0,0]);
    get('complaint-note').textContent=word('Semua kategori pada pilihan ini: ','All categories in this selection: ')+f(totals[0])+' (2022) · '+f(totals[1])+' (2023).';
  }
  get('channel').onchange=complaints;
  function scenario(){
    const p=Number(get('share').value),saved=Math.round(data.indicators.top_late*p/100);
    get('share-out').textContent=pct(p,0);
    get('scenario-out').innerHTML='<b class="result">'+pct(100*(a.on_time+saved)/a.orders)+'</b><span>'+word('tepat waktu jika ','on time if ')+f(saved)+word(' keterlambatan dicegah.',' delays are prevented.')+'</span>';
  }
  get('share').oninput=scenario;
  get('month-table').innerHTML=rows.map(r=>'<tr><td>'+month(r.month)+'</td><td>'+f(r.orders)+'</td><td>'+f(r.late)+'</td><td>'+pct(r.rate)+'</td></tr>').join('');
  draw();new ResizeObserver(draw).observe(get('chart'));compare();complaints();scenario();
}
fetch('outputs/metrics.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(render).catch(()=>{get('error').textContent=word('Grafik gagal dimuat. Tabel CSV dapat diunduh di atas.','Charts could not load. CSV tables are available above.');});
