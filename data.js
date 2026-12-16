const data={
 "id": {
  "projects": [
   {
    "href": "gempa.html",
    "img": "media/0.webp",
    "alt": "Tampilan Dashboard Gempa Bumi Indonesia",
    "kat": "Kebencanaan, data real-time",
    "judul": "Peta gempa Indonesia",
    "angka": "5 menit",
    "ket": "jarak waktu antara dua pembaruan data",
    "ringkas": "Saya menggabungkan laporan BMKG dan USGS dalam satu peta. Pilih satu gempa untuk melihat kedalamannya dan menelusuri gempa lain yang terjadi di sekitarnya beberapa hari kemudian.",
    "tags": [
     "Dashboard",
     "Python",
     "Streamlit",
     "Leaflet"
    ],
    "f": [
     "dashboard"
    ],
    "frames": [
     {
      "label": "Tampilan dashboard",
      "value": "5 menit",
      "note": "jarak waktu antara dua pembaruan data",
      "copy": "Peta ini memadukan laporan terbaru BMKG dengan arsip USGS. Anda bisa memutar urutan kejadian atau memilih satu provinsi.",
      "img": "media/0.webp",
      "alt": "Tampilan Dashboard Gempa Bumi Indonesia",
      "hash": "",
      "file": ""
     },
     {
      "label": "Luas pencarian relatif ke M 5",
      "value": "3,13×",
      "note": "luas area pencarian untuk gempa M7 dibandingkan dengan M5",
      "copy": "Radius pencarian sekitar 40 km untuk magnitudo 5 dan 71 km untuk magnitudo 7. Luas wilayah yang diperiksa pun menjadi lebih dari tiga kali lipat.",
      "img": "evidence/d3-id.svg",
      "alt": "Luas pencarian relatif ke M 5",
      "hash": "#detail-study",
      "file": "evidence/d3.csv"
     }
    ]
   },
   {
    "href": "disperkim.html",
    "img": "media/1.webp",
    "alt": "Beranda Sistem Dokumen Dinas dengan data contoh",
    "kat": "Tata kelola dinas, aplikasi web",
    "judul": "Pemantauan laporan Disperkim Kota Batu",
    "angka": "63",
    "ket": "laporan belum masuk dalam versi demo",
    "ringkas": "Staf Disperkim biasanya membuka folder Google Drive satu per satu untuk menghitung laporan. Saya membuat dashboard yang menunjukkan laporan mana saja yang belum masuk dari kelima bidang.",
    "tags": [
     "Aplikasi web",
     "Google Drive API"
    ],
    "f": [
     "web",
     "dashboard"
    ],
    "frames": [
     {
      "label": "Tampilan dashboard",
      "value": "63",
      "note": "laporan belum masuk dalam versi demo",
      "copy": "Dalam demo, Cipta Karya masih perlu mengirim 22 laporan dan Bina Konstruksi 17. Dua bidang ini menyumbang 39 dari 63 laporan yang belum masuk.",
      "img": "media/1.webp",
      "alt": "Beranda Sistem Dokumen Dinas dengan data contoh",
      "hash": "",
      "file": ""
     },
     {
      "label": "Kekurangan per jenis · demo",
      "value": "33 / 63",
      "note": "dari berkas yang belum masuk berupa perjanjian kinerja",
      "copy": "Lebih dari separuh berkas yang belum masuk adalah perjanjian kinerja. Cipta Karya masih kurang 13 berkas dan Perumahan sembilan.",
      "img": "evidence/d2-id.svg",
      "alt": "Kekurangan per jenis · demo",
      "hash": "#detail-study",
      "file": "evidence/d2.csv"
     }
    ]
   },
   {
    "href": "projects/pengadaan-indonesia/",
    "img": "evidence/d6-id.svg",
    "alt": "Mendekati HPS · 2021–23",
    "kat": "Pengadaan pemerintah · Indonesia",
    "judul": "Harga pemenang tender pemerintah",
    "angka": "6,29 pp",
    "ket": "dari konstruksi dengan bobot 2021",
    "ringkas": "Pada 2023, tiga dari sepuluh kontrak bernilai setidaknya 99% dari harga perkiraan sendiri (HPS). Dua tahun sebelumnya, angkanya sekitar dua dari sepuluh.",
    "tags": [
     "SQL",
     "DuckDB",
     "Python",
     "Regresi logistik"
    ],
    "f": [
     "dashboard"
    ],
    "frames": [
     {
      "label": "Mendekati HPS · 2021–23",
      "value": "6,29 pp",
      "note": "dari konstruksi dengan bobot 2021",
      "copy": "Kenaikan paling tajam terjadi pada pengadaan barang. Namun, konstruksi paling memengaruhi angka keseluruhan karena mencakup 62,3% tender pada 2021.",
      "img": "evidence/d6-id.svg",
      "alt": "Mendekati HPS · 2021–23",
      "hash": "#detail-study",
      "file": "evidence/d6.csv"
     },
     {
      "label": "Kontrak mendekati HPS",
      "value": "30,3%",
      "note": "tender 2023 dimenangkan pada ≥ 99% HPS",
      "copy": "Saya menggunakan proporsi tender barang, jasa, dan konstruksi tahun 2021 untuk menghitung ulang angka 2023. Hasilnya naik menjadi 33,1%.",
      "img": "evidence/6-id.svg",
      "alt": "Kontrak mendekati HPS",
      "hash": "",
      "file": "evidence/6.csv"
     }
    ]
   },
   {
    "href": "sinyal-4g.html",
    "img": "evidence/d5-id.svg",
    "alt": "Celah 4G · peringkat provinsi",
    "kat": "Infrastruktur digital, GEMASTIK XVIII",
    "judul": "Wilayah mana yang belum terjangkau 4G?",
    "angka": "18 → 3",
    "ket": "peringkat Nusa Tenggara Timur",
    "ringkas": "Nusa Tenggara Timur menempati urutan ke-18 berdasarkan luas wilayah yang belum terjangkau 4G. Jika hanya permukiman yang dihitung, posisinya naik ke urutan ketiga.",
    "tags": [
     "Analisis wilayah",
     "scikit-learn",
     "pandas"
    ],
    "f": [
     "wilayah",
     "ml"
    ],
    "frames": [
     {
      "label": "Celah 4G · peringkat provinsi",
      "value": "18 → 3",
      "note": "peringkat Nusa Tenggara Timur",
      "copy": "Sekitar 30 km² permukiman di Nusa Tenggara Timur belum terjangkau 4G. Dalam data ini, hanya Papua dan Sumatera Selatan yang memiliki angka lebih besar.",
      "img": "evidence/d5-id.svg",
      "alt": "Celah 4G · peringkat provinsi",
      "hash": "#detail-study",
      "file": "evidence/d5.csv"
     },
     {
      "label": "Kesenjangan terbesar per provinsi",
      "value": "45%",
      "note": "luas wilayah desa yang belum terjangkau 4G",
      "copy": "Rata-rata cakupan 4G per desa mencapai 90,7%. Angka ini turun saat dihitung berdasarkan luas karena sejumlah desa yang sangat luas memiliki cakupan rendah.",
      "img": "evidence/5-id.svg",
      "alt": "Kesenjangan terbesar per provinsi",
      "hash": "",
      "file": "evidence/5.csv"
     }
    ]
   },
   {
    "href": "bsps.html",
    "img": "evidence/1-id.svg",
    "alt": "Sentimen dalam 9.480 komentar",
    "kat": "Opini publik, analisis teks",
    "judul": "Sentimen dalam komentar YouTube tentang BSPS",
    "angka": "9.480",
    "ket": "komentar dari 284 video",
    "ringkas": "Dari 9.480 komentar tentang Bantuan Stimulan Perumahan Swadaya (BSPS), 31,4% bernada negatif. Jika setiap tanda suka menambah bobot komentar, persentasenya naik menjadi 46,6%.",
    "tags": [
     "Analisis teks",
     "NLP",
     "Python"
    ],
    "f": [
     "teks",
     "ml"
    ],
    "frames": [
     {
      "label": "Sentimen dalam 9.480 komentar",
      "value": "9.480",
      "note": "komentar dari 284 video",
      "copy": "Dari 9.480 komentar, 31,4% berlabel negatif. Ketika jumlah suka ikut dihitung, porsinya naik menjadi 46,6%.",
      "img": "evidence/1-id.svg",
      "alt": "Sentimen dalam 9.480 komentar",
      "hash": "",
      "file": "evidence/1.csv"
     },
     {
      "label": "Komposisi sentimen per tahun",
      "value": "51,5%",
      "note": "berlabel negatif pada 2024",
      "copy": "Pada 2024, 550 dari 1.068 komentar berlabel negatif. Pada 2025, jumlahnya naik menjadi 914 dari 2.066 komentar, tetapi porsinya turun menjadi 44,2%.",
      "img": "evidence/d1-id.svg",
      "alt": "Komposisi sentimen per tahun",
      "hash": "#detail-study",
      "file": "evidence/d1.csv"
     }
    ]
   },
   {
    "href": "kurs.html",
    "img": "evidence/d4-id.svg",
    "alt": "Kemenangan pada 20 hari kerja",
    "kat": "Ekonomi, deret waktu",
    "judul": "Prediksi kurs rupiah",
    "angka": "475 / 750",
    "ket": "tanggal saat model drift lebih akurat dari kurs terakhir",
    "ringkas": "Apakah model peramalan bisa memperkirakan kurs rupiah terhadap dolar AS dengan lebih akurat daripada kurs terakhir yang tersedia? Saya menguji empat model pada 750 tanggal yang sama.",
    "tags": [
     "Peramalan",
     "statsmodels",
     "scikit-learn"
    ],
    "f": [
     "ramal",
     "ml"
    ],
    "frames": [
     {
      "label": "Kemenangan pada 20 hari kerja",
      "value": "475 / 750",
      "note": "tanggal ketika model dengan drift lebih akurat daripada acuan",
      "copy": "Untuk prediksi 20 hari bursa ke depan, model dengan drift lebih akurat daripada acuan pada 475 tanggal. ARIMA unggul pada 460 tanggal, tetapi RMSE-nya sedikit lebih rendah karena ukuran ini lebih peka terhadap galat yang besar.",
      "img": "evidence/d4-id.svg",
      "alt": "Kemenangan pada 20 hari kerja",
      "hash": "#detail-study",
      "file": "evidence/d4.csv"
     },
     {
      "label": "Ketidakpastian terhadap random walk",
      "value": "750",
      "note": "tanggal uji dengan bootstrap blok",
      "copy": "Pada horizon 20 hari bursa, galat ARIMA 2,32% lebih rendah dari acuan. Rentang 95% dari −6,14% hingga +1,39% masih mencakup nol, jadi keunggulannya belum pasti.",
      "img": "evidence/4-id.svg",
      "alt": "Ketidakpastian terhadap random walk",
      "hash": "",
      "file": "evidence/4.csv"
     }
    ]
   },
   {
    "href": "skripsi.html",
    "img": "evidence/d0-id.svg",
    "alt": "Hari per fase",
    "kat": "Skripsi, kebijakan publik",
    "judul": "MBG dan harga pangan di Jawa Timur",
    "angka": "133",
    "ket": "hari dalam perbandingan pekan utuh",
    "ringkas": "Di Jawa Timur, sekolah dan program Makan Bergizi Gratis kembali berjalan pada hari yang sama. Untuk skripsi, saya membandingkan harga pangan dengan masa libur sebelum ada MBG.",
    "tags": [
     "Statistika Bayesian",
     "PyMC",
     "Deret waktu",
     "Scraping"
    ],
    "f": [
     "ramal"
    ],
    "frames": [
     {
      "label": "Hari per fase",
      "value": "133",
      "note": "hari dalam perbandingan pekan utuh",
      "copy": "Setiap tahun, saya mengamati harga selama 139 hari. Untuk memeriksa apakah jumlah hari Senin hingga Minggu memengaruhi hasil, saya juga membandingkan periode yang hanya mencakup pekan penuh.",
      "img": "evidence/d0-id.svg",
      "alt": "Hari per fase",
      "hash": "#detail-study",
      "file": "evidence/d0.csv"
     },
     {
      "label": "Empat jendela pembanding",
      "value": "38",
      "note": "kabupaten/kota di Jawa Timur",
      "copy": "Saya membandingkan pergerakan harga lima bahan pangan selama libur sekolah 2026 dengan pola pada 2022, 2023, dan 2024.",
      "img": "evidence/0-id.svg",
      "alt": "Empat jendela pembanding",
      "hash": "",
      "file": "evidence/0.csv"
     }
    ]
   }
  ],
  "jobs": [
   {
    "org": "Bappelitbangda Kota Batu",
    "photos": [
     {
      "src": "media/7.jpg",
      "caption": "Di kantor Bappelitbangda"
     },
     {
      "src": "media/8.jpg",
      "caption": "Penyerahan laporan evaluasi di SDN Tulungrejo 02"
     }
    ],
    "peran": "Magang di bidang pengelolaan data",
    "periode": "Juni 2026",
    "poin": [
     "Saya mengelola data Kota Batu untuk portal Satu Data.",
     "Bersama Bappelitbangda dan Diskominfo, saya ikut mengevaluasi program perangkat daerah."
    ]
   },
   {
    "org": "Disperkim Kota Batu",
    "photos": [
     {
      "src": "media/9.jpg",
      "caption": "Kunjungan ke IPAL komunal di Kota Batu"
     },
     {
      "src": "media/10.jpg",
      "caption": "Pemeriksaan data bersama kepala bidang"
     }
    ],
    "peran": "Magang sebagai operator Satu Data",
    "periode": "Februari sampai Mei 2026",
    "poin": [
     "Saya menyiapkan data Disperkim untuk portal Satu Data.",
     "Saya membandingkan kinerja 71 instalasi pengolahan air limbah komunal menggunakan data 2010–2025, regresi linear berganda, random forest, dan K-means.",
     "Saya membuat dashboard dengan Node.js dan Google Drive API agar staf di lima bidang bisa memantau 210 laporan wajib tanpa membuka setiap folder satu per satu."
    ]
   },
   {
    "org": "BPS Kota Malang",
    "photos": [
     {
      "src": "media/11.jpg",
      "caption": "Wawancara dengan pelaku UMKM di Tlogomas"
     },
     {
      "src": "media/12.jpg",
      "caption": "Pemaparan hasil survei di Kelurahan Tlogomas"
     }
    ],
    "peran": "Magang sebagai petugas pendataan lapangan",
    "periode": "Juni sampai Juli 2025",
    "poin": [
     "Saya mengumpulkan lebih dari 300 catatan usaha mikro, kecil, dan menengah (UMKM) melalui survei lapangan di Tlogomas.",
     "Saya membuat dashboard Power BI untuk menampilkan hasil survei di situs Kelurahan Tlogomas agar bisa diakses staf kelurahan dan warga."
    ]
   }
  ]
 },
 "en": {
  "projects": [
   {
    "href": "gempa.html",
    "img": "media/0.webp",
    "alt": "Screenshot of the Indonesian earthquake dashboard",
    "kat": "Earthquakes · Live data",
    "judul": "Earthquakes in Indonesia",
    "angka": "5 min",
    "ket": "between updates",
    "ringkas": "I combined BMKG and USGS reports on one map. Select an earthquake to see its depth and replay nearby events over the following days.",
    "tags": [
     "Dashboard",
     "Python",
     "Streamlit",
     "Leaflet"
    ],
    "f": [
     "dashboard"
    ],
    "frames": [
     {
      "label": "Dashboard preview",
      "value": "5 min",
      "note": "between updates",
      "copy": "The map brings together recent BMKG reports and the USGS archive. You can replay events in order or narrow the map to one province.",
      "img": "media/0.webp",
      "alt": "Screenshot of the Indonesian earthquake dashboard",
      "hash": "",
      "file": ""
     },
     {
      "label": "Search area relative to M 5",
      "value": "3.13×",
      "note": "as much area is searched for an M7 earthquake as for an M5",
      "copy": "At magnitude 5 the search radius is about 40 km. At magnitude 7 it reaches 71 km. That more than triples the area the dashboard checks for nearby events.",
      "img": "evidence/d3-en.svg",
      "alt": "Search area relative to M 5",
      "hash": "#detail-study",
      "file": "evidence/d3.csv"
     }
    ]
   },
   {
    "href": "disperkim.html",
    "img": "media/1.webp",
    "alt": "Document tracker homepage with sample records",
    "kat": "Local government · Web application",
    "judul": "Disperkim Kota Batu report tracker",
    "angka": "63",
    "ket": "reports still due in the demo",
    "ringkas": "Staff used to count reports in separate Google Drive folders. I built a dashboard that shows which reports each of the five divisions still needs to submit.",
    "tags": [
     "Web apps",
     "Google Drive API"
    ],
    "f": [
     "web",
     "dashboard"
    ],
    "frames": [
     {
      "label": "Dashboard preview",
      "value": "63",
      "note": "reports outstanding in the demo",
      "copy": "In the demo, Cipta Karya still owes 22 reports and Bina Konstruksi owes 17. Together they account for 39 of the 63 outstanding reports.",
      "img": "media/1.webp",
      "alt": "Document tracker homepage with sample records",
      "hash": "",
      "file": ""
     },
     {
      "label": "Backlog by type · demo",
      "value": "33 / 63",
      "note": "of the missing files are performance agreements",
      "copy": "More than half the missing documents are performance agreements. Cipta Karya has 13 left to submit and Perumahan has nine.",
      "img": "evidence/d2-en.svg",
      "alt": "Backlog by type · demo",
      "hash": "#detail-study",
      "file": "evidence/d2.csv"
     }
    ]
   },
   {
    "href": "projects/pengadaan-indonesia/",
    "img": "evidence/d6-en.svg",
    "alt": "Near the estimate · 2021–23",
    "kat": "Public procurement · Indonesia",
    "judul": "Winning bids in public tenders",
    "angka": "6.29 pp",
    "ket": "from construction at 2021 weights",
    "ringkas": "In 2023, three in ten contracts were worth at least 99% of the agency’s estimate. Two years earlier it was closer to two in ten.",
    "tags": [
     "SQL",
     "DuckDB",
     "Python",
     "Logistic regression"
    ],
    "f": [
     "dashboard"
    ],
    "frames": [
     {
      "label": "Near the estimate · 2021–23",
      "value": "6.29 pp",
      "note": "from construction at 2021 weights",
      "copy": "Goods saw the steepest rise. Construction had a bigger effect on the overall figure because it accounted for 62.3% of tenders in 2021.",
      "img": "evidence/d6-en.svg",
      "alt": "Near the estimate · 2021–23",
      "hash": "#detail-study",
      "file": "evidence/d6.csv"
     },
     {
      "label": "Contracts near the ceiling",
      "value": "30.3%",
      "note": "of 2023 tenders were won at ≥ 99% of the ceiling",
      "copy": "I held the mix of goods, services and construction at its 2021 proportions. With those weights, the 2023 share rises to 33.1%.",
      "img": "evidence/6-en.svg",
      "alt": "Contracts near the ceiling",
      "hash": "",
      "file": "evidence/6.csv"
     }
    ]
   },
   {
    "href": "sinyal-4g.html",
    "img": "evidence/d5-en.svg",
    "alt": "4G gaps · provincial ranks",
    "kat": "Digital infrastructure · GEMASTIK XVIII",
    "judul": "Where does 4G fall short?",
    "angka": "18 → 3",
    "ket": "Nusa Tenggara Timur’s rank",
    "ringkas": "Nusa Tenggara Timur ranks 18th by land area without 4G coverage. It moves up to third when the comparison is limited to residential areas.",
    "tags": [
     "Spatial analysis",
     "scikit-learn",
     "pandas"
    ],
    "f": [
     "wilayah",
     "ml"
    ],
    "frames": [
     {
      "label": "4G gaps · provincial ranks",
      "value": "18 → 3",
      "note": "Nusa Tenggara Timur’s rank",
      "copy": "About 30 km² of settlements in Nusa Tenggara Timur lacked 4G. Only Papua and Sumatera Selatan had larger gaps in the dataset.",
      "img": "evidence/d5-en.svg",
      "alt": "4G gaps · provincial ranks",
      "hash": "#detail-study",
      "file": "evidence/d5.csv"
     },
     {
      "label": "Largest gaps by province",
      "value": "45%",
      "note": "of village land area without 4G",
      "copy": "The average village had 90.7% coverage. Large villages with weak coverage explain why the total share of land reached was much lower.",
      "img": "evidence/5-en.svg",
      "alt": "Largest gaps by province",
      "hash": "",
      "file": "evidence/5.csv"
     }
    ]
   },
   {
    "href": "bsps.html",
    "img": "evidence/1-en.svg",
    "alt": "Sentiment in 9,480 comments",
    "kat": "Public opinion · Text analysis",
    "judul": "YouTube comments on Indonesia’s BSPS housing program",
    "angka": "9,480",
    "ket": "comments across 284 videos",
    "ringkas": "Of 9,480 comments about BSPS, 31.4% were classified as negative. When I gave each comment an extra point for every like, the negative share rose to 46.6%.",
    "tags": [
     "Text analysis",
     "NLP",
     "Python"
    ],
    "f": [
     "teks",
     "ml"
    ],
    "frames": [
     {
      "label": "Sentiment in 9,480 comments",
      "value": "9,480",
      "note": "comments across 284 videos",
      "copy": "The model labeled 31.4% of 9,480 comments as negative. When I weighted each comment by one plus its likes, that share rose to 46.6%.",
      "img": "evidence/1-en.svg",
      "alt": "Sentiment in 9,480 comments",
      "hash": "",
      "file": "evidence/1.csv"
     },
     {
      "label": "Sentiment by year",
      "value": "51.5%",
      "note": "negative in 2024",
      "copy": "In 2024, the model marked 550 of 1,068 comments as negative. In 2025, the count rose to 914 out of 2,066, while the share fell to 44.2%.",
      "img": "evidence/d1-en.svg",
      "alt": "Sentiment by year",
      "hash": "#detail-study",
      "file": "evidence/d1.csv"
     }
    ]
   },
   {
    "href": "kurs.html",
    "img": "evidence/d4-en.svg",
    "alt": "Wins at 20 trading days",
    "kat": "Economics · Time series",
    "judul": "Forecasting the rupiah",
    "angka": "475 / 750",
    "ket": "dates when drift beat the latest rate",
    "ringkas": "Can a forecasting model predict the rupiah’s value against the US dollar more accurately than the latest exchange rate? I tested four models on the same 750 dates.",
    "tags": [
     "Forecasting",
     "statsmodels",
     "scikit-learn"
    ],
    "f": [
     "ramal",
     "ml"
    ],
    "frames": [
     {
      "label": "Wins at 20 trading days",
      "value": "475 / 750",
      "note": "dates when the model with drift beat the benchmark",
      "copy": "At 20 trading days, the model with drift beat the benchmark on 475 dates and ARIMA on 460. ARIMA had a slightly lower RMSE, a metric that gives larger errors more weight.",
      "img": "evidence/d4-en.svg",
      "alt": "Wins at 20 trading days",
      "hash": "#detail-study",
      "file": "evidence/d4.csv"
     },
     {
      "label": "Uncertainty versus random walk",
      "value": "750",
      "note": "forecast origins in a block bootstrap",
      "copy": "ARIMA’s error was 2.32% lower than the benchmark over 20 trading days. The 95% interval ran from −6.14% to +1.39%, so the advantage remains uncertain.",
      "img": "evidence/4-en.svg",
      "alt": "Uncertainty versus random walk",
      "hash": "",
      "file": "evidence/4.csv"
     }
    ]
   },
   {
    "href": "skripsi.html",
    "img": "evidence/d0-en.svg",
    "alt": "Days per phase",
    "kat": "Undergraduate thesis · Public policy",
    "judul": "MBG and food prices in East Java",
    "angka": "133",
    "ket": "days in the full-week comparison",
    "ringkas": "In East Java, classes and school meals resumed on the same day. For my thesis, I’m comparing prices with earlier school breaks to see what usually changes when students return.",
    "tags": [
     "Bayesian statistics",
     "PyMC",
     "Time series",
     "Web scraping"
    ],
    "f": [
     "ramal"
    ],
    "frames": [
     {
      "label": "Days per phase",
      "value": "133",
      "note": "days in the full-week comparison",
      "copy": "I track prices for 139 days each year. I also compare full weeks so that each day of the week appears equally often within a period.",
      "img": "evidence/d0-en.svg",
      "alt": "Days per phase",
      "hash": "#detail-study",
      "file": "evidence/d0.csv"
     },
     {
      "label": "Four comparable windows",
      "value": "38",
      "note": "cities and regencies in East Java",
      "copy": "I compare price changes for five food staples around the 2026 school break with those in 2022, 2023 and 2024.",
      "img": "evidence/0-en.svg",
      "alt": "Four comparable windows",
      "hash": "",
      "file": "evidence/0.csv"
     }
    ]
   }
  ],
  "jobs": [
   {
    "org": "Bappelitbangda Kota Batu",
    "photos": [
     {
      "src": "media/7.jpg",
      "caption": "At the Bappelitbangda office"
     },
     {
      "src": "media/8.jpg",
      "caption": "Handing over the evaluation report at SDN Tulungrejo 02"
     }
    ],
    "peran": "Data Management Intern",
    "periode": "June 2026",
    "poin": [
     "Managed datasets for Batu’s Satu Data portal.",
     "Worked with Bappelitbangda and Diskominfo to review programs run by city agencies."
    ]
   },
   {
    "org": "Disperkim Kota Batu",
    "photos": [
     {
      "src": "media/9.jpg",
      "caption": "Visiting a community wastewater treatment plant in Batu"
     },
     {
      "src": "media/10.jpg",
      "caption": "Checking the data with division heads"
     }
    ],
    "peran": "Satu Data Intern",
    "periode": "February–May 2026",
    "poin": [
     "Prepared Disperkim’s datasets for the Satu Data portal.",
     "Compared 71 community wastewater treatment plants using 2010–2025 records, multiple linear regression, random forests and K-means clustering.",
     "Built a dashboard using Node.js and the Google Drive API so five divisions could track 210 required reports without checking folders one by one."
    ]
   },
   {
    "org": "BPS Kota Malang",
    "photos": [
     {
      "src": "media/11.jpg",
      "caption": "Interviewing business owners in Tlogomas"
     },
     {
      "src": "media/12.jpg",
      "caption": "Presenting the survey results in Tlogomas"
     }
    ],
    "peran": "Field Data Collection Intern",
    "periode": "June–July 2025",
    "poin": [
     "Collected more than 300 survey records from small business owners in Tlogomas.",
     "Published the survey results in a Power BI dashboard on the Kelurahan Tlogomas website for residents and local officials."
    ]
   }
  ]
 }
};
