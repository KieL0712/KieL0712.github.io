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
    "ket": "interval pembaruan peta",
    "ringkas": "Saya menggabungkan laporan BMKG dan katalog USGS di satu peta. Pilih satu gempa, lalu putar ulang beberapa hari berikutnya untuk melihat kejadian lain di sekitarnya.",
    "tags": [
     "Dashboard",
     "JavaScript",
     "Leaflet",
     "Python"
    ],
    "f": [
     "dashboard"
    ],
    "frames": [
     {
      "label": "Peta gempa",
      "value": "5 menit",
      "note": "interval pembaruan peta",
      "copy": "Pilih provinsi untuk melihat gempa di wilayah itu, lalu putar ulang kejadiannya. Peta ini memuat laporan terbaru BMKG dan arsip USGS.",
      "img": "media/0.webp",
      "alt": "Tampilan Dashboard Gempa Bumi Indonesia",
      "hash": "",
      "file": ""
     },
     {
      "label": "Luas pencarian dibandingkan dengan gempa M5",
      "value": "3,13×",
      "note": "luas pencarian untuk M7 dibandingkan dengan M5",
      "copy": "Dari magnitudo 5 ke 7, radius pencarian bertambah dari sekitar 40 km menjadi 71 km. Luas yang perlu diperiksa pun menjadi lebih dari tiga kali lipat.",
      "img": "evidence/d3-id.svg",
      "alt": "Luas pencarian dibandingkan dengan gempa M5",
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
    "judul": "Pelacak laporan Disperkim Kota Batu",
    "angka": "63",
    "ket": "laporan belum masuk dalam versi demo",
    "ringkas": "Saat magang di Disperkim, saya melihat staf harus membuka folder Google Drive satu per satu untuk menghitung laporan. Saya membuat dashboard agar mereka bisa langsung mengecek apa yang masih kurang di tiap bidang.",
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
      "label": "Contoh arsip",
      "value": "63",
      "note": "laporan belum masuk dalam versi demo",
      "copy": "Dalam demo ini, Cipta Karya masih perlu menyerahkan 22 laporan dan Bina Konstruksi 17. Jika digabung, keduanya mencakup 39 dari 63 laporan yang belum masuk.",
      "img": "media/1.webp",
      "alt": "Beranda Sistem Dokumen Dinas dengan data contoh",
      "hash": "",
      "file": ""
     },
     {
      "label": "Berkas yang belum masuk menurut jenisnya",
      "value": "33 / 63",
      "note": "berkas yang belum masuk berupa perjanjian kinerja",
      "copy": "Perjanjian kinerja mencakup lebih dari separuh berkas yang belum masuk. Cipta Karya masih perlu menyerahkan 13 berkas jenis ini dan Perumahan 9.",
      "img": "evidence/d2-id.svg",
      "alt": "Berkas yang belum masuk menurut jenisnya",
      "hash": "#detail-study",
      "file": "evidence/d2.csv"
     }
    ]
   },
   {
    "href": "projects/pengadaan-indonesia/",
    "img": "evidence/d6-id.svg",
    "alt": "Kontribusi tiap jenis pekerjaan",
    "kat": "Pengadaan pemerintah · Indonesia",
    "judul": "Nilai kontrak tender pemerintah",
    "angka": "6,29 pp",
    "ket": "kontribusi konstruksi jika komposisi tender mengikuti tahun 2021",
    "ringkas": "Pada 2021, 22,2% kontrak bernilai minimal 99% dari harga perkiraan sendiri (HPS). Pada 2023, angkanya 30,3%. Perubahan jenis pekerjaan tidak menjelaskan kenaikan itu. Dengan komposisi tahun 2021, angkanya malah 33,1%.",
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
      "label": "Kontribusi tiap jenis pekerjaan",
      "value": "6,29 pp",
      "note": "kontribusi konstruksi jika komposisi tender mengikuti tahun 2021",
      "copy": "Porsi kontrak yang mendekati HPS naik paling tajam pada pengadaan barang. Namun, konstruksi menyumbang kenaikan terbesar secara keseluruhan karena porsinya mencapai 62,3% dari semua tender pada 2021.",
      "img": "evidence/d6-id.svg",
      "alt": "Kontribusi tiap jenis pekerjaan",
      "hash": "#detail-study",
      "file": "evidence/d6.csv"
     },
     {
      "label": "Kontrak senilai minimal 99% HPS",
      "value": "30,3%",
      "note": "kontrak tahun 2023 bernilai minimal 99% HPS",
      "copy": "Bagaimana jika porsi barang, jasa, dan konstruksi tetap seperti tahun 2021? Dengan komposisi itu, persentase kontrak yang mendekati HPS pada 2023 menjadi 33,1%.",
      "img": "evidence/6-id.svg",
      "alt": "Kontrak senilai minimal 99% HPS",
      "hash": "",
      "file": "evidence/6.csv"
     }
    ]
   },
   {
    "href": "sinyal-4g.html",
    "img": "evidence/d5-id.svg",
    "alt": "Peringkat wilayah tanpa 4G",
    "kat": "Infrastruktur digital, GEMASTIK XVIII",
    "judul": "Permukiman mana yang belum terjangkau 4G?",
    "angka": "18 → 3",
    "ket": "peringkat NTT jika hanya permukiman yang dihitung",
    "ringkas": "Jika dihitung dari luas seluruh wilayah tanpa 4G, Nusa Tenggara Timur ada di urutan ke-18. Kalau hanya permukiman yang dihitung, NTT ada di urutan ketiga.",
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
      "label": "Peringkat wilayah tanpa 4G",
      "value": "18 → 3",
      "note": "peringkat NTT jika hanya permukiman yang dihitung",
      "copy": "Di NTT, sekitar 30 km² permukiman belum terjangkau 4G. Hanya Papua dan Sumatera Selatan yang memiliki permukiman tanpa 4G lebih luas.",
      "img": "evidence/d5-id.svg",
      "alt": "Peringkat wilayah tanpa 4G",
      "hash": "#detail-study",
      "file": "evidence/d5.csv"
     },
     {
      "label": "Luas wilayah tanpa 4G per provinsi",
      "value": "45%",
      "note": "luas wilayah desa yang belum terjangkau 4G",
      "copy": "Rata-rata cakupan 4G per desa mencapai 90,7%. Jika dihitung berdasarkan luas wilayah, angkanya turun menjadi 55,3% karena beberapa desa yang sangat luas punya cakupan rendah.",
      "img": "evidence/5-id.svg",
      "alt": "Luas wilayah tanpa 4G per provinsi",
      "hash": "",
      "file": "evidence/5.csv"
     }
    ]
   },
   {
    "href": "bsps.html",
    "img": "evidence/1-id.svg",
    "alt": "Nada komentar tentang BSPS",
    "kat": "Opini publik, analisis teks",
    "judul": "Komentar bernada negatif belum tentu mengkritik BSPS",
    "angka": "9.480",
    "ket": "komentar dari 284 video",
    "ringkas": "Model saya melabeli 31,4% dari 9.480 komentar YouTube tentang bantuan bedah rumah (BSPS) sebagai negatif. Dari 150 komentar negatif yang dibaca ulang dengan ChatGPT, 130 tidak menunjukkan sikap yang jelas terhadap program.",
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
      "label": "Nada komentar tentang BSPS",
      "value": "9.480",
      "note": "komentar dari 284 video",
      "copy": "Saya memberi bobot satu untuk tiap komentar, lalu menambahkan satu untuk setiap tanda suka. Dengan cara itu, porsi komentar negatif naik dari 31,4% menjadi 46,6%.",
      "img": "evidence/1-id.svg",
      "alt": "Nada komentar tentang BSPS",
      "hash": "",
      "file": "evidence/1.csv"
     },
     {
      "label": "Sentimen dari tahun ke tahun",
      "value": "51,5%",
      "note": "komentar pada 2024 berlabel negatif",
      "copy": "Pada 2024, ada 550 komentar negatif dari total 1.068. Setahun kemudian, jumlahnya bertambah menjadi 914 dari 2.066, sementara persentasenya turun menjadi 44,2%.",
      "img": "evidence/d1-id.svg",
      "alt": "Sentimen dari tahun ke tahun",
      "hash": "#detail-study",
      "file": "evidence/d1.csv"
     }
    ]
   },
   {
    "href": "kurs.html",
    "img": "evidence/d4-id.svg",
    "alt": "Prediksi untuk 20 hari bursa ke depan",
    "kat": "Ekonomi, deret waktu",
    "judul": "Prediksi kurs rupiah terhadap dolar AS",
    "angka": "475 / 750",
    "ket": "tanggal saat model dengan drift lebih akurat dari acuan",
    "ringkas": "Saya menguji empat model pada 750 tanggal, dengan kurs terakhir sebagai acuan. Tiga model tidak terbukti lebih akurat. Gradient boosting malah lebih buruk, dengan galat 28% lebih besar untuk prediksi 20 hari bursa ke depan.",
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
      "label": "Prediksi untuk 20 hari bursa ke depan",
      "value": "475 / 750",
      "note": "tanggal saat model dengan drift lebih akurat dari acuan",
      "copy": "Model dengan drift lebih dekat ke kurs aktual pada 475 tanggal, sedangkan ARIMA unggul pada 460 tanggal. Namun, RMSE ARIMA sedikit lebih rendah. Ini karena RMSE lebih peka terhadap prediksi yang meleset jauh.",
      "img": "evidence/d4-id.svg",
      "alt": "Prediksi untuk 20 hari bursa ke depan",
      "hash": "#detail-study",
      "file": "evidence/d4.csv"
     },
     {
      "label": "Seberapa pasti keunggulan ARIMA?",
      "value": "750",
      "note": "tanggal prediksi yang diuji",
      "copy": "Untuk 20 hari bursa ke depan, RMSE ARIMA pada skala log lebih rendah 2,32% dari acuan. Rentang 95% untuk selisihnya masih mencakup nol, dari −6,14% hingga +1,39%.",
      "img": "evidence/4-id.svg",
      "alt": "Seberapa pasti keunggulan ARIMA?",
      "hash": "",
      "file": "evidence/4.csv"
     }
    ]
   },
   {
    "href": "skripsi.html",
    "img": "evidence/d0-id.svg",
    "alt": "Berapa hari yang saya bandingkan?",
    "kat": "Skripsi, kebijakan publik",
    "judul": "MBG dan harga pangan di Jawa Timur",
    "angka": "133",
    "ket": "hari jika hanya pekan penuh yang dihitung",
    "ringkas": "Sekolah dan program Makan Bergizi Gratis kembali berjalan pada hari yang sama. Saya membandingkan perubahan harga pangan saat itu dengan pola awal tahun ajaran sebelum ada MBG.",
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
      "label": "Berapa hari yang saya bandingkan?",
      "value": "133",
      "note": "hari jika hanya pekan penuh yang dihitung",
      "copy": "Analisis utama mencakup 139 hari per tahun. Saya juga mencoba 133 hari agar Senin sampai Minggu muncul sama sering dalam tiap periode.",
      "img": "evidence/d0-id.svg",
      "alt": "Berapa hari yang saya bandingkan?",
      "hash": "#detail-study",
      "file": "evidence/d0.csv"
     },
     {
      "label": "Kalender empat tahun ajaran",
      "value": "38",
      "note": "kabupaten/kota di Jawa Timur",
      "copy": "Saya membandingkan harga lima bahan pangan di sekitar libur sekolah 2026 dengan pola harga pada 2022, 2023, dan 2024.",
      "img": "evidence/0-id.svg",
      "alt": "Kalender empat tahun ajaran",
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
    "peran": "Magang pengelolaan data",
    "periode": "Juni 2026",
    "poin": [
     "Saya mengelola data untuk portal Satu Data Kota Batu. Bersama tim Bappelitbangda dan Diskominfo, saya juga ikut mengevaluasi program perangkat daerah."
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
    "peran": "Operator Satu Data (magang)",
    "periode": "Februari–Mei 2026",
    "poin": [
     "Saya menyiapkan data Disperkim untuk portal Satu Data dan membandingkan kinerja 71 instalasi pengolahan air limbah komunal. Untuk menganalisis data 2010–2025, saya menggunakan regresi linear berganda, random forest, dan K-means.",
     "Di kantor, staf lima bidang perlu memantau 210 laporan wajib. Saya membuat dashboard dengan Node.js dan Google Drive API agar mereka bisa mengecek semua laporan dari satu tempat."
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
    "peran": "Petugas pendataan lapangan (magang)",
    "periode": "Juni–Juli 2025",
    "poin": [
     "Saat mendata UMKM di Tlogomas, saya mengumpulkan lebih dari 300 catatan usaha.",
     "Saya menyajikan hasil survei lewat dashboard Power BI di situs Kelurahan Tlogomas agar warga dan staf kelurahan bisa melihatnya."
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
    "judul": "Mapping earthquakes across Indonesia",
    "angka": "5 min",
    "ket": "between updates",
    "ringkas": "I put recent reports from Indonesia’s BMKG and the USGS earthquake catalog on one map. Pick an earthquake to check its depth and replay what happened nearby over the next few days.",
    "tags": [
     "Dashboard",
     "JavaScript",
     "Leaflet",
     "Python"
    ],
    "f": [
     "dashboard"
    ],
    "frames": [
     {
      "label": "Earthquake map",
      "value": "5 min",
      "note": "between updates",
      "copy": "Follow events in order across Indonesia or narrow the map to a single province. The timeline draws on BMKG reports and the USGS archive.",
      "img": "media/0.webp",
      "alt": "Screenshot of the Indonesian earthquake dashboard",
      "hash": "",
      "file": ""
     },
     {
      "label": "How the search area changes with magnitude",
      "value": "3.13×",
      "note": "the search area at magnitude 7 compared with magnitude 5",
      "copy": "The radius grows from about 40 km at magnitude 5 to 71 km at magnitude 7. That more than triples the area the map checks for nearby earthquakes.",
      "img": "evidence/d3-en.svg",
      "alt": "How the search area changes with magnitude",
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
    "judul": "A report tracker for Batu’s housing agency",
    "angka": "63",
    "ket": "reports still due in the demo",
    "ringkas": "Staff used to open Google Drive folders one at a time to count reports. During my internship, I built a dashboard that shows what each of the five divisions still needs to submit.",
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
      "label": "Sample records",
      "value": "63",
      "note": "reports outstanding in the demo",
      "copy": "Two divisions account for 39 of the 63 reports still due in the demo. Cipta Karya has 22 left to submit and Bina Konstruksi has 17.",
      "img": "media/1.webp",
      "alt": "Document tracker homepage with sample records",
      "hash": "",
      "file": ""
     },
     {
      "label": "Missing documents by type",
      "value": "33 / 63",
      "note": "missing documents are performance agreements",
      "copy": "More than half the missing files are performance agreements. Cipta Karya still needs to submit 13 and Perumahan needs to submit nine.",
      "img": "evidence/d2-en.svg",
      "alt": "Missing documents by type",
      "hash": "#detail-study",
      "file": "evidence/d2.csv"
     }
    ]
   },
   {
    "href": "projects/pengadaan-indonesia/",
    "img": "evidence/d6-en.svg",
    "alt": "How each category contributed",
    "kat": "Public procurement · Indonesia",
    "judul": "Winning bids in Indonesian public procurement",
    "angka": "6.29 pp",
    "ket": "from construction, using the 2021 mix of tenders",
    "ringkas": "In 2021, 22.2% of contracts were worth at least 99% of the agency’s estimate. By 2023 it was 30.3%. A shift in the type of work doesn’t explain the rise. With the 2021 mix, the share would have been 33.1%.",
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
      "label": "How each category contributed",
      "value": "6.29 pp",
      "note": "from construction, using the 2021 mix of tenders",
      "copy": "Goods saw the sharpest rise in the share of contracts near the estimate. Construction had more influence on the total because it accounted for 62.3% of all tenders in 2021.",
      "img": "evidence/d6-en.svg",
      "alt": "How each category contributed",
      "hash": "#detail-study",
      "file": "evidence/d6.csv"
     },
     {
      "label": "Contracts near the agency estimate",
      "value": "30.3%",
      "note": "of 2023 contracts were worth at least 99% of the estimate",
      "copy": "I recalculated the 2023 figure using the 2021 mix of goods, services and construction. The share went up to 33.1%.",
      "img": "evidence/6-en.svg",
      "alt": "Contracts near the agency estimate",
      "hash": "",
      "file": "evidence/6.csv"
     }
    ]
   },
   {
    "href": "sinyal-4g.html",
    "img": "evidence/d5-en.svg",
    "alt": "How the rankings change",
    "kat": "Digital infrastructure · GEMASTIK XVIII",
    "judul": "Where do people live without 4G coverage?",
    "angka": "18 → 3",
    "ket": "East Nusa Tenggara’s rank when counting only residential land",
    "ringkas": "East Nusa Tenggara ranks 18th for total land area without 4G. Limit the map to residential land and the province ranks third.",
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
      "label": "How the rankings change",
      "value": "18 → 3",
      "note": "East Nusa Tenggara’s rank when counting only residential land",
      "copy": "About 30 km² of residential land in East Nusa Tenggara lacked 4G service. Only Papua and South Sumatra had larger gaps in this dataset.",
      "img": "evidence/d5-en.svg",
      "alt": "How the rankings change",
      "hash": "#detail-study",
      "file": "evidence/d5.csv"
     },
     {
      "label": "Land without 4G by province",
      "value": "45%",
      "note": "of village land area without 4G",
      "copy": "The average village had 90.7% coverage. Several large villages had poor reception, so weighting by land area brings coverage down to 55.3%.",
      "img": "evidence/5-en.svg",
      "alt": "Land without 4G by province",
      "hash": "",
      "file": "evidence/5.csv"
     }
    ]
   },
   {
    "href": "bsps.html",
    "img": "evidence/1-en.svg",
    "alt": "How likes affect the results",
    "kat": "Public opinion · Text analysis",
    "judul": "Are negative comments really about the housing grants?",
    "angka": "9,480",
    "ket": "comments across 284 videos",
    "ringkas": "My model labeled 31.4% of 9,480 YouTube comments about Indonesia’s BSPS housing grants as negative. Of 150 negative comments that ChatGPT reread, 130 took no clear stance on the program.",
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
      "label": "How likes affect the results",
      "value": "9,480",
      "note": "comments across 284 videos",
      "copy": "With one vote per comment, 31.4% were negative. Adding one vote per like gave negative comments 46.6% of the total weight.",
      "img": "evidence/1-en.svg",
      "alt": "How likes affect the results",
      "hash": "",
      "file": "evidence/1.csv"
     },
     {
      "label": "Sentiment by year",
      "value": "51.5%",
      "note": "of comments in 2024 were negative",
      "copy": "Negative comments increased from 550 in 2024 to 914 in 2025. The total grew even faster, from 1,068 to 2,066, so the negative share fell to 44.2%.",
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
    "alt": "Accuracy 20 trading days ahead",
    "kat": "Economics · Time series",
    "judul": "Forecasting the rupiah against the US dollar",
    "angka": "475 / 750",
    "ket": "dates when the drift model beat the benchmark",
    "ringkas": "I tested four models on 750 dates, using the latest rate as the benchmark. Three showed no proven advantage. Gradient boosting did worse, with an error 28% higher at 20 trading days.",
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
      "label": "Accuracy 20 trading days ahead",
      "value": "475 / 750",
      "note": "dates when the drift model beat the benchmark",
      "copy": "The drift model beat the benchmark on 475 dates and ARIMA on 460. ARIMA still had a slightly lower root mean squared error, which puts more weight on large misses.",
      "img": "evidence/d4-en.svg",
      "alt": "Accuracy 20 trading days ahead",
      "hash": "#detail-study",
      "file": "evidence/d4.csv"
     },
     {
      "label": "How much better was ARIMA?",
      "value": "750",
      "note": "dates in the forecast comparison",
      "copy": "At 20 trading days, ARIMA’s log RMSE was 2.32% lower. The 95% interval for the difference ran from −6.14% to +1.39%, leaving room for either forecast to do better.",
      "img": "evidence/4-en.svg",
      "alt": "How much better was ARIMA?",
      "hash": "",
      "file": "evidence/4.csv"
     }
    ]
   },
   {
    "href": "skripsi.html",
    "img": "evidence/d0-en.svg",
    "alt": "Counting complete weeks",
    "kat": "Undergraduate thesis · Public policy",
    "judul": "School meals and food prices in East Java",
    "angka": "133",
    "ket": "days when I count only complete weeks",
    "ringkas": "Classes and free school meals resumed on the same day in East Java. For my thesis, I’m looking at how food prices usually change when school starts, using years before the program began.",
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
      "label": "Counting complete weeks",
      "value": "133",
      "note": "days when I count only complete weeks",
      "copy": "My main analysis covers 139 days each year. I also checked a 133-day window so each phase includes the same number of Mondays as Sundays.",
      "img": "evidence/d0-en.svg",
      "alt": "Counting complete weeks",
      "hash": "#detail-study",
      "file": "evidence/d0.csv"
     },
     {
      "label": "Four school calendars",
      "value": "38",
      "note": "cities and regencies in East Java",
      "copy": "I compare prices for five staples around the 2026 school break with the same periods in 2022, 2023 and 2024.",
      "img": "evidence/0-en.svg",
      "alt": "Four school calendars",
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
     "I maintained datasets for Batu’s Satu Data portal and worked with Bappelitbangda and Diskominfo to review programs run by city agencies."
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
      "caption": "Reviewing the data with the head of the division"
     }
    ],
    "peran": "Satu Data Intern",
    "periode": "February–May 2026",
    "poin": [
     "I prepared the housing agency’s data for Satu Data and compared 71 community wastewater treatment plants using records from 2010 to 2025. The analysis combined multiple linear regression, random forests and K-means clustering.",
     "I also built a dashboard in Node.js using the Google Drive API. Staff across five divisions could check the status of 210 required reports in one place."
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
     "I collected more than 300 survey records from small business owners in Tlogomas.",
     "I published the results as a Power BI dashboard on the Tlogomas administration’s website so residents and staff could explore the survey data."
    ]
   }
  ]
 }
};
