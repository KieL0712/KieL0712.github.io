"""Clean opentender.net OCDS exports into one table of completed tenders.

Input : data/raw/<year>/main.csv, awards.csv, awards_suppliers.csv (CSV export from
        https://data.open-contracting.org/en/publication/101, one folder per year)
Output: data/tender.parquet (one row per completed tender)

Run   : python analysis/01_bersihkan.py 2021 2022 2023
"""
import sys
from pathlib import Path

import duckdb

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "data" / "raw"
OUT = ROOT / "data" / "tender.parquet"
YEARS = [int(y) for y in sys.argv[1:]] or [2021, 2022, 2023]

con = duckdb.connect()
parts = []
for y in YEARS:
    d = RAW / str(y)
    for name in ("main", "awards", "awards_suppliers"):
        con.sql(f"""create or replace view {name}_{y} as
                    select * from read_csv_auto('{d / (name + '.csv')}', all_varchar = true)""")
    parts.append(f"""
      select {y} as year, m.ocid, m.tender_id, m.buyer_id, m.buyer_name,
             m.tender_title, m.tender_mainProcurementCategory as category,
             m.tender_procuringEntity_name as lpse,
             try_cast(m.tender_minValue_amount as double) as hps,
             try_cast(a.value_amount as double) as award,
             try_cast(substr(m.tender_datePublished, 1, 10) as date) as published,
             try_cast(substr(a.date, 1, 10) as date) as awarded,
             nullif(split_part(s.id, '-', 1), '') as supplier_id,
             s.name as supplier_name
      from main_{y} m
      join awards_{y} a on a.main_ocid = m.ocid
      left join (select * from awards_suppliers_{y}
                 qualify row_number() over (partition by main_ocid order by id) = 1) s
             on s.main_ocid = m.ocid
      where m.ocid not like '%-RUP-%' and m.tender_status = 'complete'""")

con.sql("create table raw as " + " union all ".join(parts))
n_raw = con.sql("select count(*) from raw").fetchall()[0][0]

con.sql(r"""
create table tender as
with names as (                       -- fill missing buyer names from the same buyer_id
  select buyer_id, any_value(buyer_name) filter (where buyer_name is not null) as name
  from raw group by buyer_id
)
select r.year, r.ocid, r.tender_id, r.buyer_id,
       coalesce(r.buyer_name, n.name) as buyer,
       case
         when coalesce(r.buyer_name, n.name) ilike 'Pemerintah Daerah Kabupaten%' then 'Kabupaten'
         when coalesce(r.buyer_name, n.name) ilike 'Pemerintah Daerah Kota%' then 'Kota'
         when coalesce(r.buyer_name, n.name) ilike 'Pemerintah Daerah Provinsi%' then 'Provinsi'
         when coalesce(r.buyer_name, n.name) is null then null
         else 'Kementerian/Lembaga'
       end as buyer_type,
       r.category, r.lpse, r.tender_title as title, r.hps, r.award,
       r.award / r.hps as ratio,
       -- publication dates before 2008 are typos in the source
       case when r.published >= date '2008-01-01' then r.published end as published,
       r.awarded,
       -- supplier_id is the SPSE company id; names alone collide (e.g. many "CV KARYA MANDIRI")
       coalesce(r.supplier_id,
                'nama:' || regexp_replace(upper(r.supplier_name), '[^A-Z0-9]', '', 'g')) as supplier
from raw r left join names n using (buyer_id)
where r.hps > 0 and r.award > 0 and r.award <= r.hps * 1.0001
qualify row_number() over (partition by r.ocid order by r.awarded) = 1
""")
con.sql(f"copy tender to '{OUT}' (format parquet)")

n = con.sql("select count(*) from tender").fetchall()[0][0]
print(f"{n_raw:,} completed tenders read, {n:,} kept -> {OUT.relative_to(ROOT)}")
print(con.sql("""select year, count(*) tenders, round(sum(hps)/1e12, 1) hps_triliun,
                        count(*) filter (where buyer is null) no_buyer,
                        count(*) filter (where published is null) no_published
                 from tender group by year order by year"""))
