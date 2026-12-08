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

const params = new URLSearchParams(location.search);

function svg(host, w, h, body, label) {
  host.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body + '</svg>';
}
const text = (x, y, s, o = {}) => '<text x="' + x + '" y="' + y + '" fill="' + (o.fill || C.text) + '" font-size="' + (o.size || 11) +
  '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.weight ? ' font-weight="' + o.weight + '"' : '') + '>' + esc(s) + '</text>';
// data-tip holds a small HTML snippet; esc() keeps it a valid attribute.
const tipAttr = html => ' data-tip="' + esc(html) + '"';

// ---------- one tooltip for every chart ----------
const tip = get('tip');
function place(e) {
  const pad = 14, r = tip.getBoundingClientRect();
  let x = e.clientX + pad, y = e.clientY + pad;
  if (x + r.width > innerWidth - 8) x = e.clientX - r.width - pad;
  if (y + r.height > innerHeight - 8) y = e.clientY - r.height - pad;
  tip.style.left = Math.max(8, x) + 'px';
  tip.style.top = Math.max(8, y) + 'px';
}
function bindTips(host) {
  const show = e => {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el || !host.contains(el)) { tip.hidden = true; return; }
    tip.innerHTML = el.dataset.tip;
    tip.hidden = false;
    place(e);
  };
  host.addEventListener('pointermove', show);
  host.addEventListener('pointerdown', show);
  host.addEventListener('pointerleave', () => { tip.hidden = true; });
}
window.addEventListener('scroll', () => { tip.hidden = true; }, {passive: true});

