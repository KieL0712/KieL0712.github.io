"""Censored cohort returns, buyer segmentation, and first-session page affinities."""

import numpy as np
import pandas as pd
from scipy.stats import hypergeom
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score, adjusted_rand_score
from sklearn.preprocessing import StandardScaler
from threadpoolctl import threadpool_limits
from itertools import combinations


def customers(db):
    # No late cohorts in a denominator until their whole follow-up week has elapsed.
    active = db.sql(
        """select distinct uid,(d-date '2020-11-30')//7 wk from sess"""
    ).df()
    active["cohort"] = active.groupby("uid").wk.transform("min")
    cohort = pd.crosstab(active.cohort, active.wk - active.cohort)
    counts = [[int(cohort.loc[i, j]) for j in range(8 - i)] for i in range(8)]
    cohort.where(np.add.outer(np.arange(8), np.arange(8)) < 8).to_csv(
        "results/cohort_counts.csv"
    )
    r = db.sql(
        """select uid, date '2021-01-24'-max(d) recency, count(*) frequency,
    sum(usd) spend, count(distinct d) purchase_days
    from orders join (select uid,sid from sess) using(uid,sid) group by uid order by uid"""
    ).df()
    repeat = int((r.purchase_days > 1).sum())
    x = StandardScaler().fit_transform(np.log1p(r[["recency", "frequency", "spend"]]))
    rng = np.random.default_rng(429)
    trials = []
    assignments = {}
    with threadpool_limits(limits=1):
        for k in range(2, 7):
            labels = KMeans(n_clusters=k, n_init=20, random_state=29).fit_predict(x)
            assignments[k] = labels
            ari = []
            for j in range(20):
                fit = KMeans(n_clusters=k, n_init=10, random_state=j).fit(
                    x[rng.integers(len(x), size=len(x))]
                )
                ari.append(adjusted_rand_score(labels, fit.predict(x)))
            trials.append(
                dict(
                    k=k,
                    silhouette=silhouette_score(x, labels),
                    stability=np.median(ari),
                    smallest=int(np.bincount(labels).min()),
                )
            )
    best = max(
        (
            t
            for t in trials
            if t["stability"] >= 0.80 and t["smallest"] >= 0.05 * len(r)
        ),
        key=lambda a: a["silhouette"],
        default=None,
    )
    if best:
        r["group"] = assignments[best["k"]]
    else:
        r["group"] = (r.frequency > 1).astype(int)
    segments = (
        r.groupby("group")
        .agg(
            n=("uid", "size"),
            recency=("recency", "median"),
            frequency=("frequency", "median"),
            spend=("spend", "median"),
            total=("spend", "sum"),
            again=("purchase_days", lambda v: int((v > 1).sum())),
        )
        .sort_values("spend", ascending=False)
    )
    segments.to_csv("results/segments.csv", index=False)
    pd.DataFrame(trials).to_csv("results/cluster_selection.csv", index=False)
    return dict(
        cohorts=counts,
        buyers=len(r),
        repeat=repeat,
        multi=int((r.frequency > 1).sum()),
        segments=segments.to_dict("records"),
        trials=trials,
        chosen=best["k"] if best else 0,
    )


def discovery(db):
    products = db.sql(
        """select title,count(*) sessions,count(*) filter(added) adds,count(*) filter(bought) buys
    from (select * from discovery qualify count(*) over(partition by uid,sid)<=10) group by title order by sessions desc,title"""
    ).df()
    products.to_csv("results/pages.csv", index=False)
    # One first eligible session per user. Test ALL pairs with >=120 viewers per page.
    first = db.sql(
        """select uid,title from discovery qualify dense_rank() over(partition by uid order by t0,sid)=1"""
    ).df()
    sizes = first.groupby("uid").size()
    first = first[first.uid.isin(sizes[sizes <= 10].index)]
    audience = first.uid.nunique()
    viewers = {k: set(g.uid) for k, g in first.groupby("title") if len(g) >= 120}
    pairs = []
    for a, b in combinations(viewers, 2):
        na, nb = len(viewers[a]), len(viewers[b])
        both = len(viewers[a] & viewers[b])
        expected = na * nb / audience
        pairs.append(
            dict(
                a=a,
                b=b,
                na=na,
                nb=nb,
                both=both,
                expected=expected,
                lift=both / expected,
                p=hypergeom.sf(both - 1, audience, na, nb),
            )
        )
    table = pd.DataFrame(pairs).sort_values("p")
    # Holm adjustment controls familywise error even for dependent tests.
    table["holm"] = (table.p * np.arange(len(table), 0, -1)).cummax().clip(upper=1)
    table.to_csv("results/affinities.csv", index=False)
    top = table.query("both>=20 and holm<.05").sort_values(
        ["lift", "a"], ascending=[False, True]
    )
    return dict(
        products=products.to_dict("records"),
        excluded=int((sizes > 10).sum()),
        pairN=audience,
        pairCount=len(table),
        pairs=top.head(8).to_dict("records"),
        pageN=db.sql(
            "select count(distinct(uid,sid)) from (select * from discovery qualify count(*) over(partition by uid,sid)<=10)"
        ).fetchall()[0][0],
    )
