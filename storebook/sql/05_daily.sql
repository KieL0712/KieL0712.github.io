-- Each cell is additive across session start dates, device and first-user medium.
CREATE OR REPLACE TABLE daily AS
SELECT d,dev,channel,count(*) sessions,count(buy) converted,sum(n)::int orders,sum(rev)::int revenue,
       count(v) views,count(cart) carts,count(ck) checkouts,count(*) filter(pay>ck) payment,
       count(va) view_cart,count(vac) view_cart_checkout,count(vacp) full_path,
       count(rawbuy) raw_converted,sum(raw_n)::int raw_purchases,sum(raw_usd)::int raw_revenue,
       count(*) filter(starts=0) no_start,count(*) filter(v=cart) tied,
       count(*) filter(buy is not null and starts=0) converted_no_start
FROM sess GROUP BY 1,2,3 ORDER BY 1,2,3;
CREATE OR REPLACE TABLE quality AS
SELECT d,count(*) events,count(*) filter(ev='add_to_cart') cart_events,
count(*) filter(ev='begin_checkout') checkout_events,
count(*) filter(ev='purchase') purchases,count(*) filter(usd=0) zero_value,
count(*) filter(usd>0 and paramtx is null) missing_positive_id,
coalesce(sum(usd),0)::int raw_revenue,count(distinct paramtx) identified_orders
FROM ev GROUP BY 1 ORDER BY 1;
