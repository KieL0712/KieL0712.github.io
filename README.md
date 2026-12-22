# kiel0712.github.io

Situs portofolio Wisam Ahmada Tuqo Wahdana, mahasiswa Sains Data Universitas Brawijaya.

**Buka:** https://kiel0712.github.io

| Halaman | Isi |
|---|---|
| `index.html` | Beranda: ringkasan, daftar proyek, skripsi, pengalaman, kontak |
| [`storebook/`](storebook/) | Analisis penjualan Google Merchandise Store: SQL, Python, Looker Studio |
| `gempa.html` | Studi kasus peta gempa Indonesia |
| [`dashboard-gempa/`](dashboard-gempa/) | Dashboard gempa yang mengambil data BMKG dan USGS langsung di browser |
| `disperkim.html` | Sistem Dokumen Dinas Disperkim Kota Batu |
| [Pengadaan pemerintah 2021–2023](projects/pengadaan-indonesia/) | 257.535 tender: indikator risiko, SQL (DuckDB), Python, regresi logistik |
| `sinyal-4g.html` | Kesenjangan sinyal 4G, GEMASTIK XVIII |
| `bsps.html` | Sentimen komentar tentang BSPS dan audit 510 labelnya |
| `kurs.html` | Peramalan kurs Rupiah |
| `skripsi.html` | Skripsi: harga pangan saat jeda MBG |
| `cv/` | CV dalam format PDF |

Situs statis dengan tujuh proyek dan satu bagian skripsi dalam bahasa Inggris dan Indonesia. locale.js memilih bahasa dari `?lang=` di alamat, pilihan terakhir pengunjung, lalu bahasa browser. Beranda memakai data.js, series.js dan main.js. Setiap studi memuat ringkasan dan data di study-values. case.js dan graphs.js menangani pilihan grafik, tabel dan unduhan. evidence/ berisi salinan hasil analisis dari repositori terkait. Komponen lama masih memakai assets/dc.js dan morphdom (MIT). media/og/ berisi gambar pratinjau 1200 × 630 untuk tautan yang dibagikan.

Perhitungan provinsi dan kota terdekat di dashboard-gempa dicocokkan dengan versi Python. Jalankan `node dashboard-gempa/tests/paritas.mjs` untuk mengulang pengujiannya.

## Analisis pengadaan

## Apakah kenaikan dipicu komposisi tender?

Porsi kontrak yang dimenangkan pada minimal 99% HPS naik dari 22,2% menjadi 30,3%. Dengan bobot jenis pekerjaan tahun 2021, porsi 2023 mencapai 33,1%.

![Kontrak mendekati HPS](insights/figure.svg)

[Studi interaktif](https://kiel0712.github.io/projects/pengadaan-indonesia/index.html?lang=id) · [Tabel hasil](insights/results.csv) · [Kode Python](insights/report.py)

Saya membobot ulang persentase tahunan barang, jasa, dan konstruksi dengan proporsi jumlah tender tiap kategori pada 2021. Analisis mencakup 257.535 tender.

Pembobotan hanya menyamakan komposisi kategori besar. Instansi dan nilai kontrak masih bisa berubah. Gunakan indikator ini untuk memilih sampel pemeriksaan, bukan untuk menyimpulkan pelanggaran.

Jalankan `python insights/report.py` dari akar repositori untuk menghitung ulang tabel hasil.

<!-- detail -->
### Kategori mana yang paling berpengaruh?

Proporsi kontrak mendekati HPS naik paling tajam pada barang. Konstruksi memberi kontribusi lebih besar pada perubahan total karena mencakup 62,3% tender pada 2021.

![Mendekati HPS · 2021–23](insights/detail.svg)

Saya mengalikan perubahan porsi kontrak pada ≥99% HPS selama 2021–2023 dengan bobot jumlah tender tiap kategori pada 2021. Jumlah kontribusinya 10,90 poin persentase pada bobot tetap.

[Data grafik](insights/detail.csv) · [Skrip Python](insights/detail.py) · [Buka visualisasi](https://kiel0712.github.io/projects/pengadaan-indonesia/index.html?lang=id#detail-study)

Jalankan `python insights/detail.py` dari akar repositori untuk menghasilkan kembali tabel ini dari data yang disertakan.

<!-- /detail -->
