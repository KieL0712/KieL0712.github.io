"""Render the historical Storebook scorecards and frame for the three live charts.

Run python report/render.py from the Storebook directory. Requires Inkscape
and the DM Sans family. The report uses an 800 x 640 logical canvas.
"""
from collections import Counter, defaultdict
from csv import DictReader
from pathlib import Path
from subprocess import run
from xml.sax.saxutils import escape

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
    return f"{n:,.{places}f}".translate(str.maketrans('.,',',.'))


def money(n):
    return "US$" + num(n)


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
 <linearGradient id="focus" x2="1" y2="1"><stop stop-color="#13343f"/><stop offset="1" stop-color="#112630"/></linearGradient>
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
text(783,24,'11–24 Januari 2021',15,white,700,'end')
text(783,41,'Dibandingkan dengan 28 Des 2020 – 10 Jan 2021',11.5,quiet,500,'end')

# The changes in orders, traffic and revenue are relative. Checkout reach is
# a rate, so its difference is in percentage points.
for i,(x,w,label,key,color) in enumerate([
    (16,208,'Pendapatan','revenue',white),
    (235,177,'Kunjungan','sessions',sky),
    (423,166,'Pesanan','orders',lilac),
    (600,184,'Masuk checkout','reach',mint),
]):
    value = reach if key=='reach' else lambda r: r[key]
    fmt = (lambda v: num(v,2)+'%') if key=='reach' else (money if key=='revenue' else num)
    delta = ('+'+num(value(b)-value(a),2)+' poin') if key=='reach' else ('+'+num(100*(value(b)/value(a)-1),1)+'%')
    rect(x,56,w,116,'url(#lead)' if i==0 else 'url(#panel)',12,'#7779ff' if i==0 else edge)
    text(x+13,77,label,13,white if i==0 else pale,600)
    text(x+12,107,fmt(value(b)),28,white,700,spacing=-.9)
    text(x+13,124,'dari '+fmt(value(a)),11.5,'#e2e5ff' if i==0 else quiet)
    bw = 79 if i==3 else 58
    rect(x+12,136,bw,23,'#263197' if i==0 else '#17393e',6)
    text(x+12+bw/2,151.7,delta,12,'#a1ffdf' if i==0 else mint,700,'middle')
    spark(i,x+12+bw+11,134,w-12-bw-26,26,[value(day) for day in current],color)

# Leave chart bodies empty. Data Studio places the interactive charts here.
rect(16,185,468,220,'url(#panel)',12,edge)
rect(496,185,288,220,'url(#panel)',12,edge)
rect(16,417,522,207,'url(#panel)',12,edge)
rect(550,417,234,207,'url(#focus)',12,'#25515c')
text(32,210,'Pendapatan harian',17,white,700,spacing=-.38)
text(468,209,f"Puncak  {int(dates[14+peak][-2:])} Jan  ·  {money(current[peak]['revenue'])}",12,mint,700,'end')
text(32,227,'Dalam USD, dibandingkan dengan hari yang sama dua pekan sebelumnya',11.6,quiet)
text(512,210,'Pendapatan per perangkat',17,white,700,spacing=-.38)
text(512,227,'Porsi dari total pendapatan 11–24 Januari',11.6,quiet)
text(32,442,'Dari mana tambahan '+money(growth)+' berasal?',17,white,700,spacing=-.4)
text(32,459,'Estimasi kontribusi masing-masing faktor dalam USD',11.6,quiet)
text(568,444,'MASUK CHECKOUT',11,mint,700,spacing=1.5)
text(566,490,num(100*drivers['Checkout reach']/growth,1)+'%',43,mint,700,spacing=-1.4)
text(568,511,'dari kenaikan pendapatan',14.5,white,700,spacing=-.2)
path('M568 525 H765','#32525b',1)
text(568,546,'Untuk tiap 10.000 kunjungan,',13,pale)
text(568,565,'jumlah yang masuk checkout',13,pale)
text(568,584,'naik dari '+num(reach(a)*100)+' menjadi '+num(reach(b)*100)+'.',13,white,700)
text(568,607,'Kontribusi sekitar '+money(drivers['Checkout reach'])+'.',11.5,mint,600)
add('</svg>')
run(['inkscape','--pipe','--export-width=2400','--export-png-color-mode=RGB_8','--export-png-use-dithering=false','--export-png-compression=9','--export-filename='+str(OUT/'storebook-jan.png')],input=''.join(svg).encode(),check=True)
