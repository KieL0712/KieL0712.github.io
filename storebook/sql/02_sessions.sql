-- Unique positive orders. Audits enforce a single owner, amount and session per key.
CREATE OR REPLACE TABLE orders AS
SELECT uid,sid,paramtx,ts,d,usd,qty,sku FROM ev
WHERE ev='purchase' AND paramtx IS NOT NULL AND usd>0
QUALIFY row_number() OVER (PARTITION BY paramtx ORDER BY ts,eid)=1;
CREATE OR REPLACE TABLE sess AS
WITH s AS (
 SELECT uid,sid,min(d) d,max(d) last_d,min(ts) t0,max(ts) t1, min(dev) dev,min(country) country,
 CASE WHEN min(med)='organic' THEN 'Organic' WHEN min(med)='(none)' THEN 'Direct'
 WHEN min(med)='referral' THEN 'Referral' WHEN min(med)='cpc' THEN 'CPC' ELSE 'Unknown' END channel,
 min(sn) sn, min(ts) FILTER(ev='view_item') v, min(ts) FILTER(ev='add_to_cart') cart,
 min(ts) FILTER(ev='begin_checkout') ck, min(ts) FILTER(ev='add_payment_info') pay,
 min(ts) FILTER(ev='purchase') rawbuy,
 countif(ev='purchase') raw_n, coalesce(sum(usd) FILTER(ev='purchase'),0) raw_usd,
 countif(ev='purchase' and usd=0) zero_n,
 countif(ev='session_start') starts
 FROM ev GROUP BY uid,sid
 HAVING min(d)>=DATE '2020-11-30' AND max(d)<=DATE '2021-01-24'
), a AS (
 SELECT uid,sid,min(ts) buy,count(*) n,sum(usd) rev FROM orders GROUP BY 1,2
), j AS (
 SELECT e.uid,e.sid,min(e.ts) va FROM ev e JOIN s USING(uid,sid)
 WHERE e.ev='add_to_cart' AND e.ts>s.v GROUP BY 1,2
), b AS (
 SELECT e.uid,e.sid,min(e.ts) vac FROM ev e JOIN j USING(uid,sid)
 WHERE e.ev='begin_checkout' AND e.ts>j.va GROUP BY 1,2
), f AS (
 SELECT o.uid,o.sid,min(o.ts) vacp FROM orders o JOIN b USING(uid,sid)
 WHERE o.ts>b.vac GROUP BY 1,2
)
SELECT s.*, a.buy, coalesce(a.n,0) n, coalesce(a.rev,0) rev,j.va,b.vac,f.vacp
FROM s LEFT JOIN a USING(uid,sid) LEFT JOIN j USING(uid,sid) LEFT JOIN b USING(uid,sid) LEFT JOIN f USING(uid,sid);
