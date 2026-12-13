"""Run python insights/windows.py from the earthquake dashboard repository.
Compare the time span available at a given event age with the nominal search window.
No earthquake probabilities or event counts are inferred.
"""
import ast
import csv
import sys
from pathlib import Path

out=Path(__file__).resolve().parent
root=out.parent
sys.path.insert(0,str(root/'src'))
from gempa.analysis import jendela_susulan

config=ast.parse((root/'app.py').read_text())
days=next(ast.literal_eval(n.value) for n in config.body if isinstance(n,ast.Assign)
          and getattr(n.targets[0],'id',None)=='HARI')
assert days>0
records=[]
for mag in range(40,93):
    km,window=jendela_susulan(mag/10)
    # Assumes continuous catalogue coverage over the configured lookback.
    # Age is measured back from the catalogue cutoff, not the user's device.
    for age in sorted({1,7,30,90,180,days}):
        if age>days:
            continue
        available=min(window,age)
        records.append(dict(magnitude=mag/10,age_days=age,catalog_days=days,
            radius_km=round(km,2),window_days=round(window,2),
            covered_days=round(available,2),remaining_days=round(window-available,2),
            time_pct=round(100*available/window,3),complete=age>=window))
assert all(0<r['time_pct']<=100 for r in records)
with (out/'windows.csv').open('w',newline='') as f:
    w=csv.DictWriter(f,fieldnames=records[0].keys())
    w.writeheader()
    w.writerows(records)
print('First magnitude step longer than this catalog:',next(r['magnitude'] for r in records if r['window_days']>days))
