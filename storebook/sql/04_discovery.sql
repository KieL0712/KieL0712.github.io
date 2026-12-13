-- Page-title proxy only. Never assign revenue to a page or infer purchased SKUs.
CREATE OR REPLACE TABLE discovery AS
WITH product AS (
 SELECT e.uid,e.sid,e.title,min(e.ts) first_view
 FROM ev e JOIN sess USING(uid,sid)
 WHERE e.ev='view_item' AND e.title NOT LIKE '%|%'
   AND e.title NOT IN ('Home','Store search results','Lifestyle','Page Unavailable')
   AND e.url LIKE '%/Google+Redesign/%'
 GROUP BY 1,2,3
)
SELECT p.*,s.d,s.dev,s.channel,s.t0,s.buy>p.first_view bought,
 EXISTS(SELECT 1 FROM ev e WHERE e.uid=p.uid AND e.sid=p.sid AND e.ev='add_to_cart' AND e.ts>p.first_view) added
FROM product p JOIN sess s USING(uid,sid);
