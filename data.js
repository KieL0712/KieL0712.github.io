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
    "ket": "sekali data diperbarui",
    "ringkas": "Saya menggabungkan data BMKG dan USGS dalam satu peta. Pilih satu gempa untuk melihat kedalamannya dan gempa lain yang terjadi di sekitarnya beberapa hari kemudian.",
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
      "label": "Tampilan dasbor",
      "value": "5 menit",
      "note": "sekali data diperbarui",
      "copy": "Peta ini memadukan laporan terbaru BMKG dengan arsip USGS. Anda bisa memutar urutan kejadian atau memilih satu provinsi.",
      "img": "media/0.webp",
      "alt": "Tampilan Dashboard Gempa Bumi Indonesia",
      "hash": "",
      "file": ""
     },
     {
      "label": "Luas pencarian relatif ke M 5",
      "value": "3,13×",
      "note": "luas pencarian M 7 dibandingkan M 5",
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
    "judul": "Laporan Disperkim Kota Batu",
    "angka": "63",
    "ket": "laporan belum masuk di demo",
    "ringkas": "Sebelumnya, staf harus menghitung berkas di tiap folder Google Drive. Saya membuat dasbor agar mereka bisa langsung melihat laporan yang belum masuk dari lima bidang.",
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
      "label": "Tampilan dasbor",
      "value": "63",
      "note": "laporan belum masuk di demo",
      "copy": "Dalam demo, Cipta Karya masih perlu mengirim 22 laporan dan Bina Konstruksi 17. Dua bidang ini menyumbang 39 dari 63 laporan yang belum masuk.",
      "img": "media/1.webp",
      "alt": "Beranda Sistem Dokumen Dinas dengan data contoh",
      "hash": "",
      "file": ""
     },
     {
      "label": "Kekurangan per jenis · demo",
      "value": "33 / 63",
      "note": "dokumen yang kurang di demo berupa perjanjian kinerja",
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
    "ringkas": "Nusa Tenggara Timur berada di urutan ke-18 berdasarkan luas wilayah tanpa 4G. Jika hanya permukiman yang dihitung, posisinya naik ke urutan ketiga.",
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
    "img": "evidence/d1-id.svg",
    "alt": "Asal setiap label",
    "kat": "Opini publik, analisis teks",
    "judul": "Tanggapan warga tentang BSPS",
    "angka": "255 / 363",
    "ket": "komentar netral yang semula berlabel positif atau negatif",
    "ringkas": "Keluhan soal mahalnya cicilan rumah terdengar negatif, tapi belum tentu ditujukan ke program bedah rumah. Saya menelusuri perbedaan itu dalam 510 komentar.",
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
      "label": "Asal setiap label",
      "value": "255 / 363",
      "note": "komentar netral yang semula berlabel positif atau negatif",
      "copy": "Dari 363 komentar tanpa sikap yang jelas terhadap BSPS, klasifikasi awal memberi label positif pada 125 komentar dan negatif pada 130 komentar. Banyak yang membahas hal lain.",
      "img": "evidence/d1-id.svg",
      "alt": "Asal setiap label",
      "hash": "#detail-study",
      "file": "evidence/d1.csv"
     },
     {
      "label": "Dari teks ke sikap terhadap BSPS",
      "value": "510",
      "note": "komentar dalam dua lapis",
      "copy": "Kedua metode memberi label yang sama pada 228 komentar. Perbedaan terbesar muncul pada komentar yang nadanya jelas, tetapi sikapnya terhadap bantuan belum tentu jelas.",
      "img": "evidence/1-id.svg",
      "alt": "Dari teks ke sikap terhadap BSPS",
      "hash": "",
      "file": "evidence/1.csv"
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
    "ringkas": "Seberapa akurat kurs hari ini untuk memperkirakan harga dolar bulan depan? Saya membandingkannya dengan empat model pada 750 tanggal prediksi.",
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
      "note": "tanggal saat model drift lebih akurat dari kurs terakhir",
      "copy": "Untuk prediksi 20 hari bursa, model dengan drift lebih dekat ke kurs aktual pada 475 tanggal dan ARIMA pada 460 tanggal. RMSE ARIMA sedikit lebih rendah karena ukuran ini memberi bobot lebih besar pada kesalahan besar.",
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
      "copy": "Setiap tahun pengamatan mencakup 139 hari. Saya juga membandingkan pekan utuh agar setiap hari dalam seminggu muncul sama seringnya di tiap fase.",
      "img": "evidence/d0-id.svg",
      "alt": "Hari per fase",
      "hash": "#detail-study",
      "file": "evidence/d0.csv"
     },
     {
      "label": "Empat jendela pembanding",
      "value": "38",
      "note": "kabupaten/kota di Jawa Timur",
      "copy": "Saya mengikuti harga lima bahan pangan di Jawa Timur. Kalender sekolah 2022, 2023, dan 2024 menjadi pembanding untuk masa libur 2026.",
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
    "peran": "Pengelola Data, magang",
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
    "peran": "Operator Satu Data, magang",
    "periode": "Februari sampai Mei 2026",
    "poin": [
     "Saya menyiapkan data Disperkim untuk portal Satu Data.",
     "Saya membandingkan kinerja 71 IPAL komunal dengan regresi, Random Forest, dan pengelompokan K-means.",
     "Saya membuat dasbor untuk memantau laporan yang belum masuk dari tiap bidang."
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
    "peran": "Petugas Pendataan Lapangan, magang",
    "periode": "Juni sampai Juli 2025",
    "poin": [
     "Saya mengumpulkan lebih dari 300 data UMKM lewat survei lapangan di Tlogomas.",
     "Saya membuat dasbor hasil survei dan memasangnya di situs kelurahan agar bisa diakses perangkat kelurahan dan warga."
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
    "ringkas": "I put BMKG and USGS reports on one map. Pick an earthquake to see its depth and what happened nearby in the days that followed.",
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
      "note": "the search area at M 7 compared with M 5",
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
    "judul": "Disperkim report tracker",
    "angka": "63",
    "ket": "reports still due in the demo",
    "ringkas": "Staff used to count files in separate Google Drive folders. I built a dashboard that shows which reports each of the five divisions still needs to submit.",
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
      "note": "reports still due in the demo",
      "copy": "In the demo, Cipta Karya still owes 22 reports and Bina Konstruksi owes 17. Together they account for 39 of the 63 outstanding reports.",
      "img": "media/1.webp",
      "alt": "Document tracker homepage with sample records",
      "hash": "",
      "file": ""
     },
     {
      "label": "Backlog by type · demo",
      "value": "33 / 63",
      "note": "outstanding files are performance agreements in the demo",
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
    "ket": "East Nusa Tenggara’s rank",
    "ringkas": "East Nusa Tenggara ranks 18th by land area without 4G. Count only the places where people live and it moves up to third.",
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
      "note": "East Nusa Tenggara’s rank",
      "copy": "About 30 km² of settlements in East Nusa Tenggara lacked 4G. Only Papua and South Sumatra had larger gaps in the dataset.",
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
    "img": "evidence/d1-en.svg",
    "alt": "Origin of each label",
    "kat": "Public opinion · Text analysis",
    "judul": "What people say about BSPS",
    "angka": "255 / 363",
    "ket": "neutral comments first classified as positive or negative",
    "ringkas": "A comment about expensive mortgage payments can sound negative even when it says nothing about the housing grant. I looked at how often that distinction mattered.",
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
      "label": "Origin of each label",
      "value": "255 / 363",
      "note": "neutral comments first classified as positive or negative",
      "copy": "Of the 363 comments with no clear opinion on BSPS, the first classifier marked 125 as positive and 130 as negative. Many were about something else entirely.",
      "img": "evidence/d1-en.svg",
      "alt": "Origin of each label",
      "hash": "#detail-study",
      "file": "evidence/d1.csv"
     },
     {
      "label": "From text to programme stance",
      "value": "510",
      "note": "comments in both layers",
      "copy": "The two methods agreed on 228 comments. The biggest difference came from comments with a clear emotional tone but no clear opinion on the grant.",
      "img": "evidence/1-en.svg",
      "alt": "From text to programme stance",
      "hash": "",
      "file": "evidence/1.csv"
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
    "ringkas": "Would a model give a better estimate of next month’s dollar price than today’s exchange rate? I tested four models across 750 forecast dates.",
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
      "note": "dates when drift beat the latest rate",
      "copy": "At 20 trading days, adding drift gave a closer estimate on 475 dates. ARIMA did so on 460, but had a slightly lower overall error when large misses counted more.",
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
      "copy": "The original study covers 139 days per year. I also compared complete weeks so that every weekday appears equally often within each phase.",
      "img": "evidence/d0-en.svg",
      "alt": "Days per phase",
      "hash": "#detail-study",
      "file": "evidence/d0.csv"
     },
     {
      "label": "Four comparable windows",
      "value": "38",
      "note": "cities and regencies in East Java",
      "copy": "I track five foods across East Java. School calendars for 2022, 2023 and 2024 give me a point of comparison for the 2026 break.",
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
     "Compared the performance of 71 community wastewater treatment plants using regression, random forests and K-means clustering.",
     "Built a tracker that shows staff which reports each division has yet to submit."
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
     "Built a dashboard for local officials and residents and published it on the village website."
    ]
   }
  ]
 }
};
