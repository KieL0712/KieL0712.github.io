# Kapan kiriman dari Jakarta paling sering terlambat?

Pada Mei 2023, First Logistics mencatat 232 kiriman terlambat dari 623 kiriman asal Jakarta. Pada November, jumlahnya 113 dari 622 kiriman. Saya memakai rekap bulanan untuk melihat berapa besar perubahan jumlah paket ikut menyumbang selisih dan apakah mencegah keterlambatan pada Mei dan Juli saja cukup untuk mencapai target tepat waktu.

**[Dashboard Indonesia](https://kiel0712.github.io/projects/logistik-indonesia/?lang=id) · [English dashboard](https://kiel0712.github.io/projects/logistik-indonesia/?lang=en) · [Grafik siap unduh](outputs/ringkasan.png)**

![Volume kiriman hampir sama pada Mei dan November, tetapi porsi keterlambatannya berbeda jauh.](outputs/ringkasan.png)

## Sumber dan cakupan

Ramadhan dan Septiani (Universitas Pamulang, 2024) memublikasikan data operasional PT Synergy First Logistics dalam *JEAC: Journal of Economic Academic*, vol. 1 no. 2. Tabel 2 (hlm. 216–217) memuat jumlah resi terlambat, tepat waktu, dan total tiap bulan untuk gabungan rute Jakarta–Bandar Lampung, Jakarta–Bandung, dan Jakarta–Surabaya. Tabel 3 (hlm. 217–218) memuat keluhan per kategori dan kanal untuk 2022–2023. Data pada proyek ini ditranskripsikan dari hitungan di kedua tabel. Analisis SQL, dekomposisi, simulasi, dan dashboard dibuat untuk studi portofolio ini. [Artikel](https://academicajournal.org/index.php/JEAC/article/view/29) · [Tabel sumber](https://academicajournal.org/index.php/JEAC/article/download/29/17/71#page=3)

Status terlambat mengikuti klasifikasi yang dicatat pada sumber. Unit pengiriman adalah resi. Data tersedia sebagai 12 agregat bulanan, tanpa waktu janji atau kedatangan tiap paket, rincian terpisah per rute, atau penanda transaksi e-commerce. Karena itu, hasil menggambarkan kiriman tiga rute dalam studi historis ini. Studi tidak memberi dasar untuk menilai semua kiriman perusahaan atau pasar Indonesia saat ini.

## Keterlambatan, keluhan, dan target tepat waktu

| Pertanyaan | Hasil perhitungan | Implikasi operasional |
| --- | --- | --- |
| Seberapa sering paket terlambat? | 1.225 dari 6.242 kiriman terlambat (19,63%). Sebanyak 5.017 tiba tepat waktu (80,37%). | Angka 19,63% memberi bobot yang sama pada setiap kiriman. Rata-rata sederhana dua belas bulan memberi 19,07%, sesuai ringkasan publikasi. |
| Apakah volume menjelaskan lonjakan? | Dari April ke Mei, jumlah terlambat naik dari 71 ke 232. Dari tambahan 161 resi, kontribusi volume sekitar +22,5 dan kontribusi perubahan tingkat sekitar +138,5. | Kenaikan volume menyumbang sekitar 14% dari selisih April–Mei menurut perhitungan ini. Catatan per paket diperlukan untuk mengetahui penyebabnya. |
| Bulan mana yang cocok untuk pembanding? | Mei dan November memproses 623 dan 622 kiriman, tetapi menghasilkan 232 dan 113 keterlambatan (37,24% dan 18,17%). | Minta data per rute, jenis layanan, janji waktu pengiriman, shift, dan pemindaian hub untuk menguji hipotesis penyebab pada volume yang hampir sama. |
| Seberapa terkonsentrasi keterlambatan? | Mei dan Juli menyumbang 401 keterlambatan, atau 32,73% kasus, dengan 20,17% volume tahunan. Tingkat keterlambatan tertinggi per triwulan ada di triwulan II (22,90%) dan terendah di triwulan IV (17,39%). | Prioritaskan audit bulan puncak. Kesimpulan musiman memerlukan lebih dari satu tahun data. |
| Apakah keluhan menguatkan prioritas ini? | Keluhan terlambat meningkat 107 → 158, sementara total kategori lain turun 76 → 71. Jumlah seluruh keluhan meningkat 183 → 229. | Tabel keluhan merangkum dua kanal per tahun. Untuk memeriksa apakah keluhan tertentu berkaitan dengan keterlambatan Mei, diperlukan tanggal keluhan dan nomor resi. |
| Apakah memperbaiki dua bulan cukup? | Bahkan saat semua keterlambatan Mei dan Juli dicegah, tingkat tepat waktu tahunan hanya 86,80%. Untuk mencapai target 98% yang dilaporkan studi, jumlah terlambat maksimal 124 resi. | Selain menangani puncak, perlu perbaikan pada bulan lain. Pada volume tetap, minimal 1.101 dari 1.225 keterlambatan harus dicegah. |

## Metode

**Rekonsiliasi.** Setiap bulan memiliki satu baris dengan jumlah bulat nonnegatif. Kode menguji bahwa tepat waktu + terlambat = volume, 12 bulan lengkap, total volume sesuai publikasi, dan jumlah per jenis keluhan cocok dengan total 183 dan 229. Persentase dihitung kembali dari hitungan. Untuk Januari, 124 / 468 menghasilkan 26,50%, sesuai Tabel 2. Salah satu kalimat narasi artikel menulis 25,50%.

**Dekomposisi dua bulan.** Untuk volume kiriman `N` dan proporsi terlambat `p`, jumlah terlambat adalah `N × p`. Perubahan antardua bulan dipecah simetris agar tidak bergantung pada pemilihan salah satu bulan sebagai bobot.

```text
Kontribusi volume  = (N₂ − N₁) × (p₁ + p₂) / 2
Kontribusi tingkat = (p₂ − p₁) × (N₁ + N₂) / 2
Jumlah keduanya    = kiriman terlambat bulan 2 − kiriman terlambat bulan 1
```

Kode memeriksa bahwa kedua komponen sebelum pembulatan tepat menjumlah ke selisih kiriman terlambat untuk tiap pasangan bulan berturut-turut. Panel perbandingan juga menerima dua bulan mana pun, termasuk urutan terbalik dan bulan yang sama. Komponen menjelaskan perubahan secara aritmetis. Data bulanan gabungan tidak dapat memisahkan dampak rute, cuaca, kepadatan hub, atau staf.

**Keluhan.** Jumlah WhatsApp dan Instagram dihitung per kategori, tahun, dan kanal. Volume pengiriman 2022 serta kunci yang menghubungkan keluhan dengan resi tidak tersedia. Besaran yang dapat dibandingkan adalah jumlah laporan, bukan risiko seorang pelanggan mengajukan keluhan.

**Simulasi.** Pengguna menentukan porsi keterlambatan bulan Mei dan Juli yang dapat dicegah. Jumlah hasil diubah menjadi tepat waktu dengan pembulatan ke resi terdekat. Volume dan kinerja bulan lain tetap. Ini batas dampak hipotetis, bukan perkiraan hasil intervensi terukur.

## Menjalankan ulang

Dari direktori proyek, jalankan perintah berikut. Analisis utama memakai pustaka standar Python 3.10+ dan SQLite 3.25+ dengan dukungan fungsi jendela.

```bash
python analysis/run.py
python -m http.server 8000
```

Buka `http://localhost:8000/?lang=id`. Untuk membuat ulang grafik PNG, pasang Matplotlib lalu jalankan `python analysis/figure.py`.

| Berkas | Isi |
| --- | --- |
| [Data kiriman](data/pengiriman.csv) · [Data keluhan](data/keluhan.csv) | Transkripsi hitungan Tabel 2 dan 3 |
| [SQL](analysis/analisis.sql) | Agregat berbobot, triwulan, perubahan antarbulan, dan perbandingan keluhan |
| [Python](analysis/run.py) · [Grafik](analysis/figure.py) | Validasi, indikator, ekspor, dan visualisasi |
| [Ringkasan bulanan](outputs/bulanan.csv) · [Triwulan](outputs/triwulan.csv) | Jumlah, tingkat, dan kontribusi periode |
| [Dekomposisi](outputs/perubahan.csv) · [Keluhan olahan](outputs/keluhan.csv) | Kontribusi volume/tingkat dan perubahan per jenis keluhan |
| [Metrik dashboard](outputs/metrics.json) | Data agregat yang digunakan visualisasi |
