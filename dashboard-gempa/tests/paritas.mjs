// Membandingkan wilayah.js dengan versi Python (acuan.json). Jalankan: node dashboard-gempa/tests/paritas.mjs
import { readFileSync } from "node:fs";

const akar = new URL("..", import.meta.url);
const baca = (p) => readFileSync(new URL(p, akar), "utf8");
const { Wilayah } = new Function(`${baca("lib.js")}\n${baca("wilayah.js")}\nreturn { Wilayah };`)();
Wilayah.siapkan(JSON.parse(baca("data/provinsi.geojson")), JSON.parse(baca("data/negara_tetangga.geojson")));

const acuan = JSON.parse(baca("tests/acuan.json"));
const beda = [];
for (const [lat, lon, ...harap] of acuan.titik) {
  const a = Wilayah.atribusi(lat, lon), k = Wilayah.kotaTerdekat(lat, lon);
  const hasil = [a.prov, a.pulau, a.zona, a.darat, a.jd, a.negara, k.kota, k.jk];
  if (JSON.stringify(hasil) !== JSON.stringify(harap)) beda.push({ lat, lon, hasil, harap });
}
for (const [teks, harap] of acuan.tempat) {
  const hasil = Wilayah.terjemah(teks);
  if (hasil !== harap) beda.push({ teks, hasil, harap });
}
for (const [x, n, harap] of acuan.bulat) {
  const hasil = Wilayah.bulat(x, n);
  if (hasil !== harap && !(hasil === 0 && harap === 0)) beda.push({ x, n, hasil, harap });
}
const total = acuan.titik.length + acuan.tempat.length + acuan.bulat.length;
console.log(`${total - beda.length} dari ${total} kasus sama dengan versi Python`);
if (beda.length) { console.log(beda.slice(0, 10)); process.exit(1); }
