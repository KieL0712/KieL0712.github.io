-- Information available at the first addition only. No user ID or future activity as predictors.
CREATE OR REPLACE TABLE carts AS
SELECT s.uid,s.sid,s.d,s.last_d,s.dev,s.channel,s.sn,
       make_timestamp(s.cart::bigint) as moment,
       log2(1+(s.cart-s.t0)/1000000.0) elapsed,
       dayofweek(make_timestamp(s.cart::bigint)) weekend_day,
       hour(make_timestamp(s.cart::bigint)) hour_utc,
       count(*) filter(e.ev='page_view') pages,
       count(*) filter(e.ev='view_item') views,
       count(distinct e.url) paths,
       count(*) filter(e.ev='view_search_results') searches,
       count(*) filter(e.ev='scroll') scrolls,
       count(*) filter(e.ev='select_item') selections,
       count(*) filter(e.ev='view_promotion') promos,
       coalesce((s.buy>s.cart)::int,0) y
FROM sess s LEFT JOIN ev e ON s.uid=e.uid AND s.sid=e.sid AND e.ts<s.cart
WHERE s.cart IS NOT NULL AND (s.ck IS NULL OR s.cart<s.ck) AND (s.rawbuy IS NULL OR s.cart<s.rawbuy)
GROUP BY ALL;
