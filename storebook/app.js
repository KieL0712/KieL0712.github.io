"use strict";
if (new URLSearchParams(location.search).has("embed"))
  document.documentElement.classList.add("embed");
const D = window.STORE,
  $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const unpack = ([keys, rows]) =>
  rows.map((row) => Object.fromEntries(keys.map((k, i) => [k, row[i]])));
const days = unpack(D.daily),
  quality = unpack(D.quality),
  dates = [...new Set(days.map((x) => x.d))];
let id = new URLSearchParams(location.search).get("lang") !== "en";
const T = (a, b) => (id ? b : a),
  F = (n, d = 0) =>
    Number.isFinite(n)
      ? n.toLocaleString(T("en-US", "id-ID"), {
          maximumFractionDigits: d,
          minimumFractionDigits: d,
        })
      : "—",
  pct = (x, d = 1) => (Number.isFinite(x) ? F(x * 100, d) + "%" : "—"),
  money = (v, d = 0) =>
    Number.isFinite(v)
      ? (v < 0 ? "−" : "") + T("$", "US$") + F(Math.abs(v), d)
      : "—",
  sgn = (x) => (x > 0 ? "+" : ""),
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
const date = (s, yr = false) =>
  new Date(s + "T12:00:00Z").toLocaleDateString(T("en-GB", "id-ID"), {
    day: "numeric",
    month: "short",
    year: yr ? "numeric" : undefined,
    timeZone: "UTC",
  });
const ico = {
  home: "M3 4h7v7H3zM14 4h7v4h-7zM3 15h7v5H3zM14 12h7v8h-7z",
  path: "M2 4h20l-8 9v6l-4 2v-8z",
  customers:
    "M15 20v-2a6 5 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4a3 3 0 0 1 0 6M17 13q5 1 4 7",
  products: "M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4",
  model: "M3 20V4m0 16h18M6 14l4-5 4 3 6-8M16 4h4v4",
  test: "M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10",
  audit:
    "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0",
  report: "M6 3h9l4 4v14H5V3zM14 3v5h5M9 12h6m-6 4h5",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  back: "M19 12H5m6-6-6 6 6 6",
  down: "M7 10l5 5 5-5",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  calendar: "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4",
  close: "M5 5l14 14M5 19 19 5",
  moon: "M21 13A9 9 0 1 1 11 3a7.3 7.3 0 0 0 10 10Z",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  menu: "M4 6h16M4 12h16M4 18h16",
  filter: "M4 7h5m4 0h7M4 17h10m4 0h2M9 5h4v4H9zM14 15h4v4h-4z",
  code: "M7 6l-5 6 5 6m10-12 5 6-5 6M14 3l-4 18",
  store: "M3 9l2-6h14l2 6q-1 6-6 2-3 4-6 0-5 4-6-2M5 13v8h14v-8m-9 8v-5h4v5",
  info: "M12 21a9 9 0 1 1 0-18 9 9 0 1 1 0 18M12 11v5m0-8v.1",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  desktop: "M3 4h18v12H3zM8 20h8m-4-4v4",
  mobile: "M7 2h10v20H7zM11 19h2",
  tablet: "M4 3h16v18H4zM11 18h2",
};
const icon = (k, n = 18) =>
  `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ico[k]}"/></svg>`;
const nav = () => ({
  overview: T("Traffic and sales", "Kunjungan dan penjualan"),
  home: "Looker Studio",
  study: T("Sales case study", "Studi kasus penjualan"),
  path: T("Purchase journey", "Alur pembelian"),
  customers: T("Customers", "Pelanggan"),
  products: T("Product pages", "Halaman produk"),
  model: T("Purchase likelihood", "Peluang pembelian"),
  test: T("A/B test plan", "Rencana uji A/B"),
  audit: T("Data quality", "Kualitas data"),
});
const section = () =>
  location.hash === "#traffic" ? "overview" :
  !["#overview", "#study"].includes(location.hash) &&
  Object.hasOwn(nav(), location.hash.slice(1))
    ? location.hash.slice(1)
    : "home";
const state = {
  span: 14,
  dev: "",
  channel: "",
  metric: "revenue",
  pp: 3,
  sort: "sessions",
  query: "",
  page: 0,
  model: "loss",
  cohort: true,
};
const devices = ["desktop", "mobile", "tablet"],
  channels = ["Organic", "Direct", "Referral", "CPC", "Unknown"];
const device = (x) =>
  id
    ? { desktop: "Desktop", mobile: "Ponsel", tablet: "Tablet" }[x]
    : x[0].toUpperCase() + x.slice(1);
const medium = (x) =>
  id
    ? {
        Organic: "Organik",
        Direct: "Langsung",
        Referral: "Rujukan",
        CPC: "CPC",
        Unknown: "Tidak diketahui",
      }[x]
    : x;
const cols = D.daily[0].slice(3);
function sum(rows) {
  const a = Object.fromEntries(
    cols.map((k) => [k, rows.reduce((s, r) => s + r[k], 0)]),
  );
  return { ...a, cvr: a.converted / a.sessions, aov: a.revenue / a.orders };
}
function current() {
  let n = state.span;
  const ok = (r) =>
    (!state.dev || r.dev === state.dev) &&
    (!state.channel || r.channel === state.channel);
  const rows = days.filter(ok),
    now = dates.slice(-n),
    before = n === 56 ? [] : dates.slice(-2 * n, -n);
  const points = (list) =>
    list.map((d) => ({ d, ...sum(rows.filter((r) => r.d === d)) }));
  const active = rows.filter((r) => now.includes(r.d));
  return {
    active,
    a: sum(active),
    b: sum(rows.filter((r) => before.includes(r.d))),
    now: points(now),
    prior: points(before),
  };
}
const metrics = () => ({
  revenue: T("Revenue", "Pendapatan"),
  sessions: T("Visits", "Kunjungan"),
  orders: T("Orders", "Pesanan"),
  cvr: T("Conversion rate", "Tingkat konversi"),
  aov: T("Avg. order value", "Nilai rata-rata pesanan"),
});
const format = (k, v) =>
  k === "revenue"
    ? money(v)
    : k === "cvr"
      ? pct(v, 2)
      : k === "aov"
        ? money(v, 2)
        : F(v);
const pick = (key, options, label, ic = "") =>
  `<label class="pick">${ic ? icon(ic, 16) : ""}<select aria-label="${label}" data-key="${key}">${options.map(([v, l]) => `<option value="${v}" ${String(state[key]) === String(v) ? "selected" : ""}>${l}</option>`).join("")}</select>${icon("down", 16)}</label>`;
const jump = (to, label) =>
  `<a class="jump" href="#${to}">${label} ${icon("arrow", 16)}</a>`;
const note = (x) => `<p class="note">${x}</p>`;
const box = (label, value, sub = "") =>
  `<div class="stat"><span>${label}</span><strong>${value}</strong>${sub ? note(sub) : ""}</div>`;
const card = (title, html, side = "", cls = "") =>
  `<article class="panel ${cls}"><div class="panelhead"><h2>${title}</h2>${side}</div>${html}</article>`;
const table = (headers, rows, cls = "") =>
  `<div class="scroll" tabindex="0"><table class="${cls}"><thead><tr>${headers.map((t) => "<th>" + t + "</th>").join("")}</tr></thead><tbody>${rows.map((row) => "<tr>" + row.map((t) => "<td>" + t + "</td>").join("") + "</tr>").join("")}</tbody></table></div>`;
const strip = (title, body, link = "") =>
  `<article class="strip"><div>${icon("info", 20)}</div><div><h3>${title}</h3>${note(body)}</div>${link}</article>`;
