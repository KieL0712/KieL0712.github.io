// The two pages already carry their own copy of the same 34-province study.
(() => {
  'use strict';
  const study = document.getElementById('study-values');
  const data = study ? JSON.parse(study.textContent).more.rows.map(r =>
    [r.province, r.land_rank, r.settlement_rank, r.land_gap_km2, r.settlement_gap_km2]) : series.geo;
  const palette = ['#b6eeff','#84d3ff','#57abf4','#4086e1','#315fae','#294779'];
  const { provinces, coastal } = coverageGeo;
  const clamp = (n, low, high) => Math.max(low, Math.min(n, high));
  const tr = (id, en) => document.documentElement.lang === 'id' ? id : en;
  const view = { index: data.findIndex(r => r[0] === 'Papua'), mode: 1, zoom: 1 };
  const rank = row => row[1 + view.mode];
  const area = row => {
    const km = row[3 + view.mode];
    return km.toLocaleString(tr('id-ID', 'en-US'), {maximumFractionDigits: km > 0 && km < .01 ? 5 : 2});
  };
  const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const control = (name, title, d) => `<button type="button" data-zoom="${name}" title="${title}" aria-label="${title}">${icon(d)}</button>`;

  function graphic() {
    // Geography is keyed by name so sorting the study never changes a province's shape.
    const land = data.map(([name], i) =>
      `<path data-island="${i}" d="${provinces[name][0]}" vector-effect="non-scaling-stroke"/>`).join('');
    const lines = coastal.map((d,i) => `<path d="${d}" opacity="${.32-.019*i}"/>`).join('');
    return `<svg class="cov-atlas" viewBox="0 0 1020 460" role="img" aria-label="${tr('Luas wilayah tanpa 4G menurut provinsi di Indonesia','Area without 4G by Indonesian province')}">
      <defs><pattern id="cov-latlon" width="100" height="100" x="50" y="-4" patternUnits="userSpaceOnUse">
        <path stroke="#a8c8ff" stroke-opacity=".19" stroke-width="1" fill="none" d="M0 100V0H100"/>
        <path d="M0 5V0H5M95 0H100V5M0 95V100H5M95 100H100V95" fill="none" stroke="#b4d8ff" stroke-width="1.6" opacity=".46"/>
      </pattern></defs>
      <rect y="-250" width="1020" height="960" fill="url(#cov-latlon)"/>
      <g fill="none" stroke="#75aeed" stroke-width=".83" pointer-events="none">${lines}</g>
      <g stroke="#0a1c39" stroke-width="1.05" stroke-linejoin="round">${land}</g>
      <g pointer-events="none">
        <path d="M0 196H1020" stroke="#daecff" stroke-width=".65" stroke-dasharray="4 5" opacity=".42"/>
        <g class="cov-seas" fill="#a7c4e6" text-anchor="middle">
          <text x="128" y="379" transform="rotate(32 128 379)">${tr('Samudra Hindia','Indian Ocean')}</text>
          <text x="804" y="90">${tr('Samudra Pasifik','Pacific Ocean')}</text>
          <text x="403" y="310">${tr('Laut Jawa','Java Sea')}</text>
          <text x="699" y="297">${tr('Laut Banda','Banda Sea')}</text>
        </g>
        <g class="cov-coords" fill="#91b0d3"><text x="12" y="188">0°</text><text x="12" y="288">5°S</text><text x="12" y="388">10°S</text>
          <text x="356" y="24">110°E</text><text x="556" y="24">120°E</text><text x="756" y="24">130°E</text></g>
      </g>
    </svg>`;
  }

  const aliases = {
    'DKI Jakarta':'jkt jakarta dki', 'Daerah Istimewa Yogyakarta':'diy di yogyakarta jogja yogya jogjakarta',
    'Kepulauan Riau':'kepri', 'Kepulauan Bangka Belitung':'babel',
    'Jawa Barat':'jabar','Jawa Tengah':'jateng','Jawa Timur':'jatim',
    'Nusa Tenggara Timur':'ntt','Nusa Tenggara Barat':'ntb',
    'Kalimantan Timur':'kaltim','Kalimantan Barat':'kalbar','Kalimantan Selatan':'kalsel','Kalimantan Tengah':'kalteng','Kalimantan Utara':'kaltara',
    'Sumatera Barat':'sumbar','Sumatera Selatan':'sumsel','Sumatera Utara':'sumut',
    'Sulawesi Utara':'sulut','Sulawesi Selatan':'sulsel','Sulawesi Barat':'sulbar','Sulawesi Tengah':'sulteng','Sulawesi Tenggara':'sultra','Maluku Utara':'malut'
  };
  const pinIcon = icon('M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z');
  function template() {
    const search = tr('Cari provinsi','Search provinces');
    return `<div class="cov-water">
      <div class="cov-viewport">
        ${graphic()}
        <div class="cov-dots" aria-hidden="true">${data.map(()=>'<span></span>').join('')}</div>
        <div class="cov-pin" aria-hidden="true"><span></span><div class="cov-label"></div></div>
        <div class="cov-hover" aria-hidden="true" hidden></div>
      </div>
      <div class="cov-tools">
        <div class="cov-mode" role="group" aria-label="${tr('Cakupan analisis','Area type')}">
          <button type="button" data-scope="0">${tr('Seluruh wilayah','All land')}</button>
          <button type="button" data-scope="1">${tr('Permukiman','Settlements')}</button>
        </div>
        ${control('in',tr('Perbesar provinsi','Zoom to province'),'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6M6.5 10h7M10 6.5v7')}
      </div>
      <svg class="cov-north" viewBox="-25 -40 50 65" aria-hidden="true">
        <circle r="16" stroke="currentColor" fill="none" opacity=".6"/>
        <path d="M0 -24L5 -4L22 0L4 4L0 22L-4 4L-22 0L-5 -4Z" fill="none" stroke="currentColor"/>
        <path d="M0-24V0L-5-4ZM22 0H0L5-4ZM0 22V0L4 4ZM-22 0H0L-4 4" fill="currentColor"/>
        <text x="0" y="-29" font-size="12" fill="currentColor" text-anchor="middle">N</text>
      </svg>
      <div class="cov-legend">${tr('Peringkat','Rank')} <span>34</span><div>${[...palette].reverse().map(c=>`<span style="background:${c}"></span>`).join('')}</div> 1</div>
      <div class="cov-reset" hidden>
        ${control('out',tr('Perkecil','Zoom out'),'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6M6.5 10h7')}
        ${control('reset',tr('Lihat seluruh Indonesia','Show all of Indonesia'),'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')}
      </div>
    </div>
    <div class="cov-nearby" hidden>
      <div class="cov-nearby-title">${tr('Di sekitar titik ini','Nearby provinces')}
        <button type="button" aria-label="${tr('Tutup pilihan sekitar','Dismiss nearby provinces')}">${icon('M6 6l12 12M6 18 18 6')}</button>
      </div>
      <div class="cov-nearby-options"></div>
    </div>
    <div class="cov-stats">
      <div class="cov-picker">
        <span id="cov-field">${tr('Provinsi','Province')}</span>
        <button type="button" class="cov-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="cov-list" aria-labelledby="cov-field cov-choice">
          ${pinIcon}<span id="cov-choice"></span>${icon('M6 9l6 6 6-6')}
        </button>
        <div class="cov-popup" id="cov-options" popover="auto">
          <div class="cov-search">
            ${icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6')}
            <input type="search" role="combobox" aria-expanded="true" aria-controls="cov-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${search}" aria-label="${search}">
          </div>
          <div id="cov-list" role="listbox" aria-labelledby="cov-field"></div>
          <div role="status" class="cov-empty" hidden>${tr('Provinsi tidak ditemukan.','No matching provinces.')}</div>
        </div>
      </div>
      <div>${tr('Peringkat nasional','National rank')}<strong class="cov-rank"></strong></div>
      <div><span class="cov-unit"></span><strong class="cov-number"></strong></div>
    </div>
    <div class="cov-notes">
      <span>${tr('Ketuk titik atau wilayah untuk memilih provinsi. Semakin terang warnanya, semakin luas area tanpa 4G.', 'Tap a dot or region to select a province. Lighter shades indicate larger areas without 4G.')}</span>
      <a href="https://github.com/JfrAziz/indonesia-district/blob/master/prov%2034%20simplified.geojson" target="_blank" rel="noopener">${tr('Batas provinsi','Map boundaries')}${icon('M5 19 19 5M6 5h13v13')}</a>
    </div>
    <span class="cov-live" role="status"></span>`;
  }


  function bindPicker(find, choose) {
    const trigger=find('.cov-trigger'), popup=find('.cov-popup');
    const search=find('.cov-search input'), list=find('#cov-list'), empty=find('.cov-empty');
    const events = new AbortController();
    const entries = data.map(([name],i) => ({name,i,match:(name+' '+(aliases[name]||'')).toLowerCase()}))
      .sort((a,b)=>a.name.localeCompare(b.name));
    let active = 0;

    function highlight(index) {
      const prev=list.querySelector('.cov-current');
      if (prev) prev.classList.remove('cov-current');
      active=clamp(index,0,list.children.length-1);
      const item=list.children[active];
      if (!item) { search.removeAttribute('aria-activedescendant'); return; }
      item.classList.add('cov-current');
      search.setAttribute('aria-activedescendant',item.id);
      item.scrollIntoView({block:'nearest',behavior:'instant'});
    }

    function filter() {
      const query=search.value.trim().toLowerCase();
      const matches=entries.filter(e=>e.match.includes(query));
      list.innerHTML=matches.map(({name,i})=>`<div id="cov-option-${i}" role="option" data-choice="${i}" aria-selected="${i===view.index}">
        <span>${name}</span>${i===view.index?icon('M5 12l4 4 10-10'):''}
        <small>#${rank(data[i])}</small></div>`).join('');
      empty.hidden=matches.length>0;
      list.scrollTop=0;
      highlight(query ? 0 : matches.findIndex(e=>e.i===view.index));
    }

    // Use the visible viewport so the same list also fits above a phone keyboard.
    function place() {
      if (!popup.matches(':popover-open')) return;
      const rect=trigger.getBoundingClientRect(), viewport=window.visualViewport;
      const top=viewport?.offsetTop||0, bottom=top+(viewport?.height||innerHeight);
      const above=rect.top-top-15, below=bottom-rect.bottom-15;
      const up=below<300 && above>below;
      const maxHeight=Math.min(346,Math.max(160,up?above:below),bottom-top-20);
      const width=Math.min(Math.max(320,rect.width),document.documentElement.clientWidth-24);
      popup.style.width=width+'px';
      popup.style.maxHeight=maxHeight+'px';
      popup.style.left=clamp(rect.left,12,document.documentElement.clientWidth-width-12)+'px';
      popup.style.top=clamp(up?rect.top-popup.offsetHeight-7:rect.bottom+7,top+8,bottom-popup.offsetHeight-8)+'px';
    }

    function accept(item) {
      if (!item) return;
      popup.hidePopover();
      choose(Number(item.dataset.choice));
      trigger.focus({preventScroll:true});
    }
    trigger.setAttribute('popovertarget','cov-options');
    popup.addEventListener('beforetoggle',e=>{
      const open=e.newState==='open';
      trigger.setAttribute('aria-expanded',open);
      if (!open) return;
      requestAnimationFrame(()=>{
        if (!popup.matches(':popover-open')) return;
        search.value='';
        place();
        filter();
        place();
        search.focus({preventScroll:true});
        highlight(active);
      });
    });
    search.oninput=()=>{filter();place()};
    search.onkeydown=e=>{
      if (e.key==='ArrowDown'||e.key==='ArrowUp') {
        e.preventDefault();
        highlight(active+(e.key==='ArrowDown'?1:-1));
      } else if (e.key==='Enter') {
        e.preventDefault();
        accept(list.children[active]);
      } else if (e.key==='Escape') {
        e.preventDefault();
        popup.hidePopover();
        trigger.focus({preventScroll:true});
      } else if (e.key==='Tab') {
        popup.hidePopover();
        trigger.focus({preventScroll:true});
      }
    };
    list.onclick=e=>accept(e.target.closest('[data-choice]'));
    window.addEventListener('resize',place,{signal:events.signal});
    window.addEventListener('scroll',()=>{
      if (!popup.matches(':popover-open')) return;
      const rect=trigger.getBoundingClientRect();
      if (rect.bottom<0 || rect.top>innerHeight) popup.hidePopover();
      else place();
    },{passive:true,signal:events.signal});
    window.visualViewport?.addEventListener('resize',place,{signal:events.signal});
    window.visualViewport?.addEventListener('scroll',place,{signal:events.signal});
    return events;
  }

  // Distance to the closest boundary of every island, in the same
  // coordinates as the map. Each simplified ring uses absolute M ... Z.
  const regions = data.map(([name],i)=>{
    const [path,x,y]=provinces[name];
    const polygons=path.split('Z').filter(Boolean).map(ring=>
      Float32Array.from(ring.match(/-?[\d.]+/g),Number));
    function distance(px,py) {
      let best=Infinity;
      for (const poly of polygons) {
        let x0=poly[poly.length-2],y0=poly[poly.length-1];
        for (let k=0;k<poly.length;k+=2) {
          const x1=poly[k],y1=poly[k+1],dx=x1-x0,dy=y1-y0;
          const t=clamp(((px-x0)*dx+(py-y0)*dy)/(dx*dx+dy*dy||1),0,1);
          const a=px-x0-t*dx,b=py-y0-t*dy;
          best=Math.min(best,a*a+b*b);
          x0=x1; y0=y1;
        }
      }
      return Math.sqrt(best);
    }
    return {i,x,y,distance,radius:distance(x,y)};
  });

  function mount(host) {
    host.setAttribute('role','group');
    host.setAttribute('aria-label',tr('Peta interaktif wilayah tanpa 4G','Interactive map of 4G coverage gaps'));
    host.innerHTML = template();
    const find = s => host.querySelector(s);
    const svg = find('.cov-atlas'), pin = find('.cov-pin'), label = find('.cov-label');
    const tip = find('.cov-hover');
    const islands = Array.from(svg.querySelectorAll('[data-island]'));
    const zoomIn = find('[data-zoom="in"]'), reset = find('.cov-reset');
    const modes = Array.from(host.querySelectorAll('[data-scope]'));
    const activePoint = () => provinces[data[view.index][0]];
    let left, top, width, height, scale, drag;
    const dots=Array.from(host.querySelectorAll('.cov-dots span'));
    const nearby=find('.cov-nearby'), choices=find('.cov-nearby-options');
    const closeNearby=()=>{nearby.hidden=true};
    find('.cov-nearby-title button').onclick=closeNearby;
    function showNearby(ids) {
      if (ids.length<2) return;
      choices.innerHTML=ids.map(i=>`<button type="button" data-region="${i}" aria-pressed="${i===view.index}">${data[i][0]}</button>`).join('');
      nearby.hidden=false;
    }
    choices.onclick=e=>{
      const option=e.target.closest('[data-region]');
      if (option) choose(Number(option.dataset.region));
    };
    function locateSmallRegions() {
      const w=svg.clientWidth,h=svg.clientHeight;
      regions.forEach(({x,y,i,radius})=>{
        const cx=(x-left)*scale,cy=(y-top)*scale;
        const dot=dots[i];
        dot.hidden=i===view.index || radius*scale>Math.min(8,scale*9) || cx<0 || cx>w || cy<0 || cy>h;
        if (!dot.hidden) dot.style.transform=`translate(${cx}px,${cy}px)`;
      });
    }

    function targetsAt(e) {
      const rect=svg.getBoundingClientRect();
      const x=(e.clientX-rect.left)/scale+left,y=(e.clientY-rect.top)/scale+top;
      const hit=Number(e.target.dataset.island);
      const touch=e.pointerType==='touch'||rect.width<650;
      // Keep the selection radius usable for fingers even on offshore islands.
      const reach=touch?21:13;
      const nearbyRange=touch?clamp(rect.width*.035,12,21):13;
      const anchorDistance=r=>Math.hypot(x-r.x,y-r.y)*scale;
      const directCenter=regions[hit]?anchorDistance(regions[hit]):Infinity;
      const targets=[];
      for (const region of regions) {
        const {i,distance}=region;
        const dot=dots[i].hidden ? Infinity : anchorDistance(region);
        const d=hit===i?0:distance(x,y)*scale;
        if (d<=reach) {
          // Prioritize a visible dot and keep all nearby polygons selectable.
          const score=dot<=Math.min(directCenter,touch?11:10)?dot-12:d;
          targets.push({i,score});
        }
      }
      targets.sort((a,b)=>a.score-b.score);
      return targets.filter((t,n)=>n===0 || t.score<=nearbyRange).slice(0,4).map(t=>t.i);
    }

    function position(x,y) {
      // The map can be taller on a phone. Keep all islands in frame at 1×.
      left = clamp(x, 0, 1020 - width);
      top = height > 460 ? (460-height)/2 : clamp(y,0,460-height);
      svg.setAttribute('viewBox', [left,top,width,height].join(' '));
      locateSmallRegions();
      const [,mx,my] = activePoint();
      const px = (mx-left)*scale, py = (my-top)*scale;
      pin.hidden = px < 0 || py < 0 || px > svg.clientWidth || py > svg.clientHeight;
      if (pin.hidden) return;
      pin.style.left = px+'px';
      pin.style.top = py+'px';
      const w = label.offsetWidth, h = label.offsetHeight;
      const step = clamp(svg.clientWidth*.036,16,44);
      const dx = (px+w+step+10>svg.clientWidth ? -w-step : step);
      const dy = py < svg.clientHeight*.48 ? step : -step-h;
      const lx = clamp(px+dx,8,svg.clientWidth-w-8)-px;
      const ly = clamp(py+dy,8,svg.clientHeight-h-8)-py;
      label.style.transform = `translate(${lx}px,${ly}px)`;
      const line = pin.firstElementChild;
      const ax = lx + (dx<0 ? w-6 : 6), ay = ly + (dy<0 ? h-6 : 6);
      line.style.width = Math.hypot(ax,ay)+'px';
      line.style.transform = 'rotate('+Math.atan2(ay,ax)+'rad)';
    }

    function focus() {
      if (!svg.clientWidth) return;
      tip.hidden = true;
      width = 1020 / view.zoom;
      scale = svg.clientWidth / width;
      height = svg.clientHeight / scale;
      const [,x,y] = activePoint();
      position(x-width/2,y-height/2);
      svg.classList.toggle('cov-zoom',view.zoom>1);
      zoomIn.disabled = view.zoom === 8;
      reset.hidden = view.zoom === 1;
    }

    function paint() {
      const row = data[view.index];
      const metric = view.mode ? tr('Permukiman tanpa 4G','Settlements without 4G') : tr('Luas wilayah tanpa 4G','Land without 4G');
      modes.forEach((el,i) => el.setAttribute('aria-pressed', i===view.mode));
      islands.forEach((el,i) => {
        const selected = i===view.index;
        el.classList.toggle('cov-selected',selected);
        el.setAttribute('fill',selected ? '#ff985f' : palette[Math.floor((rank(data[i])-1)*palette.length/data.length)]);
      });
      const current = islands[view.index];
      current.parentNode.append(current);
      const displayName = row[0]==='Daerah Istimewa Yogyakarta' ? 'DI Yogyakarta' : row[0];
      label.innerHTML = `<span>${displayName}</span><b>#${rank(row)}</b>`;
      find('#cov-choice').textContent = row[0];
      find('.cov-rank').innerHTML = `${rank(row)} <small>/ ${data.length}</small>`;
      find('.cov-unit').textContent = metric;
      find('.cov-number').innerHTML = `${area(row)} <small>km²</small>`;
      find('.cov-live').textContent = `${row[0]}, ${tr('peringkat','rank')} ${rank(row)}, ${metric} ${area(row)} km²`;
      focus();
    }

    const chartModes = study ? Array.from(document.querySelectorAll('#overview .case-switch [data-mode]')) : [];
    // Both controls describe the same ranking, including on a direct link to the map.
    const showMode = i => { view.mode=i; paint(); };
    modes.forEach((el,i) => el.onclick = () => {
      if (chartModes[i]) chartModes[i].click();
      else showMode(i);
    });
    chartModes.forEach((el,i) => el.addEventListener('click', () => showMode(i)));
    function choose(i) {
      closeNearby();
      view.index = i;
      paint();
    }
    const picker = bindPicker(find,choose);
    function zoom(next) {
      closeNearby();
      view.zoom = clamp(next, 1, 8);
      if (view.zoom === 1 && reset.contains(document.activeElement)) zoomIn.focus({preventScroll:true});
      if (view.zoom === 8 && document.activeElement===zoomIn) reset.firstElementChild.focus({preventScroll:true});
      focus();
    }
    zoomIn.onclick = () => zoom(view.zoom*2);
    find('[data-zoom="out"]').onclick = () => zoom(view.zoom/2);
    find('[data-zoom="reset"]').onclick = () => zoom(1);

    // Only capture once the pointer actually drags. Taps still select tiny regions.
    svg.onpointerdown = e => {
      if (e.button!==0 || !e.isPrimary) return;
      tip.hidden = true;
      drag = { id:e.pointerId, x:e.clientX, y:e.clientY, left, top, targets:targetsAt(e) };
    };
    svg.onpointermove = e => {
      tip.hidden = true;
      if (drag && e.pointerId===drag.id) {
        const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
        if (!drag.moved && Math.hypot(dx,dy)>6) {
          drag.moved=true;
          closeNearby();
          if (view.zoom>1) svg.setPointerCapture(e.pointerId);
        }
        if (drag.moved && view.zoom>1) position(drag.left-dx/scale,drag.top-dy/scale);
        return;
      }
      if (e.pointerType==='touch') return;
      const [i]=targetsAt(e);
      svg.style.cursor=i!==undefined?'pointer':'';
      if (!data[i] || i===view.index) return;
      const row=data[i], box=svg.getBoundingClientRect();
      tip.innerHTML=`<b>${row[0]} · #${rank(row)}</b> ${area(row)} km²`;
      tip.hidden=false;
      const x=e.clientX-box.left, y=e.clientY-box.top;
      tip.style.left=clamp(x+16,8,box.width-tip.offsetWidth-8)+'px';
      tip.style.top=(y<tip.offsetHeight+18 ? y+16 : y-14-tip.offsetHeight)+'px';
    };
    svg.onpointerup = e => {
      if (!drag || e.pointerId!==drag.id) return;
      if (!drag.moved) {
        const ids=drag.targets;
        closeNearby();
        if (ids.length) {
          choose(ids[0]);
          showNearby(ids);
        }
      }
      drag=null;
    };
    svg.onpointercancel = () => {drag=null};
    svg.onpointerleave = () => {tip.hidden=true; if(!drag?.moved || view.zoom===1) drag=null;};
    if (chartModes[view.mode]) chartModes[view.mode].click();
    else paint();
    const observer = new ResizeObserver(focus);
    observer.observe(svg);
    document.fonts.ready.then(() => { if (host.isConnected) focus(); });
    return () => { observer.disconnect(); picker.abort(); };
  }

  customElements.define('coverage-map', class extends HTMLElement {
    connectedCallback() { this.release = mount(this); }
    disconnectedCallback() { this.release?.(); }
  });

  if (study) {
    document.querySelector('#overview .case-links').insertAdjacentHTML('afterbegin',
      `<a href="#4g">${tr('Jelajahi peta','Explore the map')}</a>`);
    document.getElementById('records').insertAdjacentHTML('afterend',
      `<div class="cov-heading"><h2>${tr('Wilayah tanpa 4G di 34 provinsi','4G coverage gaps across 34 provinces')}</h2>
        <p>${tr('Pilih provinsi untuk membandingkan luas seluruh wilayah dan permukiman yang belum terjangkau 4G.','Select a province to compare uncovered land with uncovered residential areas.')}</p></div>
        <coverage-map id="4g"></coverage-map>`);
  }
  if (location.hash==='#4g') {
    // The gallery above the map reflows when the local fonts finish loading.
    window.addEventListener('load', async () => {
      await document.fonts.ready;
      requestAnimationFrame(() => {
        if (location.hash === '#4g') document.getElementById('4g')?.scrollIntoView({behavior:'instant'});
      });
    }, {once:true});
  }
})();
