# Measurement notes and data dictionary

## Sources and scope

- Original source: [Google Analytics sample e-commerce export](https://developers.google.com/analytics/bigquery/web-ecommerce-demo-dataset), bigquery-public-data.ga4_obfuscated_sample_ecommerce.events_*.
- Input used: [flattened mirror](https://www.kaggle.com/datasets/hashiromer/ga4-merchandise-store-flattened-bigquery), GA4_Google_merchendisestore_bigquery.csv. Archive SHA-256 52e3b49255c562528c37c317c971129b7145c3abfb7358af183d889e72626ac6.
- 4,295,584 distinct event IDs, 270,154 visitor IDs, 360,129 composite session keys and 92 UTC dates. The mirror is not an authenticated query against BigQuery. Obfuscation may alter relationships across fields. These results cannot be transferred to Indonesian shoppers or the live Google store.
- No cart additions on 21–24 November despite checkout events. On 26–31 January, over half of daily purchase events had zero recorded value. The fixed window uses the eight Monday–Sunday weeks between those breaks. All calendar dates remain in quality.csv. There may still be tracking problems inside the selected window.
- A session is the pair user_pseudo_id and ga_session_id. Keep sessions entirely inside 30 November through 24 January. Exclude 23 crossing the outer boundaries. Count each by first UTC date. The model uses its actual cart timestamp. RFM uses order date.
- 2,690 included sessions lack session_start. Retaining them preserves 27 buying sessions. Compare 2,904/229,956 with 2,877/227,266 when requiring a start marker.

## Orders and paths

| Measure | Rule |
| --- | --- |
| Transaction | Earliest positive purchase for each nonmissing transaction_id parameter. Repeats agree on composite session and amount. The shorter ecommerce_transaction_id is less discriminating. |
| Raw sample | 5,692 purchase events worth $362,165. Missing parameters affect 906 events worth $31,817. Another 320 repeats add $21,518. Deduplicated value across the archive is $308,830. |
| Revenue | Sum of identified USD order values. Refunds, margin, costs and net cash are unknown. |
| Conversion | Number of sessions with any identified order divided by sessions. AOV uses orders as its denominator. |
| Strict path | First view, first strictly later addition, first strictly later checkout, any later identified order. Stages can involve different items. |
| Checkout path | First checkout, then payment information and then an identified order. Every identified buying session passes these checks. |
| Device and acquisition | Device category and recorded first-user traffic medium. Unknown includes obscured entries. Never interpret the medium as last-click campaign attribution. |
| Revenue decomposition | Product of sessions, checkout share, checkout completion and value per buying session. Average marginal changes over all 24 factor orderings. Resample 2,000 paired visitor clusters. Intervals describe visitor variation conditional on these two periods. |

## Customers and product discovery

Each visitor belongs to their first observed session week. W+j counts visitors active exactly j calendar weeks later. Incomplete follow-up is blank. The week-one denominator excludes the last cohort. Returning visitors are measured by pseudonymous ID and do not necessarily map to people.

Recency means days from the last observed order to 24 January. Frequency counts distinct orders. Monetary value sums USD. K-means uses log1p features and standardization. Compare k = 2 to 6 with 20 initializations, median adjusted Rand index on 20 bootstrap refits and a minimum 5% segment size. The retained solution maximizes silhouette among eligible candidates. Cluster membership depends on the window.

The flattened archive does not include item arrays. Page titles on product-like paths are proxies. Exclude navigation titles, then remove unusually broad sessions with more than ten distinct titles. This removes 737 of 25,786 such sessions. A subsequent cart or purchase can be for any item. No SKU revenue, product purchase combinations or causal attribution are inferred.

For co-view analysis, first select the earliest eligible product-browsing session per visitor, then remove 631 with over ten titles. Among 21,106 remaining visitors test 3,486 pairs with at least 120 visitors per title. Expected overlap = nA × nB / N. Use one-sided hypergeometric tails and Holm adjustment. The dashboard lists eight pairs ranked by lift with adjusted p < .05 and at least 20 joint views. Numerical underflow in extreme tails can print zero. Shared variants and navigation patterns can inflate lift. The cutoffs are exploratory.

## Model protocol

At the first cart addition exclude any session already showing checkout or purchase at or before that timestamp. Predict a later identified order within the session. The eligible sample has 11,836 carts. Features include elapsed time, cyclic hour, weekend, log visit number, device, first-user medium, earlier page, search, scroll, selection and promotion counts. Counts use strictly earlier events. Identifiers, eventual session duration and payment data are excluded.

Compare a training-prevalence baseline, L2 logistic regression, random forest and histogram gradient boosting. Fit preprocessing separately inside each chronological fold. Validate on weeks starting 21 Dec, 28 Dec and 4 Jan using completed sessions from earlier dates. Choose mean validation log loss, with equal weight per week. Lock selection before the 11–24 Jan holdout. Users may return across windows. The holdout includes 2,268 carts from 1,972 IDs. The subset of 2,032 carts whose IDs were absent from training has log loss 0.4428 under logistic regression.

Paired differences use 2,000 bootstrap samples of test visitor IDs with replacement, preserving the number of sessions per sampled visitor. Logistic loss minus baseline is −0.0153 with interval [−0.0245, −0.0063]. Logistic minus boosting is 0.0034 with interval [−0.0027, 0.0097]. These intervals do not capture future shifts, training variance or the entire selection procedure. Calibration bins use predicted-score deciles.

## A/B sizing

Use one first observed checkout per visitor, 2,419 same-session purchasers out of 5,403 IDs. The normal approximation for two independent proportions uses two-sided alpha 0.05, power 0.80 and equal assignment. The slider specifies a hypothetical absolute percentage-point gain. Extra value holds historical revenue per converter constant and applies the gain to a full rollout. There was no treatment assignment.