const full = () => T("30 Nov 2020 – 24 Jan 2021", "30 Nov 2020 – 24 Jan 2021");
const swatch = (color) => `<i class="circle" style="background:${color}"></i>`;
const colors = ["var(--series)", "#eb9a53", "#9284dc", "#5ba6cc", "#91a594"];
function spark(arr, w = 78, h = 27) {
  let valid = arr.filter(Number.isFinite),
    l = Math.min(...valid),
    u = Math.max(...valid),
    p = "";
  arr.forEach((n, i) => {
    if (Number.isFinite(n))
      p +=
        (i && Number.isFinite(arr[i - 1]) ? "L" : "M") +
        (i * w) / (arr.length - 1) +
        "," +
        (h - 2 - ((n - l) / (u - l || 1)) * (h - 4));
  });
  return `<svg class="spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>`;
}
function overview(c) {
  const { a, b, now, prior, active } = c,
    k = state.metric;
  const cards = Object.entries(metrics())
    .map(([key, label]) => {
      const delta = a[key] / b[key] - 1;
      return `<button class="kpi" data-metric="${key}" aria-pressed="${key === k}"><span>${label}</span><strong>${format(key, a[key])}</strong><div>${prior.length && Number.isFinite(delta) ? `<small class="delta ${delta < 0 ? "negative" : ""}">${delta >= 0 ? "↗" : "↘"} ${pct(Math.abs(delta))}</small>` : "<small>" + T("No comparison", "Tanpa pembanding") + "</small>"}${spark(now.map((r) => r[key]))}</div></button>`;
    })
    .join("");
  const timeline = card(
    metrics()[k],
    `<div class="legend"><span>${swatch("var(--plot)")}${date(now[0].d)} – ${date(now.at(-1).d, true)}</span>${prior.length ? `<span><i class="dash"></i>${date(prior[0].d)} – ${date(prior.at(-1).d, true)}</span>` : ""}</div><div class="trend" tabindex="0" aria-label="${T("Daily values. Arrow keys to inspect.", "Nilai harian. Geser dengan tombol panah.")}"></div>`,
    `<button class="icon" data-csv="trend" aria-label="CSV" title="CSV">${icon("download")}</button>`,
    "trendCard",
  );
  const right = card(
    T("Checkout completion", "Alur checkout"),
    `<div class="big">${pct(a.converted / a.checkouts, 2)}</div>${note(T("of visits that reached checkout resulted in an order with a transaction ID", "dari kunjungan yang mencapai checkout berakhir dengan pesanan ber-ID transaksi"))}<div class="flow">${flow(a)}</div>${jump("path", T("Explore the journey", "Lihat alur pembelian"))}`,
    "",
    "tide",
  );
  const data = channels
    .map((ch) => [ch, sum(active.filter((x) => x.channel === ch))])
    .filter((x) => x[1].sessions)
    .sort((a, b) => b[1].revenue - a[1].revenue);
  const acquisition = card(
    T("Traffic sources", "Asal pengunjung"),
    table(
      [
        T("First recorded medium", "Sumber kunjungan"),
        metrics().sessions,
        "CVR",
        metrics().revenue,
      ],
      data.map(([ch, r], i) => [
        `<button data-channel="${ch}">${swatch(colors[channels.indexOf(ch)])}${medium(ch)}</button>`,
        F(r.sessions),
        pct(r.cvr, 2),
        `<span class="under" style="--w:${(100 * r.revenue) / (data[0][1].revenue || 1)}%">${money(r.revenue)}</span>`,
      ]),
    ) +
      note(
        T(
          "Each visitor is grouped by the first traffic medium GA4 recorded for them. Some referrals come from the store’s own site.",
          "Pengunjung dikelompokkan berdasarkan sumber kunjungan pertama yang tercatat di GA4. Sebagian rujukan berasal dari situs toko sendiri.",
        ),
      ),
    state.channel
      ? '<button data-channel="">× ' +
          T("Clear filter", "Hapus filter") +
          "</button>"
      : "",
  );
  const mix = devices
    .map((x) => [x, sum(active.filter((r) => r.dev === x))])
    .filter((x) => x[1].sessions);
  let offset = 0;
  const donut = card(
    T("Visits by device", "Kunjungan per perangkat"),
    `<div class="mix"><div class="donut" style="background:conic-gradient(${mix
      .map(([dev, row]) => {
        const start = offset;
        offset += (row.sessions / a.sessions) * 100;
        return colors[devices.indexOf(dev)] + " " + start + "% " + offset + "%";
      })
      .join(
        ",",
      )})"><div><strong>${F(a.sessions)}</strong>${T("visits", "kunjungan")}</div></div><div>${mix.map(([dev, r]) => `<button data-dev="${dev}">${swatch(colors[devices.indexOf(dev)])}${device(dev)} <b>${pct(r.sessions / a.sessions)}</b></button>`).join("")}</div></div>`,
    state.dev
      ? '<button data-dev="">× ' +
          T("Clear filter", "Hapus filter") +
          "</button>"
      : "",
  );
  return (
    `<div class="tiles">${cards}</div><div class="split">${timeline}${right}${acquisition}${donut}</div>` +
    strip(
      T("How orders are counted", "Cara menghitung pesanan"),
      T(
        "I counted each transaction ID once and excluded orders worth $0 or less. The conversion rate is the share of sessions with an order. Each comparison covers two periods of equal length.",
        "Saya hanya menghitung pesanan yang nilainya lebih dari nol, satu kali untuk setiap ID transaksi. Tingkat konversi menunjukkan persentase sesi yang menghasilkan pesanan. Kedua periode yang dibandingkan sama panjang.",
      ),
      jump("audit", T("Data audit", "Audit data")),
    )
  );
}
function flow(a) {
  const labels = [
      T("Checkout", "Checkout"),
      T("Payment info", "Detail pembayaran"),
      T("Order placed", "Pesanan"),
    ],
    v = [a.checkouts, a.payment, a.converted];
  const y = v.map((n) => (47 * n) / (v[0] || 1));
  const path = (i) => {
    let h = y[i],
      g = y[i + 1] ?? h;
    return `M${i * 100} ${52 - h}h42c26 0 32 ${h - g} 58 ${h - g}v${g * 2}c-26 0 -32 ${h - g} -58 ${h - g}h-42Z`;
  };
  return `<svg viewBox="0 0 300 104" preserveAspectRatio="none" aria-hidden="true"><g fill="var(--plot)">${[0.65, 0.82, 1].map((opacity, i) => `<path d="${path(i)}" fill-opacity="${opacity}"/>`).join("")}</g><path d="M100 0v104M200 0v104" stroke="var(--surface)" stroke-width="2"/></svg><div>${labels.map((txt, i) => `<span>${txt}<b>${F(v[i])}</b></span>`).join("")}</div>`;
}
function drawTrend() {
  const el = $(".trend");
  if (!el) return;
  const { now, prior } = current(),
    k = state.metric,
    w = el.clientWidth,
    h = el.clientHeight;
  const max = Math.max(
      ...now
        .concat(prior)
        .map((x) => x[k])
        .filter(Number.isFinite),
      0.001,
    ),
    power = 10 ** Math.floor(Math.log10(max)),
    cap = (Math.ceil((max / power) * 2) * power) / 2;
  const left = id ? 65 : 59,
    right = w - 18,
    base = h - 32,
    top = 12;
  const x = (i) => left + ((right - left) * i) / (now.length - 1),
    y = (v) => base - ((base - top) * v) / cap;
  const line = (arr) =>
    arr
      .map((r, i) =>
        !Number.isFinite(r[k])
          ? ""
          : (i && Number.isFinite(arr[i - 1][k]) ? "L" : "M") +
            x(i) +
            "," +
            y(r[k]),
      )
      .join("");
  const points = w < 460 ? 4 : 7,
    ticks = Array.from({ length: points }, (_, j) =>
      Math.round(((now.length - 1) * j) / (points - 1)),
    );
  const label = (v) =>
    k === "cvr"
      ? pct(v, 1)
      : (k === "revenue" || k === "aov" ? "$" : "") +
        (v >= 1000 && !id ? F(v / 1000, 1) + "k" : F(v, v % 1 ? 1 : 0));
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" aria-hidden="true">
 <defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--accent)" stop-opacity=".24"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".015"/></linearGradient></defs>
 ${[0, 1, 2, 3, 4].map((i) => `<line x1="${left}" x2="${right}" y1="${y((i * cap) / 4)}" y2="${y((i * cap) / 4)}" stroke="var(--border)" stroke-dasharray="3 4"/><text x="${left - 9}" y="${y((i * cap) / 4) + 4}" text-anchor="end">${label((i * cap) / 4)}</text>`).join("")}
 ${ticks.map((i, n) => `<text x="${x(i)}" y="${h - 5}" text-anchor="${n === points - 1 ? "end" : n ? "middle" : "start"}">${date(now[i].d)}</text>`).join("")}
 ${now.every((r) => Number.isFinite(r[k])) ? `<path fill="url(#fill)" d="${line(now)}L${right},${base}L${left},${base}Z"/>` : ""}
 <path fill="none" d="${line(prior)}" stroke="var(--compare)" stroke-width="2" stroke-dasharray="5 5"/>
 <path fill="none" d="${line(now)}" stroke="var(--plot)" stroke-linejoin="round" stroke-width="2.7"/>
 ${now.map((r, i) => (Number.isFinite(r[k]) ? `<circle cx="${x(i)}" cy="${y(r[k])}" r="${now.length <= 14 ? 3.6 : 1.6}" fill="var(--plot)" stroke="var(--surface)" stroke-width="${now.length <= 14 ? 1.6 : 0}"/>` : "")).join("")}
 <line id="cursor" y1="${top}" y2="${base}" stroke="var(--stroke)" visibility="hidden"/></svg>`;
  let i = 0;
  const show = () => {
    const r = now[i],
      p = prior[i],
      b = el.getBoundingClientRect(),
      tip = $("#tip"),
      cx = x(i);
    $("#cursor").setAttribute("visibility", "visible");
    $("#cursor").setAttribute("x1", cx);
    $("#cursor").setAttribute("x2", cx);
    tip.innerHTML = `${date(r.d, true)} <b>${format(k, r[k])}</b>${p ? "<br>" + date(p.d, true) + " <b>" + format(k, p[k]) + "</b>" : ""}`;
    tip.hidden = false;
    tip.style.left =
      Math.max(
        8,
        Math.min(innerWidth - tip.offsetWidth - 8, b.left + cx + 10),
      ) + "px";
    tip.style.top = Math.max(8, b.top - 10) + "px";
  };
  el.onpointermove = (e) => {
    i = Math.max(
      0,
      Math.min(
        now.length - 1,
        Math.round(
          ((e.clientX - el.getBoundingClientRect().left - left) /
            (right - left)) *
            (now.length - 1),
        ),
      ),
    );
    show();
  };
  el.onpointerdown = el.onpointermove;
  el.onpointerleave = el.onblur = () => {
    $("#tip").hidden = true;
    $("#cursor").setAttribute("visibility", "hidden");
  };
  el.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      i = Math.min(
        now.length - 1,
        Math.max(0, i + (e.key === "ArrowRight" ? 1 : -1)),
      );
      show();
    }
  };
}
const cohortDate = (i) => date(dates[7 * i]);
const expander = (title, body) =>
  `<details><summary>${title}</summary>${body}</details>`;
function waterfall() {
  const data = D.decision,
    totals = data.periods.map((v) => v[3]);
  let prev = totals[0];
  const label = id
    ? ["Awal", "Sesi", "Ke checkout", "Selesai", "Nilai", "Akhir"]
    : ["Prior", "Sessions", "Reach", "Completion", "Value", "Current"];
  let items = [{ start: 0, end: prev }];
  for (const r of data.drivers) {
    items.push({ start: prev, end: prev + r.delta });
    prev += r.delta;
  }
  items.push({ start: 0, end: totals[1] });
  return `<div class="waterfall" aria-label="${T("Revenue bridge", "Perubahan nilai pesanan")}">${items.map((v, i) => `<div><div><i style="bottom:${(100 * v.start) / totals[1]}%;height:${(100 * (v.end - v.start)) / totals[1]}%"><b>${i && i < 5 ? "+" : ""}${money(v.end - v.start)}</b></i></div>${label[i]}</div>`).join("")}</div>`;
}

function journey({ a }) {
  const stages = [
    ["views", T("Item view", "Lihat produk")],
    ["view_cart", T("Add to cart", "Tambah ke keranjang")],
    ["view_cart_checkout", "Checkout"],
    ["full_path", T("Order", "Pesanan")],
  ];
  return (
    `<div class="stats">${box(T("Visits with cart additions", "Tambah ke keranjang"), F(a.carts))}${box(T("Reached checkout", "Mencapai checkout"), pct(a.checkouts / a.sessions, 2))}${box(T("Checkout completion", "Checkout selesai"), pct(a.converted / a.checkouts))}${box(T("Visits with orders", "Kunjungan dengan pesanan"), F(a.converted))}</div>` +
    card(
      T("From an item view to an order", "Dari melihat produk hingga memesan"),
      `<div class="stages">${stages.map(([key, label], i) => `<div><button type="button"><span>${label}</span><div class="track"><i style="width:${(a[key] * 100) / (a.views || 1)}%"></i></div><b>${F(a[key])}</b><em>${i ? pct(a[key] / a[stages[i - 1][0]]) : "100%"}</em></button></div>`).join("")}</div><div id="stageInfo" aria-live="polite"></div>` +
        note(
          T(
            "Each bar shows how many visits reached that step after completing the earlier steps in order. Events with the same timestamp are left out. The percentage shows how many visits continued from the previous step.",
            "Grafik hanya menghitung kunjungan yang setiap tahapnya tercatat berurutan pada waktu yang berbeda. Persentase menunjukkan berapa banyak yang lanjut dari tahap sebelumnya.",
          ),
        ) +
        strip(
          T(
            F(a.converted - a.full_path) +
              " visits ended in an order without a complete record of the steps",
            F(a.converted - a.full_path) +
              " kunjungan menghasilkan pesanan meski catatannya tidak lengkap",
          ),
          T(
            "Those orders still count toward revenue. Some events may be missing or have identical timestamps. Shoppers may also return to a saved cart.",
            "Nilai pesanan tersebut tetap masuk dalam pendapatan. Bisa jadi ada aktivitas yang tidak terekam, dua tahap tercatat pada waktu yang sama, atau pembeli memakai keranjang dari kunjungan sebelumnya.",
          ),
        ),
    ) +
    card(
      T("What changed in January?", "Apa yang berubah pada Januari?"),
      note(
        T(
          "This comparison covers all devices and channels, regardless of the filters above. It compares January 11–24 with December 28–January 10.",
          "Grafik ini membandingkan 11–24 Januari dengan 28 Desember–10 Januari. Semua perangkat dan sumber kunjungan tetap dihitung, apa pun filter yang Anda pilih.",
        ),
      ) +
        `${waterfall()}<div class="bridge">${D.decision.drivers.map((v, i) => `<div><span>${T(v.name, ["Jumlah sesi", "Sesi yang mencapai checkout", "Penyelesaian checkout", "Nilai per sesi dengan pesanan"][i])}</span><div class="track"><i style="width:${v.delta / 150}%"></i></div><strong>+${money(v.delta)}</strong><small>${money(v.lo)} … ${money(v.hi)}</small></div>`).join("")}</div>` +
        note(
          T(
            "Revenue rose by $19,346. The share of sessions that reached checkout grew from 1.22% to 2.06%, accounting for 75.6% of the increase. The interval for checkout completion includes zero.",
            "Pendapatan naik US$19.346. Persentase kunjungan yang mencapai checkout naik dari 1,22% menjadi 2,06%. Perubahan ini diperkirakan menyumbang 75,6% dari kenaikan pendapatan. Kontribusi tahap penyelesaian pesanan masih belum pasti karena rentang estimasinya mencakup nol.",
          ),
        ) +
        expander(
          T(
            "Attribution and uncertainty",
            "Cara menghitung kontribusi tiap faktor",
          ),
          note(
            T(
              "Revenue equals sessions × checkout rate × checkout completion rate × revenue per converting session. I averaged each factor’s contribution over all 24 possible orders of substitution (Shapley method). The 95% percentile intervals use 2,000 paired bootstrap samples of visitors. The results describe these dates only and cannot isolate holiday effects or establish causality.",
              "Pendapatan dihitung dari jumlah sesi × persentase sesi yang mencapai checkout × tingkat penyelesaian checkout × pendapatan per sesi yang menghasilkan pesanan. Dengan metode Shapley, saya menghitung rata-rata kontribusi tiap faktor dari 24 kemungkinan urutan perubahan. Interval 95% dihitung dari persentil 2.000 sampel bootstrap berpasangan per pengunjung. Hasil ini hanya berlaku untuk kedua periode tersebut. Pengaruh liburan dan hubungan sebab akibat belum bisa dipastikan.",
            ),
          ),
        ),
    )
  );
}
function customers() {
  const c = D.customers;
  const next =
    c.cohorts.slice(0, -1).reduce((v, row) => v + row[1], 0) /
    (D.audit.users - c.cohorts.at(-1)[0]);
  return (
    `<div class="stats">${box(T("Unique visitors", "Pengunjung unik"), F(D.audit.users))}${box(T("Returned the next week", "Kembali pekan berikutnya"), pct(next, 2))}${box(T("Unique buyers", "Pembeli unik"), F(c.buyers))}${box(T("Bought on 2+ dates", "Belanja di hari berbeda"), F(c.repeat), pct(c.repeat / c.buyers))}</div>` +
    card(
      T("Return by first observed week", "Kapan pengunjung kembali?"),
      table(
        [
          T("Cohort", "Pekan pertama"),
          T("Visitors", "Pengunjung"),
          ...Array.from({ length: 7 }, (_, j) => T("W+", "+") + (j + 1)),
        ],
        c.cohorts.map((r, i) => [
          cohortDate(i),
          F(r[0]),
          ...Array.from({ length: 7 }, (_, j) =>
            r[j + 1] === undefined
              ? "—"
              : `<span class="heat" style="background:rgba(38,70,219,${0.05 + (10 * r[j + 1]) / r[0]});color:${r[j + 1] / r[0] > 0.052 ? "white" : "var(--heat)"}">${state.cohort ? pct(r[j + 1] / r[0]) : F(r[j + 1])}</span>`,
          ),
        ]),
        "coh",
      ) +
        note(
          T(
            "W+1 is the share or count of visitors who returned the following week. A dash means the week falls outside the data. Some visitors may have shopped here before the study began.",
            "Kolom +1 menunjukkan pengunjung yang kembali pada pekan berikutnya. Tanda pisah berarti data pekan itu belum tersedia. Sebagian pengunjung mungkin sudah pernah berbelanja sebelum periode pengamatan.",
          ),
        ),
      `<button class="btn" id="toggle">${state.cohort ? T("Show counts", "Lihat jumlah") : T("Show rates", "Lihat persentase")}</button>`,
    ) +
    card(
      T("Two buying patterns", "Dua pola belanja"),
      table(
        [
          T("Buyer group", "Kelompok pembeli"),
          T("Buyers", "Pembeli"),
          T("Days since order", "Hari sejak pesanan terakhir"),
          T("Orders", "Pesanan"),
          T("Spend", "Nilai belanja"),
          T("Total revenue", "Pendapatan"),
        ],
        c.segments.map((r, i) => [
          i
            ? T("Lower frequency", "Lebih jarang memesan")
            : T("Higher frequency", "Lebih sering memesan"),
          F(r.n),
          F(r.recency, 1),
          F(r.frequency),
          money(r.spend),
          money(r.total),
        ]),
      ) +
        note(
          T(
            "The three middle columns show medians. The 292 buyers who ordered more frequently accounted for 24.0% of revenue. Some placed multiple orders on the same day.",
            "Sebanyak 292 pembeli yang lebih sering memesan menyumbang 24,0% dari total pendapatan. Tiga kolom di tengah menunjukkan nilai median. Satu pembeli bisa memesan beberapa kali dalam sehari.",
          ),
        ) +
        expander(
          T("How the groups were chosen", "Cara mengelompokkan pembeli"),
          note(
            T(
              "I grouped buyers by days since their last order, order count and total spend. I applied log(1+x), standardized the three variables and fit K-means. I chose the highest silhouette score among solutions with at least 5% of buyers per cluster and a median adjusted Rand index of at least 0.80 across 20 bootstrap runs. These groups describe only the eight weeks observed.",
              "Saya mengelompokkan pembeli berdasarkan selang waktu sejak pesanan terakhir, jumlah pesanan, dan total belanja. Ketiga variabel saya ubah dengan rumus log(1+x), lalu saya standardisasi sebelum menjalankan K-means. Saya memilih skor silhouette tertinggi dengan dua syarat. Tiap kelompok harus mencakup minimal 5% pembeli dan median adjusted Rand index dari 20 kali bootstrap harus mencapai 0,80. Hasilnya hanya menggambarkan delapan pekan pengamatan.",
            ),
          ) +
            table(
              ["k", "Silhouette", "ARI", T("Smallest", "Terkecil")],
              c.trials.map((r) => [
                r.k,
                F(r.silhouette, 3),
                F(r.stability, 3),
                F(r.smallest),
              ]),
            ),
        ),
    )
  );
}
function merchIcon(s) {
  const paths = /hat|cap|beanie/i.test(s)
    ? "M4 17c0-15 20-15 20 0H4zm8 0 15 3c-5 4-12 2-15-3z"
    : /jogger|pants/i.test(s)
      ? "M8 4h14l2 22h-6l-3-14-3 14H6z"
      : /bag|pack/i.test(s)
        ? "M6 14q0-10 9-10t9 10v12H6zm3 2h12v7H9z"
        : /tee|sweatshirt|hoodie/i.test(s)
          ? "M10 4q5 6 10 0l8 6-4 5-3-2v13H9V13l-3 2-4-5z"
          : "M4 10l11-6 11 6v12l-11 6-11-6zm0 0 11 6 11-6M15 16v12";
  return `<svg viewBox="0 0 30 30" width="32" height="32" aria-hidden="true"><path d="${paths}" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
}
function merchRows() {
  const d = D.discovery,
    rows = d.products
      .filter((p) => p.title.toLowerCase().includes(state.query.toLowerCase()))
      .sort((a, b) => b[state.sort] - a[state.sort]),
    start = state.page * 8;
  return (
    table(
      [
        T("Product page", "Halaman produk"),
        T("Visits", "Kunjungan"),
        T("Added to cart later", "Tambah ke keranjang"),
        T("Ordered later", "Buat pesanan"),
        T("Conversion rate", "Tingkat konversi"),
      ],
      rows
        .slice(start, start + 8)
        .map((p) => [
          `<span class="product">${merchIcon(p.title)}${esc(p.title)}</span>`,
          F(p.sessions),
          F(p.adds),
          F(p.buys),
          pct(p.buys / p.sessions),
        ]),
    ) +
    `<div class="pagination"><span>${F(rows.length)} ${T("matching pages", "halaman ditemukan")}</span><button class="btn" aria-label="${T("Previous page", "Halaman sebelumnya")}" data-move="-1" ${start === 0 ? "disabled" : ""}>${icon("back")}</button><b>${state.page + 1} / ${Math.max(1, Math.ceil(rows.length / 8))}</b><button class="btn" aria-label="${T("Next page", "Halaman berikutnya")}" data-move="1" ${start + 8 >= rows.length ? "disabled" : ""}>${icon("arrow")}</button></div>`
  );
}
function products() {
  const d = D.discovery;
  return (
    card(
      T("Product discovery", "Penelusuran produk"),
      `<div class="tools"><label class="search">${icon("search")}<input id="search" type="search" aria-label="${T("Search", "Cari produk")}" placeholder="${T("Search product pages", "Cari halaman produk")}" value="${esc(state.query)}"></label>${pick(
        "sort",
        [
          ["sessions", T("Most viewed", "Paling sering dilihat")],
          [
            "adds",
            T(
              "Most cart additions after a view",
              "Paling sering diikuti aksi tambah barang",
            ),
          ],
          [
            "buys",
            T("Most orders after a view", "Paling sering diikuti pesanan"),
          ],
        ],
        T("Sort", "Urutkan"),
      )}</div><div id="merch">${merchRows()}</div>` +
        note(
          T(
            "I counted each product title once per session and excluded sessions with more than ten distinct titles to limit the influence of unusually long browsing sessions.",
            "Saya hanya menghitung judul yang menyerupai nama produk, satu kali per sesi. Agar sesi yang sangat panjang tidak terlalu memengaruhi hasil, saya membatasi analisis pada sesi dengan paling banyak sepuluh judul berbeda.",
          ),
        ),
      F(d.pageN) + " " + T("visits", "kunjungan"),
    ) +
    card(
      T("Pages viewed together", "Halaman yang dilihat dalam satu sesi"),
      table(
        [
          T("Page A", "Halaman A"),
          T("Page B", "Halaman B"),
          T("Both", "Keduanya"),
          T("Expected", "Perkiraan"),
          "Lift",
        ],
        d.pairs.map((p) => [
          esc(p.a),
          esc(p.b),
          F(p.both),
          F(p.expected, 2),
          F(p.lift, 1) + "×",
        ]),
      ) +
        note(
          T(
            "I used each visitor’s first product browsing session and excluded sessions with more than ten titles. Lift compares actual joint views with the number expected if the two pages were viewed independently. Product variants and page layout can influence the result.",
            "Saya memakai sesi pertama saat pengunjung melihat produk dan mengecualikan sesi dengan lebih dari sepuluh judul. Lift membandingkan seberapa sering dua halaman dilihat dalam satu sesi dengan perkiraan jika keduanya tidak saling berkaitan. Varian produk dan tata letak halaman bisa memengaruhi hasilnya.",
          ),
        ) +
        expander(
          T("Pair selection", "Cara memilih pasangan halaman"),
          note(
            T(
              "One-sided hypergeometric test across " +
                F(d.pairCount) +
                " pairs with ≥120 viewers per title. Top eight by lift with ≥20 joint viewers and Holm-adjusted p < 0.05.",
              "Saya menggunakan uji hipergeometrik satu sisi untuk " +
                F(d.pairCount) +
                " pasangan halaman. Tiap halaman dilihat oleh sedikitnya 120 pengunjung. Tabel menampilkan delapan pasangan dengan lift tertinggi yang dilihat oleh minimal 20 pengunjung yang sama dan memiliki nilai p di bawah 0,05 setelah koreksi Holm.",
            ),
          ),
        ),
    )
  );
}
function model() {
  const m = D.model,
    z = m.cal.at(-1),
    ci = m.ci.Boosting;
  return (
    `<div class="stats">${box(T("Training carts", "Keranjang pada data latih"), F(m.train))}${box(T("Test carts", "Keranjang pada data uji"), F(m.n), "11–24 Jan 2021")}${box(T("Converted", "Tingkat pembelian"), pct(m.yes / m.n), F(m.yes) + " / " + F(m.n))}${box(T("Top 10% of carts", "Pembelian pada 10% teratas"), pct(z.rate), F((z.rate * m.n) / m.yes, 2) + "× " + T("baseline", "rata-rata"))}</div>` +
    card(
      T(
        "Will this cart lead to a purchase?",
        "Seberapa besar peluang pengunjung jadi membeli?",
      ),
      note(
        T(
          "At the first cart addition, the model estimates the chance of an order later in the same session. It uses only information available at that moment, including pages viewed, time spent browsing, device, traffic source and visit history.",
          "Saat pengunjung pertama kali menambahkan produk ke keranjang, model memperkirakan peluang ia memesan dalam sesi yang sama. Model hanya memakai informasi yang sudah tersedia saat itu, seperti jumlah halaman yang dilihat, lama kunjungan, perangkat, sumber kunjungan, dan riwayat kunjungan.",
        ),
      ) +
        expander(
          T("Compare model accuracy", "Bandingkan akurasi model"),
          table(
            [
              T("Method", "Metode"),
              T("Validation log loss", "Log loss (validasi)"),
              T("Test log loss", "Log loss (uji)"),
              "Brier",
              "ROC AUC",
              "Avg. precision",
            ],
            m.rows.map((r) => [
              r.model === m.winner ? "<b>✓ " + r.model + "</b>" : r.model,
              ...["cv", "loss", "brier", "auc", "ap"].map((k) => F(r[k], 4)),
            ]),
          ) +
            note(
              T(
                "Logistic regression had the lowest average log loss in validation. Boosting scored slightly better on the test set. The paired 95% interval for the difference in log loss (logistic regression minus boosting) was ",
                "Regresi logistik mencatat rata-rata log loss terendah pada data validasi. Pada data uji, log loss boosting sedikit lebih rendah. Interval 95% untuk selisih log loss (regresi logistik dikurangi boosting) adalah ",
              ) +
                F(ci[1], 4) +
                " … " +
                F(ci[2], 4) +
                T(
                  ". Neither has a clear advantage.",
                  ". Selisih ini belum cukup untuk menyimpulkan model mana yang lebih unggul.",
                ),
            ) +
            expander(
              T(
                "Time splits and uncertainty",
                "Pembagian waktu dan ketidakpastian",
              ),
              note(
                T(
                  "Each week I extended the training period, using only completed sessions. I kept each visitor’s sessions together in 2,000 paired bootstrap samples. Lower log loss and Brier scores indicate better predictions. For ROC AUC and average precision, higher is better.",
                  "Setiap pekan, saya menambah data latih dengan sesi yang sudah berakhir. Dalam 2.000 sampel bootstrap berpasangan, semua sesi milik satu pengunjung selalu diambil bersama. Model yang baik memiliki log loss dan skor Brier yang rendah, serta ROC AUC dan average precision yang tinggi.",
                ),
              ) +
                table(
                  [
                    T("Week", "Pekan"),
                    "Model",
                    T("Train", "Latih"),
                    T("Validate", "Validasi"),
                    "Log loss",
                  ],
                  m.folds.map((r) => [
                    date(r.start),
                    r.model,
                    F(r.train),
                    F(r.n),
                    F(r.loss, 4),
                  ]),
                ),
            ),
        ),
    ) +
    card(
      T(
        "Calibration by purchase probability",
        "Perbandingan prediksi dan hasil aktual",
      ),
      `<div class="legend"><span>${swatch(colors[0])}${T("Predicted", "Prediksi")}</span><span>${swatch(colors[1])}${T("Observed", "Aktual")}</span></div><div class="cal">${m.cal.map((r, i) => `<div><b>${pct(r.rate, 0)}</b><div><i style="height:${r.pred * 240}%"></i><i style="height:${r.rate * 240}%"></i></div>${i + 1}</div>`).join("")}</div>` +
        note(
          T(
            "The model predicted an average purchase rate of 36.1% for the top 10% of carts. The actual rate was 31.3%. The ranking can help select a group to test, but it cannot predict the effect of an offer.",
            "Untuk 10% keranjang dengan skor tertinggi, model memperkirakan tingkat pembelian sebesar 36,1%. Angka sebenarnya 31,3%. Peringkat ini bisa membantu memilih kelompok untuk uji coba, tetapi tidak menunjukkan siapa yang akan merespons penawaran.",
          ),
        ) +
        expander(
          T("Exact rates", "Angka terperinci"),
          table(
            ["#", "n", T("Predicted", "Prediksi"), T("Observed", "Aktual")],
            m.cal.map((r, i) => [i + 1, r.n, pct(r.pred, 2), pct(r.rate, 2)]),
          ),
        ),
    )
  );
}
function scenario() {
  const t = D.decision.trial,
    p = t.buyers / t.users,
    s = D.decision.grid[state.pp - 1];
  return (
    `<div class="stats">${box(T("Target rate", "Target"), pct(p + state.pp / 100, 2))}${box(T("Extra buyers", "Tambahan pembeli"), F(s.extra))}${box(T("Scenario value", "Perkiraan tambahan pendapatan"), money(s.value))}${box(T("Visitors per group", "Pengunjung per kelompok"), F(s.per_arm))}</div>` +
    note(
      T(
        "This estimate assumes the same 5,403 visitors and a constant order value per conversion. No test has been run.",
        "Simulasi ini memakai 5.403 pengunjung yang sama dan menganggap nilai per konversi tetap. Hasil sebenarnya baru bisa diketahui setelah uji dilakukan.",
      ),
    ) +
    `<div class="capacity"><i style="width:${Math.min(100, (t.users * 50) / s.per_arm)}%"></i></div><b>${F(t.users)} / ${F(s.per_arm * 2)} ${T("distinct checkout visitors", "pengunjung unik pada tahap checkout")}</b>` +
    note(
      s.per_arm * 2 > t.users
        ? T(
            "The observed audience falls short by " +
              F(s.per_arm * 2 - t.users) +
              ". Allow for more traffic before running this test.",
            "Masih kurang " +
              F(s.per_arm * 2 - t.users) +
              " pengunjung untuk mencapai ukuran sampel yang dibutuhkan.",
          )
        : T(
            "The historical count meets this planning target. Confirm current traffic before starting.",
            "Jumlah pengunjung pada periode pengamatan sudah mencukupi. Periksa kembali jumlah pengunjung terkini sebelum memulai uji.",
          ),
    )
  );
}
function test() {
  return (
    card(
      T("Plan the sample size", "Tentukan ukuran sampel"),
      note(
        T(
          "Of the 5,403 visitors who reached checkout, 2,419 placed an order during their first recorded checkout session. That gives a baseline of 44.77%.",
          "Dari 5.403 pengunjung yang mencapai tahap checkout, 2.419 langsung memesan pada sesi pertama saat mereka melakukan checkout. Angka 44,77% ini menjadi acuan untuk uji A/B.",
        ),
      ) +
        `<label class="range">${T("Minimum detectable increase", "Kenaikan terkecil yang ingin dideteksi")}<output>+${state.pp}${T(" pp", " poin persentase")}</output><input type="range" id="effect" min="1" max="8" value="${state.pp}" step="1" aria-label="${T("Percentage points", "Poin persentase")}"></label><div id="scenario" aria-live="polite">${scenario()}</div>`,
    ) +
    card(
      T("Test protocol", "Protokol uji"),
      table(
        [T("Decision", "Keputusan"), T("Predefined rule", "Ketentuan uji")],
        [
          [
            T("Assignment", "Pengacakan"),
            T(
              "Randomly assign each visitor to one of two groups with equal probability at their first checkout. Keep the assignment across visits.",
              "Saat pertama kali masuk ke tahap checkout, setiap pengunjung diacak ke salah satu dari dua kelompok dengan peluang yang sama. Kelompoknya tetap pada kunjungan berikutnya.",
            ),
          ],
          [
            T("Control", "Kontrol"),
            T("Current checkout design.", "Tampilan checkout saat ini."),
          ],
          [
            T("Variant", "Varian"),
            T(
              "Display delivery cost and order total together before payment.",
              "Tampilkan ongkos kirim dan total pesanan secara bersamaan sebelum pembayaran.",
            ),
          ],
          [
            T("Primary metric", "Metrik utama"),
            T(
              "Measure the share of visitors who order in their first checkout session. Count each visitor once.",
              "Hitung persentase pengunjung yang memesan pada sesi checkout pertama. Setiap pengunjung dihitung satu kali.",
            ),
          ],
          [
            T("Checks", "Pemeriksaan"),
            T(
              "Check traffic split, missing IDs, payment errors and revenue per visitor.",
              "Periksa pembagian pengunjung antarkelompok, ID yang hilang, kegagalan pembayaran, dan pendapatan per pengunjung.",
            ),
          ],
          [
            T("Decision rule", "Aturan keputusan"),
            T(
              "Once the sample is complete, calculate a two-sided 95% confidence interval for the difference in conversion rates. Adopt the change only if the lower bound is positive and the other key metrics show no meaningful deterioration.",
              "Setelah sampel terpenuhi, hitung interval kepercayaan 95% dua sisi untuk selisih tingkat konversi. Terapkan perubahan hanya jika batas bawahnya di atas nol dan indikator penting lainnya tidak memburuk secara berarti.",
            ),
          ],
        ],
        "wrap",
      ) +
        note(
          T(
            "Normal approximation for two proportions, 5% two-sided significance, 80% power. pp = percentage points.",
            "Ukuran sampel dihitung dengan pendekatan normal untuk dua proporsi, uji dua sisi pada taraf signifikansi 5%, dan daya uji 80%.",
          ),
        ),
    )
  );
}
const kaggle =
    "https://www.kaggle.com/datasets/hashiromer/ga4-merchandise-store-flattened-bigquery",
  google =
    "https://developers.google.com/analytics/bigquery/web-ecommerce-demo-dataset";
