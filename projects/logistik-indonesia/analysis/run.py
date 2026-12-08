"""Reproduce the tables and indicators from the published monthly aggregates."""
import csv
import json
import math
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "outputs"


def import_csv(db, file, table, schema):
    with (ROOT / "data" / file).open(encoding="utf-8", newline="") as stream:
        reader = csv.reader(stream)
        fields = next(reader)
        if fields != list(schema):
            raise ValueError(f"Unexpected headers in {file}")
        db.execute(f"CREATE TABLE {table} (" + ", ".join(f"{k} {v}" for k, v in schema.items()) + ")")
        db.executemany(f"INSERT INTO {table} VALUES (" + ",".join("?" for _ in fields) + ")", reader)


def export(name, rows):
    with (OUT / name).open("w", encoding="utf-8", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)


def build():
    OUT.mkdir(exist_ok=True)
    with sqlite3.connect(":memory:") as db:
        db.row_factory = sqlite3.Row
        nonnegative = "INTEGER NOT NULL CHECK (typeof({0})='integer' AND {0}>=0)"
        shipment_schema = {"bulan": "TEXT PRIMARY KEY"}
        shipment_schema.update({k: nonnegative.format(k) for k in ("terlambat","tepat_waktu","total")})
        complaint_schema = {"kategori": "TEXT PRIMARY KEY"}
        complaint_schema.update({k: nonnegative.format(k) for k in ("wa_2022","ig_2022","wa_2023","ig_2023")})
        import_csv(db, "pengiriman.csv", "shipments", shipment_schema)
        import_csv(db, "keluhan.csv", "complaints", complaint_schema)
        db.executescript((ROOT / "analysis/analisis.sql").read_text())
        def read(view):
            return [dict(row) for row in db.execute(f"SELECT * FROM {view}")]
        annual = read("annual")[0]
        months, quarters = read("monthly"), read("quarters")
        drivers, complaints = read("drivers"), read("complaint_categories")
    assert [r["month"] for r in months] == [f"2023-{m:02d}" for m in range(1,13)]
    assert all(r["orders"] > 0 and r["orders"] == r["late"] + r["on_time"] for r in months)
    assert annual["orders"] == 6242 and sum(q["late"] for q in quarters) == annual["late"]
    assert len(complaints) == 7 and [sum(c[k] for c in complaints) for k in ("y2022","y2023")] == [183,229]
    assert all(math.isclose(r["change_late"],r["volume_effect"]+r["rate_effect"],abs_tol=1e-9) for r in drivers)
    peak = sorted(months, key=lambda r: -r["late"])[:2]
    top_late = sum(r["late"] for r in peak)
    indicators = {
        "top_months": [r["month"] for r in peak], "top_late":top_late,
        "top_share_late":100*top_late/annual["late"],
        "top_share_volume":100*sum(r["orders"] for r in peak)/annual["orders"],
        "ceiling_top_two":100*(annual["on_time"]+top_late)/annual["orders"],
        "target_ontime":98, "max_late_at_target":annual["orders"]*2//100,
        "needed_at_target":annual["late"] - annual["orders"]*2//100
    }
    for name, rows in [("bulanan",months),("triwulan",quarters),("perubahan",drivers),("keluhan",complaints)]:
        export(name+".csv",rows)
    result = dict(annual=annual, months=months, quarters=quarters, drivers=drivers, complaints=complaints, indicators=indicators)
    (OUT/"metrics.json").write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n")
    return result


if __name__ == "__main__":
    summary=build()
    print(summary["annual"])
    print(summary["indicators"])
