# Storebook | Google Merchandise Store

A product analytics case study by Wisam Ahmada Tuqo Wahdana. How much of the January rebound came from traffic, and how much came from the purchase journey?

**Read the case** in [Findings](FINDINGS.md) and [Measurement notes](METHODS.md). Open **index.html** in a browser to explore the data offline, switch between English and Indonesian, export tables or print the five-page Brief. The data is an obfuscated historical sample. There is no live connection to a store.

[Open the live analysis](https://kiel0712.github.io/storebook/) · [Buka versi bahasa Indonesia](https://kiel0712.github.io/storebook/?lang=id)

Read the case study directly below the report in [English](https://kiel0712.github.io/storebook/?lang=en#study) or [Indonesian](https://kiel0712.github.io/storebook/?lang=id#study). You can select factors on the receipt and explore the 14 daily comparisons while the report loads. The Dashboard and Case study links move within the same page, preserving the current Looker filters.

## Evidence at a glance

| Window | Sessions | Orders | Order value | Sessions with an order |
| --- | ---: | ---: | ---: | ---: |
| 30 Nov 2020 to 24 Jan 2021 | 229,956 | 3,235 | $221,843 | 2,904 |
| 28 Dec to 10 Jan | 49,473 | 304 | $19,613 | 287 |
| 11 Jan to 24 Jan | 55,172 | 588 | $38,959 | 552 |

The [English](https://kiel0712.github.io/storebook/?lang=en) and [Indonesian](https://kiel0712.github.io/storebook/?lang=id) versions open the corresponding page of a single Looker Studio report. Its Google Sheets source contains aggregate values from results/drivers.csv and results/daily.csv. Each January date is paired with the same weekday 14 days earlier. Click anywhere on a KPI card to switch the daily chart between revenue, visits, orders and checkout rate. The selected card turns blue and its value appears in bold. Open **Devices** or **Perangkat** to compare revenue by device across both periods and see each device’s contribution to growth. Select a device on the donut or drag across dates to filter the chart. The donut center shows revenue for the selection. Reset filters restores the original view. The card totals, mini charts and contribution notes summarize the fixed January comparison. The website also offers the period totals and device breakdown as accessible HTML tables. Open Analysis → Traffic and sales and choose all eight weeks to reproduce the first row. The comparison dates span the holidays, so the observed change should not be projected forward.

## Refresh the Looker Studio report

The loading preview and Image link use `report/preview-id.jpg` and `report/preview-en.jpg`. After changing the report, refresh these images from the corresponding embedded page with revenue selected, filters reset and all charts visible. Capture only the report canvas. The iframe load event signals that the report document has loaded. Google may still be drawing the charts.

To regenerate the historical PNG snapshots from the published aggregates, install Inkscape and the DM Sans font family, then run `python report/render.py` from the project root. Check the comparison dates in the script before using a different snapshot. Use `python report/render.py --lang en` for English. The historical snapshots are `report/storebook-jan.png` and `report/storebook-jan-en.png`. The live Indonesian (`sMTFG`) and English (`p_45eg1d269d`) pages use an 800 × 640 frame with native charts, one full-card control per metric and separate static artwork. The shared device page is `p_d21s3oiaae`. When refreshing the report, update the KPI Explorer trends, the card labels and mini charts, and the contribution notes in both languages. Check each of the four metric selections and reset the filters before reviewing the totals. The English charts use display names and calculated dimensions for the device and factor labels. If a label in the original sheet changes, update the dimension and the bar chart style rule accordingly. Refresh the corresponding Google Sheets aggregates and confirm that daily revenue, device revenue and the four contributions reconcile with the figures in the frame. These updates are manual.

## Rebuild

Use Python 3.12 and about 6 GB of available disk. The prepared outputs and dashboard already work without the archive. To reproduce the modeling run, download [the flattened GA4 export by hashiromer](https://www.kaggle.com/datasets/hashiromer/ga4-merchandise-store-flattened-bigquery) as the original ZIP to **raw/ga.zip**. Public data was accessed through that export. [Google documents the source and its limitations](https://developers.google.com/analytics/bigquery/web-ecommerce-demo-dataset).

~~~sh
cd storebook
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
mkdir -p raw
curl --fail --location 'https://www.kaggle.com/api/v1/datasets/download/hashiromer/ga4-merchandise-store-flattened-bigquery' --output raw/ga.zip
python build.py
python -m unittest discover -s tests -v
~~~

The build verifies the snapshot SHA-256 before extraction. Repackaging can change the hash. If a source changes, inspect its grain and field definitions before accepting it. Use the --cache argument to reuse the local event table after a successful run. The code reads the local export through DuckDB. It does not require a cloud account. Only publish the aggregate results and dashboard.

| Folder | Purpose |
| --- | --- |
| sql | Source typing, order deduplication, ordered funnel, cart features, product page proxies and aggregate marts |
| src | Rolling model selection, paired bootstrap, revenue attribution, clustering, cohorts and test planning |
| results | Downloadable aggregate evidence and evaluation metrics |
| index.html, JS, CSS and fonts | Original browser UI, charts, local fonts and data bundle |
| report | Reproducible artwork and historical scorecards for the online Looker Studio report |
| tests | Reconciliation, leakage safeguards in the build, metric checks and snapshot tests |

DM Sans is included under the SIL Open Font License in fonts/OFL.txt. Google Merchandise Store is the subject of this independent study. Google does not endorse it.
