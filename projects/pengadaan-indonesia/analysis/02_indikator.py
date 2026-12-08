"""Compute risk indicators, statistical checks and the files the dashboard reads.

Input : data/tender.parquet (from 01_bersihkan.py) and analysis/indikator.sql
Output: outputs/metrics.json  (everything the page needs)
        outputs/instansi.csv  (one row per buyer, 2021–2023 pooled)
"""
import json
import re
from pathlib import Path

import duckdb
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf
from scipy import stats

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "outputs"
OUT.mkdir(exist_ok=True)
MIN_TENDERS = 60          # buyers need >= 60 tenders over three years to be scored
MIN_PER_YEAR = 20         # ... and >= 20 in a year to enter the year-to-year check

con = duckdb.connect()
con.sql(f"create view tender as select * from '{ROOT / 'data' / 'tender.parquet'}'")
blocks = re.split(r"^-- name: (\w+)\s*$", (ROOT / "analysis" / "indikator.sql").read_text(), flags=re.M)
q = {blocks[i]: blocks[i + 1] for i in range(1, len(blocks), 2)}
con.sql(q["flags"])
df = {name: con.sql(sql).df() for name, sql in q.items() if name != "flags"}


def wilson(k, n, z=1.96):
    p = k / n
    d = 1 + z * z / n
    c = (p + z * z / (2 * n)) / d
    h = z * np.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return c - h, c + h


# ---------- buyer table and attention score ----------
b = df["buyers"]
b = b[b.tenders >= MIN_TENDERS].copy()
b["near_lo"], b["near_hi"] = wilson(b.near_n, b.tenders)
# Score = mean percentile rank of three indicators (0 = lowest risk among scored buyers, 100 = highest).
for col in ("near_ceiling", "repeat_win", "top_supplier_share"):
    b[f"pct_{col}"] = b[col].rank(pct=True)
b["score"] = 100 * b[["pct_near_ceiling", "pct_repeat_win", "pct_top_supplier_share"]].mean(axis=1)
b = b.sort_values("score", ascending=False)
b.drop(columns=[c for c in b.columns if c.startswith("pct_")]).to_csv(OUT / "instansi.csv", index=False, float_format="%.4f")

# ---------- is the near-ceiling habit stable within a buyer? ----------
by = df["buyer_year"]
wide = by[by.tenders >= MIN_PER_YEAR].pivot(index="buyer_id", columns="year", values="near_ceiling").dropna()
rho, rho_p = stats.spearmanr(wide[2021], wide[2023])
rho22, _ = stats.spearmanr(wide[2021], wide[2022])

# ---------- what explains near-ceiling wins? ----------
t = con.sql("""select near_ceiling::int y, category, buyer_type, year, buyer_id,
                      log10(hps) lhps, short_window::int fast, repeat_win::int rep
               from flags where buyer_type is not null and days is not null""").df()
logit = smf.logit("y ~ C(category, Treatment('works')) + lhps + C(buyer_type, Treatment('Kementerian/Lembaga'))"
                  " + C(year) + fast + rep", data=t).fit(disp=0)
ci = logit.conf_int()
labels = {
    "C(category, Treatment('works'))[T.goods]": ("Barang (vs konstruksi)", "Goods (vs works)"),
    "C(category, Treatment('works'))[T.services]": ("Jasa (vs konstruksi)", "Services (vs works)"),
    "lhps": ("HPS 10× lebih besar", "Budget 10× larger"),
    "C(buyer_type, Treatment('Kementerian/Lembaga'))[T.Kabupaten]": ("Pemkab (vs kementerian/lembaga)", "Regency (vs ministry/agency)"),
    "C(buyer_type, Treatment('Kementerian/Lembaga'))[T.Kota]": ("Pemkot (vs kementerian/lembaga)", "City (vs ministry/agency)"),
    "C(buyer_type, Treatment('Kementerian/Lembaga'))[T.Provinsi]": ("Pemprov (vs kementerian/lembaga)", "Province (vs ministry/agency)"),
    "C(year)[T.2022]": ("Tahun 2022 (vs 2021)", "Year 2022 (vs 2021)"),
    "C(year)[T.2023]": ("Tahun 2023 (vs 2021)", "Year 2023 (vs 2021)"),
    "fast": ("Proses ≤ 8 hari", "Decided in ≤ 8 days"),
    "rep": ("Pemenang berulang (≥ 3×)", "Repeat winner (≥ 3×)"),
}
odds = [{"id": labels[k][0], "en": labels[k][1], "or": float(np.exp(logit.params[k])),
         "lo": float(np.exp(ci.loc[k, 0])), "hi": float(np.exp(ci.loc[k, 1])), "p": float(logit.pvalues[k])}
        for k in labels]

# Share of variance in the near-ceiling flag explained by group means (eta squared).
def eta2(groups):
    g = t.groupby(groups)["y"].transform("mean")
    return float(((g - t.y.mean()) ** 2).sum() / ((t.y - t.y.mean()) ** 2).sum())

t["size_band"] = pd.qcut(t.lhps, 10, labels=False)
eta = {"tender": eta2(["category", "size_band", "year"]), "buyer": eta2(["buyer_id"])}
null = smf.logit("y ~ 1", data=t).fit(disp=0)
pseudo_r2 = float(1 - logit.llf / null.llf)

