"""Render the shareable summary chart (outputs/ringkasan.png) from outputs/metrics.json."""
import json
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]
m = json.loads((ROOT / "outputs" / "metrics.json").read_text())
ink, muted, gold, bar, bg, grid = "#E9EDF2", "#A6B0BD", "#FFC53D", "#6E7A8A", "#151B23", "#2B3542"

rows = [r for r in m["ratio_hist"] if r["year"] == 2023]
total = sum(r["tenders"] for r in rows)
bins = [round(0.8 + k * 0.005, 3) for k in range(41)]
share = {round(r["bin"], 3): r["tenders"] / total for r in rows}
vals = [share.get(b, 0) * 100 for b in bins]
near = {r["year"]: r["near_ceiling"] for r in m["by_year"]}

fig = plt.figure(figsize=(12, 7.5), facecolor=bg)
fig.text(.07, .905, "PENGADAAN PEMERINTAH   /   INDONESIA   /   2021–2023", color=muted, size=13, weight="bold")
fig.text(.066, .79, "Makin banyak tender menang di batas HPS", color=ink, size=31, weight="bold")
fig.text(.07, .715, "Menang pada ≥ 99% HPS:  " + "   →   ".join(f"{y} {near[y] * 100:.1f}%".replace(".", ",") for y in (2021, 2022, 2023)),
         color=muted, size=15)
ax = fig.add_axes([.09, .2, .84, .42], facecolor=bg)
ax.bar(range(len(bins)), vals, width=.8, color=[gold if b >= .99 else ("#3A4554" if b == .8 else bar) for b in bins], zorder=3)
ax.set_xticks([0, 10, 20, 30, 39], ["<80,5%", "85%", "90%", "95%", "100%"], color=muted, fontsize=12)
ax.set_yticks([0, 5, 10, 15], ["0%", "5%", "10%", "15%"], color=muted, fontsize=11)
ax.grid(axis="y", color=grid, lw=.6)
ax.tick_params(length=0, pad=5)
for s in ax.spines.values():
    s.set_visible(False)
fig.text(.07, .105, "Sebaran nilai kontrak sebagai persen HPS, 75.619 tender selesai tahun 2023. Kuning = ≥ 99% HPS.", color=muted, size=11)
fig.text(.07, .06, "Sumber: opentender.net (ICW), data SPSE LKPP via Open Contracting Partnership. Lisensi ODbL.", color=muted, size=10)
out = ROOT / "outputs" / "ringkasan.png"
fig.savefig(out, facecolor=bg, dpi=125)
# A 32-colour palette keeps the file small without visible loss on this flat chart.
from PIL import Image
Image.open(out).convert("RGB").quantize(colors=32, method=Image.Quantize.MEDIANCUT).save(out, optimize=True)
print(out.relative_to(ROOT))
