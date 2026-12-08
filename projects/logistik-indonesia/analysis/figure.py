"""Render a shareable graphic from the processed monthly table."""
import json
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / "outputs/metrics.json").read_text())
monthly = data["months"]
months = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"]
ink, muted, yellow, blue = "#E9EDF2","#A6B0BD","#FFC53D","#5B8ED0"
bg = "#151B23"
fig = plt.figure(figsize=(12,7.5),facecolor=bg)
fig.text(.07,.908,"FIRST LOGISTICS   /   INDONESIA   /   2023",color=muted,size=13,weight="bold")
fig.text(.066,.795,"Volume hampir sama, hasil berbeda",color=ink,size=33,weight="bold")
fig.text(.07,.718,"Mei: 232 terlambat dari 623 kiriman     •     November: 113 dari 622 kiriman",color=muted,size=15)
ax=fig.add_axes([.09,.225,.84,.395],facecolor=bg)
bars=ax.bar(range(12),[r["rate"] for r in monthly],width=.65,color=[yellow if i==4 else blue if i==10 else "#6E7A8A" for i in range(12)],zorder=3)
ax.axhline(data["annual"]["weighted_rate"],ls=(0,(4,4)),color=ink,lw=1.1)
ax.set_ylim(0,43);ax.set_xlim(-.65,11.65)
ax.set_xticks(range(12),months,color=muted,fontsize=12)
ax.set_yticks([0,10,20,30,40],[f"{n}%" for n in [0,10,20,30,40]],color=muted,fontsize=11)
ax.grid(axis="y",color="#2B3542",lw=.6)
for i in (4,10):
 v=monthly[i]["rate"]
 ax.text(i,v+1.4,(f"{v:.2f}%").replace(".",","),ha="center",color=ink,size=12,weight="bold")
ax.tick_params(length=0,pad=5);[s.set_visible(False) for s in ax.spines.values()]
fig.text(.07,.112,"Garis putus-putus: tingkat tahunan berbobot volume (19,63%). Data ketiga rute digabung.",color=muted,size=11)
fig.text(.07,.065,"Sumber: Ramadhan & Septiani (2024), Tabel 2. Perhitungan dari jumlah resi bulanan.",color=muted,size=10)
fig.savefig(ROOT/"outputs/ringkasan.png",facecolor=bg,dpi=125)
