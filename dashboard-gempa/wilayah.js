/* Atribusi wilayah untuk episenter: provinsi, kelompok pulau, zona waktu, kota terdekat,
   dan terjemahan lokasi USGS. Padanan src/gempa/wilayah.py, kota.py, dan payload.py di repo
   Dashboard-Gempa-Indonesia. Kesamaan hasilnya diuji di tests/paritas.mjs. */
const Wilayah = (() => {
  const BATAS_LUAR_KM = 250; // lebih jauh dari ini dari provinsi mana pun: di luar Indonesia

  const ANGGOTA = {
    Sumatera: ["Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi",
      "Sumatera Selatan", "Bangka-Belitung", "Bengkulu", "Lampung"],
    Jawa: ["Banten", "Jakarta Raya", "Jawa Barat", "Jawa Tengah", "Yogyakarta", "Jawa Timur"],
    "Bali dan Nusa Tenggara": ["Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur"],
    Kalimantan: ["Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur"],
    Sulawesi: ["Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat",
      "Sulawesi Selatan", "Sulawesi Tenggara"],
    Maluku: ["Maluku", "Maluku Utara"],
    Papua: ["Papua", "Papua Barat"],
  };
  const PULAU = Object.fromEntries(Object.entries(ANGGOTA).flatMap(([p, daftar]) => daftar.map((n) => [n, p])));
  const ZONA = { Sumatera: "WIB", Jawa: "WIB", "Bali dan Nusa Tenggara": "WITA", Sulawesi: "WITA", Maluku: "WIT", Papua: "WIT" };
  const ZONA_KALIMANTAN = { "Kalimantan Barat": "WIB", "Kalimantan Tengah": "WIB", "Kalimantan Selatan": "WITA", "Kalimantan Timur": "WITA" };
  const NAMA_TAMPIL = { "Jakarta Raya": "DKI Jakarta", Yogyakarta: "DI Yogyakarta", "Bangka-Belitung": "Kepulauan Bangka Belitung" };

  // nama, lintang, bujur, zona waktu
  const KOTA = [
    ["Banda Aceh", 5.55, 95.32, "WIB"], ["Meulaboh", 4.14, 96.13, "WIB"],
    ["Medan", 3.59, 98.67, "WIB"], ["Gunungsitoli", 1.28, 97.61, "WIB"],
    ["Padang", -0.95, 100.42, "WIB"], ["Pekanbaru", 0.51, 101.45, "WIB"],
    ["Tanjung Pinang", 0.92, 104.46, "WIB"], ["Jambi", -1.61, 103.61, "WIB"],
    ["Bengkulu", -3.80, 102.27, "WIB"], ["Palembang", -2.98, 104.78, "WIB"],
    ["Pangkal Pinang", -2.13, 106.12, "WIB"], ["Bandar Lampung", -5.45, 105.27, "WIB"],
    ["Serang", -6.12, 106.15, "WIB"], ["Jakarta", -6.20, 106.82, "WIB"],
    ["Bandung", -6.92, 107.62, "WIB"], ["Sukabumi", -6.92, 106.93, "WIB"],
    ["Cilacap", -7.73, 109.01, "WIB"], ["Semarang", -6.97, 110.42, "WIB"],
    ["Yogyakarta", -7.80, 110.37, "WIB"], ["Pacitan", -8.19, 111.10, "WIB"],
    ["Surabaya", -7.25, 112.75, "WIB"], ["Malang", -7.98, 112.63, "WIB"],
    ["Banyuwangi", -8.22, 114.37, "WIB"], ["Pontianak", -0.03, 109.34, "WIB"],
    ["Palangka Raya", -2.21, 113.92, "WIB"],
    ["Denpasar", -8.65, 115.22, "WITA"], ["Mataram", -8.58, 116.12, "WITA"],
    ["Bima", -8.47, 118.73, "WITA"], ["Labuan Bajo", -8.50, 119.89, "WITA"],
    ["Ende", -8.84, 121.66, "WITA"], ["Maumere", -8.62, 122.21, "WITA"],
    ["Kupang", -10.18, 123.61, "WITA"], ["Banjarmasin", -3.32, 114.59, "WITA"],
    ["Samarinda", -0.50, 117.15, "WITA"], ["Tanjung Selor", 2.85, 117.37, "WITA"],
    ["Makassar", -5.15, 119.43, "WITA"], ["Mamuju", -2.68, 118.89, "WITA"],
    ["Palu", -0.90, 119.87, "WITA"], ["Luwuk", -0.95, 122.79, "WITA"],
    ["Kendari", -3.97, 122.52, "WITA"], ["Gorontalo", 0.54, 123.06, "WITA"],
    ["Manado", 1.47, 124.84, "WITA"], ["Bitung", 1.44, 125.18, "WITA"],
    ["Ternate", 0.79, 127.38, "WIT"], ["Ambon", -3.70, 128.18, "WIT"],
    ["Tual", -5.64, 132.75, "WIT"], ["Saumlaki", -7.98, 131.30, "WIT"],
    ["Sorong", -0.88, 131.26, "WIT"], ["Manokwari", -0.86, 134.06, "WIT"],
    ["Nabire", -3.37, 135.50, "WIT"], ["Jayapura", -2.53, 140.72, "WIT"],
    ["Wamena", -4.10, 138.95, "WIT"], ["Merauke", -8.49, 140.40, "WIT"],
  ].map(([nama, lat, lon, zona]) => ({ nama, lat, lon, zona }));

  // ------------------------------------------------------------------ geometri
  let provinsi = [];
  let negara = [];

  /** GeoJSON (Multi)Polygon -> daftar poligon berisi cincin Float64Array [lon, lat, lon, lat, ...]. */
  function olah(fitur) {
    const g = fitur.geometry;
    const poligon = (g.type === "MultiPolygon" ? g.coordinates : [g.coordinates])
      .map((cincin) => cincin.map((titik) => Float64Array.from(titik.flatMap((t) => [t[0], t[1]]))));
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of poligon) for (const c of p) for (let i = 0; i < c.length; i += 2) {
      if (c[i] < x0) x0 = c[i];
      if (c[i] > x1) x1 = c[i];
      if (c[i + 1] < y0) y0 = c[i + 1];
      if (c[i + 1] > y1) y1 = c[i + 1];
    }
    return { nama: fitur.properties.nama, poligon, x0, y0, x1, y1 };
  }

  function siapkan(gjProvinsi, gjNegara) {
    provinsi = gjProvinsi.features.map(olah);
    negara = gjNegara.features.map(olah);
  }

  function didalam(b, x, y) {
    if (x < b.x0 || x > b.x1 || y < b.y0 || y > b.y1) return false;
    return b.poligon.some((cincin) => {
      let isi = false; // aturan ganjil-genap: cincin dalam otomatis menjadi lubang
      for (const c of cincin) {
        for (let i = 0, j = c.length - 2; i < c.length; j = i, i += 2) {
          if ((c[i + 1] > y) !== (c[j + 1] > y) &&
            x < ((c[j] - c[i]) * (y - c[i + 1])) / (c[j + 1] - c[i + 1]) + c[i]) isi = !isi;
        }
      }
      return isi;
    });
  }

  /** Provinsi terdekat dan titik pantainya. Jarak dibandingkan di bidang derajat, sama dengan shapely. */
  function terdekat(x, y) {
    let min = Infinity, hasil = null;
    for (const b of provinsi) {
      const kx = Math.max(b.x0 - x, 0, x - b.x1), ky = Math.max(b.y0 - y, 0, y - b.y1);
      if (kx * kx + ky * ky >= min) continue;
      for (const p of b.poligon) for (const c of p) {
        for (let i = 0; i + 3 < c.length; i += 2) {
          const ax = c[i], ay = c[i + 1], dx = c[i + 2] - ax, dy = c[i + 3] - ay;
          const pj = dx * dx + dy * dy;
          const s = pj ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / pj)) : 0;
          const qx = ax + s * dx, qy = ay + s * dy;
          const d = (x - qx) ** 2 + (y - qy) ** 2;
          if (d < min) { min = d; hasil = { nama: b.nama, lat: qy, lon: qx }; }
        }
      }
    }
    return hasil;
  }

  // ------------------------------------------------------------------ atribusi
  const zonaProvinsi = (n) => ZONA_KALIMANTAN[n] || ZONA[PULAU[n]] || "WIB";
  const namaTampil = (n) => (n ? NAMA_TAMPIL[n] || n : null);

  function atribusi(lat, lon) {
    const darat = provinsi.find((b) => didalam(b, lon, lat));
    if (darat) {
      return { prov: namaTampil(darat.nama), pulau: PULAU[darat.nama], zona: zonaProvinsi(darat.nama), darat: 1, jd: 0, negara: null };
    }
    const tetangga = negara.find((b) => didalam(b, lon, lat));
    if (tetangga) return { prov: null, pulau: "Luar Indonesia", zona: "WIB", darat: 1, jd: 0, negara: tetangga.nama };
    const q = terdekat(lon, lat);
    const d = GL.jarak(lat, lon, q.lat, q.lon);
    const luar = d > BATAS_LUAR_KM;
    return { prov: luar ? null : namaTampil(q.nama), pulau: luar ? "Luar Indonesia" : PULAU[q.nama],
      zona: zonaProvinsi(q.nama), darat: 0, jd: bulat(d, 0), negara: null };
  }

  function kotaTerdekat(lat, lon) {
    let min = Infinity, kota = null;
    for (const k of KOTA) {
      const d = GL.jarak(lat, lon, k.lat, k.lon);
      if (d < min) { min = d; kota = k.nama; }
    }
    return { kota, jk: bulat(min, 0) };
  }

  /** Pembulatan yang sama dengan round() di Python: nilai tepat di tengah dibulatkan ke angka genap. */
  function bulat(x, n = 2) {
    if (x == null || !Number.isFinite(x)) return null;
    const tengah = Number.isInteger(x * 2 ** (n + 1)) && !Number.isInteger(x * 2 ** n);
    if (!tengah) return Number(x.toFixed(n));
    const p = 10 ** n, bawah = Math.floor(x * p);
    return (bawah % 2 === 0 ? bawah : bawah + 1) / p;
  }

  // ------------------------------------------------------------------ teks lokasi USGS
  const ARAH = { N: "utara", S: "selatan", E: "timur", W: "barat", NE: "timur laut", NW: "barat laut",
    SE: "tenggara", SW: "barat daya", NNE: "utara-timur laut", ENE: "timur-timur laut",
    ESE: "timur-tenggara", SSE: "selatan-tenggara", SSW: "selatan-barat daya",
    WSW: "barat-barat daya", WNW: "barat-barat laut", NNW: "utara-barat laut" };
  const LAUT = { "Banda Sea": "Laut Banda", "Molucca Sea": "Laut Maluku", "Ceram Sea": "Laut Seram",
    "Flores Sea": "Laut Flores", "Celebes Sea": "Laut Sulawesi", "Java Sea": "Laut Jawa",
    "Savu Sea": "Laut Sawu", "Timor Sea": "Laut Timor", "Arafura Sea": "Laut Arafura",
    "Halmahera Sea": "Laut Halmahera", "Bismarck Sea": "Laut Bismarck",
    "South China Sea": "Laut Cina Selatan", "Philippine Sea": "Laut Filipina" };
  const NEGERI = [["Papua New Guinea", "Papua Nugini"], ["Java", "Jawa"], ["Celebes", "Sulawesi"],
    ["Moluccas", "Maluku"], ["Philippines", "Filipina"], ["East Timor", "Timor Leste"]];
  const FRASA = [["off the west coast of ", "lepas pantai barat "], ["off the south coast of ", "lepas pantai selatan "],
    ["near the north coast of ", "dekat pantai utara "], ["near the south coast of ", "dekat pantai selatan "],
    ["near the coast of ", "dekat pantai "],
    ["southwest of ", "sebelah barat daya "], ["northwest of ", "sebelah barat laut "],
    ["southeast of ", "sebelah tenggara "], ["northeast of ", "sebelah timur laut "],
    ["south of ", "sebelah selatan "], ["north of ", "sebelah utara "],
    ["west of ", "sebelah barat "], ["east of ", "sebelah timur "]];

  /** '125 km SW of Bengkulu, Indonesia' -> '125 km barat daya Bengkulu'. */
  function terjemah(teks) {
    let t = (teks || "").trim();
    if (!t) return "Lokasi tidak tercatat";
    t = t.replace(/,? Indonesia$/, "").replace(/ [Rr]egion$/, "");
    const m = /^(\d+(?:\.\d+)?) km ([NSEW]{1,3}) of (.+)$/.exec(t);
    if (m) return `${m[1]} km ${ARAH[m[2]] || m[2]} ${m[3]}`;
    t = t.replace(/\b([Nn]orthern|[Ss]outhern|[Cc]entral) ([A-Z][\w ]*)/g, (_, arah, tempat) =>
      `${tempat} bagian ${{ n: "utara", s: "selatan", c: "tengah" }[arah[0].toLowerCase()]}`);
    const pulau = /^([A-Z][\w ]*?) Islands?(.*)$/.exec(t);
    if (pulau) t = `Kepulauan ${pulau[1]}${pulau[2]}`;
    const laut = Object.keys(LAUT).find((en) => t === en || t.startsWith(`${en} `));
    if (laut) t = LAUT[laut] + t.slice(laut.length);
    for (const [en, idn] of NEGERI) t = t.replace(new RegExp(`\\b${en}\\b`, "g"), idn);
    for (const [en, idn] of FRASA) t = t.replaceAll(en, idn);
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  return { siapkan, atribusi, kotaTerdekat, terjemah, bulat, KOTA };
})();
