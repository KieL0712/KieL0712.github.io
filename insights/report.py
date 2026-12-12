"""Descriptive fixed-mix analysis. Keep the 2021 share of tenders by category constant."""
import json
import csv
from pathlib import Path

out = Path(__file__).resolve().parent
m = json.loads((out.parent/'projects/pengadaan-indonesia/outputs/metrics.json').read_text())
mix = {x['category']:x['tenders']/m['by_year'][0]['tenders'] for x in m['by_category'] if x['year']==2021}
assert abs(sum(mix.values())-1)<1e-6
with (out/'results.csv').open('w',newline='') as f:
    writer = csv.writer(f)
    writer.writerow(['year','tenders','observed_pct','fixed_mix_pct','difference_pp'])
    for y in m['by_year']:
        cats = [x for x in m['by_category'] if x['year']==y['year']]
        assert sum(x['tenders'] for x in cats)==y['tenders']
        fixed = sum(mix[x['category']]*x['near_ceiling'] for x in cats)
        writer.writerow([y['year'],y['tenders'],100*y['near_ceiling'],round(100*fixed,5),round(100*(y['near_ceiling']-fixed),5)])

