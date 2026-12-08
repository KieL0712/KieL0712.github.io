-- Indikator risiko tender pengadaan pemerintah, 2021–2023 (DuckDB)
-- Sumber tabel `tender`: data/tender.parquet dari analysis/01_bersihkan.py.
-- Setiap blok diawali "-- name: <nama>" dan dijalankan oleh analysis/02_indikator.py.

-- name: flags
-- Satu baris per tender dengan tiga penanda:
--   near_ceiling : nilai kontrak >= 99% HPS (hampir tidak ada penurunan harga)
--   repeat_win   : pemenang yang sama menang >= 3 kali dari instansi yang sama pada tahun itu
--   short_window : <= 8 hari dari pengumuman sampai penetapan pemenang (sekitar 7% tercepat)
create or replace table flags as
select t.*,
       ratio >= 0.99 as near_ceiling,
       count(*) over (partition by year, buyer_id, supplier) >= 3 as repeat_win,
       datediff('day', published, awarded) as days,
       datediff('day', published, awarded) <= 8 as short_window
from tender t;

-- name: by_year
select year,
       count(*) as tenders,
       sum(hps) as hps, sum(award) as award,
       1 - sum(award) / sum(hps) as savings,
       avg(near_ceiling::int) as near_ceiling,
       median(ratio) as median_ratio,
       avg(repeat_win::int) as repeat_win,
       count(distinct buyer_id) as buyers,
       count(distinct supplier) as suppliers
from flags group by year order by year;

-- name: by_category
select year, category,
       count(*) as tenders, sum(hps) as hps,
       1 - sum(award) / sum(hps) as savings,
       avg(near_ceiling::int) as near_ceiling
from flags group by all order by year, category;

-- name: ratio_hist
-- Sebaran rasio kontrak/HPS dalam pita 0,5 poin persen; rasio < 80% digabung.
select year,
       greatest(floor(ratio * 200) / 200, 0.8) as bin,
       count(*) as tenders
from flags group by all order by year, bin;

-- name: by_type
select buyer_type, count(*) as tenders,
       avg(near_ceiling::int) as near_ceiling,
       avg(repeat_win::int) as repeat_win
from flags where buyer_type is not null group by all order by tenders desc;

-- name: window
-- Apakah tender yang diproses sangat cepat lebih sering dimenangkan dekat HPS?
select case when days <= 8 then '≤8' when days <= 14 then '9–14'
            when days <= 21 then '15–21' when days <= 35 then '22–35' else '>35' end as days_band,
       min(days) as sort_key,
       count(*) as tenders, avg(near_ceiling::int) as near_ceiling
from flags where days between 0 and 365
group by 1 order by sort_key;

-- name: buyer_year
-- Indikator per instansi per tahun (dipakai untuk uji konsistensi antartahun).
select buyer_id, any_value(buyer) as buyer, year, count(*) as tenders,
       avg(near_ceiling::int) as near_ceiling
from flags where buyer is not null
group by buyer_id, year;

-- name: buyers
-- Indikator per instansi, 2021–2023 digabung.
with sup as (                       -- nilai kontrak per pemenang di tiap instansi
  select buyer_id, supplier, sum(award) as v from flags group by all
), conc as (
  select buyer_id,
         max(v) / sum(v) as top_supplier_share,
         sum((v / tot) ^ 2) as hhi
  from (select *, sum(v) over (partition by buyer_id) as tot from sup)
  group by buyer_id
)
select f.buyer_id, any_value(f.buyer) as buyer, any_value(f.buyer_type) as buyer_type,
       count(*) as tenders, sum(f.award) as award,
       sum(f.near_ceiling::int) as near_n,
       avg(f.near_ceiling::int) as near_ceiling,
       median(f.ratio) as median_ratio,
       avg(f.repeat_win::int) as repeat_win,
       avg(f.short_window::int) filter (where f.days is not null) as short_window,
       count(distinct f.supplier) as suppliers,
       any_value(c.top_supplier_share) as top_supplier_share,
       any_value(c.hhi) as hhi,
       avg(f.near_ceiling::int) filter (where f.year = 2021) as near_2021,
       avg(f.near_ceiling::int) filter (where f.year = 2022) as near_2022,
       avg(f.near_ceiling::int) filter (where f.year = 2023) as near_2023,
       count(*) filter (where f.year = 2021) as n_2021,
       count(*) filter (where f.year = 2022) as n_2022,
       count(*) filter (where f.year = 2023) as n_2023
from flags f join conc c using (buyer_id)
where f.buyer is not null
group by f.buyer_id;

-- name: pairs
-- Pasangan instansi–pemenang dengan banyak kemenangan dalam satu tahun.
select year, count(*) filter (where n >= 5) as pairs_5plus,
       count(*) filter (where n >= 10) as pairs_10plus,
       max(n) as max_wins
from (select year, buyer_id, supplier, count(*) as n from flags group by all)
group by year order by year;

-- name: month
select year, month(awarded) as month, count(*) as tenders, sum(award) as award
from flags group by all order by year, month;

-- name: buyer_category
-- Porsi tender di batas anggaran per instansi dan jenis pekerjaan (untuk profil instansi).
select buyer_id, category, count(*) as tenders, avg(near_ceiling::int) as near_ceiling
from flags where buyer is not null group by all;

-- name: price_band
-- Nilai kontrak sebagai persen HPS dalam lima pita, per instansi dan untuk semua tender.
select coalesce(buyer_id, 'ALL') as buyer_id,
       case when ratio < 0.90 then 0 when ratio < 0.95 then 1 when ratio < 0.98 then 2
            when ratio < 0.99 then 3 else 4 end as band,
       count(*) as tenders
from flags where buyer is not null
group by grouping sets ((buyer_id, band), (band));
