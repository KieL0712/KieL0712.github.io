'use strict';
// Bare URLs open in English, like the rest of the portfolio. Indonesian carries ?lang=id.
const indo = new URLSearchParams(location.search).get('lang') === 'id';
const word = (id, en) => indo ? id : en;
const locale = word('id-ID', 'en-US');
const f = (v, n = 0) => v.toLocaleString(locale, {minimumFractionDigits: n, maximumFractionDigits: n});
const pct = (v, n = 1) => f(v * 100, n) + '%';
const get = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const C = {gold: '#FFC53D', blue: '#5B8ED0', bar: '#6E7A8A', grid: '#232B36', text: '#A6B0BD', ink: '#E9EDF2'};
const trillion = v => 'Rp' + f(v / 1e12, 0) + word(' T', 'T');

if (indo) {
  document.documentElement.lang = 'id';
  document.title = 'Tender pemerintah tanpa persaingan harga | Wisam Ahmada';
  const desc = '257.535 tender pemerintah Indonesia 2021–2023: seberapa sering kontrak dimenangkan tepat di batas anggaran, dan instansi mana yang paling sering.';
  document.querySelector('meta[name="description"]').content = desc;
  document.querySelector('meta[property="og:description"]').content = desc;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelectorAll('[data-id]').forEach(el => { el.textContent = el.dataset.id; });
  document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label', el.dataset.label));
  document.querySelector('.pill[aria-current=page]').setAttribute('href', '?lang=id');
  document.querySelectorAll('a[href^="../"]').forEach(a => {
    const u = a.getAttribute('href');
    if (/\.html$|\/$/.test(u)) a.setAttribute('href', u + '?lang=id');
  });
}
document.querySelectorAll('.language-nav a').forEach(a => {
  if (a.dataset.language === document.documentElement.lang) a.setAttribute('aria-current', 'true');
  else a.removeAttribute('aria-current');
});

function svg(host, w, h, body, label) {
  host.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body + '</svg>';
}
const text = (x, y, s, o = {}) => '<text x="' + x + '" y="' + y + '" fill="' + (o.fill || C.text) + '" font-size="' + (o.size || 11) +
  '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.weight ? ' font-weight="' + o.weight + '"' : '') + '>' + esc(s) + '</text>';