function audit() {
  const a = sum(days),
    total = (k) => quality.reduce((v, r) => v + r[k], 0),
    rev = total("raw_revenue"),
    n = total("purchases");
  return (
    `<div class="stats">${box(T("Source events", "Aktivitas tercatat"), F(total("events")))}${box(T("Source days", "Hari dalam data"), quality.length)}${box(T("Selected days", "Hari yang dianalisis"), 56)}${box(T("Selected sessions", "Sesi yang dianalisis"), F(a.sessions))}</div>` +
    card(
      T("Why eight weeks?", "Mengapa delapan pekan?"),
      note(
        T(
          "On November 21–24, checkout activity continued but no cart additions were recorded. From January 26, many purchases had zero value. I used the eight full Monday–Sunday weeks between these two gaps.",
          "Pada 21–24 November, pengunjung tetap melakukan checkout, tetapi tidak ada aktivitas penambahan produk ke keranjang yang tercatat. Sejak 26 Januari, banyak pembelian tercatat bernilai nol. Karena itu, saya memilih delapan pekan penuh dari Senin hingga Minggu di antara kedua periode tersebut.",
        ),
      ) +
        `<div class="calendar">${quality.map((r) => `<button aria-label="${r.d}" data-day="${r.d}" class="${dates.includes(r.d) ? "kept" : r.cart_events === 0 || r.zero_value / r.purchases > 0.5 ? "bad" : ""}"></button>`).join("")}</div><div class="legend">${swatch("#16846d")}${T("Included", "Dipakai")} ${swatch("#df8b4c")}${T("Tracking alert", "Peringatan")} ${swatch("#d9e1dd")}${T("Excluded", "Di luar periode")}</div><div id="day" class="readout"></div>`,
      `<button data-csv="quality" class="btn">CSV ${icon("download")}</button>`,
    ) +
    card(
      T("How I counted orders", "Cara menghitung pesanan"),
      table(
        [T("Step", "Tahap"), T("Count", "Jumlah"), T("USD value", "Nilai USD")],
        [
          [
            T("All purchase events", "Semua catatan pembelian"),
            F(n),
            money(rev),
          ],
          [
            T("Missing transaction parameter", "Tanpa ID transaksi"),
            "−" + F(total("missing_positive_id") + total("zero_value")),
            "−" + money(D.audit.missingValue),
          ],
          [
            T("Duplicate transaction parameters", "ID transaksi berulang"),
            "−" +
              F(
                n -
                  total("missing_positive_id") -
                  total("zero_value") -
                  D.audit.allOrders,
              ),
            "−" + money(rev - D.audit.missingValue - D.audit.allRev),
          ],
          [
            T("Distinct orders · 92 days", "Pesanan unik · 92 hari"),
            F(D.audit.allOrders),
            money(D.audit.allRev),
          ],
          [
            T(
              "Orders in selected sessions · 56 days",
              "Pesanan dalam sesi terpilih · 56 hari",
            ),
            F(a.orders),
            money(a.revenue),
          ],
        ],
      ) +
        note(
          T(
            "The full transaction ID in the event parameters distinguishes more orders than the shorter ecommerce field. Repeated IDs matched on buyer, session and amount, so I counted only the first occurrence. I excluded purchases with missing IDs. The export has no returns data.",
            "ID transaksi pada parameter aktivitas lebih lengkap daripada ID di kolom ecommerce. Jika ID muncul berulang kali, pembeli, sesi, dan nilainya selalu sama. Saya hanya menghitung catatan pertama dan mengeluarkan pembelian tanpa ID. Nilai pesanan belum memperhitungkan retur karena datanya tidak tersedia.",
          ),
        ) +
        note(
          T(
            "Counting every purchase event gives a conversion rate of " +
              pct(a.raw_converted / a.sessions, 2) +
              ". Counting only orders with a unique transaction ID gives " +
              pct(a.cvr, 2) +
              ".",
            "Jika setiap catatan pembelian dihitung, tingkat konversinya mencapai " +
              pct(a.raw_converted / a.sessions, 2) +
              ". Setelah setiap ID transaksi dihitung satu kali, angkanya menjadi " +
              pct(a.cvr, 2) +
              ".",
          ),
        ),
    ) +
    card(
      T("Source & reproducibility", "Sumber data dan cara mengulang analisis"),
      note(
        T(
          "I used an obfuscated GA4 sample from the Google Merchandise Store and identified sessions by combining visitor and session IDs. Each session is dated by its first event in UTC. All events must fall within the study period. Individual IDs are excluded from the published results.",
          "Saya memakai sampel GA4 dari Google Merchandise Store yang datanya telah disamarkan. Setiap sesi dikenali dari gabungan ID pengunjung dan ID sesi. Tanggal sesi mengikuti waktu aktivitas pertama dalam UTC. Seluruh aktivitas dalam sesi harus berada dalam periode pengamatan. ID pengunjung tidak ditampilkan.",
        ),
      ) +
        `<div class="tools"><a class="btn" href="${google}" target="_blank" rel="noopener">Google GA4 ↗</a><a class="btn" href="${kaggle}" target="_blank" rel="noopener">Kaggle CSV ↗</a><a class="btn primary" href="storebook.zip" download>${icon("code")} Python & SQL</a></div>`,
    )
  );
}
function day(s) {
  let r = quality.find((v) => v.d === s);
  if (!r) return;
  $("#day").textContent =
    date(s, true) +
    "  ·  " +
    F(r.cart_events) +
    T(" cart adds", " kali produk masuk keranjang") +
    "  ·  " +
    F(r.checkout_events) +
    " checkout  ·  " +
    F(r.zero_value) +
    " / " +
    F(r.purchases) +
    T(" zero-value purchases", " pembelian bernilai nol");
}
function brief() {
  const slides = id ? [
    ["Pendapatan hampir dua kali lipat", money(periods[1][3]),
      "Pada 11–24 Januari 2021, pendapatan toko naik dari US$19.613 menjadi US$38.959 dibandingkan dua pekan sebelumnya. Jumlah kunjungan hanya naik 11,5%."],
    ["Lebih banyak kunjungan berlanjut ke checkout", pct(drivers[1].delta / difference),
      "Dari 10.000 kunjungan, 206 mencapai checkout, naik dari 122. Perubahan ini diperkirakan menyumbang US$14.626 dari total kenaikan pendapatan sebesar US$19.346."],
    ["Sebagian riwayat belanja tidak lengkap", "772",
      "Dalam delapan pekan, ada 772 kunjungan yang menghasilkan pesanan meski tahapan belanjanya tidak tercatat lengkap atau berurutan. Cek apakah pembeli menggunakan keranjang lama atau beberapa aktivitas tercatat pada waktu yang sama."],
    ["Keranjang mana yang paling sering berujung pada pembelian?", "31,3%",
      "Dari 10% keranjang dengan skor tertinggi di data uji, 31,3% berakhir dengan pembelian. Rata-rata keseluruhan 18,2%. Model bisa membantu memilih kelompok untuk uji coba, meski perkiraan peluang belinya masih terlalu tinggi."],
    ["Berapa pengunjung yang dibutuhkan untuk uji A/B?", F(8672),
      "Untuk menguji apakah informasi ongkir yang muncul lebih awal bisa menaikkan tingkat pembelian dari 44,77% menjadi 47,77%, diperlukan 8.672 pengunjung. Baru 5.403 yang memenuhi syarat."]
  ] : [
    ["Revenue nearly doubled on modest traffic growth", money(periods[1][3]),
      "From January 11 to 24, 2021, the store generated $38,959 in sales, up from $19,613 in the prior two weeks. Visits rose just 11.5%."],
    ["Checkout starts accounted for most of the gain", pct(drivers[1].delta / difference),
      "For every 10,000 visits, 206 reached checkout, up from 122. The higher checkout rate accounts for an estimated $14,626 of the $19,346 increase in revenue."],
    ["Some orders have gaps in their history", "772",
      "Over eight weeks, shoppers placed orders on 772 visits where the store didn’t record every step in sequence. Check for saved carts and events with identical timestamps before treating missing steps as lost sales."],
    ["How well did the model identify likely buyers?", "31.3%",
      "In the test data, 31.3% of the highest-scoring 10% of carts led to a purchase. The overall rate was 18.2%. The model ranked carts well but overestimated the odds of purchase for this group."],
    ["How much traffic would the shipping test need?", F(8672),
      "Detecting a rise in the purchase rate from 44.77% to 47.77% would take 8,672 visitors. Only 5,403 qualified during the study. Check tracking and plan for a longer test before launch."]
  ];
  let i = 0;
  const b = $("#brief");
  b.innerHTML = `<div class="slidebar"><b>Storebook / ${T("Executive brief", "Ringkasan eksekutif")}</b><button class="btn" id="print">${T("Print / PDF", "Cetak / PDF")}</button><button class="icon" id="close" aria-label="${T("Close", "Tutup")}">${icon("close")}</button></div>${slides.map(([h, v, p], j) => `<section class="slide"><small>GOOGLE MERCHANDISE STORE  /  0${j + 1}</small><h2>${h}</h2><strong>${v}</strong><p>${p}</p><footer>Wisam Ahmada · GA4 / 2020–21</footer></section>`).join("")}<div class="slidebar"><button aria-label="${T("Previous slide", "Slide sebelumnya")}" id="prev" class="btn">${icon("back")}</button><span id="pos"></span><button aria-label="${T("Next slide", "Slide berikutnya")}" id="next" class="btn">${icon("arrow")}</button></div>`;
  const show = () => {
    $$(".slide").forEach((s, j) => (s.hidden = i !== j));
    $("#pos").textContent = i + 1 + " / " + slides.length;
    $("#prev").disabled = i === 0;
    $("#next").disabled = i === 4;
  };
  $("#prev").onclick = () => {
    i--;
    show();
  };
  $("#next").onclick = () => {
    i++;
    show();
  };
  $("#print").onclick = () => window.print();
  $("#close").onclick = () => b.close();
  show();
  b.showModal();
}
function exportData(key) {
  const c = current();
  const options = {
    trend: c.now,
    overview: c.active,
    path: c.active,
    audit: quality,
    quality,
    customers: D.customers.cohorts.map((r, i) =>
      Object.fromEntries([
        ["week", dates[7 * i]],
        ...Array.from({ length: 8 }, (_, j) => ["W" + j, r[j] ?? ""]),
      ]),
    ),
    model: D.model.rows,
    products: D.discovery.products.filter((p) =>
      p.title.toLowerCase().includes(state.query.toLowerCase()),
    ),
    test: D.decision.grid,
  };
  const rows = options[key];
  if (!rows.length) return;
  const quote = (v) =>
    '"' + String(Number.isNaN(v) ? "" : v).replaceAll('"', '""') + '"';
  const csv = [Object.keys(rows[0]), ...rows.map((r) => Object.values(r))]
    .map((a) => a.map(quote).join(","))
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "storebook-" + key + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const labelsShort = () => ({
  home: "Dashboard",
  path: T("Checkout", "Pembelian"),
  customers: T("Customers", "Pelanggan"),
  products: T("Products", "Produk"),
});
const analytical = () => ({
  study: nav().study,
  overview: nav().overview,
  model: T("Purchase model", "Model pembelian"),
  test: T("A/B calculator", "Kalkulator A/B"),
  audit: T("Data & methods", "Data dan metode"),
});
function mast(s) {
  const tab = ([k, l]) =>
    `<a href="#${k === "overview" ? "traffic" : k}" ${s === k ? 'aria-current="page"' : ""}>${l}</a>`;
  const briefLabel = T("Executive brief", "Ringkasan eksekutif");
  return `<div class="mast">
  <a class="logo" href="#home"><img src="mark.svg" width="24" height="27" alt="">Storebook</a>
  <a class="home-button" href="../?lang=${id ? "id" : "en"}#atas">${T("Home", "Beranda")}</a>
  <div id="chapters">${Object.entries(labelsShort()).map(tab).join("")}
  <details id="more" ${s in analytical() ? 'class="active"' : ""}><summary>${T("Analysis", "Analisis")} ${icon("down", 17)}</summary><div>${Object.entries(analytical()).map(tab).join("")}<a href="storebook.zip" download>${T("Source files", "Kode sumber")} ${icon("download", 15)}</a></div></details></div>
  <div class="utilities"><div class="switch"><button data-lang="id" aria-pressed="${id}">ID</button> / <button data-lang="en" aria-pressed="${!id}">EN</button></div>
  <button class="theme-toggle" type="button"></button>
  <button id="openBrief" title="${briefLabel}" aria-label="${briefLabel}">${icon("report", 17)} <span>${T("Brief", "Presentasi")}</span></button>
  <button aria-label="Menu" aria-controls="chapters" aria-expanded="false" id="burger">${icon("menu", 24)}</button></div></div>`;
}
const { periods, drivers } = D.decision,
  difference = periods[1][3] - periods[0][3];
let picked = 1,
  cursor = 9,
  clock = null,
  funnel = 2;
const factorNames = () =>
  id
    ? [
        "Jumlah kunjungan",
        "Masuk checkout",
        "Checkout selesai",
        "Nilai belanja*",
      ]
    : ["Visits", "Checkout starts", "Checkout completion", "Avg. spend*"];
const playIcon = (pause = false) =>
  `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="${pause ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M5 2v16l13-8Z"}"/></svg>`;
function metricsInfo() {
  const i = picked,
    v = drivers[i],
    part = pct(v.delta / difference);
  const lines = [
    T(
      "The store saw 5,699 more visits. The extra traffic accounts for an estimated",
      "Toko mencatat 5.699 kunjungan tambahan. Kontribusinya diperkirakan sebesar",
    ),
    T(
      "Checkout starts rose from 122 to 206 per 10,000 visits. That shift accounts for an estimated",
      "Dari setiap 10.000 kunjungan, 206 berlanjut ke checkout. Sebelumnya hanya 122. Perubahan ini diperkirakan menyumbang",
    ),
    T(
      "For every 100 visits that reached checkout, about 48 ended in a purchase, up from 47. That difference accounts for an estimated",
      "Dari setiap 100 kunjungan yang mencapai checkout, sekitar 48 berakhir dengan pesanan. Sebelumnya 47. Selisih ini diperkirakan menyumbang",
    ),
    T(
      "Shoppers spent an average of $2.24 more on visits when they bought something. This accounts for an estimated",
      "Rata-rata belanja per kunjungan dengan pesanan naik US$2,24. Selisihnya diperkirakan menyumbang",
    ),
  ];
  const values = periods.map(([n, k, b, r]) => [n, k / n, b / k, r / b][i]);
  const uncertainty = v.lo < 0 && v.hi > 0
    ? T("The range includes zero, so the direction of the change is uncertain.", "Rentang ini mencakup nol. Belum jelas apakah faktor ini menambah atau mengurangi pendapatan.")
    : T("Even the low end of the estimate is positive.", "Bahkan perkiraan terendahnya masih positif.");
  return `<p class="explain">${lines[i]} <b>${part} ${T("of the revenue increase.", "dari kenaikan pendapatan.")}</b></p>
  <div class="compare">${periods
    .map(([n, k, b, r], j) => {
      const caption = [
        T("Visits", "Kunjungan"),
        F(k) + T(" of ", " dari ") + F(n) + T(" visits", " kunjungan"),
        F(b) + T(" of ", " dari ") + F(k) + " checkout" + (id ? "" : "s"),
        money(r) +
          " / " +
          F(b) +
          T(" visits with a purchase", " kunjungan dengan pesanan"),
      ][i];
      return `<div class="pair"><div><b>${j ? "11–24 Jan" : T("28 Dec–10 Jan", "28 Des–10 Jan")}</b><span>${caption}</span></div><div><div class="meter"><i style="width:${(100 * values[j]) / Math.max(...values)}%"></i></div><strong>${i === 0 ? F(n) : i === 3 ? money(values[j], 2) : pct(values[j], 2)}</strong></div></div>`;
    })
    .join("")}</div><p class="rangeNote">${T("95% range", "Rentang 95%")} · ${money(v.lo)} ${T("to","hingga")} ${money(v.hi)}. ${uncertainty}</p>`;
}
function receipt() {
  return `<div class="counter"><div class="printer"><div class="slit"></div><div class="paper">
  <div class="imprint">Storebook</div><div class="type">Google Merchandise Store</div><div class="stamp">11–24 JAN 2021 <span>/</span> USD</div>
  <div class="dashed row"><span>${T("28 Dec–10 Jan", "28 Des–10 Jan")}</span>${F(periods[0][3])}</div>
  <div class="dashed legendSlip">${T("Contribution by factor", "Kontribusi tiap faktor")}</div>
  ${drivers.map((v, i) => `<button data-factor="${i}" aria-pressed="${i === picked}"><span>${factorNames()[i]}</span>+${F(v.delta)}</button><div class="inlineInfo" data-inline="${i}"></div>`).join("")}
  <div class="dashed row extra"><span>${T("Increase", "Kenaikan")}</span>+${F(difference)}</div>
  <div class="row total"><span>11–24 JAN</span>${F(periods[1][3])}</div>
  <div class="barcode"></div><div class="footnote">* ${T("Per visit with an order", "Per kunjungan dengan pesanan")}</div>
  </div></div>
  <div class="instruction"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 10l5 12 2-5 5-2Z M10 2v3 M2 10h3 M4 4l2 2 M16 4l-2 2 M4 16l2-2"/></svg>${T("Select a factor on the receipt", "Pilih salah satu faktor pada struk")}</div></div>`;
}
function summaryPage() {
  const [a, b] = periods;
  const growth = pct(b[3] / a[3] - 1),
    visits = pct(b[0] / a[0] - 1);
  const share = pct(drivers[1].delta / difference);
  const rates = periods.map(([n, k, buy]) => [
    (k / n) * 10000,
    (buy / n) * 10000,
  ]);
  const scale = Math.max(...rates.flat());
  const groups = [
    T("Reached checkout", "Lanjut ke checkout"),
    T("Resulted in an order", "Berakhir dengan pesanan"),
  ];
  const periodsLabel = [T("28 Dec–10 Jan", "28 Des–10 Jan"), "11–24 Jan"];
  return `<section class="lead" aria-labelledby="studyHeading">
    <div class="lede">
      <div class="kicker"><i aria-hidden="true"></i>${nav().study}</div>
      <h2 id="studyHeading">${T(`Revenue grew ${growth}.<br><em>Visits rose ${visits}.</em>`, `Pendapatan naik ${growth}.<br><em>Kunjungan naik ${visits}.</em>`)}</h2>
      <p>${T(
        `On January 11–24, 206 out of every 10,000 visits reached checkout. In the previous two weeks, 122 did.`,
        `Pada 11–24 Januari 2021, dari setiap 10.000 kunjungan, 206 berlanjut ke checkout. Dua pekan sebelumnya, hanya 122 yang mencapai tahap ini.`
      )}</p>
      <p>${T(
        `That higher checkout rate accounts for an estimated <strong>${share}</strong> of the <strong>${money(difference)}</strong> in additional revenue.`,
        `Kenaikan rasio masuk checkout diperkirakan menyumbang <strong>${share}</strong> dari tambahan pendapatan sebesar <strong>${money(difference)}</strong>.`
      )}</p>
      <div class="advice"><strong>${T("What to check first", "Langkah pertama")}</strong><span>${T("Before spending more on ads, check whether the store tracked the steps from cart to checkout consistently.", "Sebelum menambah anggaran iklan, pastikan cara mencatat aktivitas dari keranjang hingga checkout sama di kedua periode.")}</span></div>
    </div>
    <figure class="normal">
      <h2>${T("For every 10,000 visits", "Dari setiap 10.000 kunjungan")}</h2>
      ${groups.map((l, j) => `<div class="bars"><h3>${l}</h3>${rates.map((r, i) => `<div class="bar"><span>${periodsLabel[i]}</span><div><i style="width:${(100 * r[j]) / scale}%"></i></div><b>${F(r[j])}</b></div>`).join("")}</div>`).join("")}
      <figcaption>${T("That works out to 42 more visits with an order for every 10,000 visits.", "Per 10.000 kunjungan, jumlah yang berakhir dengan pesanan naik dari 58 menjadi 100.")}</figcaption>
    </figure>
  </section>`;
}
function recommendations() {
  const all = sum(days);
  return `<section class="actionsPlan" id="advice">
    <div class="kicker">${T("Recommendations", "Rekomendasi")}</div>
    <h2>${T("What should the store do next?", "Apa yang sebaiknya dilakukan pengelola toko?")}</h2>
    <div class="steps">
    <article><h3>${T("Look for gaps in tracking", "Periksa riwayat pesanan")}</h3>
    <p>${T(`Shoppers placed orders on ${F(all.converted)} visits over eight weeks. In ${F(all.converted - all.full_path)} of those visits, at least one earlier step was missing or out of order. Cross-check a few orders against the activity log. Some shoppers may have returned to saved carts.`, `Selama delapan pekan, ada ${F(all.converted)} kunjungan yang menghasilkan pesanan. Pada ${F(all.converted - all.full_path)} di antaranya, tahapan belanja tidak tercatat lengkap atau berurutan. Ambil beberapa contoh pesanan dan cek apakah pembeli melanjutkan belanja dari keranjang lama.`)}</p>
    <a href="#path">${T("Review purchase steps", "Lihat alur pembelian")}</a></article>
    <article><h3>${T("Test an earlier shipping estimate", "Uji kapan ongkir sebaiknya muncul")}</h3>
    <p>${T("Would more shoppers complete their purchase if they saw shipping costs sooner? To detect a rise from 44.77% to 47.77%, the test would need 8,672 visitors. Only 5,403 in this sample qualify.", "Coba tampilkan ongkir lebih awal dan bandingkan hasilnya dengan tampilan saat ini. Untuk mendeteksi kenaikan persentase pembeli dari 44,77% menjadi 47,77%, dibutuhkan 8.672 pengunjung. Saat ini baru 5.403 yang memenuhi syarat.")}</p>
    <a href="#test">${T("Calculate the sample size", "Hitung kebutuhan pengunjung")}</a></article>
    <article><h3>${T("Check whether the lift lasts", "Bandingkan dengan pekan biasa")}</h3>
    <p>${T("The comparison period included New Year’s Day. Repeat the analysis outside the holidays before shifting ad spend. You’ll also need ad costs and profit per order, both missing from this sample.", "Periode pembanding bertepatan dengan libur Tahun Baru. Ulangi analisis di luar musim liburan sebelum mengalihkan anggaran iklan. Lengkapi juga data biaya iklan dan laba per pesanan.")}</p>
    <a href="#traffic">${T("Explore traffic sources", "Bandingkan sumber kunjungan")}</a></article>
    </div>
  </section>
  <section class="sources">
    <h2>${T("Data and methods", "Data dan metode")}</h2>
    <p>${T("I used a Google Analytics 4 sample from the Google Merchandise Store. The main comparison covers 28 December 2020–10 January 2021 and 11–24 January 2021. The wider study covers 30 November 2020–24 January 2021.", "Saya menggunakan sampel Google Analytics 4 dari Google Merchandise Store. Perbandingan utama mencakup 28 Desember 2020–10 Januari 2021 dan 11–24 Januari 2021. Analisis lengkap mencakup 30 November 2020–24 Januari 2021.")}</p>
    <p>${T("One person can visit several times and place more than one order in a visit. Each order counts toward revenue once. The breakdown estimates how much changed at each step. It can’t tell us what motivated shoppers.", "Satu orang bisa berkunjung beberapa kali dan membuat beberapa pesanan sekaligus. Saat menghitung pendapatan, saya hanya menghitung setiap pesanan satu kali. Rincian pada struk membantu kita melihat apa yang berubah, tetapi penyebabnya masih perlu diteliti.")}</p>
    <div><a href="#audit">${T("Data checks", "Pemeriksaan data")}</a><a href="#model">${T("Model evaluation", "Evaluasi model")}</a><a href="storebook.zip" download>${T("Code and results", "Kode dan hasil analisis")} ${icon("download", 16)}</a></div>
  </section>`;
}
function story() {
  return `<article id="study" tabindex="-1" aria-labelledby="studyHeading">
  ${summaryPage()}
  <section class="opening" id="breakdown">
  ${receipt()}
  <div class="copy">
  <div class="headline"><div class="kicker">${T("Four factors", "Empat faktor")}</div>
  <h2>${T("Where did the extra", "Dari mana tambahan")} <em>${money(difference)}</em> ${T("come from?", "berasal?")}</h2>
  <p>${T("Choose a factor on the receipt to compare the two periods and see how much it contributed to revenue growth.", "Pilih salah satu faktor pada struk untuk melihat perubahannya dan perkiraan kontribusinya terhadap kenaikan pendapatan.")}</p></div>
  <div id="reading" aria-live="polite"></div>
  <div class="cta"><button id="how">${icon("info", 17)} ${T("How it’s calculated", "Cara menghitung")}</button>
  <a href="#path">${T("Explore checkout", "Lihat alur pembelian")}</a></div></div></section>
  ${playback()}
  ${recommendations()}
  </article>`;
}
function updateReceipt() {
  $$("#shell [data-factor]").forEach((el) =>
    el.setAttribute("aria-pressed", String(+el.dataset.factor === picked)),
  );
  const info = metricsInfo();
  $("#reading").innerHTML = info;
  $$(".inlineInfo").forEach(
    (el) => (el.innerHTML = +el.dataset.inline === picked ? info : ""),
  );
}
function method() {
  const v = drivers[picked],
    m = $("#method");
  m.innerHTML = `<div class="slidebar"><span>Storebook</span><button class="icon" aria-label="${T("Close", "Tutup")}">${icon("close")}</button></div>
 <h2>${T("How the four factors add up", "Cara menghitung kontribusi")}</h2>
 <p>${T("I split revenue into four factors, then replaced each previous value with the new value in all 24 possible orders. The receipt shows the average change attributed to each factor (Shapley decomposition).", "Saya membagi pendapatan menjadi empat faktor, lalu mengganti nilai lama dengan nilai baru dalam 24 kemungkinan urutan. Struk menampilkan rata-rata perubahan pendapatan untuk tiap faktor (dekomposisi Shapley).")}</p>
 <p><b>${factorNames()[picked].replace("*", "")} · +${money(v.delta)}</b><br>${T("95% bootstrap interval", "Interval bootstrap 95%")} · ${money(v.lo)} – ${money(v.hi)}</p>
 <p>${T("I resampled visitors 2,000 times, keeping each visitor’s activity in both periods together. The earlier period includes New Year’s Day. The comparison cannot establish cause and effect.", "Saya mengambil 2.000 sampel ulang pengunjung dengan mempertahankan aktivitas tiap pengunjung di kedua periode. Periode awal mencakup Tahun Baru. Perbandingan ini tidak membuktikan hubungan sebab akibat.")}</p><a href="#path">${T("See all intervals", "Lihat semua interval")}</a>`;
  m.querySelector("button").onclick = () => m.close();
  m.querySelector("a").onclick = () => m.close();
  m.showModal();
}
const daily = dates
    .slice(-28)
    .map((d) => ({ d, ...sum(days.filter((row) => row.d === d)) })),
  past = daily.slice(0, 14),
  recent = daily.slice(14);
const peak = Math.max(...daily.map((r) => r.revenue));
function playback() {
  const ceiling = Math.ceil(peak / 2000) * 2000;
  return `<section id="replay"><div class="theatre">
 <div class="screenTitle"><div><div class="kicker">${T("Daily revenue · USD", "Pendapatan harian · USD")}</div>
 <h2>${T("Sales peaked on January 20", "Puncak penjualan terjadi pada 20 Januari")}</h2></div>
 <button id="watch">${playIcon()}${T("Play 14 days", "Putar 14 hari")}</button></div>
 <p class="context">${T("That day alone brought in $6,765, or 17.4% of revenue for the two weeks. Choose a date to compare sales with the same weekday two weeks earlier.", "Dalam sehari, toko mencatat penjualan senilai US$6.765 atau 17,4% dari total dua pekan. Pilih tanggal untuk membandingkan penjualan pada hari yang sama dua pekan sebelumnya.")}</p>
 <div class="reader"><div class="against"><span id="pastDate"></span><b id="pastValue"></b></div><div><span id="showDate"></span><strong id="showValue"></strong></div><div class="change"><span>${T("Change", "Perubahan")}</span><strong id="growth"></strong></div></div>
 <div class="film">${Array.from({ length: 5 }, (_, i) => `<div class="ruler" style="bottom:${25 * i}%"><span>${F((ceiling * i) / 4)}</span></div>`).join("")}
 ${recent.map((r, i) => `<button aria-label="${date(r.d)} · ${money(r.revenue)}, ${date(past[i].d)} · ${money(past[i].revenue)}" data-frame="${i}"><b style="height:${(100 * past[i].revenue) / ceiling}%"></b><i style="height:${(100 * r.revenue) / ceiling}%"></i><span>${11 + i}</span></button>`).join("")}</div>
 <div class="transport"><label for="scrub">${T("Select date", "Pilih tanggal")}</label><input id="scrub" type="range" min="0" max="13" value="${cursor}" aria-label="${T("Select date", "Pilih tanggal")}"><div class="keys"><span>${T("28 Dec–10 Jan", "28 Des–10 Jan")}</span><span>11–24 Jan</span></div></div>
 </div></section>`;
}
function showFrame(i) {
  cursor = i;
  const x = recent[i],
    y = past[i],
    delta = x.revenue / y.revenue - 1;
  $("#showDate").textContent = date(x.d, true);
  $("#showValue").textContent = money(x.revenue);
  $("#pastDate").textContent = date(y.d, true);
  $("#pastValue").textContent = money(y.revenue);
  $("#growth").textContent = sgn(delta) + pct(delta);
  $$("#replay [data-frame]").forEach((el, j) =>
    el.setAttribute("aria-pressed", String(i === j)),
  );
  $("#scrub").value = i;
  $("#scrub").setAttribute(
    "aria-valuetext",
    date(x.d) + " " + money(x.revenue),
  );
  $("#scrub").style.setProperty("--fill", (100 * i) / 13 + "%");
  displayControl();
}
let paused = false;
function displayControl() {
  if (!$("#watch")) return;
  $("#watch").innerHTML =
    `${playIcon(!!clock)}${clock ? T("Pause", "Jeda") : cursor === 13 ? T("Replay", "Putar ulang") : paused ? T("Resume", "Lanjutkan") : T("Play 14 days", "Putar 14 hari")}`;
}
function halt() {
  paused = clock !== null && cursor < 13;
  clearInterval(clock);
  clock = null;
  displayControl();
}
function start(from) {
  halt();
  showFrame(from);
  clock = setInterval(() => {
    showFrame(cursor + 1);
    if (cursor === 13) halt();
  }, 1100);
  displayControl();
}
function playFromStart() {
  $("#replay").scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  start(0);
}
function bindStory() {
  updateReceipt();
  $$("[data-factor]").forEach(
    (b) =>
      (b.onclick = () => {
        picked = +b.dataset.factor;
        updateReceipt();
        if (matchMedia("(max-width:760px)").matches) {
          const bottom = b.nextElementSibling.getBoundingClientRect().bottom;
          if (bottom > innerHeight || b.getBoundingClientRect().top < 0)
            b.scrollIntoView({ block: "start" });
        }
      }),
  );
  $("#how").onclick = method;
  $("#watch").onclick = () => {
    if (clock) halt();
    else if (paused) start(cursor);
    else playFromStart();
  };
  showFrame(cursor);
  $("#scrub").oninput = (e) => {
    halt();
    paused = false;
    showFrame(+e.target.value);
  };
  $$("[data-frame]").forEach(
    (b, i) =>
      (b.onclick = () => {
        halt();
        paused = false;
        showFrame(i);
      }),
  );
}

function setStage(i) {
  funnel = i;
  const rows = $$(".stages button"),
    { a } = current();
  const amounts = [a.views, a.view_cart, a.view_cart_checkout, a.full_path];
  const n = amounts[i],
    prev = i ? amounts[i - 1] : a.sessions;
  rows.forEach((row, j) => row.setAttribute("aria-pressed", String(i === j)));
  $("#stageInfo").innerHTML =
    "<strong>" +
    rows[i].querySelector("span").textContent +
    " · " +
    pct(n / prev, 2) +
    "</strong> &nbsp; " +
    (i
      ? T(
          F(n) +
            " of " +
            F(prev) +
            " visits reached this step. " +
            F(prev - n) +
            " had no record of this step in sequence.",
          F(n) +
            " dari " +
            F(prev) +
            " kunjungan mencapai tahap ini. Pada " +
            F(prev - n) +
            " kunjungan lainnya, tahap ini tidak tercatat sesuai urutan.",
        )
      : T(
          F(n) + " of " + F(prev) + " visits included a product view.",
          F(n) +
            " dari " +
            F(prev) +
            " kunjungan mencakup aktivitas melihat produk.",
        ));
}
function takeaway(s, c) {
  const { a, b, prior } = c,
    data = D.customers,
    p = D.discovery.products.reduce((x, y) =>
      x.sessions > y.sessions ? x : y,
    );
  const trial = D.decision.trial,
    grid = D.decision.grid.find((r) => r.pp === state.pp);
  const copy = {
    overview: [
      T(
        "How much did the store sell?",
        "Berapa total penjualan toko?",
      ),
      T(
        `Across ${F(a.sessions)} visits, shoppers placed ${F(a.orders)} orders worth ${money(a.revenue)}. `,
        `Toko mencatat ${F(a.orders)} pesanan senilai ${money(a.revenue)} dari ${F(a.sessions)} kunjungan. `,
      ) +
        (prior.length
          ? T(
              `The previous period brought in ${money(b.revenue)}. `,
              `Pada periode sebelumnya, nilai pesanan mencapai ${money(b.revenue)}. `,
            )
          : "") +
        T(
          "Select a metric to see its daily values.",
          "Pilih indikator untuk melihat tren hariannya.",
        ),
    ],
    path: [
      T(
        "How many visits turned into orders?",
        "Berapa banyak kunjungan yang berakhir dengan pesanan?",
      ),
      T(
        `Of ${F(a.sessions)} visits, ${F(a.checkouts)} reached checkout and ${F(a.converted)} included a purchase. The chart counts only steps recorded in order. A gap in tracking can look like a shopper leaving.`,
        `Dari ${F(a.sessions)} kunjungan, ${F(a.checkouts)} mencapai checkout dan ${F(a.converted)} menghasilkan pesanan. Jika ada tahap yang tidak tercatat, pembeli yang menyelesaikan pesanan pun bisa terlihat seolah berhenti di tengah jalan.`,
      ),
    ],
    customers: [
      T(
        "How many shoppers came back to buy again?",
        "Berapa pembeli yang kembali berbelanja?",
      ),
      T(
        `${F(data.repeat)} of ${F(data.buyers)} customers (${pct(data.repeat / data.buyers)}) bought again on a later day. Compare groups over the same number of weeks after their first purchase. Recent customers have had less time to return.`,
        `Dari ${F(data.buyers)} pembeli, ${F(data.repeat)} orang (${pct(data.repeat / data.buyers)}) kembali berbelanja pada hari lain. Pembeli baru punya lebih sedikit waktu untuk kembali. Karena itu, bandingkan kelompok pembeli dalam rentang waktu yang sama sejak transaksi pertama.`,
      ),
    ],
    products: [
      T(
        "Which page attracted the most visits?",
        "Halaman produk mana yang paling banyak dikunjungi?",
      ),
      T(
        `${esc(p.title)} led with ${F(p.sessions)} visits. In ${F(p.buys)} of them, shoppers later placed an order. Order details do not identify the purchased item. Check item records before deciding how much stock to buy.`,
        `Halaman ${esc(p.title)} mencatat ${F(p.sessions)} kunjungan. Sebanyak ${F(p.buys)} di antaranya berlanjut ke pemesanan. Data ini belum menunjukkan barang yang dibeli, jadi periksa rincian pesanan sebelum menambah stok.`,
      ),
    ],
    model: [
      T(
        "Which carts are most likely to lead to a sale?",
        "Seberapa baik model mengenali calon pembeli?",
      ),
      T(
        "Among the top 10% of carts by score, 31% led to an order. The overall rate was 18%. Test discounts on a small group first. Some shoppers would buy at full price.",
        "Di kelompok 10% keranjang dengan skor tertinggi, sekitar 31 dari 100 berakhir dengan pembelian. Secara keseluruhan, angkanya 18 dari 100. Uji dulu pada kelompok kecil karena sebagian orang mungkin tetap membeli tanpa diskon.",
      ),
    ],
    test: [
      T(
        "Would more shoppers buy if they saw shipping costs sooner?",
        "Apakah lebih banyak orang akan membeli jika ongkir terlihat sejak awal?",
      ),
      T(
        `This test has not run. To detect a rise from ${pct(trial.buyers / trial.users, 2)} to ${pct(trial.buyers / trial.users + state.pp / 100, 2)}, we would need ${F(grid.per_arm * 2)} visitors split into two groups. The sample has ${F(trial.users)} eligible visitors.`,
        `Uji ini belum dilakukan. Untuk mendeteksi kenaikan pembelian dari ${pct(trial.buyers / trial.users, 2)} ke ${pct(trial.buyers / trial.users + state.pp / 100, 2)}, kita perlu ${F(grid.per_arm * 2)} pengunjung yang dibagi menjadi dua kelompok. Data saat ini mencakup ${F(trial.users)} pengunjung yang memenuhi syarat.`,
      ),
    ],
    audit: [
      T(
        "Which dates are suitable for comparison?",
        "Mengapa hanya 56 hari yang dianalisis?",
      ),
      T(
        "Only 56 of 92 days were used for the main analysis. Some other dates lacked cart records or had many orders worth zero. Including them could distort the comparison.",
        "Saya memilih delapan pekan penuh dari 92 hari yang tersedia. Pada beberapa hari di luar periode itu, aktivitas keranjang tidak tercatat atau banyak pesanan bernilai nol. Hal ini bisa membuat penjualan terlihat lebih rendah dari yang sebenarnya.",
      ),
    ],
  }[s];
  return `<section class="plain"><h2>${copy[0]}</h2><p>${copy[1]}</p></section>`;
}

function lookerDashboard() {
  const reportPage = T("p_45eg1d269d", "sMTFG");
  const reportURL = "https://datastudio.google.com/embed/reporting/26452b55-34e3-4a57-b42a-8da0117f537a/page/" + reportPage + T("?hl=en","?hl=id");
  const title = T("Storebook · Interactive traffic, orders, checkout and revenue dashboard", "Storebook · Dashboard interaktif kunjungan, pesanan, checkout, dan pendapatan");
  const totals = [sum(past), sum(recent)];
  const byDevice = devices.map(dev => {
    const revenue = sum(days.filter(r => r.dev === dev && r.d >= recent[0].d)).revenue;
    return [dev === "desktop" ? T("Desktop","Komputer") : device(dev), money(revenue), pct(revenue / totals[1].revenue)];
  });
  const windowRevenue = rows => rows.slice(8,12).reduce((total,r)=>total+r.revenue,0);
  const priorFour = windowRevenue(past), currentFour = windowRevenue(recent);
  const preview = `report/preview-${T("en", "id")}.jpg`;
  return `<section class="reportIntro" id="home" aria-labelledby="reportHeading">
    <div class="reportHeadingRow">
      <h1 id="reportHeading">
        <img src="../media/looker-studio.svg" width="19" height="30" alt="">Looker Studio
        <span>Google Merchandise Store</span>
      </h1>
      <a class="reportDirect" href="${reportURL.replace('/embed/', '/')}" target="_blank" rel="noopener noreferrer">
        ${T("Open in new tab","Buka di tab baru")} ${icon('arrow',17)}
      </a>
    </div>
    <figure class="reportPlot">
      <div id="reportView" aria-busy="true">
        <template id="reportEmbed">
          <iframe src="${reportURL}" title="${title}" width="1000" height="800" allowfullscreen inert
            sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>
        </template>
        <div class="reportPreview">
          <img src="${preview}" alt="" width="906" height="725" fetchpriority="high">
          <span role="status">${T("Loading interactive dashboard…","Memuat dashboard interaktif…")}</span>
        </div>
      </div>
      <figcaption class="reportTools">
        <button type="button" aria-controls="reportView" aria-pressed="false" id="zoomReport">
          ${icon("search",17)} <span>${T("Enlarge","Perbesar")}</span>
        </button>
        <span class="panNote">${T("Swipe to pan","Geser untuk melihat seluruh laporan")}</span>
        <button type="button" aria-controls="reportValues" aria-expanded="false" id="showValues">${T("Data tables","Tabel data")}</button>
        <a href="${preview}" target="_blank" rel="noopener" aria-label="${T("View dashboard image","Lihat gambar dashboard")}">${T("Image","Gambar")}</a>
        <a class="studyJump" href="#study">${T("Case study","Studi kasus")} ${icon("down",17)}</a>
      </figcaption>
    </figure>
    <div id="reportValues" class="reportValues" role="region" aria-labelledby="showValues" hidden>
        <h3>${T("How the two periods compare", "Perbandingan dua periode")}</h3>
        ${table([T("Metric","Indikator"),T("28 Dec–10 Jan","28 Des–10 Jan"),"11–24 Jan"], [
          [metrics().revenue, ...totals.map(r => money(r.revenue))],
          [metrics().sessions, ...totals.map(r => F(r.sessions))],
          [metrics().orders, ...totals.map(r => F(r.orders))],
          [T("Share of visits reaching checkout","Persentase kunjungan yang mencapai checkout"), ...totals.map(r => pct(r.checkouts/r.sessions,2))],
        ])}
        <p>${T(
          `Sales totaled <b>${money(currentFour)}</b> on January 19–22, compared with <b>${money(priorFour)}</b> on January 5–8. Both periods ran from Tuesday to Friday.`,
          `Dari Selasa hingga Jumat, 19–22 Januari, toko mencatat penjualan sebesar <b>${money(currentFour)}</b>. Pada hari yang sama dua pekan sebelumnya, totalnya <b>${money(priorFour)}</b>.`
        )}</p>
        <h3>${T("Revenue by device", "Pendapatan per perangkat")} · 11–24 Jan</h3>
        ${table([T("Device","Perangkat"),metrics().revenue,T("Share","Porsi")], byDevice)}
        <h3>${T("Estimated contribution to revenue growth","Perkiraan kontribusi terhadap kenaikan pendapatan")}</h3>
        ${table([T("Factor","Faktor"),T("Estimate","Estimasi"),T("Share","Porsi")],
          [1,0,3,2].map(i => [i === 3 ? T("Average spend per visit with an order","Rata-rata belanja per kunjungan dengan pesanan") : factorNames()[i], money(drivers[i].delta), pct(drivers[i].delta/difference)])
          .concat([[T("Total increase","Total kenaikan"),money(difference),"100%"]]))}
        <p>${T("These estimates show how much each factor contributed to revenue growth. They can’t tell us why shoppers changed their behavior.", "Tabel ini menunjukkan perkiraan kontribusi tiap faktor. Untuk mengetahui mengapa perilaku pembeli berubah, kita masih perlu mengujinya.")}</p>
    </div>
  </section>`;
}

function mountReport() {
  const view = $("#reportView");
  const template = $("#reportEmbed");
  const frame = template.content.firstElementChild;
  // Attach the handler before insertion, including when the report is cached.
  frame.addEventListener("load", () => {
    if (!frame.isConnected) return;
    view.setAttribute("aria-busy", "false");
    frame.removeAttribute("inert");
  }, { once: true });
  template.replaceWith(frame);
  reportSizer.observe(view);
  $("#showValues").onclick = (event) => {
    const values = $("#reportValues");
    values.hidden = !values.hidden;
    event.currentTarget.setAttribute("aria-expanded", String(!values.hidden));
  };
}

// Keep the Looker canvas at desktop width so it doesn't add an internal scrollbar.
const reportSizer = new ResizeObserver(([{ target, contentRect }]) => {
  const frame = target.querySelector("iframe");
  if (frame?.offsetWidth) {
    const scale = Math.min(1, contentRect.width / frame.offsetWidth);
    target.style.setProperty("--report-scale", String(scale));
  }
});

function render() {
  halt();
  reportSizer.disconnect();
  for (const dialog of $$("dialog[open]")) dialog.close();

  const s = section(),
    labels = nav(),
    filtered = ["overview", "path"].includes(s),
    c = current();
  const title =
    s === "home"
      ? "Looker Studio · Google Merchandise Store"
      : labels[s];
  document.documentElement.lang = T("en", "id");
  document.title = title + " · Storebook";
  const periods = [
    [7, T("Last 7 days", "7 hari terakhir")],
    [14, T("Last 14 days", "14 hari terakhir")],
    [28, T("Last 28 days", "28 hari terakhir")],
    [56, T("All 8 weeks", "8 pekan")],
  ];
  $("#tip").hidden = true;
  $("#shell").innerHTML =
    mast(s) +
    "<main>" +
    (s === "home"
      ? lookerDashboard() + story()
      : `<div class="wrapMain"><div class="titleLine"><div><h1>${title}</h1><p>${filtered ? date(c.now[0].d, true) + " – " + date(c.now.at(-1).d, true) : s === "audit" ? "1 Nov 2020 – 31 Jan 2021" : full()} · USD</p></div>
 <div class="filters">${filtered ? `<div class="tools">${pick("span", periods, T("Period", "Periode"), "calendar")}${pick("dev", [["", T("All devices", "Semua perangkat")], ...devices.map((k) => [k, device(k)])], T("Device", "Perangkat"), "filter")}${pick("channel", [["", T("All sources", "Semua sumber")], ...channels.map((k) => [k, medium(k)])], T("Medium", "Sumber kunjungan"))}${state.dev || state.channel ? '<button class="icon" id="reset" aria-label="' + T("Reset filters", "Atur ulang filter") + '">×</button>' : ""}</div>` : ""}<button class="btn" data-csv="${s}">${icon("download", 17)} CSV</button></div></div>
 <div id="plainText">${takeaway(s, c)}</div>
 ${{ overview, path: journey, model, customers, products, test, audit }[s](c)}
 </div>`) +
    `<footer class="colophon"><span>Storebook &nbsp; / &nbsp; Wisam Ahmada</span><a href="#audit">${T("GA4 sample & methods", "Sampel GA4 dan metode")}</a><a href="storebook.zip" download>${T("Source files", "Kode sumber")} ${icon("download", 15)}</a></footer></main>`;
  document.body.classList.remove("open");
  if (s === "home") {
    mountReport();
    bindStory();
  }
  if (section() !== "home" && location.hash) {
    document.querySelector("main").setAttribute("tabindex", "-1");
  }
  if (s === "overview") drawTrend();
  if (s === "audit") day("2020-11-21");
  if (s === "path") {
    setStage(funnel);
    $$(".stages button").forEach((b, i) => (b.onclick = () => setStage(i)));
  }
  $("#burger").onclick = () => {
    const opened = document.body.classList.toggle("open");
    $("#burger").setAttribute("aria-expanded", String(opened));
    $("#more").open = opened;
  };
  $("#openBrief").onclick = () => {
    halt();
    brief();
  };
  if ($("#effect"))
    $("#effect").oninput = (e) => {
      state.pp = +e.target.value;
      $("output").textContent = "+" + state.pp + T(" pp", " poin persentase");
      $("#scenario").innerHTML = scenario();
      $("#plainText").innerHTML = takeaway("test", current());
    };
  if ($("#search"))
    $("#search").oninput = (e) => {
      state.query = e.target.value;
      state.page = 0;
      $("#merch").innerHTML = merchRows();
    };
  $$("[data-day]").forEach(
    (b) => (b.onfocus = b.onmouseenter = () => day(b.dataset.day)),
  );
}
$("#shell").onchange = (e) => {
  let el = e.target;
  if (el.dataset.key) {
    let k = el.dataset.key;
    state[k] = k === "span" ? +el.value : el.value;
    state.page = 0;
    render();
    $('[data-key="' + k + '"]').focus({ preventScroll: true });
  }
};
$("#shell").onclick = (e) => {
  if (e.target.closest(".mast a")) {
    closeMenu();
    if (e.target.closest("a").hash === location.hash) positionSection();
  }
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (b.id === "zoomReport") {
    const zoom = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(zoom));
    $(".reportIntro").classList.toggle("enlarged", zoom);
    b.querySelector("span").textContent = zoom
      ? T("Fit to screen", "Sesuaikan layar")
      : T("Enlarge", "Perbesar");
    $("#reportView").scrollLeft = 0;
    $(".reportPlot").scrollIntoView({block:"start", behavior:"instant"});
    return;
  }
  if (d.csv) return exportData(d.csv);
  if (d.day) return day(d.day);
  if (d.move) {
    state.page += +d.move;
    $("#merch").innerHTML = merchRows();
    return;
  }
  if (d.lang) {
    if (d.lang === document.documentElement.lang) return;
    id = d.lang === "id";
    const query = new URLSearchParams(location.search);
    query.set("lang", d.lang);
    history.replaceState(null, "", "?" + query + location.hash);
  } else if (b.id === "toggle") state.cohort = !state.cohort;
  else if (b.id === "reset") {
    state.dev = "";
    state.channel = "";
  } else if (d.metric) state.metric = d.metric;
  else if (d.dev !== undefined) state.dev = d.dev;
  else if (d.channel !== undefined) state.channel = d.channel;
  else return;
  render();
  if (d.metric)
    $('[data-metric="' + d.metric + '"]').focus({ preventScroll: true });
};
function positionSection() {
  if (location.hash === "#study") {
    $("#study").focus({preventScroll: true});
    $("#study").scrollIntoView({block: "start"});
  } else {
    window.scrollTo(0, 0);
  }
}
window.addEventListener("hashchange", () => {
  // The report and study share one page. Keep the iframe and its filters alive.
  if (section() !== "home" || !$("#study")) render();
  positionSection();
});
window.addEventListener("resize", () => {
  drawTrend();
  $("#tip").hidden = true;
});
window.addEventListener("scroll", () => ($("#tip").hidden = true));

function closeMenu() {
  document.body.classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
  $("#more").open = false;
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".mast")) closeMenu();
  else if (!e.target.closest("#more,#burger")) $("#more").open = false;
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) halt();
});
render();
if (location.hash === "#study") positionSection();
