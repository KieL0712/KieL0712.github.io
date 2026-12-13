"""Render the historical Storebook scorecards and frame for the three live charts.

Run python report/render.py from the Storebook directory for Indonesian.
Add --lang en for English. Requires Inkscape
and the DM Sans family. The report uses an 800 x 640 logical canvas.
"""
from collections import Counter, defaultdict
from csv import DictReader
from pathlib import Path
from argparse import ArgumentParser
from subprocess import run
from xml.sax.saxutils import escape

parser = ArgumentParser(description="Render a Storebook report page")
parser.add_argument("--lang", choices=("en", "id"), default="id")
english = parser.parse_args().lang == "en"
output = "storebook-jan-en.png" if english else "storebook-jan.png"
OUT = Path(__file__).resolve().parent
DATA = OUT.parent / "results"


def records(name):
    with (DATA / name).open(encoding="utf-8") as f:
        return list(DictReader(f))


days = defaultdict(Counter)
for row in records("daily.csv"):
    days[row['d']].update({k: int(row[k]) for k in ('revenue','orders','sessions','checkouts')})
dates = sorted(d for d in days if "2020-12-28" <= d <= "2021-01-24")
assert len(dates) == 28
prior, current = ([days[d] for d in dates[i:i+14]] for i in (0,14))
a, b = (sum(group, Counter()) for group in (prior, current))
growth = b['revenue'] - a['revenue']
drivers = {row['name']:float(row['delta']) for row in records("drivers.csv")}
assert abs(sum(drivers.values()) - growth) < .01
peak = max(range(14), key=lambda i: current[i]['revenue'])


def num(n, places=0):
    value = f"{n:,.{places}f}"
    return value if english else value.translate(str.maketrans('.,',',.'))


def money(n):
    return ("$" if english else "US$") + num(n)


def reach(t):
    return 100 * t["checkouts"] / t["sessions"]


white, pale, quiet = "#f5f7ff","#cad4ea","#acb9d4"
mint, sky, lilac = "#62ebc6","#81abff","#b69afa"
edge = "#2e3754"
svg = ['''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="640" viewBox="0 0 800 640">
<defs>
 <linearGradient id="canvas" x2="1" y2="1"><stop stop-color="#101529"/><stop offset="1" stop-color="#090e1b"/></linearGradient>
 <linearGradient id="lead" x2=".9" y2="1"><stop stop-color="#5147d2"/><stop offset="1" stop-color="#303bb3"/></linearGradient>
 <linearGradient id="panel" x2="0" y2="1"><stop stop-color="#1b233a"/><stop offset="1" stop-color="#151d30"/></linearGradient>
</defs>''']
add = svg.append


def rect(x,y,w,h,fill,corner=0,line="none"):
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" rx="{corner}" stroke="{line}" stroke-width=".8"/>')


def text(x,y,words,size=12,color=white,weight=500,anchor="start",spacing=0):
    add(f'<text x="{x}" y="{y}" fill="{color}" font-family="DM Sans" font-weight="{weight}" font-size="{size}" letter-spacing="{spacing}" text-anchor="{anchor}">{escape(words)}</text>')


def path(d,color,stroke=1.5,fill='none'):
    add(f'<path d="{d}" stroke="{color}" fill="{fill}" stroke-width="{stroke}" stroke-linejoin="round" stroke-linecap="round"/>')


def spark(i,x,y,w,h,values,color):
    """Fourteen daily observations, zero baseline, separate scale per metric."""
    pts = [(x+j*w/13, y+h-h*value/max(values)) for j,value in enumerate(values)]
    line = 'M'+' L'.join(f'{u:.2f} {v:.2f}' for u,v in pts)
    add(f'<defs><linearGradient id="t{i}" x2="0" y2="1"><stop stop-color="{color}" stop-opacity=".32"/><stop offset="1" stop-color="{color}" stop-opacity=".01"/></linearGradient></defs>')
    path(f'{line} V{y+h} H{x}Z','none',0,f'url(#t{i})')
    path(line,color,1.65)
    add(f'<circle cx="{pts[-1][0]}" cy="{pts[-1][1]}" r="2.4" fill="{color}"/>')


rect(0,0,800,640,'url(#canvas)')
add('<g transform="translate(17 12) scale(.89)">')
path('M1 1l5 3 5-3 5 3 5-3 5 3 5-3v34l-5-3-5 3-5-3-5 3-5-3-5 3Z','none',0,"#7068ff")
path("M7 11h18M7 17h18M7 23h11",white,2.6)
add('</g>')
text(56,36,'Storebook',24,white,700,spacing=-1)
path('M186 17 V39','#424f6b',1)
text(200,33,'Google Merchandise Store',14,pale,500)
text(783,24,'Jan 11–24, 2021' if english else '11–24 Januari 2021',15,white,700,'end')
text(783,41,'vs. Dec 28, 2020 – Jan 10, 2021' if english else 'Pembanding  ·  28 Des 2020 – 10 Jan 2021',11.5,quiet,500,'end')

