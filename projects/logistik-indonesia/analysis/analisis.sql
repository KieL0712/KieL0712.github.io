-- One row per month. All three destination routes are pooled by the source.
CREATE VIEW annual AS
SELECT SUM(total) AS orders, SUM(terlambat) AS late, SUM(tepat_waktu) AS on_time,
       100.0 * SUM(terlambat) / SUM(total) AS weighted_rate,
       AVG(100.0 * terlambat / total) AS mean_monthly_rate FROM shipments;

CREATE VIEW monthly AS
SELECT bulan AS month, total AS orders, terlambat AS late, tepat_waktu AS on_time,
       100.0 * terlambat / total AS rate,
       100.0 * terlambat / (SELECT late FROM annual) AS share_late,
       100.0 * total / (SELECT orders FROM annual) AS share_volume
FROM shipments ORDER BY bulan;

CREATE VIEW quarters AS
SELECT 1 + (CAST(substr(month, 6, 2) AS INTEGER)-1)/3 AS quarter,
       SUM(orders) AS orders, SUM(late) AS late, 100.0*SUM(late)/SUM(orders) AS rate
FROM monthly GROUP BY quarter ORDER BY quarter;

-- Delta in monthly late counts = volume component + rate component.
-- Symmetric midpoint weighting avoids choosing an arbitrary base month.
CREATE VIEW drivers AS
WITH pairs AS (
 SELECT *, LAG(orders) OVER (ORDER BY month) AS prev_orders,
           LAG(late) OVER (ORDER BY month) AS prev_late,
           LAG(rate/100.0) OVER (ORDER BY month) AS prev_rate
 FROM monthly
)
SELECT month, late-prev_late AS change_late,
       (orders-prev_orders)*(rate/100.0+prev_rate)/2.0 AS volume_effect,
       (rate/100.0-prev_rate)*(orders+prev_orders)/2.0 AS rate_effect
FROM pairs WHERE prev_orders IS NOT NULL ORDER BY month;

-- Complaints are reported separately from shipments; there is no parcel-level join key.
CREATE VIEW complaint_categories AS
SELECT kategori AS category, wa_2022, ig_2022, wa_2023, ig_2023,
       wa_2022+ig_2022 AS y2022, wa_2023+ig_2023 AS y2023,
       (wa_2023+ig_2023)-(wa_2022+ig_2022) AS delta
FROM complaints ORDER BY y2023 DESC, category;
