from pathlib import Path
import csv

folder = Path(__file__).resolve().parent
with (folder / 'results.csv').open(encoding='utf-8-sig') as f:
    data = list(csv.DictReader(f))

rows = []
# Within-category contribution to the fixed-mix change, in percentage points.
import json
d = json.loads((folder.parent/'projects/pengadaan-indonesia/outputs/metrics.json').read_text())
years = {y['year']:y for y in d['by_year']}
rates = {(r['category'],r['year']):r for r in d['by_category']}
columns = ['category','share_2021_pct','near_2021_pct','near_2023_pct','change_pp','fixed_contribution_pp']
for cat in ['goods','services','works']:
    weight = rates[cat,2021]['tenders']/years[2021]['tenders']
    a,b = [100*rates[cat,y]['near_ceiling'] for y in (2021,2023)]
    rows.append([cat,round(weight*100,4),round(a,4),round(b,4),round(b-a,4),round((b-a)*weight,4)])
delta = float(data[-1]['fixed_mix_pct'])-float(data[0]['fixed_mix_pct'])
assert abs(sum(r[-1] for r in rows)-delta)<0.001

assert rows and all(len(r) == len(columns) for r in rows)
with (folder / 'detail.csv').open('w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(columns)
    writer.writerows(rows)