function render(m) {
  const T = m.total, Y = m.by_year, B = m.buyers;
  get('k1').textContent = f(T.tenders);
  get('k2').textContent = trillion(T.hps);
  get('k3').textContent = pct(T.near_ceiling);
  get('k4').textContent = pct(T.savings);

  const typeName = {Kabupaten: word('Kabupaten', 'Regency'), Kota: word('Kota', 'City'), Provinsi: word('Provinsi', 'Province'), 'Kementerian/Lembaga': word('Kementerian/lembaga', 'Ministry/agency')};
  const short = name => name.replace(/^Pemerintah Daerah /, '');
  const byId = new Map(B.map(b => [b.id, b]));
  let selected = null;

  // ---------- trend (hero) ----------
  let metric = 'near_ceiling', cat = 'all';
  const names = {
    near_ceiling: word('tender yang dimenangkan di batas anggaran', 'tenders won at the budget ceiling'),
    savings: word('uang yang dihemat dari anggaran', 'money saved against the budget'),
    repeat_win: word('tender yang dimenangkan pemenang langganan', 'tenders won by repeat winners')
  };
  const catKey = {w: 'works', s: 'services', g: 'goods'};
  const catName = {all: word('semua pekerjaan', 'all work'), w: word('konstruksi', 'construction'), s: word('jasa', 'services'), g: word('barang', 'goods')};
  function series() {
    if (cat === 'all') return Y.map(r => ({year: r.year, v: r[metric], n: r.tenders}));
    return Y.map(r => {
      const c = m.by_category.find(x => x.year === r.year && x.category === catKey[cat]);
      return {year: r.year, v: c[metric], n: c.tenders};
    });
  }
  function trend() {
    const rows = series(), host = get('trend'), w = Math.max(260, host.clientWidth), h = host.clientHeight;
    const L = 8, R = w - 8, B0 = h - 26, top = 26, max = Math.max(...rows.map(r => r.v)) * 1.15;
    const step = (R - L) / rows.length;
    let s = '';
    rows.forEach((r, i) => {
      const x = L + i * step + step * .2, bw = step * .6, y = B0 - (B0 - top) * r.v / max;
      const last = i === rows.length - 1;
      const t = '<b>' + r.year + ' · ' + esc(catName[cat]) + '</b><br>' + pct(r.v) + ' ' + esc(names[metric]) + '<br>' + f(r.n) + word(' tender', ' tenders');
      s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + (B0 - y) + '" rx="3" fill="' + (last ? C.gold : C.bar) + '"' + tipAttr(t) + '/>';
      s += text(x + bw / 2, y - 8, pct(r.v), {anchor: 'middle', fill: C.ink, size: 13, weight: 700});
      s += text(x + bw / 2, h - 8, r.year, {anchor: 'middle', size: 12});
    });
    svg(host, w, h, s, names[metric] + ', ' + catName[cat]);
    const a = rows[0].v, b = rows[rows.length - 1].v, label = names[metric].charAt(0).toUpperCase() + names[metric].slice(1);
    get('trend-note').textContent = label + (cat === 'all' ? '' : ' (' + catName[cat] + ')') + ': ' + pct(a) + ' (2021) → ' + pct(b) + ' (2023).' +
      (metric === 'repeat_win' ? word(' Angka ini hanya tersedia untuk semua pekerjaan.', ' This figure is only available for all work combined.') : '');
    document.querySelectorAll('[data-metric]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.metric === metric));
    document.querySelectorAll('[data-cat]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.cat === cat);
      btn.disabled = metric === 'repeat_win' && btn.dataset.cat !== 'all';
    });
  }
  document.querySelectorAll('[data-metric]').forEach(btn => { btn.onclick = () => { metric = btn.dataset.metric; if (metric === 'repeat_win') cat = 'all'; trend(); }; });
  document.querySelectorAll('[data-cat]').forEach(btn => { btn.onclick = () => { cat = btn.dataset.cat; trend(); }; });
  bindTips(get('trend'));

  // ---------- ratio histogram with a movable threshold ----------
  let year = 2023, thr = 0.99;
  const bins = [];
  for (let k = 0; k <= 40; k++) bins.push(+(0.8 + k * 0.005).toFixed(3));
  const histRows = y => m.ratio_hist.filter(r => r.year === y);
  const shareFrom = (y, t) => {
    const rows = histRows(y), total = rows.reduce((a, r) => a + r.tenders, 0);
    return rows.filter(r => r.bin >= t - 1e-9).reduce((a, r) => a + r.tenders, 0) / total;
  };
  const thrLabel = t => f(t * 100, t * 200 % 2 ? 1 : 0) + '%';
  function hist() {
    const rows = histRows(year), host = get('hist');
    const w = Math.max(280, host.clientWidth), h = host.clientHeight, L = 40, R = w - 6, B0 = h - 28, top = 12;
    const total = rows.reduce((a, r) => a + r.tenders, 0);
    const count = b => { const r = rows.find(x => Math.abs(x.bin - b) < 1e-6); return r ? r.tenders : 0; };
    const max = 0.2, bw = (R - L) / bins.length;
    let s = '';
    for (let t = 0; t <= max + 1e-9; t += 0.05) {
      const y = B0 - (B0 - top) * t / max;
      s += '<path d="M' + L + ' ' + y + 'H' + R + '" stroke="' + C.grid + '"/>' + text(L - 6, y + 4, pct(t, 0), {anchor: 'end'});
    }
    bins.forEach((b, i) => {
      const n = count(b), v = n / total, hh = (B0 - top) * Math.min(v, max) / max, x = L + i * bw;
      const col = b >= thr - 1e-9 ? C.gold : b === 0.8 ? '#3A4554' : C.bar;
      const range = b === 0.8 ? word('di bawah ', 'below ') + f(80.5, 1) + '%' : b >= 1 ? '100%' : f(b * 100, 1) + '–' + f(b * 100 + 0.5, 1) + '%';
      const t = '<b>' + esc(range) + word(' dari anggaran', ' of the budget') + '</b><br>' + pct(v) + word(' tender (', ' of tenders (') + f(n) + ')';
      // the hit area spans the full column so short bars are easy to point at
      s += '<rect x="' + x + '" y="' + top + '" width="' + bw + '" height="' + (B0 - top) + '" fill="transparent"' + tipAttr(t) + '/>';
      s += '<rect x="' + (x + 1) + '" y="' + (B0 - hh) + '" width="' + Math.max(1, bw - 2) + '" height="' + hh + '" fill="' + col + '" pointer-events="none"/>';
      if (v > max) s += text(x + bw / 2, top + 10, pct(v, 0), {anchor: 'middle', fill: '#0D1117', size: 10, weight: 700});
    });
    [[0.8, '<' + f(80.5, 1) + '%'], [0.85, '85%'], [0.9, '90%'], [0.95, '95%'], [0.995, '100%']].forEach(([b, l]) => {
      const i = bins.findIndex(x => Math.abs(x - b) < 1e-6);
      s += text(L + i * bw + bw / 2, h - 8, l, {anchor: 'middle'});
    });
    svg(host, w, h, s, word('Sebaran nilai kontrak terhadap anggaran, ', 'Distribution of contract value against the budget, ') + year);
    get('hist-note').textContent = word('Arahkan kursor ke batang untuk melihat jumlah tendernya. Batang abu-abu paling kiri menggabungkan semua kontrak di bawah 80,5% anggaran.',
      'Point at a bar to see its tender count. The leftmost grey bar combines all contracts below 80.5% of the budget.');
    const ys = [2021, 2022, 2023].map(y => shareFrom(y, thr));
    const rising = ys[0] < ys[1] && ys[1] < ys[2];
    get('thr-note').textContent = word('Dengan batas ' + thrLabel(thr) + ': ', 'With a ' + thrLabel(thr) + ' cut-off: ') + ys.map((v, i) => (2021 + i) + ' ' + pct(v)).join(' → ') + '. ' +
      (rising ? word('Porsinya tetap naik tiap tahun, jadi kesimpulan tidak bergantung pada batas 99%.', 'The share still rises every year, so the finding does not hinge on the 99% cut-off.')
              : word('Pada batas ini porsinya tidak naik tiap tahun.', 'At this cut-off the share does not rise every year.'));
    get('thr-out').textContent = thrLabel(thr);
    document.querySelectorAll('[data-year]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.year === year));
  }
  document.querySelectorAll('[data-year]').forEach(b => { b.onclick = () => { year = +b.dataset.year; hist(); }; });
  get('thr').oninput = e => { thr = +e.target.value / 100; hist(); };
  bindTips(get('hist'));

  // ---------- eta squared ----------
  const eta = m.model.eta2, emax = Math.max(eta.buyer, eta.tender) * 1.1;
  get('eta').innerHTML = [[word('Jenis, besar, dan tahun tender', 'Type, size and year of the tender'), eta.tender, C.bar],
    [word('Instansi yang mengadakan tender', 'The agency running the tender'), eta.buyer, C.gold]].map(([l, v, c]) =>
    '<div class="row"><span>' + esc(l) + '</span><span class="track"><i style="width:' + (100 * v / emax) + '%;background:' + c + '"></i></span><b>' + pct(v) + '</b></div>').join('');

  // ---------- persistence scatter: every dot is an agency ----------
  function scatter() {
    const host = get('scatter'), w = Math.max(260, host.clientWidth), h = host.clientHeight, L = 40, R = w - 22, B0 = h - 34, top = 10;
    const sx = v => L + (R - L) * v, sy = v => B0 - (B0 - top) * v;
    let s = '';
    for (let t = 0; t <= 1.0001; t += 0.25) {
      s += '<path d="M' + L + ' ' + sy(t) + 'H' + R + '" stroke="' + C.grid + '"/>' + text(L - 6, sy(t) + 4, pct(t, 0), {anchor: 'end'});
      s += text(sx(t), B0 + 16, pct(t, 0), {anchor: 'middle'});
    }
    s += '<path d="M' + sx(0) + ' ' + sy(0) + 'L' + sx(1) + ' ' + sy(1) + '" stroke="#3A4554" stroke-dasharray="4 4"/>';
    let mark = '';
    m.persistence.points.forEach(p => {
      const b = byId.get(p.id), name = b ? short(b.name) : p.id;
      const t = '<b>' + esc(name) + '</b><br>2021: ' + pct(p.a) + ' · 2023: ' + pct(p.b) + '<br><span>' + word('Klik untuk membuka profil', 'Click to open the profile') + '</span>';
      const dot = '<circle cx="' + sx(p.a) + '" cy="' + sy(p.b) + '" r="RR" fill="FILL" stroke="transparent" stroke-width="8" data-a="' + esc(p.id) + '"' + tipAttr(t) + ' style="cursor:pointer"/>';
      if (p.id === selected) mark = dot.replace('RR', 6).replace('FILL', C.gold).replace('stroke="transparent"', 'stroke="#0D1117"').replace('stroke-width="8"', 'stroke-width="2"');
      else s += dot.replace('RR', 2.8).replace('FILL', C.blue + '" fill-opacity=".6');
    });
    s += mark;
    s += text((L + R) / 2, h - 2, word('Porsi di batas anggaran, 2021 →', 'Share at the ceiling, 2021 →'), {anchor: 'middle', size: 12});
    s += text(L + 6, top + 12, '2023 ↑', {size: 12});
    svg(host, w, h, s, word('Porsi tender di batas anggaran per instansi, 2021 dibanding 2023', 'Share of tenders at the ceiling per agency, 2021 versus 2023'));
  }
  const P = m.persistence;
  get('scatter-note').textContent = word('Setiap titik adalah satu instansi (', 'Each dot is one agency (') + f(P.n) +
    word(' instansi dengan minimal 20 tender per tahun). Titik di dekat garis putus-putus berarti angkanya pada 2023 mirip dengan 2021, dan sebagian besar instansi berkumpul di sekitar garis itu. Korelasi Spearman: ', ' agencies with at least 20 tenders a year). Dots near the dashed line had a similar share in 2023 as in 2021, and most agencies cluster around it. Spearman correlation: ') +
    f(P.rho_21_23, 2) + word('. Arahkan kursor ke titik untuk melihat namanya, lalu klik untuk membuka profilnya.', '. Point at a dot to see its name, and click it to open the profile.');
  bindTips(get('scatter'));
  get('scatter').addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (el) openProfile(el.dataset.a, true); });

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
      const lab = relabel[r.en] || [r.id, r.en], name = indo ? lab[0] : lab[1];
      const t = '<b>' + esc(name) + '</b><br>' + (up ? word('Peluang ', 'Odds ') + f(r.or, 2) + word('× lebih besar', '× higher') : word('Peluang ', 'Odds ') + f(1 / r.or, 2) + word('× lebih kecil', '× lower')) +
        '<br>' + word('Rentang 95%: ', '95% range: ') + f(r.lo, 2) + '–' + f(r.hi, 2) + '×';
      s += '<rect x="0" y="' + (y - rowH / 2 - (narrow ? 6 : 0)) + '" width="' + w + '" height="' + rowH + '" fill="transparent"' + tipAttr(t) + '/>';
      s += '<g pointer-events="none">' + text(narrow ? L : 0, narrow ? y - 10 : y + 4, name, {fill: '#CDD4DD', size: 12});
      s += '<path d="M' + x(r.lo) + ' ' + y + 'H' + x(r.hi) + '" stroke="' + col + '" stroke-width="2"/><circle cx="' + x(r.or) + '" cy="' + y + '" r="4.5" fill="' + col + '"/>';
      s += text(R + 44, y + 4, f(r.or, 1) + '×', {anchor: 'end', fill: C.ink, size: 12, weight: 700}) + '</g>';
    });
    host.style.height = h + 'px';
    svg(host, w, h, s, word('Perubahan peluang menang di batas anggaran', 'Change in the odds of winning at the ceiling'));
  }
  get('model-note').textContent = word('Kuning = lebih sering, biru = lebih jarang. Dihitung dengan regresi logistik atas ', 'Yellow = more often, blue = less often. Estimated with logistic regression on ') + f(m.model.n) +
    word(' tender.', ' tenders.');
  bindTips(get('forest'));

  // ---------- time to award ----------
  const wmax = Math.max(...m.window.map(r => r.near_ceiling)) * 1.1;
  get('window').innerHTML = m.window.map(r => '<div class="row"><span>' + esc(r.days_band) + word(' hari', ' days') + ' <small style="color:var(--muted)">(' + f(r.tenders) + ')</small></span><span class="track"><i style="width:' +
    (100 * r.near_ceiling / wmax) + '%;background:' + (r.days_band === '≤8' ? C.gold : C.bar) + '"></i></span><b>' + pct(r.near_ceiling) + '</b></div>').join('');

  // ---------- agency profile ----------
  const ranked = [...B].sort((a, b) => b.score - a.score);
  const median = k => { const v = B.map(b => b[k]).sort((a, b) => a - b), n = v.length; return n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2; };
  const med = {near: median('near'), rep: median('rep'), top: median('top')};
  const below = (k, v) => B.filter(b => b[k] < v).length / B.length;
  const tenths = v => v < 0.05 ? word('kurang dari 1', 'fewer than 1') : f(Math.round(v * 10));
  const bandNames = ['< 90%', '90–95%', '95–98%', '98–99%', '99–100%'];
  const catLabel = {w: word('Konstruksi', 'Construction'), s: word('Jasa', 'Services'), g: word('Barang', 'Goods')};
  const pbar = (label, v, ref, max = 1, gold = true) => '<div class="pbar"><span>' + label + '</span><span class="track"><i style="width:' + Math.min(100, 100 * v / max) + '%' + (gold ? '' : ';background:' + C.bar) + '"></i>' +
    (ref == null ? '' : '<b style="left:calc(' + Math.min(100, 100 * ref / max) + '% - 1px)"></b>') + '</span><strong>' + pct(v, 0) + '</strong></div>';

  function profileHTML(b, auto) {
    const rank = ranked.indexOf(b) + 1, nat = T.near_ceiling;
    let sum = word('Di instansi ini, ' + tenths(b.near) + ' dari 10 tender dimenangkan di batas anggaran. Rata-rata nasional ' + tenths(nat) + ' dari 10.',
      'At this agency, ' + tenths(b.near) + ' in 10 tenders were won at the budget ceiling. The national average is ' + tenths(nat) + ' in 10.');
    if (b.y[0] != null && b.y[2] != null && Math.abs(b.y[2] - b.y[0]) >= 0.05)
      sum += ' ' + word('Porsinya ' + (b.y[2] > b.y[0] ? 'naik' : 'turun') + ' dari ' + pct(b.y[0], 0) + ' pada 2021 menjadi ' + pct(b.y[2], 0) + ' pada 2023.',
        'The share ' + (b.y[2] > b.y[0] ? 'rose' : 'fell') + ' from ' + pct(b.y[0], 0) + ' in 2021 to ' + pct(b.y[2], 0) + ' in 2023.');
    const signs = [['near', word('Menang di batas anggaran', 'Won at the ceiling')], ['rep', word('Pemenang langganan', 'Repeat winners')], ['top', word('Porsi pemenang terbesar', "Largest firm's share")]]
      .map(([k, l]) => pbar(esc(l) + '<small>' + word('lebih tinggi dari ', 'higher than ') + pct(below(k, b[k]), 0) + word(' instansi', ' of agencies') + '</small>', b[k], med[k])).join('');
    const years = [2021, 2022, 2023].map((y, i) => b.y[i] == null ? '<div class="pbar"><span>' + y + '<small>' + f(b.ny[i]) + word(' tender', ' tenders') + '</small></span><span class="track"></span><strong>–</strong></div>'
      : pbar(y + '<small>' + f(b.ny[i]) + word(' tender', ' tenders') + '</small>', b.y[i], Y[i].near_ceiling)).join('');
    const bands = b.band.map((v, i) => pbar(bandNames[i], v, m.profile.bands[i], 1, i === 4)).join('');
    const cats = ['w', 's', 'g'].filter(c => b.cat[c]).map(c => pbar(esc(catLabel[c]) + '<small>' + f(b.cat[c][0]) + word(' tender', ' tenders') + '</small>', b.cat[c][1], m.profile.category[c][1])).join('');
    return (auto ? '<p class="note prof-auto">' + word('Ditampilkan otomatis: instansi dengan skor tertinggi. Klik nama instansi lain di tabel atau titik di grafik sebar untuk menggantinya.', 'Shown by default: the agency with the highest score. Click another agency in the table or a dot in the scatter plot to switch.') + '</p>' : '') +
      '<div class="prof-head"><div><p class="eyebrow">' + esc(typeName[b.type] || b.type) + ' · ' + f(b.n) + word(' tender · Rp', ' tenders · Rp') + f(b.award / 1e9, 0) + word(' M', 'B') + '</p>' +
      '<h3 id="prof-name">' + esc(short(b.name)) + '</h3></div>' +
      '<div class="prof-score"><span class="score' + (b.score >= 80 ? ' hi' : '') + '">' + f(b.score, 0) + '</span><span>' + word('Skor, peringkat ', 'Score, rank ') + f(rank) + word(' dari ', ' of ') + f(B.length) + '</span></div></div>' +
      '<p class="prof-sum">' + esc(sum) + '</p>' +
      '<p class="legend prof-legend"><span class="key"><i class="gold"></i>' + word('Instansi ini', 'This agency') + '</span><span class="key"><i class="tick"></i>' + word('Median instansi atau angka nasional', 'Agency median or national figure') + '</span></p>' +
      '<div class="prof-grid">' +
      '<section><h4>' + word('Tiga tanda dalam skor', 'The three signs in the score') + '</h4>' + signs + '</section>' +
      '<section><h4>' + word('Menang di batas anggaran per tahun', 'Won at the ceiling, by year') + '</h4>' + years + '</section>' +
      '<section><h4>' + word('Nilai kontrak sebagai persen anggaran', 'Contract value as a share of the budget') + '</h4>' + bands + '</section>' +
      '<section><h4>' + word('Menang di batas anggaran per jenis pekerjaan', 'Won at the ceiling, by type of work') + '</h4>' + cats + '</section></div>' +
      '<div class="prof-actions"><button type="button" class="more" id="prof-link">' + word('Salin tautan profil', 'Copy profile link') + '</button>' +
      '<button type="button" class="more" id="prof-close">' + word('Tutup', 'Close') + '</button><span id="prof-msg" class="note" aria-live="polite"></span></div>' +
      '<p class="note">' + word('Profil ini membantu memutuskan apa yang perlu diperiksa. Angkanya tidak membuktikan pelanggaran.', 'This profile helps decide what to check. The figures do not prove wrongdoing.') + '</p>';
  }
  const urlFor = id => location.pathname + '?' + (indo ? 'lang=id&' : '') + (id ? 'a=' + encodeURIComponent(id) : '');
  function setUrl(id) {
    history.replaceState(null, '', urlFor(id).replace(/[?&]$/, '') + location.hash);
    document.querySelectorAll('.language-nav a').forEach(a => { a.setAttribute('href', '?lang=' + a.dataset.language + (id ? '&a=' + encodeURIComponent(id) : '')); });
  }
  let opener = null;
  function openProfile(id, scroll, auto) {
    const b = byId.get(id), box = get('profil');
    if (!b) return;
    if (!auto) opener = document.activeElement;
    selected = id;
    box.innerHTML = profileHTML(b, auto);
    box.hidden = false;
    if (!auto) setUrl(id);
    get('prof-close').onclick = closeProfile;
    get('prof-link').onclick = () => {
      const url = location.origin + urlFor(id);
      const done = ok => { get('prof-msg').textContent = ok ? word('Tautan disalin.', 'Link copied.') : url; };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => done(true), () => done(false)); else done(false);
    };
    scatter(); table();
    if (scroll) { box.scrollIntoView({block: 'start'}); box.focus({preventScroll: true}); }
  }
  function closeProfile() {
    selected = null;
    get('profil').hidden = true;
    setUrl(null);
    scatter(); table();
    if (opener && document.contains(opener)) opener.focus(); else get('q').focus();
  }

  // ---------- buyer finder ----------
  let sortKey = 'score', dir = -1, shown = 25;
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
      return '<tr' + (b.id === selected ? ' class="sel"' : '') + '><td><button type="button" class="open" data-open="' + esc(b.id) + '"' + (b.id === selected ? ' aria-current="true"' : '') + '>' + esc(short(b.name)) + '</button><span class="sub">' + esc(typeName[b.type] || '') + ' · Rp' + f(b.award / 1e9, 0) + word(' M', 'B') + '</span></td>' +
        '<td class="hide-s">' + f(b.n) + '</td>' +
        '<td>' + pct(b.near) + '<span class="ci" title="' + pct(b.lo) + '–' + pct(b.hi) + '"><i style="left:' + b.lo * 100 + '%;width:' + (b.hi - b.lo) * 100 + '%"></i><b style="left:calc(' + b.near * 100 + '% - 1px)"></b></span><span class="sub">' + yrs + '</span></td>' +
        '<td class="hide-s">' + pct(b.rep) + '</td><td class="hide-s">' + pct(b.top) + '</td>' +
        '<td><span class="score' + (b.score >= 80 ? ' hi' : '') + '">' + f(b.score, 0) + '</span></td></tr>';
    }).join('');
    get('more').hidden = rows.length <= shown;
    document.querySelectorAll('[data-sort]').forEach(th => th.setAttribute('aria-sort', th.dataset.sort === sortKey ? (dir < 0 ? 'descending' : 'ascending') : 'none'));
  }
  get('rows').addEventListener('click', e => { const el = e.target.closest('[data-open]'); if (el) openProfile(el.dataset.open, true); });
  get('q').oninput = () => { shown = 25; table(); };
  get('type').onchange = () => { shown = 25; table(); };
  get('more').onclick = () => { shown += 25; table(); };
  document.querySelectorAll('[data-sort]').forEach(th => {
    th.tabIndex = 0;
    const go = () => { const k = th.dataset.sort; dir = k === sortKey ? -dir : (k === 'name' ? 1 : -1); sortKey = k; table(); };
    th.onclick = go;
    th.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { tip.hidden = true; if (selected && get('profil').contains(document.activeElement)) closeProfile(); } });

  const all = () => { trend(); hist(); scatter(); forest(); };
  all(); table();
  const start = params.get('a');
  if (start && byId.has(start)) openProfile(start, true);
  else openProfile(ranked[0].id, false, true);
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(all, 120); });
}

fetch('outputs/metrics.json').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(render).catch(() => {
  get('error').textContent = word('Grafik gagal dimuat. Tabel instansi tetap bisa diunduh sebagai CSV di atas.', 'Charts could not load. The agency table can still be downloaded as CSV above.');
});
