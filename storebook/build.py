"""Rebuild Storebook. Run from project root after downloading the documented ZIP."""

import sys, os, json, zipfile, hashlib
from pathlib import Path
import duckdb, numpy as np, pandas as pd
from src.model import evaluate
from src.decision import decision
from src.customers import customers, discovery

os.environ.setdefault("LOKY_MAX_CPU_COUNT", "4")
Path("results").mkdir(exist_ok=True)
Path("raw").mkdir(exist_ok=True)
db = duckdb.connect("raw/shop.db", config={"threads": 4, "memory_limit": "3GB"})
if "--cache" not in sys.argv:
    z = Path("raw/ga.zip")
    with z.open("rb") as stream:
        assert (
            hashlib.file_digest(stream, "sha256").hexdigest()
            == "52e3b49255c562528c37c317c971129b7145c3abfb7358af183d889e72626ac6"
        ), "Unexpected source snapshot"
    with zipfile.ZipFile(z) as archive:
        archive.extract("GA4_Google_merchendisestore_bigquery.csv", "raw")
    db.execute(Path("sql/01_events.sql").read_text())
for sql in sorted(Path("sql").glob("0[2-5]*.sql")):
    db.execute(sql.read_text())


def one(sql):
    return db.sql(sql).fetchall()[0][0]


assert one(
    "select count(*)=4295584 and count(distinct d)=92 and count(distinct eid)=count(*) and count(uid)=count(*) and count(sid)=count(*) from ev"
)
assert one("select count(*)=0 from ev where d<>make_timestamp(ts)::date")
assert one(
    "select count(*)=0 from (select paramtx from ev where ev='purchase' and paramtx is not null group by 1 having count(distinct(uid,sid))>1 or count(distinct usd)>1 or min(usd)<=0)"
)
assert one(
    "select count(*)=0 from (select uid,sid from ev group by 1,2 having count(distinct dev)>1 or count(distinct med)>1 or count(distinct sn)>1)"
)
assert one(
    "select count(*)=0 from sess where buy is not null and not coalesce(ck<pay and pay<buy,false)"
)
assert one(
    "select count(*)=0 from ev where ev='purchase' and d between '2020-11-30' and '2021-01-24' and usd>0 and paramtx is null"
)
assert one("select count(*)=count(distinct(uid,sid)) from sess")
assert one("select count(*)=count(distinct(uid,sid)) from carts")


def export(key):
    df = db.table(key).df()
    df["d"] = df.d.astype(str)
    df.to_csv("results/" + key + ".csv", index=False)
    return [df.columns.tolist(), df.values.tolist()]


data = dict(
    decision=decision(db),
    daily=export("daily"),
    quality=export("quality"),
    customers=customers(db),
    discovery=discovery(db),
    model=evaluate(db),
    audit=dict(
        allUsers=one("select count(distinct uid) from ev"),
        allSessions=one("select count(distinct(uid,sid)) from ev"),
        users=one("select count(distinct uid) from sess"),
        missingValue=one(
            "select sum(usd) from ev where ev='purchase' and paramtx is null"
        ),
        cross=one(
            """select count(*) from (select uid,sid from ev group by 1,2 having max(d)>=date '2020-11-30'
    and min(d)<=date '2021-01-24' and (min(d)<date '2020-11-30' or max(d)>date '2021-01-24'))"""
        ),
        allRev=one("select sum(usd) from orders"),
        allOrders=one("select count(*) from orders"),
    ),
)
out = json.dumps(
    data, allow_nan=False, separators=(",", ":"), default=lambda v: v.item()
)
Path("data.js").write_text("window.STORE=" + out + ";\n")
print(data["customers"], data["discovery"]["pairs"][:2], data["audit"])
