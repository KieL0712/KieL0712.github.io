// Google Merchandise Store, daily UTC sums from results/daily.csv.
// Each row gives revenue, sessions, orders, and sessions that reached checkout.
(() => {
  const daily = [
    [2068,3356,35,48],[1368,3435,23,42],[1582,3213,21,38],[2577,2619,24,43],
    [961,2308,13,26],[1026,2728,13,32],[653,2785,14,32],[733,3367,15,30],
    [1143,4485,28,54],[1976,5995,30,65],[1480,4660,24,62],[1671,4262,30,62],
    [1363,3258,19,39],[1012,3002,15,33],
    [1388,3953,25,56],[2547,4721,46,79],[1858,4570,34,85],[3191,4363,48,83],
    [2071,3935,42,70],[1406,3177,23,51],[481,2988,12,35],[1182,3610,17,47],
    [3756,4187,45,85],[6765,4805,84,143],[4225,4687,51,107],[5482,4089,92,155],
    [2600,3132,39,78],[2007,2955,30,65]
  ];
  const value = (row,k)=>k===3 ? 100*row[3]/row[1] : row[k];
  const scales = {all:[7500,6000,105,4.5],desktop:[4500,3600,60,4.5],mobile:[3600,2400,45,4.5],tablet:[300,150,6,4.5]};
  let metric = 0;
  let day = 9;
  class StoreTrend extends HTMLElement {
    disconnectedCallback(){this.sizing?.disconnect()}
    connectedCallback(){
      this.render();
    }
    render(rows=daily,segment='all'){
      const spans=[rows.slice(0,14),rows.slice(14)];
      const totals=spans.map(group=>group.reduce((a,row)=>a.map((v,i)=>v+row[i]),[0,0,0,0]));
      const domain=scales[segment];
      const ind = document.documentElement.lang==='id';
      const t = (id,en)=>ind?id:en;
      const names = t(['Pendapatan','Kunjungan','Pesanan','Rasio checkout'],['Revenue','Visits','Orders','Checkout rate']);
      const num=(v,n=0)=>v.toLocaleString(ind?'id-ID':'en-US',{minimumFractionDigits:n,maximumFractionDigits:n});
      const date=i=>new Date(Date.UTC(2021,0,i+11)).toLocaleDateString(ind?'id-ID':'en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
      const fmt=(v,k)=>(k===0?'$':'')+num(v,k===3?2:0)+(k===3?'%':'');
      const tick=(v,k)=>k===3?num(v,1)+'%':fmt(v,k);
      const kpis=names.map((name,k)=>{
        const [a,b]=totals.map(row=>value(row,k));
        const d=(b>a?'+':'')+(k===3?num(b-a,2)+' pp':num(100*(b/a-1),1)+'%');
        return `<button type="button" class="store-metric" aria-pressed="${k===metric}" aria-controls="daily-display" title="${name} · ${t('Sebelumnya','Previous')}: ${fmt(a,k)}"><span>${name}</span><strong>${fmt(b,k)}</strong><small>${d}</small></button>`
      }).join('');
      this.innerHTML=`<div class="store-kpis" role="group" aria-label="${t('Pilih metrik grafik','Choose a chart metric')}">${kpis}</div>
       <div id="daily-display">
         <div class="store-legend"><span>11–24 Jan 2021</span><span>28 ${t('Des','Dec')} 2020 – 10 Jan 2021</span></div>
         <div class="store-graph"><svg role="img" viewBox="0 0 596 188"></svg></div>
         <div class="store-inspect">
           <button data-delta="-1" aria-label="${t('Hari sebelumnya','Previous day')}">‹</button>
           <output aria-live="polite"></output>
           <button data-delta="1" aria-label="${t('Hari berikutnya','Next day')}">›</button>
         </div>
       </div>`;
      const buttons=[...this.querySelectorAll('.store-metric')];
      const svg=this.querySelector('svg');
      let compact=this.clientWidth<475;
      const x=i=>compact?73+i*26:54+i*40;
      const y=v=>+((compact?186:153)-(compact?169:138)*v/domain[metric]).toFixed(2);
      const show=(i)=>{
        day=(i+14)%14;
        const [a,b]=spans.map(rows=>value(rows[day],metric));
        const guide=svg.querySelector('g');
        guide.setAttribute('transform','translate('+x(day)+' 0)');
        guide.querySelectorAll('circle').forEach((c,k)=>c.setAttribute('cy',y(k?b:a)));
        this.querySelector('output').innerHTML=`<span>${date(day)} <b>${fmt(b,metric)}</b></span> <span class="versus">vs</span> <span>${date(day-14)} <b>${fmt(a,metric)}</b></span>`;
        svg.setAttribute('aria-label',names[metric]+', '+t('data harian. Gunakan tombol hari di bawah grafik.','daily data. Use the day controls below the chart.'));
      };
      const draw=()=>{
        svg.setAttribute('viewBox',compact?'0 0 446 228':'0 0 596 188');
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===metric));
        const lines=spans.map(rows=>rows.map((row,i)=>x(i)+','+y(value(row,metric))).join(' '));
        svg.innerHTML=`<defs><linearGradient id="trend-wash" x1="0" y1="0" x2="0" y2="1">
            <stop stop-color="currentColor" stop-opacity=".4"/><stop offset="1" stop-color="currentColor" stop-opacity=".01"/>
          </linearGradient></defs>
          ${[0,1,2,3].map(i=>{
            const v=domain[metric]*i/3;
            return '<text x="'+(x(0)-9)+'" y="'+(y(v)+5)+'" text-anchor="end">'+tick(v,metric)+'</text><path d="M'+x(0)+' '+y(v)+'H'+x(13)+'" class="st-grid"/>'
          }).join('')}
          <polygon points="${x(0)},${y(0)} ${lines[1]} ${x(13)},${y(0)}" fill="url(#trend-wash)"/>
          <polyline points="${lines[0]}" class="st-past"/>
          <polyline points="${lines[1]}" class="st-now"/>
          ${[0,4,9,13].map(i=>'<text x="'+x(i)+'" text-anchor="middle" y="'+(compact?217:178)+'">'+date(i)+'</text>').join('')}
          <g><path d="M0 7V${y(0)}" class="st-track"/><circle r="4" class="st-dot-prev"/><circle r="6" class="st-dot"/></g>`;
        show(day)
      };
      buttons.forEach((b,i)=>b.onclick=()=>{metric=i;draw()});
      this.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>show(day+Number(b.dataset.delta)));
      const inspect=e=>{
        const matrix=svg.getScreenCTM();
        if(!matrix)return;
        const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
        const i=Math.max(0,Math.min(13,Math.round((point.x-x(0))/(x(1)-x(0)))));
        if(i!==day)show(i)
      };
      svg.onpointerdown=inspect;
      svg.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)inspect(e)};
      this.sizing?.disconnect();
      this.sizing=new ResizeObserver(entries=>{
        const width=entries[0].contentRect.width;
        if(width&&compact!==(width<475)){compact=width<475;draw()}
      });
      this.sizing.observe(this);
      draw();
    }
  }
  customElements.define('store-trend',StoreTrend);
})();
