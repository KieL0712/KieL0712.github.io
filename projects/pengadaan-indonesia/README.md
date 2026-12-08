# Di mana tender pemerintah dimenangkan tanpa persaingan harga?

Analisis 257.535 tender pemerintah Indonesia yang selesai pada 2021–2023, dari 616 instansi. Pertanyaannya adalah seberapa sering kontrak ditetapkan hampir sama dengan harga perkiraan sendiri (HPS), apakah kebiasaan itu melekat pada instansi atau pada jenis pekerjaan, dan instansi mana yang paling layak diperiksa lebih dulu.

**[Dashboard Indonesia](https://kiel0712.github.io/projects/pengadaan-indonesia/?lang=id) · [English dashboard](https://kiel0712.github.io/projects/pengadaan-indonesia/) · [Tabel instansi (CSV)](outputs/instansi.csv)**

![Sebaran nilai kontrak sebagai persen HPS, tender selesai 2023](outputs/ringkasan.png)

## Temuan

| Pertanyaan | Hasil | Arti praktis |
| --- | --- | --- |
| Berapa porsi kontrak yang nyaris sama dengan HPS? | 25,9% tender dimenangkan pada ≥ 99% HPS. Porsinya naik dari 22,2% (2021) ke 26,1% (2022) dan 30,3% (2023). | Penghematan terhadap HPS turun dari 10,5% ke 6,7% pada periode yang sama. |
| Apakah hasilnya bergantung pada batas 99%? | Dengan batas berapa pun antara 95% dan 99,5% HPS, porsinya naik tiap tahun. Pada batas 97%: 45,2% → 51,1% → 57,3%. | Batas 99% bisa dipakai tanpa mengubah kesimpulan. |
| Apakah tren ini hanya akibat pergeseran jenis tender? | Tender barang turun dari 16.556 ke 3.627, kemungkinan karena beralih ke e-katalog. Dengan jenis, nilai HPS, dan tipe instansi dikendalikan, odds menang ≥ 99% HPS pada 2023 tetap 1,6 kali 2021. | Tren tidak cukup dijelaskan oleh komposisi. |
| Lebih menentukan instansi atau ciri tender? | Identitas instansi menjelaskan 30,0% variasi penanda ≥ 99% HPS (η²). Jenis, desil nilai, dan tahun hanya 3,3%. | Pemeriksaan sebaiknya dimulai dari instansi. |
| Apakah pola instansi stabil? | Korelasi Spearman porsi ≥ 99% HPS per instansi antara 2021 dan 2023: ρ = 0,75 (477 instansi). | Polanya berulang dari tahun ke tahun. |
| Ciri tender apa yang berkaitan? | Proses ≤ 8 hari (OR 1,52) dan pemenang berulang ≥ 3 kali di instansi yang sama (OR 1,79) lebih sering berakhir ≥ 99% HPS. | Dua penanda ini bisa dipakai sebagai filter awal audit. |

Indikator ini membantu memilih tender yang perlu diperiksa lebih dulu dan tidak membuktikan pelanggaran. Kontrak di 99% HPS bisa wajar bila HPS sudah disusun ketat atau penyedia di daerah itu sedikit.

## Data

Sumber: [opentender.net](https://opentender.net) oleh Indonesia Corruption Watch, yang menghimpun data SPSE dari LKPP dalam Open Contracting Data Standard. Ekspor CSV tahunan diambil dari [Data Registry Open Contracting Partnership](https://data.open-contracting.org/en/publication/101). Lisensi sumber adalah Open Data Commons Open Database License (ODbL), sehingga berkas turunan di `outputs/` juga dibagikan dengan ODbL.

Batasan yang perlu diingat:

- Ekspor tidak memuat jumlah peserta atau penawaran yang kalah, jadi indikator tender satu peserta tidak bisa dihitung.
- Hanya tender berstatus selesai yang tercatat. Tender gagal dan pembelian lewat e-katalog tidak termasuk.
- Data setelah 2023 hampir kosong pada sumber.
- Sekitar 0,2% tender tidak mencantumkan instansi dan dikeluarkan dari analisis per instansi.

## Metode

**Pembersihan** (`analysis/01_bersihkan.py`). Dari 257.880 tender berstatus selesai, catatan rencana umum (RUP), nilai nol, kontrak di atas HPS, dan duplikat dibuang. Nama instansi yang kosong diisi dari ID instansi yang sama. Tanggal pengumuman sebelum 2008 dianggap salah ketik. Pemenang dikenali dari ID penyedia SPSE, bukan nama, karena banyak perusahaan berbeda memakai nama yang sama, misalnya "CV KARYA MANDIRI" dengan 11 ID berbeda.

**Indikator** (`analysis/indikator.sql`, DuckDB).

| Penanda | Definisi |
| --- | --- |
| Menang ≥ 99% HPS | Nilai kontrak / HPS ≥ 0,99 |
| Pemenang berulang | Penyedia yang sama menang ≥ 3 kali di instansi yang sama dalam satu tahun |
| Proses cepat | ≤ 8 hari dari pengumuman sampai penetapan pemenang (sekitar 7% tercepat) |
| Pemenang terbesar | Porsi nilai kontrak instansi yang diterima satu penyedia, 2021–2023 |

**Skor perhatian** (`analysis/02_indikator.py`). Untuk 539 instansi dengan minimal 60 tender, skor adalah rata-rata peringkat persentil dari porsi ≥ 99% HPS, porsi pemenang berulang, dan porsi pemenang terbesar. Skor bersifat relatif: 100 berarti tertinggi di antara instansi yang dinilai. Setiap porsi dilengkapi selang kepercayaan Wilson 95%.

**Uji statistik.** Regresi logistik penanda ≥ 99% HPS terhadap jenis pengadaan, log HPS, tipe instansi, tahun, proses cepat, dan pemenang berulang (n = 256.850). η² membandingkan variasi yang dijelaskan rata-rata kelompok instansi dengan rata-rata kelompok ciri tender. Korelasi Spearman antartahun menguji kestabilan pola instansi.

## Menjalankan ulang

Pipeline berjalan otomatis di GitHub Actions (`.github/workflows/pengadaan.yml`) setiap kali kode analisis berubah, lalu memperbarui berkas di `outputs/`. Untuk menjalankannya di komputer sendiri:

```bash
cd projects/pengadaan-indonesia
pip install -r requirements.txt
mkdir -p data/raw
for y in 2021 2022 2023; do
  curl -fsSL -o data/$y.csv.tar.gz "https://data.open-contracting.org/en/publication/101/download?name=$y.csv.tar.gz"
  tar -xzf data/$y.csv.tar.gz -C data/raw
done
python analysis/01_bersihkan.py 2021 2022 2023
python analysis/02_indikator.py
python analysis/03_gambar.py
python -m http.server 8000
```

| Berkas | Isi |
| --- | --- |
| [01_bersihkan.py](analysis/01_bersihkan.py) | Gabung ekspor OCDS per tahun menjadi satu tabel tender (Parquet) |
| [indikator.sql](analysis/indikator.sql) | Penanda per tender, agregat tahunan, dan indikator per instansi |
| [02_indikator.py](analysis/02_indikator.py) | Skor, selang Wilson, regresi logistik, η², korelasi antartahun |
| [03_gambar.py](analysis/03_gambar.py) | Grafik ringkasan PNG |
| [metrics.json](outputs/metrics.json) · [instansi.csv](outputs/instansi.csv) | Data yang dibaca dashboard, termasuk rincian per instansi untuk profilnya (porsi per tahun, per jenis pekerjaan, dan sebaran harga kontrak) |
