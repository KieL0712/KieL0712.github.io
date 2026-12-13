"""Refresh embedded charts after copying the four CSV outputs into this directory."""
import csv
import json
from pathlib import Path

folder = Path(__file__).resolve().parent
pages = {'sinyal-4g': 'validation', 'kurs': 'adaptive', 'gempa': 'windows', 'disperkim': 'scenarios'}

def convert(value):
    try:
        return float(value) if '.' in value else int(value)
    except ValueError:
        return value

for page, dataset in pages.items():
    path = folder.parents[1] / (page + '.html')
    html = path.read_text()
    with (folder / (dataset + '.csv')).open(encoding='utf-8') as source:
        reader = csv.reader(source)
        fields = next(reader)
        rows = [[convert(v) for v in row] for row in reader]
    packed = json.dumps([dataset, fields, rows], separators=(',', ':')).replace('<', r'\u003c')
    marker = '<script id="experiment-data" type="application/json">'
    if marker not in html:
        html = html.replace('</head>', '<link rel="stylesheet" href="experiment.css?v=1"></head>')
        html = html.replace('</body>', marker + '</script>\n<script src="experiment.js?v=1"></script></body>')
    before, after = html.split(marker)
    path.write_text(before + marker + packed + after[after.index('</script>'):])
