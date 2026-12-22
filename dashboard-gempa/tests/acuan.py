"""Membuat tests/acuan.json: hasil versi Python untuk titik uji yang dipakai paritas.mjs.

Jalankan dari akar repo Dashboard-Gempa-Indonesia:
    PYTHONPATH=src python path/ke/dashboard-gempa/tests/acuan.py path/ke/dashboard-gempa
"""
import csv
import json
import sys
from pathlib import Path

import numpy as np
from gempa.payload import _bulat, _kota_terdekat
from gempa.wilayah import atribusi, nama_tampil, terjemah_tempat

SITUS = Path(sys.argv[1])

# 3.000 titik acak di kotak batas Indonesia, ditambah semua episenter di arsip cadangan
rng = np.random.default_rng(2026)
lat = np.round(rng.uniform(-11.5, 6.5, 3000), 4)
lon = np.round(rng.uniform(94.5, 141.5, 3000), 4)
arsip = list(csv.DictReader((SITUS / "data/cadangan.csv").open(encoding="utf-8")))
lat = np.concatenate([lat, [float(r["latitude"]) for r in arsip]])
lon = np.concatenate([lon, [float(r["longitude"]) for r in arsip]])

wilayah = atribusi(lat, lon)
kota, jarak = _kota_terdekat(lat, lon)
titik = [[float(la), float(lo), nama_tampil(a.provinsi), a.pulau, a.zona, int(a.di_darat),
          _bulat(a.jarak_darat_km, 0), a.negara, k, _bulat(d, 0)]
         for la, lo, a, k, d in zip(lat, lon, wilayah, kota, jarak)]

TEMPAT = sorted({r["place"] for r in arsip}) + [
    "", "Sumatra, Indonesia", "southern Sumatra, Indonesia", "Java, Indonesia", "Flores Sea",
    "off the west coast of northern Sumatra", "near the south coast of Java, Indonesia",
    "south of Java, Indonesia", "Kepulauan Barat Daya, Indonesia", "Talaud Islands, Indonesia",
    "Mindanao, Philippines", "Philippine Islands region", "southwest of Sumatra, Indonesia",
    "northern Sulawesi, Indonesia", "Molucca Sea", "Celebes Sea", "Nicobar Islands, India region",
    "near the north coast of Papua, Indonesia", "East Timor region", "Java Sea",
    "12.5 km NNE of Palu, Indonesia", "New Guinea, Papua New Guinea", "central Java, Indonesia",
]
BULAT = [[x, n, _bulat(x, n)] for x, n in [
    (4.25, 1), (4.35, 1), (4.45, 1), (10.75, 1), (10.25, 1), (0.5, 0), (1.5, 0), (2.5, 0), (87.5, 0),
    (0.125, 2), (0.375, 2), (-6.0625, 3), (-0.0005, 3), (30.82, 1), (198.638, 1), (574.443, 1)]]

(SITUS / "tests/acuan.json").write_text(json.dumps({
    "titik": titik, "tempat": [[t, terjemah_tempat(t)] for t in TEMPAT], "bulat": BULAT,
}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(titik), "titik,", len(TEMPAT), "nama tempat,", len(BULAT), "pembulatan")
