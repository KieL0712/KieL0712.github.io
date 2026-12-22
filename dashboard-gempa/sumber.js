/* Pengambilan data gempa langsung dari browser. Tidak ada server di antaranya, sehingga
   halaman ini tidak bisa tertidur. BMKG dan USGS sama-sama mengizinkan akses lintas situs.
   Kalau USGS tidak menjawab, peta memakai arsip 30 hari di data/cadangan.csv. */
const Sumber = (() => {
  const BMKG = "https://data.bmkg.go.id/DataMKG/TEWS/";
  const FEED = { terbaru: "autogempa.json", terkini: "gempaterkini.json", dirasakan: "gempadirasakan.json" };
  const USGS = "https://earthquake.usgs.gov/fdsnws/event/1/query";
  // Kotak batas Indonesia, sedikit dilebarkan agar zona subduksi tercakup.
  const KOTAK = { minlatitude: -11.5, maxlatitude: 6.5, minlongitude: 94.5, maxlongitude: 141.5 };
  const MAG_MIN = 2.5;
  const HARI = 864e5;
  const JENDELA_SEGAR = 3; // hari; revisi USGS untuk kejadian baru ikut terbaca
  const BATAS_TUNGGU = 20000;
  const KOLOM = ["id", "t", "lat", "lon", "d", "m", "mt", "tempat", "prov", "pulau", "zona",
    "darat", "jd", "negara", "kota", "jk", "url"];

  async function ambil(url, opsi) {
    const r = await fetch(url, { signal: AbortSignal.timeout(BATAS_TUNGGU), ...opsi });
    if (!r.ok) throw new Error(`sedang gangguan (HTTP ${r.status})`);
    return r;
  }
  const alasan = (e) => (e.name === "TimeoutError" ? "tidak menjawab dalam 20 detik"
    : e instanceof TypeError ? "tidak bisa dihubungi" : e.message);

  // ------------------------------------------------------------------ USGS
  function bacaCSV(teks) {
    const baris = teks.trim().split(/\r?\n/).map((l) =>
      [...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((x) => (x[1] !== undefined ? x[1].replaceAll('""', '"') : x[2])));
    const kepala = baris.shift();
    return baris.map((b) => Object.fromEntries(kepala.map((k, i) => [k, b[i] ?? ""])));
  }

  /** Baris CSV USGS -> baris katalog dengan provinsi, zona waktu, dan kota terdekat. */
  function perkaya(r) {
    const lat = +r.latitude, lon = +r.longitude;
    const a = Wilayah.atribusi(lat, lon), k = Wilayah.kotaTerdekat(lat, lon), { bulat } = Wilayah;
    return [r.id, Date.parse(r.time), bulat(lat, 3), bulat(lon, 3), r.depth === "" ? null : bulat(+r.depth, 1),
      bulat(+r.mag, 1), r.magType || null, Wilayah.terjemah(r.place), a.prov, a.pulau, a.zona, a.darat, a.jd,
      a.negara, k.kota, k.jk, `https://earthquake.usgs.gov/earthquakes/eventpage/${r.id}`];
  }

  const katalogDari = (teks) => bacaCSV(teks)
    .filter((r) => r.type === "earthquake" && r.mag !== "" && +r.mag >= MAG_MIN).map(perkaya);

  async function usgs(hari) {
    const q = new URLSearchParams({ format: "csv", orderby: "time", limit: 20000, minmagnitude: MAG_MIN,
      starttime: new Date(Date.now() - hari * HARI).toISOString().slice(0, 19), ...KOTAK });
    return katalogDari(await (await ambil(`${USGS}?${q}`)).text());
  }

  // ------------------------------------------------------------------ BMKG
  function angka(teks) {
    const x = parseFloat(String(teks ?? "").replace(",", "."));
    return Number.isFinite(x) ? x : null;
  }

  function daftarBMKG(json) {
    const { bulat } = Wilayah;
    return [].concat(json?.Infogempa?.gempa || []).map((g) => {
      const [lat, lon] = g.Coordinates.split(",").map(Number);
      const a = Wilayah.atribusi(lat, lon), k = Wilayah.kotaTerdekat(lat, lon);
      const terasa = g.Dirasakan;
      return { t: Date.parse(g.DateTime), lat, lon, m: bulat(angka(g.Magnitude), 1), d: bulat(angka(g.Kedalaman), 0),
        wilayah: g.Wilayah || "", potensi: g.Potensi || "", dirasakan: terasa && terasa !== "-" ? terasa : null,
        shakemap: g.Shakemap ? BMKG + g.Shakemap : null, prov: a.prov, pulau: a.pulau, zona: a.zona,
        darat: a.darat, jd: a.jd, kota: k.kota, jk: k.jk };
    }).sort((x, y) => y.t - x.t);
  }

  // ------------------------------------------------------------------ pengendali
  class Pengendali {
    constructor(app) {
      this.app = app;
      this.baris = new Map();   // id USGS -> baris katalog
      this.bmkg = {};
      this.cakupan = 0;         // hari yang sudah dimuat dari USGS
      this.cadangan = null;     // waktu arsip tersimpan, hanya terisi saat USGS gagal sejak awal
      app.trigger = (nama) => (nama === "setahun" ? this.setahun() : this.segarkan());
    }

    async mulai() {
      const data = (n) => ambil(`data/${n}.geojson`).then((r) => r.json());
      const [daratan, provinsi, lempeng, negara] = await Promise.all(
        ["daratan", "provinsi", "lempeng", "negara_tetangga"].map(data));
      Wilayah.siapkan(provinsi, negara);
      this.app.siapkanDasar({ daratan, provinsi, lempeng }, Wilayah.KOTA);
      await this.segarkan();
      setInterval(() => { if (!document.hidden) this.segarkan(); }, 3e5);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && Date.now() - this.terakhir > 3e5) this.segarkan();
      });
    }

    async segarkan() {
      if (this.sibuk) return;
      this.sibuk = true;
      const galat = {};
      const hari = this.cakupan ? JENDELA_SEGAR : 30;
      const [katalog, ...feed] = await Promise.allSettled([usgs(hari),
        ...Object.values(FEED).map((f) => ambil(BMKG + f, { cache: "no-store" }).then((r) => r.json()).then(daftarBMKG))]);
      Object.keys(FEED).forEach((k, i) => {
        if (feed[i].status === "fulfilled") this.bmkg[k] = feed[i].value;
        else galat.bmkg = alasan(feed[i].reason);
      });
      if (katalog.status === "fulfilled") {
        if (this.cadangan) { this.baris.clear(); this.cadangan = null; }
        this.gabung(katalog.value, hari);
        this.cakupan ||= 30;
      } else {
        galat.usgs = alasan(katalog.reason);
        if (!this.baris.size) await this.pakaiCadangan();
      }
      this.terakhir = Date.now();
      this.sibuk = false;
      this.galat = galat;
      this.kirim();
      if (this.app.state.periode > 30 && this.cakupan === 30) this.setahun();
    }

    /** Ganti isi katalog untuk `hari` terakhir: kejadian yang direvisi atau dihapus USGS ikut terbarui. */
    gabung(baru, hari) {
      const batas = Date.now() - hari * HARI;
      for (const [id, b] of this.baris) if (b[1] >= batas) this.baris.delete(id);
      for (const b of baru) this.baris.set(b[0], b);
    }

    async setahun() {
      if (this.cakupan !== 30 || this.memuatSetahun) return;
      this.memuatSetahun = true;
      this.app.memuatArsip(true);
      try {
        this.gabung(await usgs(365), 365);
        this.cakupan = 365;
        this.kirim();
      } catch (e) {
        this.app.gagalArsip(alasan(e));
      }
      this.memuatSetahun = false;
      this.app.memuatArsip(false);
    }

    async pakaiCadangan() {
      try {
        const isi = katalogDari(await (await ambil("data/cadangan.csv")).text());
        for (const b of isi) this.baris.set(b[0], b);
        this.cadangan = Math.max(...isi.map((b) => b[1]));
      } catch { /* tanpa arsip, peta menampilkan pesan galat beserta tombol coba lagi */ }
    }

    kirim() {
      this.app.perbarui({ diambil: new Date().toISOString(), galat: this.galat, bmkg: this.bmkg, cadangan: this.cadangan,
        katalog: { kolom: KOLOM, baris: [...this.baris.values()] } });
    }
  }

  return { Pengendali, katalogDari, daftarBMKG, bacaCSV };
})();