# ---------- assemble ----------
def rec(frame):
    return json.loads(frame.to_json(orient="records", double_precision=6))

yr = df["by_year"]
all_years = {
    "tenders": int(yr.tenders.sum()), "hps": float(yr.hps.sum()), "award": float(yr.award.sum()),
    "savings": float(1 - yr.award.sum() / yr.hps.sum()),
    "near_ceiling": float((yr.near_ceiling * yr.tenders).sum() / yr.tenders.sum()),
    "buyers": int(con.sql("select count(distinct buyer_id) from flags").fetchall()[0][0]),
    "suppliers": int(con.sql("select count(distinct supplier) from flags").fetchall()[0][0]),
    "near_value_share": float(con.sql("select sum(award) filter (where near_ceiling) / sum(award) from flags").fetchall()[0][0]),
}
scored = b.copy()

# ---------- detail for the agency profile ----------
cat_key = {"goods": "g", "services": "s", "works": "w"}
cats = {}
for r in df["buyer_category"].itertuples(index=False):
    cats.setdefault(r.buyer_id, {})[cat_key[r.category]] = [int(r.tenders), round(float(r.near_ceiling), 4)]
band = df["price_band"].pivot(index="buyer_id", columns="band", values="tenders").fillna(0)
band = band.div(band.sum(axis=1), axis=0).round(4)
bands = {i: [float(v) for v in row] for i, row in band.iterrows()}
national_cat = con.sql("select category, count(*) n, avg(near_ceiling::int) near from flags group by 1").df()
metrics = {
    "generated": pd.Timestamp.now().strftime("%Y-%m-%d"),
    "total": all_years,
    "by_year": rec(yr), "by_category": rec(df["by_category"]), "by_type": rec(df["by_type"]),
    "ratio_hist": rec(df["ratio_hist"]), "window": rec(df["window"]), "pairs": rec(df["pairs"]),
    "month": rec(df["month"]),
    "scored_buyers": {
        "n": int(len(scored)), "min_tenders": MIN_TENDERS,
        "near_quantiles": {str(k): float(v) for k, v in scored.near_ceiling.quantile([.1, .25, .5, .75, .9]).items()},
        "over_half": int((scored.near_ceiling > .5).sum()),
        "under_tenth": int((scored.near_ceiling < .1).sum()),
    },
    "persistence": {
        "n": int(len(wide)), "min_per_year": MIN_PER_YEAR, "rho_21_23": float(rho), "p": float(rho_p),
        "rho_21_22": float(rho22),
        "points": [{"id": i, "a": round(float(r[2021]), 4), "b": round(float(r[2023]), 4)} for i, r in wide.iterrows()],
    },
    "profile": {
        "bands": bands["ALL"],
        "category": {cat_key[r.category]: [int(r.n), round(float(r.near), 4)] for r in national_cat.itertuples(index=False)},
    },
    "model": {"odds": odds, "n": int(logit.nobs), "pseudo_r2": pseudo_r2, "eta2": eta},
    "buyers": [
        {"id": r.buyer_id, "name": r.buyer, "type": r.buyer_type, "n": int(r.tenders), "award": float(r.award),
         "near": round(float(r.near_ceiling), 4), "lo": round(float(r.near_lo), 4), "hi": round(float(r.near_hi), 4),
         "rep": round(float(r.repeat_win), 4), "top": round(float(r.top_supplier_share), 4),
         "sup": int(r.suppliers), "score": round(float(r.score), 1),
         "y": [None if pd.isna(getattr(r, f"near_{y}")) else round(float(getattr(r, f"near_{y}")), 4) for y in (2021, 2022, 2023)],
         "ny": [int(getattr(r, f"n_{y}")) for y in (2021, 2022, 2023)],
         "med": round(float(r.median_ratio), 4), "fast": None if pd.isna(r.short_window) else round(float(r.short_window), 4),
         "cat": cats.get(r.buyer_id, {}), "band": bands.get(r.buyer_id)}
        for r in scored.itertuples(index=False)
    ],
}
(OUT / "metrics.json").write_text(json.dumps(metrics, ensure_ascii=False, separators=(",", ":")))

print(yr.round(4).to_string(index=False))
print(f"\nall years: {all_years}")
print(f"scored buyers: {len(scored)}; near-ceiling quantiles {metrics['scored_buyers']['near_quantiles']}")
print(f"persistence 2021→2023: rho={rho:.3f} (p={rho_p:.1e}, n={len(wide)}); 2021→2022 rho={rho22:.3f}")
print(f"eta²: tender features {eta['tender']:.3f}, buyer {eta['buyer']:.3f}; logit pseudo-R² {pseudo_r2:.3f}")
for o in odds:
    print(f"  {o['en']:32} OR {o['or']:.2f} [{o['lo']:.2f}, {o['hi']:.2f}] p={o['p']:.1e}")
print(df["window"].to_string(index=False))
print(df["by_type"].to_string(index=False))
print(df["pairs"].to_string(index=False))
print(b[["buyer", "tenders", "near_ceiling", "repeat_win", "top_supplier_share", "score"]].head(10).round(3).to_string(index=False))
print(f"\n{(OUT / 'metrics.json').stat().st_size / 1e3:.0f} kB metrics.json")
