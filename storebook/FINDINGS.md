# What changed over the two January weeks?

**Recommendation.** Start at the transition into checkout. Verify that saved carts, repeated purchase events and delivery information are captured consistently before increasing marketing spend. Treat a checkout interface change as a hypothesis.

## 1. Traffic explains a minority of the change

Between 28 December–10 January and 11–24 January, order value increased by $19,346, or 98.6%. The first period includes New Year’s Day. Both periods include two of every weekday. Volumes in the first two full weeks of this study were much higher at $101,947. The late-January rebound does not establish persistent growth.

| Component | Previous | Current | Allocated difference | 95% user bootstrap interval |
| --- | ---: | ---: | ---: | ---: |
| Sessions | 49,473 | 55,172 | +$3,127 | $2,614 to $3,746 |
| Checkout sessions / sessions | 1.22% | 2.06% | +$14,626 | $11,616 to $18,110 |
| Buying sessions / checkout sessions | 47.36% | 48.46% | +$664 | −$2,219 to $3,706 |
| Value per buying session | $68.34 | $70.58 | +$929 | −$5,249 to $6,375 |

The share entering checkout accounts for 75.6% of the observed increase in a four-factor Shapley decomposition. Each value is an accounting allocation. It cannot identify the impact of marketing, discounts or interface changes.

## 2. Check tracking before diagnosing abandonment

Across the eight weeks, 6,177 sessions started checkout, 4,160 subsequently supplied payment information and 2,904 contained an identified order. A strict item view → cart → checkout → order path captures 2,132 buying sessions. The remaining 772 still generated orders. Some visitors may have arrived with existing carts. Tied timestamps also make the order of events uncertain.

A first check for the analytics owner is to trace a small set of test orders through event collection and the order system. Retain both the full path and the checkout-only baseline until discrepancies are understood.

## 3. Do not rank channels by attributed revenue alone

The recorded organic medium contributed $65,604 from 79,375 sessions, while referrals contributed $51,171 from 39,895 sessions. First-user medium is not necessarily the most recent traffic source. Store referrals and 47,117 sessions with unclassified or masked medium limit attribution. Campaign cost and profit are absent. Investigate self-referrals and campaign tagging before reallocating spend.

## 4. Differentiate repeated orders from returning buyers

Of 2,700 buyer IDs, 300 placed multiple orders. Only 156 placed them on different UTC dates. The higher-frequency cluster contains 292 IDs and $53,136 in observed order value. These are sample-window descriptions. A first order near the end has less time to repeat. For a future retention decision, compare equal follow-up durations and use a longer history.

## 5. A prediction is not an offer policy

The selected model ranked the highest decile at a 31.3% observed conversion rate versus 18.2% overall. It overestimated conversion in that decile by about 4.8 percentage points. This is useful for a prioritization study. A discount sent to these visitors could subsidize shoppers who would purchase anyway. Evaluate incremental benefit by randomized assignment.

## 6. Proposed experiment

At the first checkout, randomize visitors equally between the existing flow and an earlier display of total shipping cost. Keep assignment stable and analyze everyone assigned. Predefine payment error and revenue-per-visitor guardrails with the product owner and check allocation balance before interpreting the results. At 44.77% historical first-checkout conversion, a three-point absolute difference requires about 4,336 visitors per arm at 80% power. The observed 5,403 visitors fall short. Recheck eligibility and baseline on current data before scheduling. No experimental results are claimed.