function render(m) {
  const T = m.total, Y = m.by_year;
  get('k1').textContent = f(T.tenders);
  get('k2').textContent = trillion(T.hps);
  get('k3').textContent = pct(T.near_ceiling);
  get('k4').textContent = pct(T.savings);

  // ---------- trend (hero) ----------
  let metric = 'near_ceiling';
  const names = {
    near_ceiling: [word('tender yang dimenangkan di batas anggaran', 'tenders won at the budget ceiling')],
    savings: [word('uang yang dihemat dari anggaran', 'money saved against the budget')],
    repeat_win: [word('tender yang dimenangkan pemenang langganan', 'tenders won by repeat winners')]
  };
  function trend() {
    const host = get('trend'), w = Math.max(260, host.clientWidth), h = host.clientHeight;
    const L = 8, R = w - 8, B = h - 26, top = 26, max = Math.max(...Y.map(r => r[metric])) * 1.15;
    const step = (R - L) / Y.length;
    let s = '';
    Y.forEach((r, i) => {
      const x = L + i * step + step * .2, bw = step * .6, y = B - (B - top) * r[metric] / max;
      const last = i === Y.length - 1;
      s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + (B - y) + '" rx="3" fill="' + (last ? C.gold : C.bar) + '"/>';
      s += text(x + bw / 2, y - 8, pct(r[metric]), {anchor: 'middle', fill: C.ink, size: 13, weight: 700});
      s += text(x + bw / 2, h - 8, r.year, {anchor: 'middle', size: 12});
    });
    svg(host, w, h, s, names[metric][0]);
    const a = Y[0][metric], b = Y[Y.length - 1][metric];
    get('trend-note').textContent = names[metric][0].charAt(0).toUpperCase() + names[metric][0].slice(1) + ': ' + pct(a) + ' (2021) → ' + pct(b) + ' (2023).';
    document.querySelectorAll('[data-metric]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.metric === metric));
  }
  document.querySelectorAll('[data-metric]').forEach(btn => { btn.onclick = () => { metric = btn.dataset.metric; trend(); }; });

  // ---------- ratio histogram ----------
  let year = 2023;
  function hist() {
    const rows = m.ratio_hist.filter(r => r.year === year), host = get('hist');
    const w = Math.max(280, host.clientWidth), h = host.clientHeight, L = 40, R = w - 6, B = h - 28, top = 12;
    const total = rows.reduce((a, r) => a + r.tenders, 0);
    const bins = [];
    for (let k = 0; k <= 40; k++) bins.push(+(0.8 + k * 0.005).toFixed(3));
    const share = b => { const r = rows.find(x => Math.abs(x.bin - b) < 1e-6); return r ? r.tenders / total : 0; };
    const max = 0.2, bw = (R - L) / bins.length;
    let s = '';
    for (let t = 0; t <= max + 1e-9; t += 0.05) {
      const y = B - (B - top) * t / max;
      s += '<path d="M' + L + ' ' + y + 'H' + R + '" stroke="' + C.grid + '"/>' + text(L - 6, y + 4, pct(t, 0), {anchor: 'end'});
    }
    bins.forEach((b, i) => {
      const v = share(b), hh = (B - top) * Math.min(v, max) / max, x = L + i * bw;
      const col = b >= 0.99 ? C.gold : b === 0.8 ? '#3A4554' : C.bar;
      const label = (b === 0.8 ? '< ' + f(80.5, 1) + '%' : f(b * 100, 1) + '–' + f(b * 100 + 0.5, 1) + '%') + ': ' + pct(v);
      s += '<rect x="' + (x + 1) + '" y="' + (B - hh) + '" width="' + Math.max(1, bw - 2) + '" height="' + hh + '" fill="' + col + '"><title>' + esc(label) + '</title></rect>';
      if (v > max) s += text(x + bw / 2, top + 10, pct(v, 0), {anchor: 'middle', fill: C.bg || '#0D1117', size: 10, weight: 700});
    });
    [[0.8, '<' + f(80.5, 1) + '%'], [0.85, '85%'], [0.9, '90%'], [0.95, '95%'], [0.995, '100%']].forEach(([b, l]) => {
      const i = bins.findIndex(x => Math.abs(x - b) < 1e-6);
      s += text(L + i * bw + bw / 2, h - 8, l, {anchor: 'middle'});
    });
    svg(host, w, h, s, word('Sebaran rasio kontrak terhadap HPS ', 'Distribution of contract value to ceiling ') + year);
    const near = rows.filter(r => r.bin >= 0.99).reduce((a, r) => a + r.tenders, 0) / total;
    const top1 = share(0.995);
    get('hist-note').textContent = year + ': ' + pct(near) + word(' tender dimenangkan di batas anggaran (99–100%), dan ', ' of tenders were won at the budget ceiling (99–100%), and ') +
      pct(top1) + word(' bahkan di 99,5–100%. Batang abu-abu paling kiri menggabungkan semua kontrak di bawah 80,5% anggaran.', ' even at 99.5–100%. The leftmost grey bar combines all contracts below 80.5% of the budget.');
    document.querySelectorAll('[data-year]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.year === year));
  }
  document.querySelectorAll('[data-year]').forEach(b => { b.onclick = () => { year = +b.dataset.year; hist(); }; });

  // ---------- eta squared ----------
  const eta = m.model.eta2, emax = Math.max(eta.buyer, eta.tender) * 1.1;
  get('eta').innerHTML = [[word('Jenis, besar, dan tahun tender', 'Type, size and year of the tender'), eta.tender, C.bar],
    [word('Instansi yang mengadakan tender', 'The agency running the tender'), eta.buyer, C.gold]].map(([l, v, c]) =>
    '<div class="row"><span>' + esc(l) + '</span><span class="track"><i style="width:' + (100 * v / emax) + '%;background:' + c + '"></i></span><b>' + pct(v) + '</b></div>').join('');

  // ---------- persistence scatter ----------
  function scatter() {
    const host = get('scatter'), w = Math.max(260, host.clientWidth), h = host.clientHeight, L = 40, R = w - 22, B = h - 34, top = 10;
    const sx = v => L + (R - L) * v, sy = v => B - (B - top) * v;
    let s = '';
    for (let t = 0; t <= 1.0001; t += 0.25) {
      s += '<path d="M' + L + ' ' + sy(t) + 'H' + R + '" stroke="' + C.grid + '"/>' + text(L - 6, sy(t) + 4, pct(t, 0), {anchor: 'end'});
      s += text(sx(t), B + 16, pct(t, 0), {anchor: 'middle'});
    }
    s += '<path d="M' + sx(0) + ' ' + sy(0) + 'L' + sx(1) + ' ' + sy(1) + '" stroke="#3A4554" stroke-dasharray="4 4"/>';
    m.persistence.points.forEach(p => { s += '<circle cx="' + sx(p.a) + '" cy="' + sy(p.b) + '" r="2.6" fill="' + C.blue + '" fill-opacity=".55"/>'; });
    s += text((L + R) / 2, h - 2, word('Porsi di batas anggaran, 2021 →', 'Share at the ceiling, 2021 →'), {anchor: 'middle', size: 12});
    s += text(L + 6, top + 12, word('2023 ↑', '2023 ↑'), {size: 12});
    svg(host, w, h, s, word('Porsi tender di batas anggaran per instansi, 2021 dibanding 2023', 'Share of tenders at the ceiling per agency, 2021 versus 2023'));
  }
  const P = m.persistence;
  get('scatter-note').textContent = word('Setiap titik adalah satu instansi (', 'Each dot is one agency (') + f(P.n) +
    word(' instansi dengan minimal 20 tender per tahun). Titik di dekat garis putus-putus berarti angkanya pada 2023 mirip dengan 2021, dan sebagian besar instansi berkumpul di sekitar garis itu. Korelasi Spearman: ', ' agencies with at least 20 tenders a year). Dots near the dashed line had a similar share in 2023 as in 2021, and most agencies cluster around it. Spearman correlation: ') +
    f(P.rho_21_23, 2) + '.';

  // ---------- forest plot ----------
  const relabel = {'Budget 10× larger': ['Anggaran 10× lebih besar', 'Budget 10× larger'], 'Decided in ≤ 8 days': ['Tender kilat (≤ 8 hari)', 'Rushed tender (≤ 8 days)'],
    'Repeat winner (≥ 3×)': ['Pemenang langganan', 'Repeat winner'], 'Goods (vs works)': ['Barang (vs konstruksi)', 'Goods (vs construction)'], 'Services (vs works)': ['Jasa (vs konstruksi)', 'Services (vs construction)']};
  function forest() {
    const rows = m.model.odds, host = get('forest'), w = Math.max(280, host.clientWidth);
    const narrow = w < 520, rowH = narrow ? 40 : 30, h = rows.length * rowH + 30;
    const L = narrow ? 8 : Math.min(230, w * 0.48) + 8, R = w - 46, dy = narrow ? 14 : 0;
    const lo = Math.log(0.4), hi = Math.log(2.6), x = v => L + (R - L) * (Math.log(v) - lo) / (hi - lo);
    let s = '';
    [0.5, 1, 2].forEach(t => { s += '<path d="M' + x(t) + ' 4V' + (h - 22) + '" stroke="' + (t === 1 ? '#586272' : C.grid) + '"' + (t === 1 ? '' : ' stroke-dasharray="3 3"') + '/>' + text(x(t), h - 6, f(t, 1) + '×', {anchor: 'middle'}); });
    rows.forEach((r, i) => {
      const y = 16 + i * rowH + dy, up = r.or > 1, col = up ? C.gold : C.blue;
      const lab = relabel[r.en] || [r.id, r.en];
      s += text(narrow ? L : 0, narrow ? y - 10 : y + 4, indo ? lab[0] : lab[1], {fill: '#CDD4DD', size: 12});
      s += '<path d="M' + x(r.lo) + ' ' + y + 'H' + x(r.hi) + '" stroke="' + col + '" stroke-width="2"/><circle cx="' + x(r.or) + '" cy="' + y + '" r="4.5" fill="' + col + '"/>';
      s += text(R + 44, y + 4, f(r.or, 1) + '×', {anchor: 'end', fill: C.ink, size: 12, weight: 700});
    });
    host.style.height = h + 'px';
    svg(host, w, h, s, word('Perubahan peluang menang di batas anggaran', 'Change in the odds of winning at the ceiling'));
  }
  get('model-note').textContent = word('Kuning = lebih sering, biru = lebih jarang. Dihitung dengan regresi logistik atas ', 'Yellow = more often, blue = less often. Estimated with logistic regression on ') + f(m.model.n) +
    word(' tender.', ' tenders.');

  // ---------- time to award ----------
  const wmax = Math.max(...m.window.map(r => r.near_ceiling)) * 1.1;
  get('window').innerHTML = m.window.map(r => '<div class="row"><span>' + esc(r.days_band) + word(' hari', ' days') + ' <small style="color:var(--muted)">(' + f(r.tenders) + ')</small></span><span class="track"><i style="width:' +
    (100 * r.near_ceiling / wmax) + '%;background:' + (r.days_band === '≤8' ? C.gold : C.bar) + '"></i></span><b>' + pct(r.near_ceiling) + '</b></div>').join('');

  // ---------- buyer finder ----------
  const typeName = {Kabupaten: word('Kabupaten', 'Regency'), Kota: word('Kota', 'City'), Provinsi: word('Provinsi', 'Province'), 'Kementerian/Lembaga': word('Kementerian/lembaga', 'Ministry/agency')};
  let sortKey = 'score', dir = -1, shown = 25;
  const B = m.buyers;
  function rowsFor() {
    const q = get('q').value.trim().toLowerCase(), ty = get('type').value;
    return B.filter(b => (!q || b.name.toLowerCase().includes(q)) && (!ty || b.type === ty))
      .sort((a, b) => sortKey === 'name' ? dir * a.name.localeCompare(b.name, 'id') : dir * (a[sortKey] - b[sortKey]));
  }
  function table() {
    const rows = rowsFor();
    get('count').textContent = f(rows.length) + word(' instansi', ' agencies');
    get('rows').innerHTML = rows.slice(0, shown).map(b => {
      const yrs = b.y.map(v => v == null ? '–' : pct(v, 0)).join(' → ');
      return '<tr><td>' + esc(b.name.replace(/^Pemerintah Daerah /, '')) + '<span class="sub">' + esc(typeName[b.type] || '') + ' · ' + word('Rp', 'Rp') + f(b.award / 1e9, 0) + word(' M', 'B') + '</span></td>' +
        '<td class="hide-s">' + f(b.n) + '</td>' +
        '<td>' + pct(b.near) + '<span class="ci" title="' + pct(b.lo) + '–' + pct(b.hi) + '"><i style="left:' + b.lo * 100 + '%;width:' + (b.hi - b.lo) * 100 + '%"></i><b style="left:calc(' + b.near * 100 + '% - 1px)"></b></span><span class="sub">' + yrs + '</span></td>' +
        '<td class="hide-s">' + pct(b.rep) + '</td><td class="hide-s">' + pct(b.top) + '</td>' +
        '<td><span class="score' + (b.score >= 80 ? ' hi' : '') + '">' + f(b.score, 0) + '</span></td></tr>';
    }).join('');
    get('more').hidden = rows.length <= shown;
    document.querySelectorAll('[data-sort]').forEach(th => th.setAttribute('aria-sort', th.dataset.sort === sortKey ? (dir < 0 ? 'descending' : 'ascending') : 'none'));
  }
  get('q').oninput = () => { shown = 25; table(); };
  get('type').onchange = () => { shown = 25; table(); };
  get('more').onclick = () => { shown += 25; table(); };
  document.querySelectorAll('[data-sort]').forEach(th => {
    th.tabIndex = 0;
    const go = () => { const k = th.dataset.sort; dir = k === sortKey ? -dir : (k === 'name' ? 1 : -1); sortKey = k; table(); };
    th.onclick = go;
    th.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  });

  const all = () => { trend(); hist(); scatter(); forest(); };
  all(); table();
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(all, 120); });
}

fetch('outputs/metrics.json').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(render).catch(() => {
  get('error').textContent = word('Grafik gagal dimuat. Tabel instansi tetap bisa diunduh sebagai CSV di atas.', 'Charts could not load. The agency table can still be downloaded as CSV above.');
});