# The changes in orders, traffic and revenue are relative. Checkout reach is
# a rate, so its difference is in percentage points.
for i,(x,w,label,key,color) in enumerate([
    (16,208,'Revenue' if english else 'Pendapatan','revenue',white),
    (235,177,'Visits' if english else 'Kunjungan','sessions',sky),
    (423,166,'Orders' if english else 'Pesanan','orders',lilac),
    (600,184,'Checkout rate' if english else 'Masuk checkout','reach',mint),
]):
    value = reach if key=='reach' else lambda r: r[key]
    fmt = (lambda v: num(v,2)+'%') if key=='reach' else (money if key=='revenue' else num)
    delta = ('+'+num(value(b)-value(a),2) + (' pp' if english else ' poin')) if key=='reach' else ('+'+num(100*(value(b)/value(a)-1),1)+'%')
    rect(x,56,w,116,'url(#lead)' if i==0 else 'url(#panel)',12,'#7779ff' if i==0 else edge)
    text(x+13,77,label,13,white if i==0 else pale,600)
    text(x+12,107,fmt(value(b)),28,white,700,spacing=-.9)
    text(x+13,124,('vs. ' if english else 'dari ')+fmt(value(a)),11.5,'#e2e5ff' if i==0 else quiet)
    bw = 79 if i==3 else 58
    rect(x+12,136,bw,23,'#263197' if i==0 else '#17393e',6)
    text(x+12+bw/2,151.7,delta,12,'#a1ffdf' if i==0 else mint,700,'middle')
    spark(i,x+12+bw+11,134,w-12-bw-26,26,[value(day) for day in current],color)

# Leave chart bodies empty. Data Studio places the interactive charts here.
rect(16,185,468,220,'url(#panel)',12,edge)
rect(496,185,288,220,'url(#panel)',12,edge)
rect(16,417,522,207,'url(#panel)',12,edge)
rect(550,417,234,207,'url(#panel)',12,edge)
peak_day = int(dates[14+peak][-2:])
record = money(current[peak]["revenue"])
text(32,210,'Daily revenue' if english else 'Pendapatan harian',17,white,700,spacing=-.38)
peak_label = f"Peak on Jan {peak_day}  ·  {record}" if english else f"Puncak {peak_day} Jan  ·  {record}"
text(468,209,peak_label,12,mint,700,'end')
text(32,227, 'USD, compared with the same weekday two weeks earlier' if english
     else 'Dalam USD, dibandingkan dengan hari yang sama dua pekan sebelumnya',11.6,quiet)
text(512,210,'Revenue by device' if english else 'Pendapatan per perangkat',17,white,700,spacing=-.38)
text(512,227,'Share of revenue, Jan 11–24' if english else 'Persentase pendapatan pada 11–24 Januari',11.6,quiet)
title = f"Where did the extra {money(growth)} come from?" if english else f"Dari mana tambahan {money(growth)} berasal?"
text(32,442,title,17,white,700,spacing=-.4)
text(32,459,'Estimated contribution to revenue growth in USD' if english else 'Perkiraan kontribusi tiap faktor dalam USD',11.6,quiet)
amount = drivers['Checkout reach']
before, after = (num(reach(t)*100) for t in (a,b))
text(568,444,'CHECKOUT STARTS' if english else 'MASUK CHECKOUT',11,pale,700,spacing=1.45)
text(566,490,num(100*amount/growth,1)+'%',43,white,700,spacing=-1.4)
text(568,511,'of the revenue gain' if english else 'dari kenaikan pendapatan',14.5,white,700,spacing=-.2)
path('M568 525 H765',edge,1)
if english:
    lines = ['For every 10,000 visits,', f'{after} reached checkout,', f'up from {before} two weeks earlier.']
    value_label = 'Estimated gain  ·  ' + money(amount)
else:
    lines = ['Dari tiap 10.000 kunjungan,', f'{after} berlanjut ke checkout.', f'Sebelumnya hanya {before}.']
    value_label = 'Sekitar ' + money(amount)
for idx, row in enumerate(lines):
    text(568,546+19*idx,row,13,white if idx == 1 else pale,700 if idx == 1 else 500)
text(568,607,value_label,12,sky,700)
add('</svg>')
run(['inkscape','--pipe','--export-width=2400','--export-png-color-mode=RGB_8','--export-png-use-dithering=false','--export-png-compression=9','--export-filename='+str(OUT/output)],input=''.join(svg).encode(),check=True)
