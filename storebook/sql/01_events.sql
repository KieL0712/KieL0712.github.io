CREATE OR REPLACE TABLE ev AS
SELECT strptime(event_date,'%Y%m%d')::date d, event_timestamp::bigint ts, event_name ev, user_pseudo_id uid, ga_session_id sid,
device_category dev, traffic_medium med,traffic_source src,geo_country country,ga_session_number::bigint sn,
ecommerce_transaction_id tx,transaction_id paramtx,
ecommerce_purchase_revenue_in_usd::double usd, event_value_in_usd::double val,
ecommerce_total_item_quantity::bigint qty, ecommerce_unique_items::bigint sku,
event_id eid, split_part(split_part(page_location,'?',1),'#',1) url, page_title title, device_browser browser
FROM read_csv('raw/GA4_Google_merchendisestore_bigquery.csv',all_varchar=true,header=true,strict_mode=true);
